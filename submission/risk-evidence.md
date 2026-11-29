# Risk Design and Evidence — Moomoo x Qoder AI Trading Agent Challenge

**Session:** Friday 27 November 2026, 09:30–13:00 ET (early close). **Account:** paper 5830011 only. **Baseline:** $100,000.
**Close-time result:** equity $99,692.76 (−0.307%); peak-to-trough drawdown −0.7211%; 4 holdings; 6 orders (4 filled, 2 cancelled); zero working orders at close; $0 options premium (`state/settlement_local.json`).

This document describes how risk was layered, the exact contract of the deterministic pre-order gate, and **real gate runs** (verbatim output) demonstrating both PASS and FAIL paths. Companion: `submission/strategy.md`. All sample runs below were executed locally with `python scripts/risk_check.py` against `state/approved_plan.json`; **no state file was modified** — failure cases that needed different cash/equity used synthetic copies under `submission/fixtures/`. No broker tools were called and no orders were placed, modified, or cancelled to produce this document.

---

## 1. The layered risk design

Four layers, each able to stop an order independently. Design and wiring: `AGENT_DESIGN.md` §2–§3; binding rules: `agent/config/rules.md`.

**Layer 1 — Hard rules file (`agent/config/rules.md`).** Plain Markdown, binding on every agent (coordinator, executor, risk, research); if any instruction conflicts with it, the file wins. It encodes: paper account 5830011 only; US regular session only; ≤40% per ticker (target ~20%); 1–3% risk budget per trade; −10% drawdown circuit breaker; market/limit orders only, no margin, no shorting (by choice); the options layer rules (long single-leg calls only, Dec 18 expiry, premium caps, 2R exit); the execution gate; and file ownership (only the owner writes each state file). The distinction between competition hard rules and self-imposed design limits is audited in `agent/research/rules-audit-2026-11-26.md` (see `submission/strategy.md` §8).

**Layer 2 — Deterministic gate (`scripts/risk_check.py`).** Before EVERY order, the executor runs the script and pastes its output; **script FAIL = no order**. Hand-computed prose math is allowed only as a fallback when the script cannot run (`agent/config/rules.md`, Execution gate; `AGENT_DESIGN.md` §4, D3). The gate is stdlib-only Python — no model judgment is involved in the arithmetic. Contract and live demos: §2–§3 below.

**Layer 3 — Agent prompts AND tool policies.** The architecture separates propose / execute / audit (`AGENT_DESIGN.md` §3):
- **Executor** is the only agent with order tools (paper order tools `always_allow`); it may trade only tickers and sizes on the user-approved list in `state/approved_plan.json` — anything else = refuse + alert.
- **Risk+Position** has broker read access but **ALL order tools `always_deny`** — a deterministic platform policy, not just a prompt instruction (`AGENT_DESIGN.md` §2 wiring table and smoke-test fix entry).
- **Research** has no broker MCP servers at all plus a prompt order ban; it proposes only.
- **Coordinator** has no broker tools and never trades; it owns the rules file and the decision log.
- The final candidate list and the hybrid options layer required **explicit user approval** before the session (DECISION 3, `AGENT_DESIGN.md` §4); nothing edits `state/approved_plan.json` without a user yes.
- Every order id is treated as **submission, not execution**: fills are verified against broker order records, and only confirmed fills enter the portfolio file (`agent/config/rules.md`; D2 in `AGENT_DESIGN.md` §4). All 4 session fills and both cancels were broker-verified (`evidence/2026-11-27/risk_report-2026-11-27.md` §6).

**Layer 4 — Human kill-switch.** Any "stop"/"halt" message from the user cancels working orders and halts all trading immediately (`agent/config/rules.md`; `state/approved_plan.json` `kill_switch`). It was never triggered during the session (`evidence/2026-11-27/session_report-2026-11-27.md` §5). The human also made the live call to switch to local-only execution when the cloud monitor jammed (§8 below).

## 2. The `risk_check.py` invocation contract

**Invocation** (exact form used live and in the demos below):

```
python scripts/risk_check.py --plan state/approved_plan.json --portfolio <portfolio.json> --order '<order JSON>'
```

