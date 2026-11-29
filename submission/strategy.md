# Trade Strategy — Moomoo x Qoder AI Trading Agent Challenge

**Session:** Friday 27 November 2026, 09:30–13:00 ET (Thanksgiving Friday early close).
**Account:** paper 5830011 only (US, market_id 100). **Baseline:** $100,000.
**Result at the 13:00 ET regular close:** equity $99,692.76 = **−0.307%** vs baseline; 4 holdings; $0 options premium; zero working orders (`state/settlement_local.json`, `journal/decisions.md` 13:00 entry).

This document explains what we traded, why, how entries were timed, how capital was redeployed when signals failed, and what we would change. Every claim cites a repo-relative file. Companion document: `submission/risk-evidence.md` (risk design and gate demonstrations). Settlement artifacts: `evidence/2026-11-27/session_report-2026-11-27.md` and `evidence/2026-11-27/risk_report-2026-11-27.md`.

---

## 1. The strategy in one paragraph

A single-session, hold-to-settlement swing book: five sector-diversified slots of ~20% each, entered on the day via opening-range breakout (ORB) or first-pullback limit orders, with a rank-ordered backup ladder so capital still deploys when a primary signal never fires. Core positions are held to the 13:00 ET close with no tight intraday stops — risk is controlled by selection and sizing, not by stops. Two small long-call option satellites were approved but gated behind their underlying stock fills; neither stock filled, so $0 premium was paid. The design rationale and user approvals are recorded in `AGENT_DESIGN.md` §4 (decision log) and persisted in `state/approved_plan.json`.

## 2. Market context that shaped the book

From `agent/research/candidates-2026-11-26.md` §1 (data as of Wed 25 Nov close, sources cited there):

- Tue 24 Nov: Nasdaq 100 −1.99%, semis −7.26%; Dow +0.85%. Biotech +6.56% was the strongest sector. Wed 25 Nov: further weakness on hot PCE inflation and new 20% tariff headlines.
- VIX 26.36, S&P 5.37% below its 50-day MA, index dispersion at a 60-session high → a stock-picking regime, not a beta regime.
- Brent $91.40 with a geopolitical premium; Fed meeting 9 Dec falls **after** the challenge window (no FOMC risk inside the holding window).
- Friday is a thin half-day: lower volume, wider spreads, possible afternoon fade.

Consequences for the book: avoid AI/semis and high-multiple tech beta; favor post-earnings drift, FDA-approval momentum, defense, energy shipping, and Black Friday retail; use limit orders sized for thin tape; enter early (ORB or first pullback) and hold to the close.

## 3. Portfolio construction and sizing

- **5 slots × ~20% target weight** (`state/approved_plan.json`: `max_positions: 5`, `target_weight_per_slot: 0.20`). Hard cap 40% per ticker; every actual fill landed at 18.6–19.3% of baseline (`evidence/2026-11-27/session_report-2026-11-27.md` §2). Largest name at close: 19.25% of the $100k baseline (`state/settlement_local.json`).
- **4 CORE + 1 SATELLITE** roles. CORE = no tight stops, held to the 13:00 ET close; risk controlled by sizing + selection (`agent/config/rules.md`, Portfolio limits). The satellite (AXON) was allowed a tighter leash but was skipped at the open per its own rule.
- **Sector diversification:** apparel retail (ANF/KSS), defense/gov services (AMTM/LDOS), biotech/healthcare (COGT/ABBV/INSM), energy shipping (DHT/FRO), public-safety tech (AXON). Zero semiconductor/AI exposure — the epicenter of the rout (`agent/research/candidates-2026-11-26.md` §3).
- **Why equal weight and not Kelly:** Kelly/conviction-tilt sizing was explicitly rejected by the user on 26 Nov (`AGENT_DESIGN.md` §4, 2026-11-26 entry). Reasoning: with exactly one 3.5-hour session left, Kelly's growth-optimal tilt adds concentration risk against edge estimates that are far too noisy to trust (our own expectancy turned out negative — see §10). Equal ~20% weights keep any single name's damage bounded at roughly half the 40% cap. The event deck's Kelly mention (slide 34) was treated as education, not instruction; the expectancy formula (slide 33) was adopted as a reporting metric instead (`agent/research/event-slides-notes.md` §C).
- **Risk budget per trade:** 1–3% of equity ($1k–$3k on $100k), a self-imposed design limit, not a competition rule (`agent/config/rules.md`; `agent/research/rules-audit-2026-11-26.md` §5).

