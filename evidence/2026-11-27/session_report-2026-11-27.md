# Session Report — Settlement
## Moomoo x Qoder AI Trading Agent Challenge — paper account 5830011

**Session:** Friday 27 November 2026, 09:30–13:00 ET (Thanksgiving Friday, early close)
**Settlement:** regular-session closing prices at 13:00 ET
**Report type:** READ-ONLY settlement. No orders placed, modified or cancelled after 13:00 ET.
**Broker truth:** `sim_trade_position_list`, `sim_trade_cash_info`, `sim_trade_history_order_list`
(acc 5830011, market 100, US) — all `ret_code: 0 success`, verified by Risk+Position at settlement.
**Baseline:** $100,000.00 equity at session start.

---

## 1. Headline result

| Metric | Value |
|---|---|
| Final equity (broker) | **$99,675.51** |
| Total P&L vs $100k | **−$324.49 (−0.32449%)** |
| Cash | $23,620.99 (all free, none held) |
| Position market value | $76,054.52 |
| Holdings at 13:00 ET close | **4** (requirement: ≥3) — **MET** |
| CORE holdings | **3** (KSS, AMTM, FRO) — **MET** |
| Day high equity | $100,416.91 (10:29 ET, +0.42%) |
| Close vs day high | −0.74% |
| Max drawdown vs baseline | −0.32% (breaker −10% never approached) |
| Orders executed | 6 submitted → 4 filled, 2 cancelled, 0 working at close |
| Options premium paid | $0.00 (no option position opened) |

Decomposition of the −$324.49: cost basis $76,375.05 + cash $23,620.99 = $99,996.04
(−$3.96 vs baseline, fees/rounding; broker `realized_profit` is null so this is derived),
plus −$320.53 of unrealized marks = **−$324.49**.

---

## 2. Positions at settlement (broker closing marks)

| Symbol | Role | Qty | Avg cost | Close | Cost basis | Market value | P&L $ | P&L % | Weight |
|---|---|---|---|---|---|---|---|---|---|
| KSS | CORE (slot 1, ANF→KSS) | 690 | 27.495 | 27.77 | 18,971.55 | 19,161.30 | **+189.75** | +1.000% | 19.2% |
| AMTM | CORE (slot 2) | 750 | 25.49 | 24.71 | 19,117.50 | 18,532.50 | **−585.00** | −3.060% | 18.6% |
| FRO | CORE (slot 4, DHT→FRO) | 404 | 47.50 | 47.66 | 19,190.00 | 19,254.64 | **+64.64** | +0.337% | 19.3% |
| INSM | BALLAST (slot 5 backup) | 112 | 170.50 | 170.59 | 19,096.00 | 19,106.08 | **+10.08** | +0.053% | 19.2% |
| **Total** | **4 holdings** | | | | **76,375.05** | **76,054.52** | **−320.53** | **−0.420%** | **76.3%** |

Per-position arithmetic: qty × (close − avg cost).
- KSS: 690 × 0.275 = +189.75
- AMTM: 750 × (−0.78) = −585.00
- FRO: 404 × 0.16 = +64.64
- INSM: 112 × 0.09 = +10.08

Largest single-name exposure: KSS $18,971.55 cost = **19.0%** of initial equity, well inside the
40% per-ticker cap. No margin, no shorting, no options premium at risk.

---

## 3. Fills — all 4 confirmed against broker order records

| # | Time ET | Symbol | Side | Qty | Limit | Fill price | Cost | Order ID | Status |
|---|---|---|---|---|---|---|---|---|---|
| 1 | ~09:57 | US.KSS | BUY | 690 | 27.60 | 27.495 | 18,971.55 | 3156247 | FILLED |
| 2 | 10:20:57 | US.AMTM | BUY | 750 | 25.60 | 25.490 | 19,117.50 | 3156302 | FILLED |
| 3 | 11:41:03 | US.FRO | BUY | 404 | 47.50 | 47.500 | 19,190.00 | 3156305 | FILLED |
| 4 | 10:51 | US.INSM | BUY | 112 | 170.50 | 170.500 | 19,096.00 | 3156306 | FILLED |

Every fill printed at or better than its limit. No partials. No fill slippage beyond plan levels.

