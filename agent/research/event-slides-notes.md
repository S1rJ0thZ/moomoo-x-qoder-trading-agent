# Event slide notes — "Intro to Moomoo MCP & Trading Strategies Sharing" (Alwin Aur / Ken, event Mon 16 Nov 2026)

Source: 26 user photos of the briefing deck (43 slides) + 1 video (15.6 s console
demo), captured 2026-11-26. ALL source material received.
Status: RAW SUMMARY COMPLETE — user will select what to adopt (keep-list pending).
Slide numbers cited where visible on screen; others cited by title.

## A. Competition timeline & guardrails

- **Slide 8 — "3 KEY TAKEAWAYS" (A.I.M):**
  - A = Automate & Iterate: ship a simple baseline fast (ORB / momentum / mean reversion),
    let the Qoder agent optimize. DON'T hunt a "perfect" strategy; speed + iteration beat
    over-engineering in an 8.5-day sprint.
  - I = Isolate Sessions: code explicit session flags — Pre-Market 5:00 PM SGT, Regular
    10:30 PM SGT, After-Hours 5:00 AM SGT; adjust positions/order types/sizing per window.
    DON'T run one blind logic 24/7 (thin extended-hours volume = wide spreads, partial
    fills, stranded limits).
  - M = Manage Holiday Cutoffs: "hard-code flatten timers before 2:00 AM SGT Sat Nov 28
    (Black Friday 1:00 PM ET early close)"; skip Thu Nov 26. DON'T leave positions open
    into the holiday break; no reset cards; unmanaged gaps can trigger forced liquidation.
    **CONFLICT FLAG:** flatten-before-close contradicts handbook settlement-at-close +
    >=3 holdings (see cross-check below).
- **Slide 19 — Competition rules & operational guardrails:** >=3 distinct tickers; 40%
  single-asset cap, deck suggests targeting 35–38% as buffer; price >= $1, mcap >= $500M;
  financing 4.8% long / 6.0% short annualised (daily after close; intraday round-trips no
  overnight interest); margin 50% initial / 40% maintenance long, 60%/50% short;
  max 200 executed orders/day; pre-market & after-hours: limit orders only.
- **Nov events calendar slide:** 11/25 PCE + Fed Beige Book; 11/26 Thanksgiving closed;
  11/27 13:00 ET early close. (Matches our handbook timeline exactly.)

## B. What the agent CAN / CANNOT do (slides 35–36)

- CANNOT: guarantee profits/rankings; desktop MCP access does NOT carry into cloud (cloud
  needs its own authenticated connection); reach laptop localhost/OpenD; promise continuous
  protection (scheduled checks leave gaps; **an alert is not a stop order**); instant
  execution (reasoning+tool latency); guarantee fills (**order ID = submission, not
  execution**; unfilled/partial/rejected possible); assume every quote fresh (last price !=
  executable price); every app feature via MCP; treat paper results as live proof;
  competition-rule/leaderboard tool (none in catalog — organiser rules remain necessary).
- CAN: market research; screening; technical analysis; options research (data availability
  != trading eligibility); portfolio monitoring; position sizing (**calculations are NOT
  broker-enforced**); trade preparation (precise tickets); paper-order execution (verify via
  account/order records); scheduled work; trading journal (**durable storage must be
  configured**); strategy testing; specialist agents (**several agents agreeing is not
  independent proof a trade is good**).

## C. Risk & sizing math (slides 33–34) — Kelly & expectancy

- **Slide 33 — EXPECTANCY FORMULA (EDGE):** "Win rate feels good. Positive Expectancy is
  what matters." Worked example: 9 wins +$100, 1 loss −$1,200 → win rate 90%, net −$300,
  **EXPECTANCY = (90% × $100) − (10% × $1,200) = −$30 per trade.**
  General form (also slide 22): Edge = (Win% × Avg Win) − (Loss% × Avg Loss).