## 4. Thesis per slot

Primary theses and evidence: `agent/research/candidates-2026-11-26.md` §2. Verified backups: `agent/research/backups-2026-11-26.md` §4. All levels below were pre-plans from Wed 25 Nov data, to be re-anchored live (§5).

### Slot 1 — ANF (Abercrombie & Fitch), CORE; backup #1 KSS, #2 RBLX
- **Edge:** Q3 blowout reported Tue 24 Nov (EPS $3.82 vs $3.08 est, FY guide raised), +19.7% earnings gap held and extended Wed; the cleanest institutional flow in the set (+$12.62M net on earnings day, main-force +$6.53M); Black Friday — the biggest US retail traffic day — falls inside the holding window. PE ~16.6.
- **Entry plan:** first pullback into $168–171 preferred; ORB over the live first-15-min high only if the open is flat-to-up; skip if it gaps >4%.
- **Invalidation:** new 20% tariff headlines hit apparel importers directly — the main reason to prefer a pullback over chasing. A gap-down open disables the ORB path (this is what happened live, §10).
- **Backup KSS edge:** fresh Tue 24 Nov Q3 beat (adj EPS $1.76 vs $0.10 y/y) with guidance raised, gap fully held Wed, main-force +$2.58M on the gap day. Honest caveat recorded pre-trade: price ~22% above the $21.73 mean analyst target with a negative ratings cluster — this is a momentum/squeeze trade, not a value endorsement (`backups-2026-11-26.md` §4.1). GAP was researched and **rejected** (stale catalyst, downgrade cluster) and was never substitutable.

### Slot 2 — AMTM (Amentum), CORE; backup #1 LDOS, #2 HII
- **Edge:** +20.1% earnings gap Tue 24 Nov held Wed; four PT raises (UBS, Morgan Stanley, RBC, Truist); defense/gov-services is a defensive rotation beneficiary while chips correct.
- **Honest pre-trade caveat:** the weakest core on review — flat Wed close (+0.24%) vs peers +1.8…+9.3%, and 5-day persistent net outflows (−$10.7M latest bar) (`agent/research/candidates-refresh-2026-11-26.md`; `state/approved_plan.json` slot 2 `entry_condition.approval`). This triggered the conditional strength-only gate (§6).
- **Entry plan (as amended):** strength-only ORB; the passive pullback zone $24.40–24.80 was **disabled** for AMTM only, because a dip below the Wed close is exactly the distribution case we were refusing.
- **Invalidation:** opens below $23.80 → gap failing, stand aside; fresh negative catalyst in the last 24h → skip; ORB never fires → skip AMTM for the session and follow backups (LDOS) at the checkpoints.
- **Backup LDOS edge:** PE ~11.8, JPM PT $142→$146, $40.8M Marine Corps contract; no Friday ex-dividend. HII was a reluctant #2: ex-dividend Fri 27 Nov $1.41 = a mechanical ~0.47% price drop on the exact scoring day (`backups-2026-11-26.md` §3.2, §4.2).

### Slot 3 — COGT (Cogent Biosciences), CORE; backup #1 ABBV, #2 VRDN (conditional)
- **Edge:** FDA approved EKITNA (bezuclastinib) for advanced GIST on 24 Nov — first new therapy in 20+ years; two-day momentum (+17.4% then +6.85% per the original candidate file) in the tape's strongest sector (biotech +6.56% Tue).
- **Entry plan:** first pullback to $33.50–34.50 preferred; ORB over $35.80–36.00 only if the biotech sector is green at the open.
- **Invalidation:** biotech binary-event volatility — approval pops can retrace 30–50% in days; size stays at 20%, not more. Flow caveat recorded pre-trade: Tue net outflow −$6.94M against the rally (absorption, but mixed).
- **Backup ABBV edge:** fresh RINVOQ vitiligo FDA approval 23 Nov, institution-confirmed inflows (+$27.9M Tue), mega-cap liquidity ballast-plus; explicit skip floor: open below $293.00. **VRDN conditional:** stale-ish 19 Nov catalyst and negative Tue flow (−$3.36M despite +11.95%) → live tape/flow confirmation required before any use (`backups-2026-11-26.md` §3.1, §4.3).

