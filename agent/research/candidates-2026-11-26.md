# Candidate Research — Friday 27 Nov 2026 (Final Session, Early Close 13:00 ET)

Prepared: Thu 26 Nov 2026 (Thanksgiving — US market closed). Data as of Wed 25 Nov 2026 close.
Account: paper 5830011 (market_id 100, US). Rules file read and respected: `agent/config/rules.md`.
Mode: READ-ONLY research. No orders placed, modified, or cancelled. Only account/position queries and market-data tools used.

---

## 0. Account State (verified via queries)

- `sim_trade_cash_info(acc_id="5830011")`: balance = $100,000.00; total_asset = $100,000.00; market value = $0; frozen = $0.
- `sim_trade_position_list(acc_id="5830011", market=100)`: empty — **zero open positions**.
- Implication: full $100k deployable Friday; 5 positions × ~20% = ~$20k each; per-trade risk budget $1k–$3k (1–3% of equity); 10% drawdown circuit breaker = $10k.

## 1. Market Regime (context for ranking)

Sources: Saxo Options Brief 25 Nov 2026 (https://www.home.saxo/content/articles/options/index-holds-as-its-parts-split---options-brief---25-november-2026-25112026); Yahoo Finance live blog Wed 25 Nov (https://finance.yahoo.com/markets/live/stock-market-today-wednesday-november-25-dow-sp-500-nasdaq-pce-inflation-data-091428237.html).

- Tue 24 Nov: S&P 500 −0.50% (7,201.09); Nasdaq 100 −1.99% (26,214.17); Dow +0.85% (50,023.99). Semis −7.26% (NVDA −5.86% to $155.38, Micron ~−11%). Biotech +6.56%, healthcare +2.95%.
- Wed 25 Nov: stocks fell again on hot PCE inflation + new 20% Trump tariffs + continuing chip rout (Yahoo).
- VIX 26.36; S&P 5.37% below its 50-day MA; index dispersion 42.64 (60-session high) → stock-picking regime, not beta regime.
- Brent $91.40 (+2.3%, geopolitical premium); 10y yield 4.90%; Fed meets Dec 9 (after challenge ends — no FOMC risk inside holding window).
- **Strategy fit:** avoid AI/semis and high-multiple tech beta; favor post-earnings drift, FDA-approval momentum, defense, energy, and Black Friday retail. Friday is a thin half-day (09:30–13:00 ET) — expect lower volume, wider spreads, and possible afternoon drift/fade. Enter via ORB (first 15–30 min) or first pullback, then HOLD to 13:00 scoring. No tight stops on CORE names (rules).

---

## 2. Ranked Candidates (8)

Ranking basis: catalyst freshness + hold-to-close survivability in a high-VIX tape + liquidity + flow confirmation + sector diversification value.

### #1 — ANF (Abercrombie & Fitch Co.) — Consumer Discretionary / Apparel Retail — **CORE**

- **Price/action:** Wed 25 Nov close $173.65 (+3.30%). Tue 24 Nov +19.7% earnings gap; Wed held most of the gap and added. (Moomoo `quote_history_kline`, ktype=day.)
- **Thesis & evidence:** Q3 blowout reported Tue 24 Nov BMO: EPS $3.82 vs $3.08 est; revenue $1.44B vs $1.37B est; operating margin 12% → 15.5%; FY27 EPS guide raised to $13.70–13.90. Post-earnings drift + Black Friday (Fri 27 Nov) is the single biggest US retail traffic day and falls inside our holding window. Valuation reasonable: PE ~16.6. **Cleanest institutional flow of the entire candidate set:** earnings day Tue 24 Nov net inflow +$12.62M with main-force +$6.53M (main deal ratio 41.7%); Mon 23 Nov +$4.44M (Moomoo `quote_capital_flow_history`, period_type=DAY; Wed 25 Nov bar not yet available).
- **Liquidity:** Tue turnover $803M; Wed $143M — ample even for a half day (Moomoo kline turnover).
- **Earnings check:** Q3 already reported 24 Nov; next report ~March 2027. **No earnings Fri/weekend.** (Moomoo `news_search`.)
- **Deal-breaker check:** No fraud/litigation/halt news found. Caveat: Q4 EPS guide $4.40–4.60 vs $4.76 consensus (slight miss) — absorbed by the market Tuesday.
- **Entry plan:** ORB over first-15-min high if it opens flat-to-up; preferred entry = first pullback into $168–171 (Tue gap midpoint / Wed consolidation). Skip if it gaps >4% (chase risk into thin session).
- **Weight:** ~20% (~$20k, ~115 shares).
- **Key risk:** New 20% tariffs (announced Wed 25 Nov) hit apparel importers directly — headline risk could reverse the gap intraday Friday. This is the main reason to use a pullback entry rather than chase.

### #2 — AMTM (Amentum Holdings Inc.) — Industrials / Defense & Government Services — **CORE**

- **Price/action:** Wed close $25.09 (+1.17%). Tue 24 Nov +20.1% earnings gap from ~$20.8; Oct–20 Nov base $20.3–22. Wed held the gap (no fade). (Moomoo kline.)
- **Thesis & evidence:** FY Q4 earnings BMO Tue 24 Nov (10-K filed same day) triggered the gap; wave of PT raises: UBS 23→26 (Neutral), Morgan Stanley 24→27 (Hold), RBC 25→27, Truist $35 Buy; FactSet consensus $30, Overweight (Moomoo `news_search`). Defense/government services is a defensive rotation beneficiary while chips correct; Dow outperformed Nasdaq by ~2.8pp Tuesday (Saxo). Low absolute price = fine granularity for 20% sizing.
- **Liquidity:** Tue turnover $250.7M; Wed $52.9M; 5-day avg $430M (inflated by spike) — Wednesday's $53M is adequate but thinner; use limit orders.
- **Earnings check:** Reported 24 Nov; next ~Feb 2027. **None Fri/weekend.**
- **Deal-breaker check:** None found (no fraud/halt/litigation headlines in news search).
- **Flow caveat (honest):** Tue 24 Nov net flow −$10.73M (main −$1.63M) — profit-taking into the gap; Wed 25 Nov flow not yet in the daily series. Price held +1.17% Wed despite outflow = absorption, but flow does not confirm as strongly as ANF. (Moomoo `quote_capital_flow_history`.)
- **Entry plan:** ORB over $25.30–25.50 (Wed high area) or first pullback to $24.40–24.80 (gap support). Invalidation for entry (not a stop): opens below $23.80 → gap failing, stand aside.
- **Weight:** ~20% (~$20k, ~800 shares).
- **Key risk:** Post-gap distribution (Tue outflow); if market risk-off deepens Friday, +20% two-day gaps are prime profit-taking targets.

### #3 — COGT (Cogent Biosciences Inc.) — Healthcare / Biotech — **CORE**

- **Price/action:** Wed close $35.27 (+6.85%). Tue 24 Nov +17.4% FDA-approval gap; Wed extended — two-day momentum, not a one-day pop. (Moomoo kline.)
- **Thesis & evidence:** FDA approved EKITNA (bezuclastinib) for advanced GIST on 24 Nov — first new therapy in 20+ years; PEAK trial mPFS 16.5 vs 9.2 months, ORR 46% vs 26% (Benzinga: https://www.benzinga.com/news/fda/26/11/63597916/; Moomoo `news_search`). PTs: Stifel $45, Piper Sandler $55, HC Wainwright $56; consensus $37.73. Biotech sector +6.56% Tue = strongest sector in the tape (Saxo) → sector tailwind for a hold-to-close.
- **Liquidity:** Wed turnover $81.1M; 5-day avg $475M (spike-inflated). $81M is tradable for $20k; use limits.
- **Earnings check:** 10-Q ~5 Nov; next earnings ~Feb 2027. **None Fri/weekend.** Approval news is the catalyst, already public.
- **Deal-breaker check:** None found. No dilution offering announced post-approval in searched news (unlike KYMR).
- **Flow caveat (honest):** Tue 24 Nov net flow −$6.94M (super-large −$3.53M) on approval day; Wed price +6.85% against that = strong absorption, but flows are mixed. (Moomoo capital flow.)
- **Entry plan:** First pullback to $33.50–34.50 (Tue close / Wed breakout shelf) preferred; ORB over $35.80–36.00 acceptable only if biotech sector (XBI-type action) is green at the open.
- **Weight:** ~20% (~$20k, ~565 shares).
- **Key risk:** Biotech binary-event volatility; approval pops can retrace 30–50% in days. Held-to-close CORE per rules, but size stays at 20%, not more.

### #4 — DHT (DHT Holdings Inc.) — Energy / Marine Shipping (crude tankers) — **CORE**

- **Price/action:** Wed close $21.54 (+1.03%). Steady grind up from ~$19.40 (18 Nov); +7% over 5 sessions; no parabolic gap = lowest retrace risk in the set. (Moomoo kline.)
- **Thesis & evidence:** Brent $91.40 with geopolitical premium (Saxo) supports tanker rates and sentiment; energy is a rotation destination while chips correct. PE ~16.4, dividend-paying tanker owner — defensive-value profile with an oil-price kicker. Slow trend names survive thin half-days better than momentum spikes.
- **Liquidity:** Daily turnover $42M–$133M (Moomoo kline) — sufficient for $20k with limit orders; thinnest of the CORE four, hence 4th rank.
- **Earnings check:** Q3 reported early Nov; next ~Feb 2027. **None Fri/weekend.**
- **Deal-breaker check:** None found.
- **Entry plan:** First pullback to $21.10–21.40 (5-day trend support); ORB over $21.75 only if Brent is firm premarket. Patient limits — do not chase in a thin book.
- **Weight:** ~20% (~$20k, ~930 shares).
- **Key risk:** Any overnight de-escalation headline deflates the oil premium; low beta means it may simply not move much by 13:00 (opportunity cost, not loss risk).

### #5 — AXON (Axon Enterprise Inc.) — Industrials / Public-Safety Technology — **SATELLITE**

- **Price/action:** Wed close $339.21 (+6.23%); three straight up days +5.65% / +3.81% / +6.23% from 20 Nov close $291.14 = +16.5% in 3 sessions. (Moomoo kline.)
- **Thesis & evidence:** TD Cowen initiated Buy with $650 PT on 25 Nov (Moomoo `news_search`); Skydio drone acquisition $1.2B, ~90% cash (8-K 18 Nov) — cash deal, no stock-correlation overhang. Public-safety budgets are non-cyclical; hardware+software mix behaves more industrial than mega-cap tech.
- **Liquidity:** Wed turnover $247M — excellent.
- **Earnings check:** Q3 reported ~12–13 Nov; next ~Feb 2027. **None Fri/weekend.**
- **Deal-breaker check:** None found; Skydio deal is an acquisition by AXON (acquirer risk only).
- **Entry plan:** First pullback to $325–332 (Wed breakout area) ONLY; no ORB chase after +16.5% in 3 days. If it opens +3% or more, skip.
- **Weight:** ~20% (~$20k, ~59 shares).
- **Key risk:** PE ~225 — in a hot-PCE / 4.90%-10y / VIX-26 tape, high-multiple names are the first sold on any risk-off headline. SATELLITE: allowed a tighter intraday leash than CORE (still no forced stop per rules; discretion to cut if thesis breaks, e.g., Nasdaq futures −2%).

### #6 — INSM (Insmed Inc.) — Healthcare / Biotech (M&A arb) — alternate / ballast

- **Price/action:** Wed close $170.35 (+0.11%). Tue 24 Nov +14.1% on 79M shares / $13.45B turnover (deal announcement). (Moomoo kline.)
- **Thesis & evidence:** Sanofi acquiring INSM for $41B, **$175.00 cash** (announced 24 Nov). Every covering analyst PT pinned to $175 (MS, Barclays, UBS, TD Cowen, Guggenheim, RBC, Mizuho — Moomoo `news_search`). Wed close $170.35 → ~2.7% gross arb spread. Cash deal = no acquirer-stock correlation (contrast ZS/CRWD below).
- **Liquidity:** Wed turnover $3.7B — best in the set.
- **Earnings check:** Deal pending; no standalone earnings catalyst Fri/weekend expected.
- **Deal-breaker check:** None; deal-break risk is the thesis risk (see below).
- **Entry plan:** Limit $169.50–170.50; no ORB needed. Pure spread capture.
- **Weight:** ~20% if used.
- **Key risk / honest note:** **Upside is capped at ~2.7%** and a deal-break headline would gap it down hard. In a 3.5-hour scoring window this is ballast, not alpha. Rank #6: use only if a CORE name fails its entry trigger and you want low-volatility exposure instead of cash.

### #7 — RBLX (Roblox Corp.) — Communication Services / Gaming — alternate

- **Price/action:** Wed close $54.68 (+2.22%); Mon 23 Nov +10.55%. −36% YTD, high beta. (Moomoo kline.)
- **Thesis & evidence:** Oppenheimer (PT 50→55) said GTA VI (launched Thu 19 Nov, $3.79B day-one) had **no material engagement impact** on Roblox; Raymond James estimates only 3–5% user headwind (Moomoo `news_search`). The feared GTA-VI kill-shot was defused → relief rally with analyst cover. Q3 earnings 29 Oct, past.
- **Liquidity:** Wed turnover $192M — good.
- **Earnings check:** Next ~Feb 2027. **None Fri/weekend.**
- **Deal-breaker check:** None found (ongoing child-safety litigation headlines are chronic for RBLX, not a new halt/fraud event; monitor premarket).
- **Entry plan:** Pullback to $52.50–53.50 only; skip if Nasdaq futures red >1% at open (high beta).
- **Weight:** ~20% if used.
- **Key risk:** Exactly the high-beta tech profile the regime is punishing; GTA VI engagement data could still surprise. Alternate only — do not displace a CORE.

### #8 — KYMR (Kymera Therapeutics Inc.) — Healthcare / Biotech — alternate (highest risk)

- **Price/action:** Wed close $169.68 (−2.44%, low $162.04); Mon 23 Nov +30.4%, Tue +15.7%. (Moomoo kline.)
- **Thesis & evidence:** Massive data-driven rally 23–24 Nov; PTs 175–209 (Barclays 209, UBS 205, Citi 185). **$1.75B upsized equity offering at $150.37 CLOSED 25 Nov** (13.38M shares, $2.013B gross) — the dilution overhang is now removed, which historically releases pent-up demand (Moomoo `news_search`).
- **Liquidity:** Wed turnover $307M — excellent.
- **Earnings check:** Next ~Feb 2027. **None Fri/weekend.**
- **Deal-breaker check:** Offering is dilutive (~10%+ share count) but closed and priced — known, not pending.
- **Entry plan:** Only on reclaim of $172 with volume (ORB); otherwise skip. Offering-price $150.37 is the line in the sand.
- **Weight:** ~20% if used; consider 10–15% given volatility.
- **Key risk:** Wednesday −2.44% with a $162 low shows distribution post-offering; biotech + offering + VIX 26 = worst drawdown profile in the set. Last-ranked alternate.

### Excluded (documented)

- **ZS (Zscaler):** CrowdStrike acquiring ZS ~$43.9B **all-stock** (CRWD FY27 Q3 ~24 Nov); ZS −4.2% Wed to $221.82. Value tied to falling CRWD → not a clean hold. (Moomoo `news_search`, kline.)
- Leveraged ETFs, sub-$5 names, anything with Fri 27 Nov / weekend earnings: excluded by rules/task. Screener spikes CELC +24.7%, VRDN +22.7%, TGLS +22.2%, GLOB +18.1%, GAP +16.3%, KSS +11.3% were **not deeply verified** (catalyst/earnings/news checks incomplete) → not recommended.

---

## 3. Recommended Final 5 (for user approval → state/approved_plan.json)

| # | Ticker | Role | Weight (~$20k each) | One-line thesis |
|---|--------|------|------|-----------------|
| 1 | ANF | CORE | 20% | Q3 blowout + raised FY guide + strongest main-force inflow (+$12.6M on earnings day) + Black Friday traffic day inside holding window |
| 2 | AMTM | CORE | 20% | +20% earnings gap held, four PT raises, defense-services defensive rotation |
| 3 | COGT | CORE | 20% | First new GIST therapy in 20+ yrs FDA-approved; two-day momentum in the tape's strongest sector |
| 4 | DHT | CORE | 20% | Steady uptrend, Brent $91 premium, cheap tanker earnings — low-retrace ballast with energy kicker |
| 5 | AXON | SATELLITE | 20% | TD Cowen Buy/$650 initiation + cash-funded Skydio deal; 3-day momentum, pullback-entry only |

**4 CORE + 1 SATELLITE** satisfies ≥3 CORE held-to-close. If AXON gaps >3% at open (no pullback entry), substitute **INSM** (cash-deal arb, ~2.7% capped spread, $3.7B turnover) as the 5th, or hold that 20% in cash — rules require ≥3 positions, not 5.

**Sector diversification rationale:** apparel retail (ANF), defense/gov services (AMTM), biotech (COGT), energy shipping (DHT), public-safety tech (AXON) — five distinct sectors, zero semiconductor/AI exposure (the epicenter of the rout), only one high-multiple name (AXON, satellite). Two names (ANF, DHT) benefit from the same rotation that is hurting the index; COGT rides the strongest sector (biotech +6.56% Tue); AMTM/AXON are non-cyclical-budget industrials. Correlation between the five should be low in a dispersion-42.64 regime (Saxo).

**Execution notes (Friday, per rules):**
- Session 09:30–13:00 ET only. Set exact ORB levels from the live first 15-min range; levels above are pre-plans from Wed data, not live triggers.
- Limit orders preferred (thin half-day book); market orders only for liquid CORE fills if limits unfilled by ~10:30 and thesis intact.
- Risk per trade 1–3% ($1k–$3k); no tight stops on CORE; 10% equity drawdown ($90k) halts all new entries.
- Re-check premarket Friday ~09:00 ET for: tariff follow-up headlines (ANF), oil/geopolitics (DHT), biotech sector tone (COGT), any halt/news on all five. Any fraud/halt/litigation surprise → drop the name, use alternate or cash.
- Executor trades only the user-approved list in `state/approved_plan.json`.

## 4. Data Limitations

1. **No Friday live/premarket data exists yet** (written Thanksgiving). All prices are Wed 25 Nov close; ORB levels and pullback zones are estimates to be re-anchored live.
2. **Capital-flow series ends Tue 24 Nov** — the Wed 25 Nov daily flow bar was not yet available via `quote_capital_flow_history` (last timestamp = 24 Nov). ANF's +$12.6M inflow cited is the 24 Nov bar; AMTM/COGT outflow caveats are also 24 Nov. Wednesday flow unverified.
3. **Earnings dates inferred from news/10-Q filings**, not an official earnings calendar API. Confidence high (all five reported within the last 6 weeks) but re-verify Friday premarket.
4. **Turnover ≠ volume quality on a half-day.** Black Friday session volume is typically ~40–60% of normal; Wednesday turnover figures overstate Friday liquidity, especially AMTM ($53M) and DHT ($42–133M).
5. **5-day average turnover figures are spike-inflated** for AMTM/COGT (earnings/approval days); cited Wednesday figures are the honest baseline.
6. Unusual-options activity and short-interest data not available via the MCP toolset used; not checked.
7. Macro scenario (tariffs, PCE) is headline-driven and can change overnight; the Saxo/Yahoo snapshot is one source pair, not independently triangulated beyond Moomoo price action.
8. KYMR/INSM/RBLX news verified via Moomoo `news_search` only (single-source per catalyst); lower confidence than the multi-source CORE names.

## 5. Sources

- Moomoo MCP tools (server `moomoo`): `sim_trade_cash_info`, `sim_trade_position_list` (account queries only); `quote_stock_screen` (universe); `quote_history_kline` (prices, turnover, ktype=day); `news_search` (catalysts, PTs, earnings, deals); `quote_capital_flow_history` (daily main-force flows, period_type=DAY).
- Saxo Options Brief, 25 Nov 2026: https://www.home.saxo/content/articles/options/index-holds-as-its-parts-split---options-brief---25-november-2026-25112026
- Yahoo Finance live blog, Wed 25 Nov 2026 (PCE/tariffs/chip rout): https://finance.yahoo.com/markets/live/stock-market-today-wednesday-november-25-dow-sp-500-nasdaq-pce-inflation-data-091428237.html
- Benzinga (COGT FDA approval): https://www.benzinga.com/news/fda/26/11/63597916/
- Rules: `agent/config/rules.md` (read; binding on account, session, sizing, CORE semantics, approval flow).