- **Slide 34 — RISK MANAGEMENT FRAMEWORK:** price side (direction/timing/volatility; cut
  losers, hold & close winners) vs account side (entry/exit rules, max loss, position size;
  strategy first, risk management second). "Rules tell you WHEN. Max loss tells you HOW
  MUCH. Size tells you WHETHER YOU SURVIVE THE STREAK."
  Sizing ladder: 1) Simple = fixed dollar/% risk per trade; 2) Advanced = **Van Tharp
  (R-multiples), Kelly Criterion**. ← the Kelly mention the user remembered.
- Kelly formula (standard, not printed on slide): f* = p − (1−p)/b, p = win probability,
  b = avg win / avg loss. Full Kelly maximizes long-run growth but is ruinously sensitive
  to over-estimated edge; practitioners use fractional Kelly (1/4–1/2).

## D. Strategy menu (slides 17, 18, 22, 23)

- Slide 17 — four paper-trading categories: broad/sector ETFs (lower vol); single stocks
  (moderate-high vol); leveraged/inverse ETFs (daily reset 1.5–3x, volatility decay on
  multi-day holds); options (buyers risk 100% of premium; uncovered sellers substantial
  downside).
- Slide 18 — 8.5-day playbook: ETFs = macro trend-following, ORB, long/short sector pairs;
  stocks = catalyst reactions, intraday mean-reversion, directional shorts; leveraged ETFs
  = intraday momentum, tactical hedging without borrow fees; options = defined-risk vertical
  spreads, high-IVR iron condors, intraday debit spreads.
- Slide 22 — research pipeline: Thesis → multi-factor inputs (macro, fundamental filter,
  technicals, sentiment & flow, seasonality & earnings) → outlook → vehicle (ETF/stock/
  option) → edge/expectancy; execution layer: sizing, bracket/trailing orders, rolling.
- Slide 23 — idea sources: macro cycles (CPI/PPI/Fed); sector rotation; technical screens
  (bull flag → watchlist); sentiment/earnings/seasonality; playbooks (ORB, trend, mean
  reversion); copy winning traders + innovate (moomoo Options Playbook channel); academic
  hubs (ssrn.com, scholar.google.com).

## E. Options mechanics (slide 20)

- Index options (SPX/XSP): cash-settled, no share delivery.
- ETF/stock options: ITM auto-exercise into shares after 4:00 PM ET; insufficient margin
  can trigger forced liquidation. → our Dec 18 expiry sits outside the challenge window.
- Fees: minimum USD 1.99 commission + USD 0.30 per-contract platform fee.
  (Our 2 option orders / 8 contracts ≈ $6.38 total — negligible vs $3,720 premium.)
- Operational control advised: automated position-closing rule before market close on
  expiration day (not needed inside our window).

## F. Setup / automation / checklists

- "What is Qoder?" slide: Workbench + Cloud Agents recommended for this challenge;
  Agent SDK shared foundation (skills/plugins/MCP).
- Connector setup slide: keep Market Data / Watchlists; Accounts & Orders / Trade Execution
  "not needed for MCP access to paper trading accounts"; test prompt = "List my paper
  trading accounts and confirm you can access the Qoder AI Agent Trading Challenge."
  QCA skills: one ZIP per skill (skill-name/SKILL.md + references/scripts/assets),
  Skills → Create Skill → upload → attach to template.
- FINAL CHECKLISTS slide: connectors Ready (Qoder > Extension > Installed > Connectors);
  learn Forward Mode + timeline guardrails; Agent Teams .MD with skills/tools/connectors,
  start with 2 agents before scaling.
- "Make automation deliberate" slide: natural-language schedule example (every 15 min US
  trading days 09:30–16:00 NY, skip holidays, post summary to channel, stop after competition
  window); inspect runs; **stopping future triggers != cancelling active runs**; configure
  and test Slack/Teams on the QCA template, create schedule from target channel for replies.
- Slide 43: use Qoder API docs for dashboard/monitor; read paper-trading T&C; continuous
  strategy optimisation via .MD version updates.
- MULTIPLE MCPs ALLOWED slide: tradingview.com/mcp (charting), quantconnect.com/mcp (quant);
  directories: mcpserverfinder.com/categories/finance, mcp.aibase.com/class/Finance.
