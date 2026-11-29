# Trade fills & results — Fri 27 Nov 2026 session (paper 5830011)

Settlement = regular-session closing prices, 13:00 ET (Thanksgiving early close).
Primary mark basis: broker `sim_trade_position_list` + `sim_trade_cash_info` read at
**13:00:13 ET**, the closest read to the regular close. All times ET.

## 1. Order log vs broker records (cross-check)

Source: `sim_trade_history_order_list` (acc 5830011, market 100), pulled 28 Nov.
`create_time` / `update_time` are microsecond epoch; status 4 = filled, 5 = cancelled.

| Order id | Symbol | Side | Qty | Limit | Submitted | Broker update | Status | Avg fill |
|---|---|---|---|---|---|---|---|---|
| 3156247 | KSS | BUY | 690 | 27.60 | 09:57:58 | 09:58:03 | FILLED | 27.495 |
| 3156275 | DHT | BUY | 897 | 21.40 | 10:06:16 | 10:21:43 | CANCELLED (0 fills) | — |
| 3156276 | COGT | BUY | 556 | 34.50 | 10:06:17 | 12:42:57 | CANCELLED (0 fills) | — |
| 3156302 | AMTM | BUY | 750 | 25.60 | 10:20:57 | 10:21:00 | FILLED | 25.49 |
| 3156305 | FRO | BUY | 404 | 47.50 | 10:21:49 | 11:41:03 | FILLED | 47.50 |
| 3156306 | INSM | BUY | 112 | 170.50 | 10:21:50 | 10:51:03 | FILLED | 170.50 |

6 orders submitted (daily cap 200), 4 filled, 2 cancelled, **0 working at the close**.
Every fill in `state/portfolio_local.json` matches a broker record above; no fill was
recorded from an order id alone.

## 2. Per-position P&L at settlement marks

| Symbol | Role / slot | Qty | Avg fill | Close mark | P&L USD | Weight of equity |
|---|---|---|---|---|---|---|
| KSS | CORE, slot 1 (ANF→KSS) | 690 | 27.495 | 27.795 | +207.00 | 19.2% |
| AMTM | CORE, slot 2 | 750 | 25.49 | 24.71 | −585.00 | 18.6% |
| INSM | ballast, slot 5 (AXON→INSM) | 112 | 170.50 | 170.59 | +10.08 | 19.2% |
| FRO | CORE, slot 4 (DHT→FRO) | 404 | 47.50 | 47.66 | +64.64 | 19.3% |
| COGT | CORE, slot 3 | 0 | — | — | 0 (limit cancelled pre-close) | 0% |

Invested $76,071.77 · cash $23,620.99 · equity **$99,692.76**.
Largest name 19.25% of the $100,000 baseline (hard cap 40%). 4 holdings (≥3 practice met).

## 3. Headline results

| Metric | Value | Basis |
|---|---|---|
| Total return | −0.3072% | equity 99,692.76 vs 100,000 |
| Session P&L | −$307.24 | same |
| Max drawdown (peak-to-trough) | −0.7211% | peak 100,416.91 (10:29) → trough 99,692.76 |
| Win rate (positions at close) | 75% (3 of 4) | mark-to-settlement |
| Avg win / avg loss | +$93.91 / −$585.00 | per position |
| Expectancy per position | −$75.82 | (0.75×93.91) − (0.25×585) |
| Sharpe estimate (annualised) | −19.69 | 12 snapshots, avg 16-min interval, rf=0 |
| Options premium spent | $0 | entry gates never satisfied |

**Estimate labels.** One session cannot establish skill. The Sharpe figure annualises
16-minute snapshot returns (×√(252×390/16)); error bars are wide and it is reported as
an estimate, not a performance claim. Expectancy uses settlement marks on open
positions (the challenge closes the book at the close), not realised round-trips.

## 4. Mark reconciliation (both prints disclosed)

| Print | Read time | Equity | Note |
|---|---|---|---|
| Local (primary) | 13:00:13 ET | 99,692.76 | closest read to the regular close |
| Cloud settlement | ~13:05 ET | 99,675.51 | KSS marked 27.77 vs 27.795 |
| Cloud drift check | ~13:07 ET | 99,658.79 | confirms sim marks keep drifting post-close |

Delta local↔cloud = $17.25 = 690 × $0.025 (KSS). The cloud report's expectancy variant
on its drifted marks is −$80.13; the local −$75.82 is primary. Drawdown definitions also
differ: cloud close-vs-baseline −0.32% vs local peak-to-trough −0.72%; both are labelled.

## 5. Where the raw data lives

- `state/settlement/portfolio-2026-11-27.json` — positions, cash, order/fill log
- `state/settlement/equity-snapshots-2026-11-27.json` — 12 snapshots (Sharpe input)
- `state/settlement/settlement-2026-11-27.json` — computed metrics
- `state/settlement/risk_report-2026-11-27.md` — broker-verified settlement audit
- `state/settlement/session_report-2026-11-27.md` — cloud settlement session report
- `state/settlement/decisions-merged.md` — local log + cloud log + post-close entries
- `scripts/settlement_metrics_2026_11_27.py` — reproducible metric computation