### Slot 4 — DHT (DHT Holdings), CORE; backup #1 FRO, #2 EXE (conditional)
- **Edge:** steady grind up (+7% over 5 sessions, no parabolic gap = lowest retrace risk in the set); Brent $91.40 geopolitical premium supports tanker rates; PE ~16.4 dividend-paying tanker owner. Slow trend names survive thin half-days better than momentum spikes.
- **Entry plan:** pullback $21.10–21.40; ORB over $21.75 only if Brent is firm premarket; patient limits, do not chase a thin book.
- **Invalidation:** any overnight de-escalation headline deflates the oil premium. Low beta also means opportunity cost (it may simply not move by 13:00).
- **Backup FRO edge:** Pareto Hold→Buy upgrade with PT $51.20 (23 Nov), Tue flow +$11.98M reversal confirming; skip if opens below $46.30 or crude reverses >2% at the open; **never hold DHT and FRO together** (no double shipping beyond plan weight). EXE was screener-verified only and required live catalyst/flow confirmation; STNG rejected (thin) (`backups-2026-11-26.md` §3.3, §4.4).

### Slot 5 — AXON (Axon), SATELLITE; backups INSM → RBLX → KYMR
- **Edge:** TD Cowen initiated Buy with $650 PT on 25 Nov; $1.2B ~90%-cash Skydio acquisition (no stock-correlation overhang); non-cyclical public-safety budgets.
- **Entry plan:** pullback $325–332 **only**; no ORB chase after +16.5% in 3 sessions; **skip if it opens +3% or more**.
- **Invalidation:** PE ~225 in a hot-PCE / 4.90%-10y / VIX-26 tape — high-multiple names are the first sold on any risk-off headline.
- **Ballast INSM edge:** Sanofi acquiring INSM for $175.00 cash (~$41B, announced 24 Nov), every covering analyst PT pinned to $175; Wed close $170.35 → ~2.7% gross arb spread, capped upside, $3.7B turnover. Deal-break headline = drop it. Used as the no-signal-required ballast at the 12:15 checkpoint and as slot-5 backup #1 (`candidates-2026-11-26.md` §2 #6; `backups-2026-11-26.md` §5, re-verified via three independent web sources).

**Data note (transparency):** the original candidate file (`candidates-2026-11-26.md`) was written Thanksgiving morning from the first Wed-close data pull (e.g., AMTM $25.09 +1.17%, COGT $35.27 +6.85%). The post-close refresh (`agent/research/candidates-refresh-2026-11-26.md`, run via the Wed post-close schedule) revised these to AMTM $24.86 +0.24% and COGT $36.08 +9.30%. The approved plan and its AMTM gate use the **refreshed** figures (`state/approved_plan.json` slot 2: `last >= 24.86`). Where the two files differ, the refresh and the approved plan govern.

## 5. Entry timing mechanics

All mechanics below are from `state/approved_plan.json` (slots, `substitution_policy.constraints`) and were executed as logged in `journal/decisions.md`.