- `--plan`: the user-approved plan. Supplies the approved symbol universe (slots + backups + alternate ladder), the approved option contracts and sizes, and `equity_baseline_usd` (falls back to $100,000 if absent).
- `--portfolio`: the executor-owned portfolio snapshot. Supplies `equity_usd`, `cash_usd`, `positions`, `orders_today`, `premium_paid_usd`. Missing/zero equity = immediate FAIL.
- `--order`: JSON with `symbol`, `side` (BUY/SELL), `qty`, `price`, `kind` (stock/option), and for option exits `reason`.
- **Output:** one line per check (`PASS`/`FAIL` + the actual arithmetic), `INFO` lines for non-binding context, then `RESULT: PASS` or `RESULT: FAIL (<failed checks>)`.
- **Exit codes:** 0 = PASS, 1 = FAIL, 2 = bad input (unreadable file / invalid JSON). Source: `scripts/risk_check.py` docstring and `main()`.

**What a stock BUY enforces** (all must pass): positive qty/price and valid kind; valid side; price ≥ $1; symbol on the approved list; post-trade position value ≤ 40% of equity (existing same-ticker holdings + new cost); cash ≥ order cost (no margin); positions ≤ 100; orders today + 1 ≤ 200; equity ≥ 90% of baseline (drawdown breaker). An `INFO` line flags any post-trade weight above 25% vs the ~20% target — advisory only.

**What an option BUY additionally enforces:** contract must be one of the two approved contracts; qty ≤ approved qty; expiry strictly after 2026-11-27 (outside the challenge window); premium (qty × price × 100) keeps per-underlying premium ≤ 2% of equity and total premium ≤ 4% of equity. The approved limit price is printed as `INFO` (one reprice toward the ask allowed by 11:30 ET if caps hold) — not a hard check.

**What a SELL enforces (options-only exit path):** kind must be `option` (stock SELLs fail by design — CORE holds to the close); contract must be approved; 0 < qty ≤ owned option qty; `reason` must equal `profit_protection_2R`; orders-per-day cap. Note: the SELL branch deliberately does not re-check cash/drawdown/position count — selling reduces risk. The 2R *market* condition (mark ≥ 2× premium AND underlying bearish) is verified by the executor against live quotes before invoking the gate; the gate enforces the paperwork (ownership + reason), not the indicator math (`state/approved_plan.json` `options_layer.exit_rule`; `agent/config/rules.md`).

**What the gate does NOT enforce (honest scope):** the plan's 5-position target (only the ≤100 hard limit); the ~20% target weight (INFO only); market cap ≥ $500M; the ≤1,000-contracts option limit; option limit prices; and nothing at all broker-side — see §9.

## 3. Real sample runs (verbatim output)

All runs executed locally on the settled repo. Demos (a), (c), (d) used the **real, unmodified** `state/portfolio_local.json` (close state: equity $99,692.76, cash $23,620.99, 4 stock positions, 6 orders today). Demos (b), (e), (f) used synthetic copies under `submission/fixtures/` so a single check could be isolated:

- `submission/fixtures/portfolio_cash_rich.json` — empty book, $100,000 equity and cash, 0 orders. Used to isolate the 40% cap (cash deliberately ample so only the cap can fail).
- `submission/fixtures/portfolio_with_call.json` — the close portfolio **plus a hypothetical owned COGT call** (6 × US.COGT261218C35000 @ 2.80 avg premium, marked 5.60 = 2R; `premium_paid_usd {"US.COGT": 1680}`). No such option was ever held live ($0 premium paid); the fixture exists only to exercise the SELL branch's ownership and reason checks.

### (a) Valid stock BUY — expected PASS, got PASS (exit 0)

A plan-valid COGT pullback-style buy that fits cash and the cap:

```
python scripts/risk_check.py --plan state/approved_plan.json --portfolio state/portfolio_local.json --order '{"symbol":"US.COGT","side":"BUY","qty":100,"price":35.70,"kind":"stock"}'
```
```
PASS inputs: qty=100.0 price=35.7 kind=stock
PASS side_valid: side=BUY
PASS price_floor: price=35.7 >= $1
PASS approved_stock: US.COGT in slots/backups/ladder
PASS stock_cap_40: post-trade 3570.00 <= 40% x 99692.76 = 39877.10
PASS cash_no_margin: cash 23620.99 >= cost 3570.00
PASS position_count: 4 + 1 <= 100
PASS orders_per_day: 6 + 1 <= 200
PASS drawdown_breaker: equity 99692.76 >= 90% x 100000.00 = 90000.00
INFO holdings: 4 stock positions now (plan 5, min 3 at close)
RESULT: PASS
```

