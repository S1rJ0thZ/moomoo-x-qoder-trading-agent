# Rules audit — hard rules vs suggested practices (2026-11-26)

Purpose: settle what is BINDING for the challenge vs what is guidance, after another
source challenged our ">=3 holdings at settlement" rule. Full re-read of the participant
handbook (all sections + T&Cs + paper-account T&Cs + FAQ + disclaimer) and re-examination
of the event slide photos (34 images on disk, session images dir).

## 1. Sources and authority hierarchy

1. **Participant handbook** (https://moomoo-qoder-challenge-rgkelnyuzbm.qoder.website/) =
   ULTIMATE AUTHORITY (user instruction 2026-11-26, and the handbook itself):
   - Challenge T&C clause 32: "In the event of any inconsistency between these Terms and
     Conditions and any advertising, promotion, promotional and other materials related to
     or in connection with this Campaign/Promotion, these Terms and Conditions shall prevail."
   - Ken's guardrails slide (photo 4d811675-...jpg): "The handbook governs."
   - T&C 15/18/20: organisers may modify rules and hold final interpretation — a LATER
     organiser instruction could add rules; none published beyond the handbook.
2. **Event decks** (Qoder deck + Moomoo briefing deck; user's 26 photos + video, summarised
   in event-slides-notes.md) = organiser guidance/summaries. Where a slide compresses or
   conflicts with the handbook, the handbook wins (clause 32).
3. **User's personal notes** (FINANCIAL EDUCATION.zip) = education, never rules.

## 2. HARD RULES (handbook, binding)

Account & eligibility
- Trade ONLY in the dedicated competition paper account; other paper accounts don't count
  (handbook §2). Paper/simulate only, never live (Disclaimer 1).
- US-listed stocks, ETFs, options only (paper T&Cs §1).
- Price >= USD 1; market cap >= USD 500M (paper §3).
- One person / one account / one device (T&C 22-25); SG resident, 18+ (T&C eligibility).

Position & order limits (paper §3)
- Max **100 positions** at any time.
- Max **200 executed orders/day**; cancelled/amended orders don't count.
- Stock/ETF exposure <= **40% of total initial account assets per ticker**. Exceeded via
  price movement or options exercise = not penalised, but no further buying until weight
  drops back below 40%.
- Options EXCLUDED from the 40% cap; **<=1,000 contracts** per single option contract
  (position + pending open orders combined).
- NO minimum number of holdings anywhere (see §4 below).

Risk, margin, liquidation (paper §2, §4)
- Forced liquidation if remaining liquidity falls below zero intraday; participant must
  monitor positions/liquidity/margin at all times.
- Margin & short selling AVAILABLE (not required): long 50% initial / 40% maintenance;
  short 60% / 50%; interest 4.8% long / 6.0% short p.a., charged daily after close.

Options expiry & exercise (paper §5)
- ITM options expiring that day auto-exercise after market close; insufficient funds ->
  system executes what it can and may forcibly liquidate. OTM expires worthless.
  Expiry settlement uses the expiry-day closing price.

Matching & fees (paper §7, §8)
- Fills need simulated market volume, not just price touch; partial fill possible when
  market volume x20 < order qty; unfilled balance stays pending.
- Simulated fees: stocks $0 commission + $0.99/order platform + TAF on sells (cap $8.30);
  options $0.65/contract (premium > $0.10) or $0.15 (<= $0.10), min $1.99/order,
  $0.30/contract platform + activity/regulatory fees.

Settlement (paper §9)
- Final results = **regular-market closing prices on the final competition day**.
- Value of options exercised on the final day included; after-hours trades on the final
  day EXCLUDED; weekly return figures = prices at 10:00 PM ET each Friday.

Integrity (paper §10-11; T&C 8, 33-34)
- Reset cards / revival / equivalent = automatic DISQUALIFICATION.
- Cheating, manipulation, exploits = DQ; simulation system records prevail over real market.
- Only organiser-authorised tools/APIs/permissions; participant responsible for own agents.

Process & submission (handbook event section, FAQ, T&C clause 2)
- MUST use BOTH local Qoder and Cloud Agents (FAQ: "Yes, you must use both of them.").
- Submit by **30 Nov 2026 23:59 SGT** via Luma link: Qoder-generated presentation deck +
  runnable trading-agent package; include strategy explanation, risk limits, decision log,
  trade fills/results, and a demo of what worked/failed/why. GitHub optional; dashboard
  publishing optional (screenshots or HTML report acceptable).
- Judging: risk-adjusted return 25%, Qoder usage 30%, strategy & risk design 30%,
  reusability & documentation 15% (subject to change). Winners NOT chosen on absolute
  returns/leaderboard alone. Top 10 shortlisted; finalists present 8 Dec.

## 3. SUGGESTED PRACTICES (non-binding guidance)

From the decks (photos):
- Slide 19 "Position concentration: At least 3 distinct tickers; single-asset position cap
  40%. The document suggests targeting 35-38% to leave a buffer." — the 35-38% buffer is
  explicitly a suggestion; the "at least 3" phrase is a compressed summary of the
  handbook's CONDITIONAL full-deployment statement (see §4).
- Slide 8 A.I.M: ship a simple baseline fast; code session-isolation flags; hard-code
  flatten timers before 02:00 SGT Sat + skip Thanksgiving; "don't leave positions open
  into the holiday break" (risk advice; slide 7 clarifies "flatten INTRADAY positions early").
- Slide 20: include an automated position-closing rule before close on expiration day
  (operational suggestion; we sidestep it with Dec 18 expiry).
- Ken's guardrails slide: build a conservative MVP; practise in a separate paper account;
  "The handbook governs."

From the handbook itself:
- §5: routing outputs to Slack "counts towards the 'automation' half of the usage score".
- §6.6/FAQ: self-contained schedule instructions; explicit file mounts; end times for
  temporary monitoring; test before long-term operation; prefer ONE coordinator on a
  schedule triggering children (15-min cadence was "an example, not a requirement");
  lighter models for simple tasks once stable.
- §7: dashboard rewarded by rubric; build locally first; PAT server-side only in .env
  (gitignore); bonus: submit a short screen capture.
- §8.1: keep local copies + version history of cloud configs; verify after each update.
- §8.2: researcher/executor/risk-auditor split, auditor in separate session; "never let
  the executor act on the researcher's output without the auditor's approval"; pin skill
  versions; log decisions INCLUDING rejections as a first-class artifact.
- §9: one role per agent; file ownership; delegation criteria in coordinator prompt;
  credentials only where needed (coordinator usually none); Advisor optional.
- FAQ: single-leg options recommended (multi-leg allowed as separate leg orders, uses
  order allowance); account for commissions/slippage in journal; define your OWN
  strategy-level risk limits (judged); early submission allowed.

## 4. The disputed item — NOT a hard rule

- ">=3 holdings at settlement / at all times": **no such requirement in the handbook.**
  Verbatim: "Holding Cash is Optional: You do not have to leave 60% in cash. If you only
  hold 1 stock at 40%, the remaining 60% simply sits uninvested until you buy other
  tickers." and "To deploy your full capital at any given time, you must simultaneously
  hold at least 3 distinct tickers" (conditional on 100% deployment under the 40% cap).
  §9 settlement specifies valuation only, never a holdings minimum. DQ clauses cover
  reset cards + cheating only.
- "Must hold positions to the close / no early exits": NOT a rule. Settlement marks at
  closing prices whether or not you sold earlier; holding vs selling is strategy.
- "Must flatten before the holiday/close": deck advice for intraday positions, not a
  handbook requirement.
- Origin of our error: slide 19's flat "At least 3 distinct tickers" (photo
  f4ae8df1-...jpg, verified verbatim) + handbook's conditional sentence with the condition
  dropped -> encoded as a hard rule in AGENT_DESIGN.md §1, rules.md, prompts, plan
  fallback rationale, dashboard label, risk_check.py INFO line.