1. **Opening-range breakout (ORB), re-anchored LIVE.** Pre-plan breakout levels were estimates from Wed data. At 09:30 ET the executor rebuilt the first-15-min range from live 1-min klines and superseded the pre-plan levels: live ORB highs AMTM 25.49, COGT 36.39, DHT 22.16 (`journal/decisions.md`, 09:30 entry). An ORB entry requires a break of that live high **with volume confirmation** (e.g., AMTM's 10:17 bar printed 11,865 shares, ~5x the prior median).
2. **First pullback into a listed zone.** The alternative entry is a resting limit at the top of a pre-defined pullback zone (e.g., DHT $21.10–21.40, COGT $33.50–34.50, FRO $46.90–47.50). Limits were used because the half-day book is thin; every fill printed at or better than its limit (`evidence/2026-11-27/session_report-2026-11-27.md` §3).
3. **Chase caps.** ORB entries carry a hard maximum chase price so a breakout cannot be bought into a spike: KSS cap $27.80, LDOS cap $132.50 (the user's order sheet tightened this to $130.00 and the tighter cap was used), ABBV cap $305, FRO cap $48.60 (`state/approved_plan.json` backups; `journal/decisions.md` 10:05 entry).
4. **Skip rules (refusals are first-class decisions).** ANF: ORB path only on a flat-to-up open, skip gap >4%. AXON: skip if open ≥ +3%. KSS: skip if opens below $25.30 or the retail tape is down >2% at the open. ABBV: skip if opens below $293.00. FRO: skip if opens below $46.30 or crude reverses >2%. AMTM: stand aside if opens below $23.80. VRDN: skip if opens below $34.75 or flow stays negative. RBLX: skip if Nasdaq futures red >1% at the open.
5. **Sector gates at the open.** COGT's ORB path required biotech green: XBI +0.73% at the open → authorized. DHT's ORB path required Brent firm: BNO premarket +0.59% → authorized (`journal/decisions.md`, 10:06 entry).
6. **Premarket re-check ~09:00 ET** for tariff headlines (ANF), oil (DHT), biotech tone (COGT), and halts/news on all names (`state/approved_plan.json`, `substitution_policy.constraints`).
7. **One ticket per slot, never two live tickets** — a backup is only placed after the primary's working order is cancelled (§7 and `submission/risk-evidence.md` §9).

## 6. The AMTM conditional strength-only gate

**Why it was added.** On the 26 Nov risk-min review, AMTM was the weakest core: flat Wed close (+0.24%) while peers rose +1.8…+9.3%, and 5-day persistent net outflows (−$10.7M latest bar) — profit-taking into the gap (`agent/research/candidates-refresh-2026-11-26.md`; `AGENT_DESIGN.md` §4, "OPTION 1 APPROVED" entry). The user approved "option 1": keep AMTM on the list but make its entry **conditional on demonstrated strength**, and disable its passive pullback entry entirely — a dip below the Wed close is the distribution case being refused, not a discount to buy.

**The gate (three legs, all required)** — `state/approved_plan.json` slot 2 `entry_condition`, checked by the Executor at the entry trigger with a live quote plus a last-24h news sweep:
1. ORB break of the **live** first-15-min high with volume;
2. last price ≥ $24.86 (Wed close);
3. no fresh negative catalyst in the last 24h (fraud / litigation / halt / guidance cut / downgrade cluster).

Fail any leg → skip AMTM for the session; slot 2 falls to LDOS via the substitution checkpoints, else cash.

**What happened live.** At 10:05 the condition was not met (last 25.02 < ORB 25.49). At 10:13 the live 25.49 level broke (bar high 25.54); the 10:17 bar confirmed ~5x volume; last 25.55 ≥ 24.86; the 24h news sweep was clean (newest item ~29h old: UBS hold, PT 23→26). All three legs passed; risk gate PASS; BUY 750 @ limit 25.60 filled 750 @ 25.49 at 10:20:57 ET (order 3156302). LDOS stood down (`journal/decisions.md`, 10:05 and 10:20 entries).

**Honest outcome:** the gate worked as designed — it admitted AMTM only on a genuine volume-backed breakout, not on a passive dip — and AMTM still became the session's only loser (−$585.00, −3.06% at the close). A strength filter improves entry quality; it cannot guarantee the thesis. See §12.

## 7. Substitution ladder and checkpoints

**Purpose (user condition, 26 Nov):** maximise capital deployment if primary entry signals never fire, without forcing rejected names (`state/approved_plan.json`, `substitution_policy.purpose`).

**Rank-ordered ladder** (`state/approved_plan.json` slots/backups; `agent/research/backups-2026-11-26.md` §6):

| Slot | Primary | Backup #1 | Backup #2 / alternate | 12:15 ballast |
|---|---|---|---|---|
| 1 | ANF | KSS | RBLX (GAP permanently rejected) | INSM |
| 2 | AMTM | LDOS | HII (ex-div Friday headwind priced in) | INSM |
| 3 | COGT | ABBV | VRDN (only with live flow/tape confirmation) | INSM |
| 4 | DHT | FRO | EXE (only after live catalyst/flow verification) | INSM |
| 5 | AXON | INSM | RBLX → KYMR | — |

**Checkpoints (ET):**
- **By 10:30** — slot unfilled → attempt its sector-matched backup #1, same ~20% size, same risk checks.
- **By 11:30** — still unfilled → backup #2 or an alternate-ladder name whose own entry trigger is met.
- **By 12:15** — any empty slot → deploy INSM ballast at a limit near mid (no signal required) unless deal-break news; else hold cash. If fewer than 3 slots are filled, prioritize INSM + the strongest verified backups (KSS, ABBV) rather than forcing rejected names.

**Constraints:** substitution only **before** a fill (once filled, CORE holds to the close); never exceed 5 positions or the 40% cap; every order still needs a `risk_check.py` PASS; cancel the primary's working order before placing the backup (never two live tickets per slot); exact ORB levels set live.

**How it actually ran** (`journal/decisions.md`):
- The 10:30 checkpoint ran **early at 10:22** ("by 10:30" allows this): DHT's unfilled limit was cancelled (order 3156275, 0 fills) and substituted to FRO 404 @ 47.50; slot 5 (AXON skipped at the open) deployed INSM 112 @ 170.50. COGT's limit was kept because its backup #1 ABBV was a plan SKIP (open 292.32 < 293.00 floor).
- KSS had already been substituted **early (~09:57)** for slot 1 under the user's authorized order sheet, because ANF's open invalidated both of its entry paths (§10).
- The 11:30 checkpoint ran **~12 min late (11:42)** and the 12:15 checkpoint **~27 min late (12:42)** because watcher wakes arrived batched (§11). At both, every remaining backup was refused on its own plan conditions: VRDN (price +3.4% but live net flow −$2.66M, super-large −$1.49M — the required flow confirmation failed), KYMR (net flow −$3.85M despite trading above its 172 reclaim level), RBLX (pullback zone 52.50–53.50 not met; last 58.74). No order was forced.

## 8. "At least 3 holdings": suggested practice, not a hard rule

We audited the handbook and the event decks on 26 Nov (`agent/research/rules-audit-2026-11-26.md`). Findings:

- **">=3 holdings at settlement" is NOT a published hard rule.** The handbook says holding cash is optional, and that you must hold at least 3 distinct tickers *only if you want to deploy 100% of capital* under the 40% cap. The flat "at least 3" wording comes from event slide 19; T&C clause 32 makes the handbook prevail over deck material. Our 5-slot plan satisfies both readings anyway, so trading behavior was unaffected (audit §4). Note: some older repo labels (`agent/config/rules.md`, `AGENT_DESIGN.md` §1) still call it a rule; the audit records this as a pending label correction, and the live journal correctly calls it a "practice" (`journal/decisions.md`, 10:51 entry).
- **The actual hard rules** (handbook, catalogued in audit §2, encoded in `agent/config/rules.md` and `state/approved_plan.json`): paper account only (5830011); ≤40% of **initial account assets** per stock ticker; ≤100 positions; ≤200 executed orders/day (cancels don't count); options excluded from the 40% cap, with premium ≤2% of equity per name and ≤4% total; price ≥$1 and market cap ≥$500M; no reset/revival features (disqualification); settlement at regular-market closing prices on the final day.
- **Self-imposed design limits (correctly labelled as strategy, not rules):** 5 slots ~20% equal weight; ≥3 CORE held to the close; no stock exits before 13:00 ET; the substitution ladder; the 2R option exit; the −10% drawdown circuit breaker; 1–3% risk budget per trade (audit §5).

At the close we held 4 positions (3 CORE-role + 1 ballast), satisfying the ≥3 practice from 10:51 ET onward — over two hours before close (`journal/decisions.md`; `state/settlement_local.json`).

## 9. Options layer (approved, never executed)

Design and approval: `state/approved_plan.json` `options_layer`; `agent/config/rules.md` Options layer; `AGENT_DESIGN.md` §4 (2026-11-26 hybrid approval and D7 entries).

- **What:** two single-leg **long calls**, BUY-to-open only — ANF $175C ×2 (limit 8.85, max premium $1,860) and COGT $35C ×6 (limit 2.80, max premium $1,860). Total budget $3,720 = 3.72% of equity, inside the ≤2%-per-name / ≤4%-total caps. No writing, no spreads, no 0DTE.
- **Why long calls:** defined risk — max loss is the premium paid, which *is* the risk budget (no stop needed). They add convex upside to the two highest-conviction momentum cores without touching the stock book.
- **Why Dec 18 2026 expiry:** it sits **after** the challenge window, avoiding ITM auto-exercise / forced liquidation inside the holding window (paper T&Cs auto-exercise same-day expiries after the close; audit §2). This also sidesteps the deck's "close positions before expiry-day close" operational suggestion.
- **Execution discipline:** limit near mid only, no chasing — quotes on 26 Nov showed wide spreads and an IV spike vs the last close (ANF 8.40/9.30, COGT 2.55/3.10). If unfilled by 11:30 ET, one reprice toward the ask is allowed only if total premium stays ≤4% of equity; else skip.
- **Exit rule (options only):** sell-to-close when the contract mark ≥ 2× average fill premium **and** the underlying turns bearish intraday (5-min 20 EMA below 40 EMA, or price breaks session VWAP / first-hour low). Limit near mid, one reprice toward the bid, else hold to close. Every exit needs a gate PASS with `reason=profit_protection_2R`. This is an intraday translation of the user's Value-Momentum "sell to protect profits at 2R + bearish indicator turn" note; the analysis of why daily-MA triggers are inert in a 3.5-hour session, and why R is undefined for stop-less CORE stocks, is in `agent/research/stop-management-notes-2026-11-26.md`. Stocks and CORE never carry this rule.
- **Gating:** each call could only be entered alongside/after its underlying **stock fill**. ANF stock was skipped at the open → its call auto-skipped (the live mark ~14.15 was also ~60% above the 8.85 limit and past the premium cap). COGT stock never filled → its call stayed skipped even though the mark (~2.70) was inside the 2.80 limit (`journal/decisions.md` 10:04 and 12:42:57 entries).
- **Result:** $0 premium paid, $0 of the $3,720 budget deployed, no 2R event. Correct per plan — but it means the hybrid design was never tested live (§12).

## 10. Hold-to-settlement vs the deck's "flatten intraday positions" advice

The event timeline slide says "flatten intraday positions early" on the half-day, and slide 8 advises hard-coded flatten timers before the holiday (`agent/research/event-slides-notes.md`, G1 and slide 8 notes). We deliberately did **not** flatten, for three reasons:

1. **Settlement is at the regular close.** The handbook scores final results at regular-market closing prices on the final competition day (audit §2, Settlement). Holding to 13:00 ET therefore *is* the settlement-aligned choice: a position sold at 12:30 converts scored exposure into cash and forfeits any close-time drift in our favor. Flattening early is advice for **day-trades** ("intraday positions"), not for a hold-to-settlement swing book — the audit flags exactly this distinction (`agent/research/rules-audit-2026-11-26.md` §4; `event-slides-notes.md` CONFLICT FLAG 1).
2. **The design decision predates the session.** `AGENT_DESIGN.md` §4 (2026-11-26): "Settlement-at-close implies positions must be HELD into the final close… ORB usable only as entry-timing inside a hold-to-settlement swing plan." ORB was never the strategy; it was the entry clock.
3. **No tight intraday stops on CORE.** With a 3.5-hour window and a thin half-day book, tight stops convert noise into realized losses and can leave fewer than 3 holdings at settlement. CORE risk is controlled by selection and ~20% sizing instead (`agent/config/rules.md`). The discipline was tested live: AMTM sat −3.06% at the close and was **held**, per plan, not stopped out (`journal/decisions.md` 13:00 entry). What *was* flattened deterministically: all working **orders** — nothing rested into the close (§11 and `submission/risk-evidence.md` §7).

## 11. Session outcomes

### Per-slot result table

Fills and marks: `journal/decisions.md`; `state/settlement_local.json`; broker-verified order records in `evidence/2026-11-27/risk_report-2026-11-27.md` §6. Close marks are the 13:00:13 ET broker read (settlement basis, see reconciliation below).

| Slot | Primary | What happened | Final holding | Fill (qty @ avg) | Close mark | P&L |
|---|---|---|---|---|---|---|
| 1 | ANF | Open 174.42 (−1.43%): flat-to-up ORB path disabled; pullback zone 168–171 far below tape (~183.8). KSS backup #1 substituted early (~09:57) on ORB reclaim of 27.30, inside the 27.80 chase cap | **KSS** | 690 @ 27.495 (order 3156247, limit 27.60) | 27.795 | **+$207.00** |
| 2 | AMTM | Strength-only gate passed all three legs at 10:20 (break of live 25.49, ~5x volume, last ≥ 24.86, clean 24h news). Filled; faded with the tape; held per CORE rule | **AMTM** | 750 @ 25.49 (order 3156302, limit 25.60, 10:20:57 ET) | 24.71 | **−$585.00** |
| 3 | COGT | Resting pullback limit 556 @ 34.50 (order 3156276) never reachable: day low 35.52. Backups refused on plan conditions: ABBV (open 292.32 < 293.00 floor), VRDN (price +3.4% but live net flow −$2.66M / super-large −$1.49M), KYMR (net flow −$3.85M), RBLX (pullback zone not met). Cancelled 12:42:57 ET pre-close, 0 fills | **CASH** | — | — | $0 |
| 4 | DHT | Resting limit 897 @ 21.40 (order 3156275) unfilled → cancelled at the 10:30 checkpoint (run 10:22) and substituted to FRO 404 @ 47.50 (pullback zone top) | **FRO** | 404 @ 47.50 (order 3156305, filled 11:41:03 ET) | 47.66 | **+$64.64** |
| 5 | AXON | Skipped per plan: open 355.00 = +3.48% ≥ +3% skip rule. INSM ballast deployed at the 10:30 checkpoint, no signal required per ladder | **INSM** | 112 @ 170.50 (order 3156306, filled 10:51 ET) | 170.59 | **+$10.08** |

**Order hygiene:** 6 orders submitted, 4 filled, 2 cancelled (DHT 3156275, COGT 3156276), zero working orders at close, no partials, every fill at or better than its limit. $0 options premium (both call satellites gated on stock fills that never happened). Far under the 200-executed-order cap.

### Account and risk metrics (settlement basis)

From `state/settlement_local.json` (computed by `scripts/settlement_metrics_2026_11_27.py` from `state/equity_snapshots.json` + `state/portfolio_local.json`):

| Metric | Value |
|---|---|
| Close-time broker equity (13:00:13 ET read) | $99,692.76 = **−0.307%** vs $100,000 |
| Cash / invested | $23,620.99 / $76,071.77 (76.1% deployed) |
| Largest single name | 19.25% of baseline (40% cap) |
| Peak-to-trough drawdown | **−0.7211%** (equity peak $100,416.91 at 10:29 ET → $99,692.76 at close) |
| Win rate / avg win / avg loss | 75% (3 of 4) / +$93.91 / −$585.00 |
| Expectancy | **−$75.82 per position** — the single loser was 6.6x the average winner |
| Sharpe (12 irregular equity snapshots) | per-interval −0.2512; annualized ≈ **−19.7** |

**Sharpe label (required honesty):** this is a **single-session estimate from 12 snapshots with irregular spacing** (8 to 52 minutes between observations, average ~16 min, because watcher wakes arrived batched). Eleven returns cannot support a statistically meaningful Sharpe; the annualization (per-interval Sharpe × sqrt(252 × 390/avg minutes)) is a convention, not evidence. Read it directionally only: slightly negative return, very low realized volatility. The cloud settlement report computed a variant (≈ −15.5) from its own 13:05 marks and a fixed 14-bars/day assumption (`evidence/2026-11-27/session_report-2026-11-27.md` §6); both are estimates of the same barely-moving book.

**Expectancy, read honestly:** the hit rate was good (3 of 4) but the loss size was not — one AMTM-sized loss needs roughly six average winners to offset. The distribution is not the problem; the loser selection is (§12).

### Mark reconciliation (why two equity numbers exist)

The settlement basis is the **13:00:13 ET** local broker read: $99,692.76 (−0.307%). A cloud read at ~13:05 ET gave $99,675.51 (−0.324%) and a ~13:07 read gave $99,658.79. The deltas are **post-close drift in simulated marks**, not a data error: the entire $17.25 gap to the 13:05 print is KSS (690 × $0.025, mark 27.795 → 27.77). Both are broker truth at their own timestamps; we submit the close-time read and cite the cloud print as a variant (`journal/decisions.md` 13:05 entry; `state/settlement_local.json` `cloud_settlement_print`; `evidence/2026-11-27/risk_report-2026-11-27.md` §5). Two related notes: (a) the cloud report's claim that the local marks were "11:41 intraday quotes" is wrong — they came from `sim_trade_position_list` at 13:00:13, per the journal's correction (the stale wording survives in `state/portfolio_local.json`'s `provenance` field); (b) the journal's 13:00 line quotes "−303.28", which is the sum of per-position marks; the equity change is −$307.24, the $3.96 residual being derived fees/rounding (`evidence/2026-11-27/risk_report-2026-11-27.md` §3). Drawdown definitions also differ: local −0.7211% is peak-to-trough; the cloud's "−0.32%" is close-vs-baseline. We use peak-to-trough.

## 12. Operational failures (disclosed)

1. **Batched watcher wakes.** The local watcher's timed wakes arrived in batches, producing 12-minute and 27-minute checkpoint lateness and a 52-minute silent gap (11:50→12:42). The 11:30 and 12:15 checkpoints ran late; no order was missed (FRO filled on its own resting limit; COGT had 0 fills throughout). **Mitigation:** instead of trusting a timer for the "nothing working into the close" rule, the last working order (COGT 3156276) was cancelled **deterministically at 12:42:57 ET**, early versus the 12:50 schedule (`journal/decisions.md` 11:42, 12:42, 12:42:57 entries).
2. **Cloud monitor jam.** A cloud monitor turn overran its 600000 ms timeout (ran 72+ minutes), so later cron runs failed with HTTP 409 "Session is currently processing a turn" and produced no Slack output. Diagnosis at 10:13 ET showed broker tools and OAuth were actually working in the cloud (the cloud Executor had placed the KSS order); the failure was turn overrun, not wiring. **User decision at 10:14 ET: local-only execution for the rest of the session** — the monitor schedule was paused and the jammed session cancelled; the 13:05 settlement schedule was left untouched and ran successfully in a fresh session (`journal/decisions.md` 10:13/10:14 entries; `AGENT_DESIGN.md` §4, 2026-11-27 live entry). Post-close, prompts v4 and a timeout raise were applied and the monitor cron archived.

## 13. What we would change

1. **COGT's limit was too far from the tape.** A single resting limit at 34.50 sat ~3.4% below where COGT actually traded (35.5–36.4; day low 35.52) all session. The plan already authorized an ORB entry once XBI was green at the open (+0.73%) — that path, or a limit nearer mid, would likely have filled. Cost: one fewer position, ~$19k idle cash, and the COGT call satellite auto-skipped with it. Fix: re-anchor pullback zones to the live opening range (as we did for ORB levels) instead of leaving them at pre-plan distances, and allow the authorized ORB path to be used when the pullback is unreachable by the first checkpoint.
2. **AMTM was the wrong core.** Pre-trade review had already flagged it as the weakest name (flat +0.24% vs peers +1.8…+9.3%, 5-day outflows −$10.7M, a Monday guidance miss). The strength-only gate improved the entry but could not fix the selection: it broke out, filled, and gave back −3.06% — the entire session loss and the reason expectancy is negative despite a 75% win rate. Fix: when a name is flagged weakest on flow *and* relative strength, either drop it to backup status (LDOS was ready) or halve its size; do not let a conditional entry gate substitute for a selection veto.
3. **The options layer was never tested live.** Both satellites were gated behind stock fills and neither stock filled, so 3.7% of planned risk capacity went unexercised. The gating was correct per plan (no naked momentum calls), but it means the hybrid design, the 2R exit, and the option branch of the risk gate have only synthetic evidence (`submission/risk-evidence.md` §4, demos e/f). Fix: smoke-test the option path end-to-end in a separate practice paper account before the scored session, or decouple one small satellite from the stock-fill gate with its own strict premium cap.
4. **Watcher reliability.** The batched-wake problem was mitigated, not fixed. Fix: move time-critical actions (pre-close cancel) to deterministic broker-side day orders or an earlier fixed cancel, and alert on missed wakes rather than silently batching them.

## 14. Evidence index

| Claim area | Files |
|---|---|
| Approved plan, slots, gates, ladder, options | `state/approved_plan.json` |
| Binding rules + self-imposed limits | `agent/config/rules.md` |
| Hard rules vs suggested practices audit | `agent/research/rules-audit-2026-11-26.md` |
| Primary theses + regime | `agent/research/candidates-2026-11-26.md`, `agent/research/candidates-refresh-2026-11-26.md` |
| Backup theses + rejections | `agent/research/backups-2026-11-26.md` |
| 2R exit analysis | `agent/research/stop-management-notes-2026-11-26.md` |
| Deck advice (flatten, Kelly, expectancy) | `agent/research/event-slides-notes.md` |
| Live decision log (all times ET) | `journal/decisions.md` |
| Architecture + design decision log | `AGENT_DESIGN.md` |
| Settlement metrics | `state/settlement_local.json`, `state/equity_snapshots.json`, `state/portfolio_local.json`, `scripts/settlement_metrics_2026_11_27.py` |
| Cloud settlement artifacts | `evidence/2026-11-27/session_report-2026-11-27.md`, `evidence/2026-11-27/risk_report-2026-11-27.md`, `evidence/2026-11-27/decisions-cloud-2026-11-27.md` |
| Risk gate code + live demos | `scripts/risk_check.py`, `submission/risk-evidence.md`, `submission/fixtures/` |