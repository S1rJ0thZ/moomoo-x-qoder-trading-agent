"""Deterministic pre-order risk gate for the challenge agent (stdlib only).

Usage:
  python3 risk_check.py --plan approved_plan.json --portfolio portfolio.json \
      --order '{"symbol":"US.ANF","side":"BUY","qty":118,"price":169.5,"kind":"stock"}'

Prints one line per check, then RESULT: PASS/FAIL. Exit 0 pass, 1 fail, 2 bad input.
The Risk agent pastes this output into risk_report.md; prose math is fallback only.
"""
import argparse
import json
import sys

BASELINE_FALLBACK = 100000.0


def load(path):
    with open(path, encoding="utf-8") as f:
        return json.load(f)


def stock_symbols(plan):
    syms = set()
    for slot in plan.get("slots", []):
        syms.add(slot["primary"]["symbol"])
        for b in slot.get("backups", []):
            syms.add(b["symbol"] if isinstance(b, dict) else b)
    for a in plan.get("alternate_ladder", []):
        syms.add(a["symbol"])
    return syms


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--plan", required=True)
    ap.add_argument("--portfolio", required=True)
    ap.add_argument("--order", required=True)
    args = ap.parse_args()
    try:
        plan = load(args.plan)
        pf = load(args.portfolio)
        order = json.loads(args.order)
    except (OSError, ValueError) as e:
        print(f"RESULT: FAIL (bad input: {e})")
        return 2

    fails = []

    def check(name, ok, math):
        print(f"{'PASS' if ok else 'FAIL'} {name}: {math}")
        if not ok:
            fails.append(name)

    equity = float(pf.get("equity_usd") or 0)
    if equity <= 0:
        print("RESULT: FAIL (portfolio.json missing equity_usd)")
        return 1
    cash = float(pf.get("cash_usd") or 0)
    positions = pf.get("positions", [])
    orders_today = int(pf.get("orders_today") or 0)
    premium_paid = pf.get("premium_paid_usd", {}) or {}
    baseline = float(plan.get("equity_baseline_usd") or BASELINE_FALLBACK)

    sym = order.get("symbol", "")
    side = order.get("side", "")
    qty = float(order.get("qty") or 0)
    price = float(order.get("price") or 0)
    kind = order.get("kind", "")
    contracts = {c["symbol"]: c for c in plan.get("options_layer", {}).get("contracts", [])}

    check("inputs", qty > 0 and price > 0 and kind in ("stock", "option"),
          f"qty={qty} price={price} kind={kind}")
    check("side_valid", side in ("BUY", "SELL"), f"side={side}")
    check("price_floor", price >= 1.0, f"price={price} >= $1")

    if side == "SELL":
        check("exit_options_only", kind == "option", f"kind={kind}")
        check("approved_contract", sym in contracts, f"{sym} in options_layer")
        held = sum(p.get("qty", 0) for p in positions
                   if p.get("symbol") == sym and p.get("kind") == "option")
        check("owned_qty", 0 < qty <= held, f"qty={qty} <= held {held}")
        check("exit_reason", order.get("reason") == "profit_protection_2R",
              f"reason={order.get('reason')}")
        check("orders_per_day", orders_today + 1 <= 200, f"{orders_today} + 1 <= 200")
        print("RESULT: " + ("FAIL (" + ", ".join(fails) + ")" if fails else "PASS"))
        return 1 if fails else 0

    if kind == "option":
        c = contracts.get(sym)
        check("approved_contract", c is not None, f"{sym} in options_layer")
        if c:
            check("contract_qty", qty <= c["qty"], f"qty={qty} <= approved {c['qty']}")
            check("expiry_after_window", c["expiry"] > "2026-11-27", f"expiry={c['expiry']}")
            prem = qty * price * 100
            name = c["underlying"]
            name_total = float(premium_paid.get(name, 0)) + prem
            all_total = sum(float(v) for v in premium_paid.values()) + prem
            check("premium_per_name", name_total <= 0.02 * equity,
                  f"{name_total:.2f} <= 2% x {equity:.2f} = {0.02 * equity:.2f}")
            check("premium_total", all_total <= 0.04 * equity,
                  f"{all_total:.2f} <= 4% x {equity:.2f} = {0.04 * equity:.2f}")
            print(f"INFO plan_limit: approved limit {c['limit_price']}, order price {price} "
                  f"(reprice toward ask allowed once by 11:30 ET if caps hold)")
            cost = prem
        else:
            cost = qty * price * 100
    else:
        check("approved_stock", sym in stock_symbols(plan), f"{sym} in slots/backups/ladder")
        held = sum(p["qty"] * p.get("last_price", p.get("avg_price", 0))
                   for p in positions if p.get("symbol") == sym and p.get("kind", "stock") == "stock")
        post = held + qty * price
        check("stock_cap_40", post <= 0.40 * equity,
              f"post-trade {post:.2f} <= 40% x {equity:.2f} = {0.40 * equity:.2f}")
        if post > 0.25 * equity:
            print(f"INFO target_weight: {post / equity:.1%} of equity vs ~20% target")
        cost = qty * price

    check("cash_no_margin", cash >= cost, f"cash {cash:.2f} >= cost {cost:.2f}")
    check("position_count", len(positions) + 1 <= 100, f"{len(positions)} + 1 <= 100")
    check("orders_per_day", orders_today + 1 <= 200, f"{orders_today} + 1 <= 200")
    check("drawdown_breaker", equity >= 0.90 * baseline,
          f"equity {equity:.2f} >= 90% x {baseline:.2f} = {0.90 * baseline:.2f}")
    stocks_held = sum(1 for p in positions if p.get("kind", "stock") == "stock")
    print(f"INFO holdings: {stocks_held} stock positions now (plan 5, min 3 at close)")

    print("RESULT: " + ("FAIL (" + ", ".join(fails) + ")" if fails else "PASS"))
    return 1 if fails else 0


if __name__ == "__main__":
    sys.exit(main())