- Residual risk: slide 19 is organiser material stating >=3 flatly; T&C 32 makes the
  handbook prevail, and our 5-position plan satisfies BOTH readings anyway -> zero
  practical exposure either way. Keep the behaviour; fix the label.

## 5. Our build vs the hard rules — all satisfied

5 positions ~20% each (<=40% cap, <=100 positions); <=200 orders/day enforced by gate;
paper account 5830011 only; no reset; no margin/short (by choice); Dec 18 expiry avoids
in-window auto-exercise; limit orders; both local Qoder + Cloud Agents used; Slack sinks;
submission plan in SUBMISSION_TODO.md (deck + package + decision log + fills + demo).

Deliberate STRATEGY choices (correctly labelled, not rules): 5 slots ~20% equal weights;
>=3 CORE held to the 13:00 ET close; no stock exits before 13:00; 12:15 backup-substitution
ladder (serves the user's capital-deployment goal, not a rule); 2R profit-protection exit
for the two option calls; 10% drawdown circuit breaker; 1-3% risk budget per trade.

## 6. Pending correction (option A, awaiting user approval)

Reframe "competition rule: >=3 holdings" as "strategy choice" in: agent/config/rules.md
(L15-16, L40, L53), agent/prompts.md (L43, L123), state/approved_plan.json (L61, L66),
AGENT_DESIGN.md (L15, L94 + decision log), dashboard/index.html L228 + data.js,
scripts/risk_check.py L124 INFO line, event-slides-notes.md cross-check. No trading
behaviour change. Re-upload rules/plan/risk_check + rebind via
scripts/apply_updates_2026_11_26.py and verify by GET.