- Repo Wiki slide (example architecture): Risk Enforcement Layer / Position Registry &
  Audit Trail / Dashboard; sync_portfolio.py → portfolio-snapshot.json → bridge_server.py →
  local dashboard browser. (Local-bridge pattern — cloud cannot reach it, per CANNOT slide.)

## G. Final 6 photos (received 2026-11-26, second batch)

- **G1 — COMPETITION TIMELINE (SGT table):** Day 0 Mon 16 Nov: 19:50–20:50 SGT
  strategy & Moomoo API session; 21:00–24:00 sprint to deploy & smoke-test entry/exit
  trades. Tue 17–Fri 20: 4 full days, full liquidity across all 3 sessions. Mon 23–Wed 25:
  3 full days; watch thinning institutional volume Wed afternoon. Thu 26 CLOSED: "good day
  to audit agent logs, refine risk parameters, and fix bugs" (= what we did today).
  Fri 27 half-day: regular closes 13:00 ET = 02:00 SGT; "**Flatten intraday positions
  early**". Sat 28 CLOSED: official trading window closes. Mon 30 23:59 SGT: final
  submission of code, agent architecture, paper-trading results.
  Daily SGT sessions: pre-market 17:00–22:30; regular 22:30–05:00(+1); after-hours
  05:00–09:00(+1); Fri after-hours until 06:00 only.
  NOTE: wording is "intraday positions" — narrows CONFLICT FLAG 1 (see cross-check):
  the flatten advice targets day-trades, not hold-to-settlement swing holdings.
- **G2 — COMPETITION GOAL:** Speed Trading: find & trade your edge in 2 weeks.
  Edge = Quantity of Trades × Quality of Setups. Role: **You = Risk Manager (+ Trader if
  required); AI Agents = team process to filter Negatives and keep Positives.**
  → validates our design: user approval gate = risk manager; research/risk filters =
  negative filter. "Quantity of trades" mattered in the full-session phase; with one
  session left, handbook scoring (holdings at close, risk-adjusted return) governs.
- **G3 — JUDGING CRITERIA (weights may change):**
  - **Trade Strategy Modeling 55%** = Risk-adjusted Return **25%** (performance relative
    to risk taken, **Sharpe Ratio**) + Strategy & Risk Design **30%** (clear thesis/edge,
    if-then rules, risk controls: position limits, drawdown response, kill switches).
  - **Qoder Use 30%**: multi-agent engineering, orchestration, automation, dashboards,
    reusable skills.
  - **Easy to reuse 15%**: agent templates, reusable skills and scripts, presentation
    slides/reports.
  → 45% of the score is engineering + reusability, NOT P&L. Submission deck should map
  explicitly: rules.md + approved_plan.json = if-then rules & limits; kill switch present;
  schedules = automation; 4 templates + coordinator roster = multi-agent orchestration;
  wire_forward.py + moomoo-skill = reusable scripts/skills; settlement report should
  compute Sharpe from fills; a dashboard is optional but now has direct score value.
- **G4 — GETTING STARTED:** Moomoo signup verified with ID + address; submit Moomoo ID to
  representative; Qoder Desktop > Extension: permission to access Moomoo MCP + competition
  account no. with paper trading enabled. Screenshot shows Authorized Accounts checkboxes:
  Market Data ✓, Watchlists ✓, Accounts & Orders ✗, Trade Execution ✗ (minimal-permission
  demo; our vault intentionally trade-scoped because Executor places paper orders).
- **G5 — NEED HELP? THREE PLACES:** (1) Ask Qoder — structured troubleshooting prompt:
  Goal [what I want], Error [exact message], Context [setup + steps tried]; "suggest checks
  and a safe fix; ask for missing details". (2) QCA Assistant (beta) in the console for
  agent setup, resources, troubleshooting. (3) Competition WhatsApp group (QR) for
  organizers/peers; Participants Handbook (QR) for guide + resources.
