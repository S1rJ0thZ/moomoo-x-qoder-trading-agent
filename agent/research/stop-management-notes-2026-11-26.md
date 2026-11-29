# R-multiple profit-protection rule — verification vs user notes (2026-11-26)

User question: "moving the stop after a certain R multiple gain" — does it exist in
my notes, and does it fit the one-session hold-to-settlement context?

## What the notes actually say (verified quotes)

- **Wealth Academy/Value-Momentum strategy.txt, "WHEN TO SELL? → 2) Sell to protect
  profits" (lines 66–70):** "A 2R profit is achieved and any indicator turns bearish:
  20 EMA crosses below 40 EMA; 50 DMA crosses below 150 DMA or price falls below
  200DMA (MAs flat or sloping down); Bearish divergence pattern."
  → The remembered rule exists, but it is a **conditional profit-protection EXIT at
  +2R**, not an automatic stop-move: it fires only when a trend indicator also flips.
- **Beat the Market 2024/High probability trading strategies.txt:** 1R = entry-to-stop
  distance (lines 160–163); risk per trade 1–3% of capital (186–188); sizing formula
  shares = %risk × net liq / risk-per-share (190); take profit at least 2x (73–74).
- **Trading/TA (Technical Analysis)/Indicator study/Moving Averages & MACD.txt line 73:**
  "Use as Trailing Stops for exits" (MA crosses as the trailing mechanism).
- **Wealth Academy/Book 3/Automatic Stop Losses.docx:** stops >= 2 ATR from entry,
  risk per trade constant 1.5–3%; cons: gap-downs and fast moves give worse fills on
  stop-market orders (directly relevant to a thin half-day).
- DS Hammer Strategy.txt = diagonal spread (buy long-dated ATM call, sell 1–3 wk OTM
  call); rolling rules, not stop management. Not the source of this rule.

## Fit analysis for Fri 27 Nov (3.5 h, settlement at 13:00 ET close)

1. **Horizon mismatch:** the notes' triggers are DAILY MAs (20/40 EMA, 50/150/200 DMA).
   On a 3.5-hour session daily MAs barely move; the rule as written is inert intraday.
   An intraday translation (e.g. 5-min 20/40 EMA cross or session-VWAP/first-hour-low
   break) is required for it to fire at all.
2. **R is undefined for CORE:** CORE carries no stop (risk via sizing + selection), so
   "2R" has no anchor. Defining R as the 1–3% equity risk budget makes 2R a 10–30%
   price move on a 20% position — unreachable in 3.5 h. With an ATR-style stop distance
   (~2–3%), 2R ≈ 4–6% — possible on momentum names but not the base case.
3. **Settlement conflict for stocks:** any stock exit before 13:00 ET converts a scored
   position into cash; multiple exits risk the >=3-holdings rule. CORE must never carry
   this rule. Satellite stock (AXON) could, but 2R ≈ +6% makes it mostly inert.
4. **Options are the meaningful use:** R = premium paid (max loss). 2R = double the
   premium — reachable on a momentum/IV spike. The IV spike we already flagged means
   premium can halve on IV crush even with a flat stock; a conditional exit at 2x
   premium + underlying bearish turn protects exactly that risk. Option exits do not
   affect the >=3 stock-holdings count. Requires rules wording fix: "sell-to-close of
   an OWNED long call" is closing, not writing — currently rules say BUY-only.
5. **Better than a blind trailing stop:** the indicator-turn condition avoids being
   shaken out by noise (the notes' own requirement), and the ATR note warns about
   slippage on fast moves — consistent with our limit-order-only, thin-tape approach.

## Recommendation (D7 — ADOPTED 2026-11-26 by user, options-only)

Adopt the notes' rule ONLY for the two option satellites, intraday-translated:
"If a long call reaches >= 2x premium paid (2R) AND the underlying turns bearish
intraday (5-min 20 EMA below 40 EMA, or price breaks session VWAP / first-hour low),
Executor may SELL TO CLOSE that contract (limit near mid). CORE and satellite stocks
unchanged; no other exits before 13:00 ET."
Stocks: keep no-stop CORE + entry skip-rules (rule inert/misaligned intraday).
If user prefers maximum simplicity: skip entirely (previous default).
Changes needed if adopted: rules.md options clause (sell-to-close permitted),
approved_plan.json options_layer exit_rule, Executor prompt line, re-upload + rebind.