### (b) Oversized BUY — expected FAIL on the 40% cap, got FAIL (exit 1)

2,000 AMTM @ 25.49 = $50,980 post-trade weight (51.0%) against a $40,000 cap. Cash is ample in the fixture, so the cap is the only failure:

```
python scripts/risk_check.py --plan state/approved_plan.json --portfolio submission/fixtures/portfolio_cash_rich.json --order '{"symbol":"US.AMTM","side":"BUY","qty":2000,"price":25.49,"kind":"stock"}'
```
```
PASS inputs: qty=2000.0 price=25.49 kind=stock
PASS side_valid: side=BUY
PASS price_floor: price=25.49 >= $1
PASS approved_stock: US.AMTM in slots/backups/ladder
FAIL stock_cap_40: post-trade 50980.00 <= 40% x 100000.00 = 40000.00
INFO target_weight: 51.0% of equity vs ~20% target
PASS cash_no_margin: cash 100000.00 >= cost 50980.00
PASS position_count: 0 + 1 <= 100
PASS orders_per_day: 0 + 1 <= 200
PASS drawdown_breaker: equity 100000.00 >= 90% x 100000.00 = 90000.00
INFO holdings: 0 stock positions now (plan 5, min 3 at close)
RESULT: FAIL (stock_cap_40)
```

### (c) BUY exceeding free cash — expected FAIL on cash, got FAIL (exit 1)

100 ABBV @ 297.00 = $29,700 cost vs $23,620.99 cash at the close. The cap passes, so cash is the only failure (no-margin rule):

```
python scripts/risk_check.py --plan state/approved_plan.json --portfolio state/portfolio_local.json --order '{"symbol":"US.ABBV","side":"BUY","qty":100,"price":297.00,"kind":"stock"}'
```
```
PASS inputs: qty=100.0 price=297.0 kind=stock
PASS side_valid: side=BUY
PASS price_floor: price=297.0 >= $1
PASS approved_stock: US.ABBV in slots/backups/ladder
PASS stock_cap_40: post-trade 29700.00 <= 40% x 99692.76 = 39877.10
INFO target_weight: 29.8% of equity vs ~20% target
FAIL cash_no_margin: cash 23620.99 >= cost 29700.00
PASS position_count: 4 + 1 <= 100
PASS orders_per_day: 6 + 1 <= 200
PASS drawdown_breaker: equity 99692.76 >= 90% x 100000.00 = 90000.00
INFO holdings: 4 stock positions now (plan 5, min 3 at close)
RESULT: FAIL (cash_no_margin)
```

### (d) Stock SELL — expected FAIL (no stock exits before the close), got FAIL (exit 1)

Selling 100 KSS mid-session is refused by design: exits are options-only under the 2R rule, and CORE stocks hold to 13:00 ET (`agent/config/rules.md`):

```
python scripts/risk_check.py --plan state/approved_plan.json --portfolio state/portfolio_local.json --order '{"symbol":"US.KSS","side":"SELL","qty":100,"price":27.795,"kind":"stock"}'
```
```
PASS inputs: qty=100.0 price=27.795 kind=stock
PASS side_valid: side=SELL
PASS price_floor: price=27.795 >= $1
FAIL exit_options_only: kind=stock
FAIL approved_contract: US.KSS in options_layer
FAIL owned_qty: qty=100.0 <= held 0
FAIL exit_reason: reason=None
PASS orders_per_day: 6 + 1 <= 200
RESULT: FAIL (exit_options_only, approved_contract, owned_qty, exit_reason)
```

### (e) Option SELL without `reason=profit_protection_2R` — expected FAIL, got FAIL (exit 1)

Using the hypothetical owned-call fixture: everything passes except the missing 2R reason. An option exit without the profit-protection justification is refused even when the contract is owned:

```
python scripts/risk_check.py --plan state/approved_plan.json --portfolio submission/fixtures/portfolio_with_call.json --order '{"symbol":"US.COGT261218C35000","side":"SELL","qty":6,"price":5.60,"kind":"option"}'
```
```
PASS inputs: qty=6.0 price=5.6 kind=option
PASS side_valid: side=SELL
PASS price_floor: price=5.6 >= $1
PASS exit_options_only: kind=option
PASS approved_contract: US.COGT261218C35000 in options_layer
PASS owned_qty: qty=6.0 <= held 6
FAIL exit_reason: reason=None
PASS orders_per_day: 6 + 1 <= 200
RESULT: FAIL (exit_reason)
```

### (f) Same option SELL WITH the 2R reason — expected PASS, got PASS (exit 0)

The only change is `"reason":"profit_protection_2R"`. This demonstrates the gate is a real two-way gate, not a blanket SELL ban (the executor would still have to verify the live 2R + bearish-confirmation condition before invoking it):

```
python scripts/risk_check.py --plan state/approved_plan.json --portfolio submission/fixtures/portfolio_with_call.json --order '{"symbol":"US.COGT261218C35000","side":"SELL","qty":6,"price":5.60,"kind":"option","reason":"profit_protection_2R"}'
```
```
PASS inputs: qty=6.0 price=5.6 kind=option
PASS side_valid: side=SELL
PASS price_floor: price=5.6 >= $1
PASS exit_options_only: kind=option
PASS approved_contract: US.COGT261218C35000 in options_layer
PASS owned_qty: qty=6.0 <= held 6
PASS exit_reason: reason=profit_protection_2R
PASS orders_per_day: 6 + 1 <= 200
RESULT: PASS
```

**Live-session usage:** the same gate was run and PASSed before every real ticket (e.g., the 10:06 batch for the DHT/COGT resting limits: equity $100,140.46, cash $81,027.46, 40% cap $40,056.18; and before the AMTM, FRO and INSM tickets at 10:20–10:22). No hand-computed fallback was needed (`journal/decisions.md` 10:06/10:20/10:22 entries; `evidence/2026-11-27/session_report-2026-11-27.md` §5).

## 4. Drawdown circuit breaker

- **Rule:** if session equity falls **10% from the $100,000 start** (i.e., below $90,000), halt new entries and alert the user; do not panic-sell CORE positions (`agent/config/rules.md`, Portfolio limits).
- **Enforcement:** the gate's `drawdown_breaker` check refuses any new order while `equity_usd < 0.90 × equity_baseline_usd` (baseline read from the plan, $100,000 fallback) — visible in every demo above.
- **Session evidence:** never approached. Equity peak $100,416.91 (10:29 ET); lowest snapshot $99,692.76 at the close; peak-to-trough drawdown **−0.7211%** (`state/equity_snapshots.json`, `state/settlement_local.json`). Note the cloud report's "−0.32%" is close-vs-baseline, a different definition; we report peak-to-trough (`journal/decisions.md` 13:05 entry).

## 5. Kill-switch semantics

Any user "stop"/"halt" message → **cancel all working orders and halt trading immediately** (`agent/config/rules.md`, Execution gate; `state/approved_plan.json` `kill_switch`: "any user stop/halt message cancels working orders and halts trading"). It overrides every schedule and plan instruction. Never triggered on 27 Nov; no halt message was received (`evidence/2026-11-27/session_report-2026-11-27.md` §5). The related human override that *was* exercised: at 10:14 ET the user chose local-only execution after the cloud monitor jam (§8).

## 6. Cash semantics: balance vs hold

Broker `sim_trade_cash_info` returns two different numbers, and conflating them causes phantom buying power:

- **`balance` = free cash** — the only spendable amount.
- **`hold` = cash reserved by working limit orders** — not spendable until the order fills or is cancelled.

Live example at 11:44 ET (`journal/decisions.md`, 11:44 broker-verification entry): total cash $23,620.99, of which **balance (free) $4,438.00** and **hold $19,182.99** (= the resting COGT limit, 556 × $34.50). While that limit rested, a new ~$19.2k slot ticket was impossible without cancelling COGT first — and no plan-valid trigger justified that switch, so none was placed (12:42 entry). At the close, hold = 0 and all $23,620.99 was free (`state/portfolio_local.json`: `cash_held_usd: 0`).