- **G6 — "STAY INSIDE THE COMPETITION GUARDRAILS":** $100k USD virtual funds; 200 executed
  orders/day; 100 maximum positions; ≤40% single-stock exposure. Eligible universe:
  US-listed stocks, ETFs and options only; exclude stocks <$1 and companies <$500M.
  Build a conservative MVP: account for simulator costs, partial fills, instrument
  availability; **no reset or revival**. Practice in other paper accounts; use the
  challenge account for competition trading. "The handbook governs. Confirm the rules
  before enabling anything."
  **Save tokens and model cost:** stronger models for complex analysis; cheaper models
  for narrow execution ONLY after stability testing; send compact state and relevant
  logs; **keep risk checks deterministic**; retest before switching models.
  → optional add-on with judging backing: deterministic risk-check script (our Risk
  agent currently does LLM math); model tiering optional but retest-before-switch argues
  against mid-session model changes.

## H. Video (PXL_20261116_123849635.mp4, 15.6 s, frames extracted via OpenCV)

Console screen-recording, Mon 16 Nov ~20:35 SGT: Qoder Cloud Agents > Forward Mode >
Templates > "Trading Agent" template, **Connectors tab → "Add custom" dialog**: Name,
MCP URL, Authentication = OAuth or Static Bearer ("Configure later (add in Vault)").
Right sidebar: **QCA Assistant (beta)** answering (in Chinese) a question about the
Dream/"Dreaming" memory feature and Memory Store. Example template description visible:
research agent "never places orders"; Portfolio Agent "exclusively owns risk validation
and execution"; schedule cron `*/15 9-12 * * 5` — same order-ban separation and 15-min
cadence as our build. Template tabs seen: Basic, Skill, Tools, Connectors, Vault, Files,
Repositories, Collaboration, Channels, Integration, Catalog, Voice.
Takeaways: (a) UI path to add extra MCPs later (e.g. TradingView) = Connectors → Add
custom; (b) QCA Assistant help channel confirmed live; (c) no new rules or strategies.
Frames: C:\Users\jotha\.qoder\tmp\C--Users-jotha-Desktop-Moomoo-trading-agent\video-frames\

## Cross-check vs our current build (2026-11-26)

- MATCHES: 20% targets (deck buffer suggestion 35–38% is a ceiling hint, we are far inside);
  limit orders in thin sessions; session isolation (our schedules only fire in-window);
  holiday skip (Thanksgiving no runs); risk gate because sizing is not broker-enforced;
  journal durability (decisions.md + settlement artifact); verify fills via order records
  (executor prompt updates portfolio after fills — could add explicit order-list verify);
  options expiry outside window; fees negligible; schedule stop-after-window (archive Sat).
- CONFLICT FLAG 1: slide 8 "flatten before 02:00 SGT" vs handbook settlement-at-close +
  >=3 holdings. G1 timeline slide says "flatten **intraday** positions early" — advice
  targets day-trades, not swing holdings. Our reading stands: handbook wins for scoring;
  cash longs held to the 13:00 ET close are not intraday positions. KEEP hold-to-close
  unless user decides otherwise.
- CONFLICT FLAG 2 (minor): connector slide says trade permissions unneeded for paper MCP;
  our vault intentionally includes trade scopes because the Executor places paper orders.
  No change needed.
- OPTIONAL ADD-ONS user may pick: TradingView/QuantConnect MCP; local dashboard (post-
  session; now has direct judging value via Qoder Use 30%); deterministic risk-check
  script (G6 "keep risk checks deterministic"); Sharpe-ratio computation in settlement
  report (G3 judging 25%). Kelly/conviction tilt RESOLVED 2026-11-26: user keeps
  equal weights (one session doesn't reward Kelly vs concentration risk).
- SUBMISSION MAPPING (G3): 55% strategy modeling (Sharpe 25 + design 30), 30% Qoder use,
  15% reuse. Deck must show: thesis + if-then rules (rules.md, approved_plan.json),
  limits/drawdown/kill-switch, multi-agent roster + schedules, reusable skill + scripts,
  fills + Sharpe, honest failures demo.