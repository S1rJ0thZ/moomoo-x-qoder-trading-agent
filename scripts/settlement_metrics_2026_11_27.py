"""Local settlement metrics for Fri 27 Nov 2026 (paper 5830011).
Reads state/equity_snapshots.json + state/portfolio_local.json (broker-verified
close marks) and writes state/settlement_local.json. No network, no orders."""
import json
import math
import os
import statistics

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BASELINE = 100000.0

snaps = json.load(open(os.path.join(ROOT, "state/equity_snapshots.json"), encoding="utf-8"))
pf = json.load(open(os.path.join(ROOT, "state/portfolio_local.json"), encoding="utf-8"))

eq = [s["equity_usd"] for s in snaps]
rets = [(eq[i] / eq[i - 1]) - 1 for i in range(1, len(eq))]
peak, mdd = eq[0], 0.0
for v in eq:
    peak = max(peak, v)
    mdd = min(mdd, v / peak - 1)

sharpe_interval = statistics.mean(rets) / statistics.stdev(rets) if len(rets) > 1 else 0.0
minutes = []
for a, b in zip(snaps, snaps[1:]):
    ta = a["et_time"].split(" ")[1].split(":")
    tb = b["et_time"].split(" ")[1].split(":")
    minutes.append((int(tb[0]) * 60 + int(tb[1])) - (int(ta[0]) * 60 + int(ta[1])))
avg_min = statistics.mean(minutes)
intervals_per_day = 390.0 / avg_min
sharpe_annualized = sharpe_interval * math.sqrt(252 * intervals_per_day)

pnl = [(p["last_price"] - p["avg_price"]) * p["qty"] for p in pf["positions"]]
wins = [x for x in pnl if x > 0]
losses = [x for x in pnl if x <= 0]
win_rate = len(wins) / len(pnl)
expectancy = win_rate * (statistics.mean(wins) if wins else 0) + (1 - win_rate) * (statistics.mean(losses) if losses else 0)

out = {
    "session": "2026-11-27 09:30-13:00 ET (early close)",
    "account": "5830011 (paper)",
    "baseline_usd": BASELINE,
    "close_equity_usd": pf["equity_usd"],
    "total_return_pct": round((pf["equity_usd"] / BASELINE - 1) * 100, 4),
    "session_pnl_usd": round(pf["equity_usd"] - BASELINE, 2),
    "max_drawdown_pct": round(mdd * 100, 4),
    "equity_peak_usd": max(eq),
    "observations": len(eq),
    "avg_interval_minutes": round(avg_min, 2),
    "sharpe_per_interval": round(sharpe_interval, 4),
    "sharpe_annualized_approx": round(sharpe_annualized, 3),
    "sharpe_note": "interval = consecutive equity snapshots (avg %.1f min); annualized = per-interval Sharpe x sqrt(252 x 390/avg_min). Single-session estimate, wide error bars." % avg_min,
    "holdings_at_close": len(pf["positions"]),
    "per_position_pnl_usd": {p["symbol"]: round(x, 2) for p, x in zip(pf["positions"], pnl)},
    "win_rate": win_rate,
    "avg_win_usd": round(statistics.mean(wins), 2) if wins else 0,
    "avg_loss_usd": round(statistics.mean(losses), 2) if losses else 0,
    "expectancy_usd_per_position": round(expectancy, 2),
    "invested_usd": round(sum(p["last_price"] * p["qty"] for p in pf["positions"]), 2),
    "cash_usd": pf["cash_usd"],
    "largest_name_pct_of_baseline": round(max(p["last_price"] * p["qty"] for p in pf["positions"]) / BASELINE * 100, 2),
    "orders_submitted": pf["orders_today"],
    "orders_filled": 4,
    "orders_cancelled": len(pf["cancelled_orders"]),
    "options_premium_usd": 0,
    "working_orders_at_close": len(pf["working_orders"]),
}
with open(os.path.join(ROOT, "state/settlement_local.json"), "w", encoding="utf-8") as f:
    json.dump(out, f, indent=2)
print(json.dumps(out, indent=2))