**Gate nuance (honest):** `risk_check.py` checks `cash_usd` from the portfolio file; it does not itself subtract broker `hold`. During the session the executor tracked `cash_available_usd` separately and verified free cash against broker reads before sizing tickets (`journal/decisions.md` 11:44 entry; the post-close prompt fix added explicit "cash balance-vs-hold semantics" to the Executor, `AGENT_DESIGN.md` §4 2026-11-27 post-close entry). The file's `cash_usd` must therefore be kept in sync with broker truth before each gate run.

## 7. Pre-close cancel rule (and how it was actually satisfied)

- **Rule:** no orders after 13:00 ET, and nothing working into the close — standing session rule "cancel all working orders before 13:00" (`agent/config/rules.md`; `journal/decisions.md` 10:06 standing-rules entry).
- **What happened:** the local watcher's timed wakes arrived batched (12-min and 27-min checkpoint lateness, a 52-minute silent gap), so a timer-based 12:50 cancel could not be trusted. Instead the last working order — COGT 3156276, 556 @ 34.50 — was **cancelled deterministically at 12:42:57 ET**, early versus schedule, and the cancel was verified against broker records (status 5, 0 fills). The limit sat 3.4% below the tape (last 35.70) and the day low 35.52 never approached it, so negligible expected value was lost (`journal/decisions.md` 12:42:57 entry; `state/portfolio_local.json` `cancelled_orders`).
- **Result:** zero working orders at the 13:00 close, broker-verified (`evidence/2026-11-27/risk_report-2026-11-27.md` §6). The other cancel, DHT 3156275, happened at the 10:30 substitution checkpoint (run early at 10:22) when slot 4 switched to FRO.

## 8. Never two live tickets per slot; operational failures disclosed

- **One ticket per slot.** A slot holds at most one working order; a backup is placed only after the primary's order is cancelled. Live instances: DHT cancelled before FRO was placed (10:22); at 11:42 the COGT limit was explicitly KEPT as "the single slot-3 ticket (never two live tickets per slot)" rather than stacking a backup alongside it (`journal/decisions.md`). The post-close prompt fix codified "cancel-primary-before-backup" (`AGENT_DESIGN.md` §4, 2026-11-27 post-close entry).
- **Batched watcher wakes (local).** Timed wakes arrived in batches: the 11:30 checkpoint ran at 11:42 (~12 min late), the 12:15 checkpoint at 12:42 (~27 min late), with a 52-minute silent gap from 11:50. No order was missed — FRO filled on its own resting limit and COGT had 0 fills throughout — and the pre-close cancel was taken deterministically instead of on a timer (§7). This was mitigated, not fixed (`journal/decisions.md` 11:42/12:42 entries).
- **Cloud monitor jam.** A cloud monitor turn overran its 600000 ms execution timeout (ran 72+ minutes); later cron runs were rejected with HTTP 409 "Session is currently processing a turn", producing no Slack output. Diagnosis at 10:13 ET showed broker tools and OAuth were working (the cloud Executor had placed the KSS order); the failure was turn overrun. The user chose **local-only execution** at 10:14 ET: the monitor schedule was paused and the jammed session cancelled; the 13:05 settlement schedule was untouched and ran successfully in a fresh session (`journal/decisions.md` 10:13/10:14 and 13:05 entries; `AGENT_DESIGN.md` §4, 2026-11-27 live entry).

## 9. Honest limitations