### Cancelled — 0 fills on both
| Symbol | Order ID | Reason |
|---|---|---|
| US.DHT | 3156275 | 10:30 substitution checkpoint → slot 4 switched to FRO (never DHT + FRO together) |
| US.COGT | 3156276 | Pre-close cancel at 12:42:57 ET; limit 34.50 was 3.4% below tape (last 35.70, day low 35.52) — never approached |

`working_orders` at close: **none** (verified). All 6 tickets terminal. 6 orders vs the 200-executed-order cap.

---

## 4. Substitution checkpoints — what the policy actually did

Plan slots were 5 with a rank-ordered substitution policy at 10:30 / 11:30 / 12:15 ET.

| Slot | Primary | Outcome | Final holder |
|---|---|---|---|
| 1 | ANF | Open 174.42 (−1.43%) → flat-to-up ORB path disabled; pullback 168–171 far below tape (~183.8). KSS backup #1 substituted early (authorized order sheet) at ORB reclaim 27.30, within the 27.80 chase cap | **KSS** FILLED |
| 2 | AMTM | Strength-only condition PASSED all three legs at 10:20 — ORB break of live 25.49 (bar high 25.54), 10:17 volume 11,865 sh (~5x median), last 25.55 ≥ 24.86, 24h news clean | **AMTM** FILLED |
| 3 | COGT | Resting limit 34.50 held all session; day low 35.52 never touched it. ABBV backup refused (open 292.32 < 293.00 floor). VRDN refused on flow divergence; KYMR refused on net outflow (−$3.85M); RBLX pullback not met | **CASH** (0 filled) |
| 4 | DHT | Resting 897 @ 21.40 unfilled → 10:30 checkpoint cancelled and substituted to FRO 404 @ 47.50 (pullback zone 46.90–47.50 top) | **FRO** FILLED |
| 5 | AXON | SKIP per plan (open 355.00 = +3.48%, rule: skip if opens ≥+3%). INSM ballast deployed at 170.50, no signal required per ladder | **INSM** FILLED |

Checkpoint log: 10:30 ran early and cleanly (DHT→FRO, INSM deployed). 11:30 ran ~12 min late
(batched watcher wakes) — no order missed, FRO filled on its own resting limit. 12:15 ran ~27 min
late; slot 3 remained empty and no plan-valid trigger existed, so no order was forced.
≥3 holdings were satisfied at 10:51 ET, over two hours before close.

### Options layer — 2 approved satellites, 0 executed
| Contract | Approved | Outcome |
|---|---|---|
| US.ANF261218C175000 (2 @ 8.85) | gated on ANF stock fill | SKIPPED — ANF stock never entered; mark ~14.15 also ~60% above the 8.85 limit and past the $1,860 cap |
| US.COGT261218C35000 (6 @ 2.80) | gated on COGT stock fill | SKIPPED — COGT stock never filled; mark ~2.70 was inside the limit but the gate never opened |

Result: **$0 premium paid**, $0 of the $3,720 options budget deployed. No 2R sell-to-close event arose.

---

## 5. Risk management — what was enforced

- **Deterministic gate:** `risk_check.py` was run and PASSed before every ticket; no hand-computed fallback was needed.
- **Pre-trade checks:** equity $100,140.46, cash $81,027.46, 40% cap $40,056.18 at the 10:06 batch.
- **Concentration:** all four names landed at 18.6–19.3% cost weight — near the 20% target, roughly half the 40% cap. No sector double-up (shipping: DHT vs FRO resolved to FRO only).
- **CORE discipline:** no stock exits at any point. AMTM was −3.06% at the close and was *held*, per the CORE rule (no tight stops).
- **Kill-switch:** never triggered; no halt message received.
- **Late data handling:** two monitor checkpoints arrived late (12 and 27 min) because of batched watcher delivery. This was logged each time and mitigated by cancelling the last working ticket at 12:42:57 ET, satisfying the "nothing working into the close" rule deterministically rather than on a timer.

---

## 6. Risk-adjusted metrics (submission evidence)

### Expectancy per trade — over the 4 confirmed fills
| Component | Value |
|---|---|
| Win rate | 3 / 4 = **75.0%** |
| Average win | (189.75 + 64.64 + 10.08) / 3 = **$88.16** |
| Loss rate | 1 / 4 = 25.0% |
| Average loss | **−$585.00** |
| **Expectancy** | (0.75 × 88.16) − (0.25 × 585.00) = 66.12 − 146.25 = **−$80.13 per trade** |

