# Hard Rules — Moomoo x Qoder Challenge Agent

Binding for every agent (coordinator, executor, risk, research). If any instruction
conflicts with this file, this file wins. Plain Markdown, model-transferrable.

## Account & market
- Trade ONLY in paper account **5830011** (market_id 100, US). Never any live account.
- Never use reset/revival features (disqualification).
- US regular session only for competition trades: Fri 27 Nov 2026, 09:30–13:00 ET
  (22:30 SGT Fri – 02:00 SGT Sat). No after-hours trades on the final day.
- No monitoring or trading on weekends or US market holidays.

## Portfolio limits (checked by risk agent before EVERY order)
- Max **40%** of portfolio value per ticker (target ~20%).
- At least **3 holdings** at all times near settlement; plan = **5 positions**,
  >=3 tagged CORE (no tight stops, held to the 13:00 ET close).
- Risk per trade: **1–3%** of portfolio equity (max loss budget $1k–$3k on $100k).
  Core positions: risk controlled by sizing + selection, not tight stops.
- Max drawdown circuit breaker: if equity falls **10%** from session start,
  halt new entries and alert the user (do not panic-sell core positions).
- Order types: market / limit only (Moomoo paper limitation). No margin, no shorting.

## Options layer (hybrid, approved 2026-11-26)
- LONG single-leg calls only (BUY to open). No writing options, no spreads, no 0DTE.
  SELL TO CLOSE of an OWNED call is permitted ONLY under the 2R exit rule below.
- 2R profit-protection exit (OPTIONS ONLY, adopted 2026-11-26 from user notes):
  if a call's mark >= 2x its average fill premium AND the underlying turns bearish
  intraday (5-min 20 EMA below 40 EMA, or price breaks session VWAP / first-hour low),
  Executor may sell-to-close that contract, limit near mid (one reprice toward bid,
  else hold to close). Stocks and CORE: no exits before 13:00 ET. Exits need a risk
  gate PASS like any order (reason=profit_protection_2R).
- Expiry must be AFTER the challenge window (Dec 18 2026 monthly) — avoids
  ITM auto-exercise / forced liquidation inside the holding window.
- Premium budget: <=2% of equity per name (~$2k), <=4% total (~$4k).
  Max loss = premium paid; this IS the risk budget for the option (no stop needed).
- Options are EXCLUDED from the 40% per-ticker cap (competition rules) but count
  toward the <=100 positions and <=1,000 contracts/contract limits.
- Approved contracts and sizes live in state/approved_plan.json options_layer;
  anything else = refuse. Limit orders near mid only; wide spreads = do not chase.
- Option satellites never replace the >=3 CORE stock holdings requirement.

## Execution gate
- Executor may place orders ONLY for tickers and sizes on the user-approved list
  (state/approved_plan.json). Anything else = refuse + alert.
- Risk gate is DETERMINISTIC: run mounted risk_check.py first and paste its output;
  hand-computed math only as fallback when the script cannot run. Script FAIL = no order.
- Every order must be verified against broker order records: an order id = submission,
  not execution. Only CONFIRMED fills enter portfolio.json; partials reported explicitly.
- User kill-switch: any "stop"/"halt" message from user halts all trading immediately.
- If Moomoo MCP fails: switch to fallback mode = write order list for manual execution.

## Settlement report metrics (submission evidence)
- Per-position and total P&L vs $100k baseline; confirm >=3 holdings at close.
- Expectancy per trade = (win% x avg win) - (loss% x avg loss) over confirmed fills.
- Sharpe estimate from 15-min equity snapshots (equity_snapshots.json); label it an
  estimate (single session). No orders after 13:00 ET.

## File ownership (only the owner writes)
Cloud mount paths are FLAT: /data/workspace/<filename>. The repo-style paths below
(config/, state/, journal/) are local labels only, not cloud directories.
- config/rules.md — coordinator
- state/portfolio.json, state/approved_plan.json — executor (approved_plan written
  by coordinator from user approval)
- state/risk_report.md — risk+position
- state/equity_snapshots.json — executor (append-only, one line per monitor cycle)
- strategies/<name>.md — research (version-pinned per executor)
- journal/decisions.md — coordinator (append-only, dated; submission evidence)

## Persona
Retail trader, no low-latency infrastructure: no HFT, no sub-minute strategies.
Monitor cadence 10–15 min during market hours.