1. **Position sizing is NOT broker-enforced.** `risk_check.py` is advisory code in our process: the paper broker would accept an oversized order (e.g., the 51%-weight AMTM buy in demo (b)) if the executor chose to send it. Compliance comes from the layered process — approved-list gate, mandatory script PASS, tool policies, human kill-switch — not from a broker-side block. The gate's arithmetic is only as good as the portfolio snapshot it is given.
2. **Cap basis approximation.** The handbook cap is 40% of **initial account assets**; the gate computes 40% of **current equity** from the portfolio file. Below baseline this is stricter; above baseline it is looser than the handbook. No practical exposure this session: the largest name was 19.25% of the $100k baseline at close (`state/settlement_local.json`).
3. **Freshness dependency.** The gate reads files, not the broker. The executor must sync positions/cash/orders from broker records before each run (the D2 verification rule); a stale snapshot could pass an order that current cash or holdings would refuse.
4. **Scope gaps.** The gate does not enforce the plan's 5-position target (only ≤100), the ~20% target weight (INFO only), market cap ≥ $500M, the ≤1,000-contracts option limit, or option limit prices (INFO only). These were handled by plan design and executor discipline.
5. **The options path was never tested live.** Both call satellites were gated on stock fills that never happened ($0 premium paid). Demos (e)/(f) above are synthetic-fixture evidence for the SELL branch; the 2R market-condition check itself has no live exercised example (`submission/strategy.md` §9, §13).
6. **Label drift.** `agent/config/rules.md` and `AGENT_DESIGN.md` §1 still label ">=3 holdings" as a rule; the handbook audit shows it is a suggested practice (the plan satisfies both readings). The correction is documented as pending in `agent/research/rules-audit-2026-11-26.md` §4/§6; the live journal uses the correct "practice" wording.
7. **Single-session statistics.** Expectancy (−$75.82/position) and the Sharpe estimate (per-interval −0.2512, annualized ≈ −19.7) come from 4 fills and 12 irregularly spaced equity snapshots. The Sharpe is a single-session estimate with wide error bars, not statistically meaningful (`state/settlement_local.json` `sharpe_note`; `submission/strategy.md` §11).

## 10. Settlement reconciliation (risk-relevant numbers)

- **Settlement basis:** the 13:00:13 ET local broker read — equity **$99,692.76 (−0.307%)**, cash $23,620.99 (hold 0), invested $76,071.77, 4 holdings (`state/portfolio_local.json`, `state/settlement_local.json`, `journal/decisions.md` 13:00 entry).
- **Cloud variants:** a ~13:05 ET cloud read gave $99,675.51 (−0.324%) and a ~13:07 read $99,658.79. The $17.25 gap to the 13:05 print is fully explained by post-close sim mark drift on KSS (690 × $0.025; 27.795 → 27.77). Both are broker truth at their own timestamps; we submit the close-time read (`journal/decisions.md` 13:05 entry; `evidence/2026-11-27/risk_report-2026-11-27.md` §5). The cloud report's claim that local marks were "11:41 intraday quotes" is contradicted by the journal (marks came from `sim_trade_position_list` at 13:00:13); the stale wording survives in `state/portfolio_local.json`'s `provenance` field and is flagged here rather than silently edited.
- **Fees residual:** cost basis $76,375.05 + cash $23,620.99 = $99,996.04, i.e., −$3.96 vs baseline before marks — derived arithmetic consistent with simulated fees, not broker-labelled (`evidence/2026-11-27/risk_report-2026-11-27.md` §3). This is why the journal's per-position mark sum (−$303.28) differs from the equity change (−$307.24).
- **Expectancy:** 75% win rate, avg win +$93.91, avg loss −$585.00 → **−$75.82 per position**; the single loser (AMTM) was 6.6x the average winner (`state/settlement_local.json`).
- **Drawdown:** peak-to-trough **−0.7211%** (peak $100,416.91 at 10:29 ET); the −10% breaker was never approached (§4).

## 11. Evidence index

| Claim area | Files |
|---|---|
| Hard rules, kill-switch, execution gate, options rules | `agent/config/rules.md` |
| Hard rules vs suggested practices | `agent/research/rules-audit-2026-11-26.md` |
| Gate code (checks, exit codes) | `scripts/risk_check.py` |
| Approved plan (universe, contracts, checkpoints, kill-switch) | `state/approved_plan.json` |
| Architecture, tool policies, wiring, decision log | `AGENT_DESIGN.md` |
| Live gate runs, cancels, cash balance-vs-hold, late wakes | `journal/decisions.md` |
| Close-state portfolio (unmodified) | `state/portfolio_local.json` |
| Equity snapshots / settlement metrics | `state/equity_snapshots.json`, `state/settlement_local.json`, `scripts/settlement_metrics_2026_11_27.py` |
| Broker-verified settlement audit + order records | `evidence/2026-11-27/risk_report-2026-11-27.md` |
| Cloud session report (variant marks/metrics) | `evidence/2026-11-27/session_report-2026-11-27.md` |
| Demo fixtures (synthetic, test-only) | `submission/fixtures/portfolio_cash_rich.json`, `submission/fixtures/portfolio_with_call.json` |
| Strategy rationale and outcomes | `submission/strategy.md` |