Read this honestly: the hit rate was good (3 of 4) but the single loser (AMTM, −$585) was ~6.6x
the average winner, so expectancy is negative. The distribution is not the problem — the loss
size is. An AMTM-sized loss needs roughly 3 average winners to offset it.

### Sharpe estimate — from 15-min equity snapshots (ESTIMATE, single session)
11 snapshot returns across 12 observations (10:04 → 13:00 ET), close mark corrected to the
broker settlement print of $99,675.51.

| Component | Value |
|---|---|
| Mean snapshot return | −0.0422% per bar |
| Std dev of returns | 0.1617% per bar |
| Per-bar Sharpe | −0.26 |
| Annualised (14 bars/day × 252 days) | **≈ −15.5** |

Label: **estimate only.** One session, 11 observations, and the snapshot spacing is irregular
(8 to 52 minutes, because of batched watcher wakes) rather than a true 15-minute grid. Do not
treat this as a statistically meaningful Sharpe; it is directionally "slightly negative, low
volatility" — realised vol was ~0.16% per bar, i.e. the book moved very little either way.

---

## 7. What worked / what failed

**Worked**
1. **Substitution policy.** It did exactly its job: 2 of 5 slots (slots 1 and 4) would have been empty on primary entries alone, and both were filled by backups (KSS, FRO) that finished green. KSS was the best name in the book (+1.00%).
2. **Conditional AMTM entry gate.** The strength-only rule let AMTM in on a genuine ORB break with 5x volume rather than on a passive dip. It was still the loser, but the entry was per plan, not a rule breach.
3. **Refusing flow-divergent backups.** VRDN (+3.4% price, −$2.66M net flow) and KYMR (−$3.85M) were both declined at 11:30/12:15. Both would have been momentum chases into distribution; avoiding them protected capital.
4. **Risk gates and pre-close hygiene.** Six terminal orders, zero working at close, no options premium at risk, max name 19.3%, breaker untouched.
5. **≥3 holdings satisfied early** — 10:51 ET, not scrambling at 12:50.

**Failed / weak**
1. **Slot 3 never filled.** A single resting limit at 34.50 sat 3.4% below tape all session while the name traded 35.5–36.4. The pullback-zone entry was simply too far from where COGT actually traded — a limit nearer mid (or an ORB entry, which the plan authorised once XBI was green) would likely have filled. Cost: one fewer position, ~19k of cash idle, and the COGT option satellite auto-skipped with it.
2. **AMTM was the wrong core.** Pre-trade risk review had already flagged it as the weakest (flat +0.24% vs peers +1.8–9.3%, 5-day net outflows −$10.7M). It broke out, filled, and gave back −3.06% — the entire session loss.
3. **Monitor cadence reliability.** Batched watcher wakes produced 12- and 27-minute gaps plus a 52-minute silent stretch. No order was lost, but this is the single largest operational risk exposed today; it was mitigated by manual/deterministic cancels rather than fixed.
4. **Options layer unused end-to-end.** Both satellites were gated behind stock fills and neither stock filled, so 3.7% of planned risk capacity went unexercised. Correct per plan, but it means the hybrid design was never actually tested live.

**Net:** a −0.32% session. Defensive posture held (3 CORE + 1 ballast, 4 holdings, no premium burn),
but the P&L shortfall came from one oversized loser (AMTM) and one entry level that was never
reachable (COGT).

---

## 8. File reconciliation note (for the record)

`portfolio-2026-11-27.json` shows KSS last 27.795 and equity 99,692.76 — those marks were
captured from 11:41–11:42 ET intraday quotes, not the settlement print. Broker close is
**KSS 27.77 / equity $99,675.51**. Delta −$17.25. All other quantities, average prices, marks,
cash and order records match broker truth exactly. **This report uses broker settlement numbers.**
The portfolio file is owned by Executor and was not modified by the coordinator.

---

*Sources: broker position/cash/order records (acc 5830011) via Risk+Position settlement audit
(`risk_report.md`); `decisions-2026-11-27.md`; `portfolio-2026-11-27.json`;
`equity-snapshots-2026-11-27.json`; `approved_plan.json`.*
