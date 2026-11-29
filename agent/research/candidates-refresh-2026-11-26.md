# Candidates refresh — official Wed 25 Nov 2026 closes (pulled 16:03 ET)

Supersedes the intraday snapshots in candidates-2026-11-26.md for price levels.
Sources: Moomoo quote_stock_quote (data_time 21:00Z = closing auction),
quote_capital_flow_history DAY, news_search (TIME, en). Local pull by the
desktop session; the cloud one-off refresh (sched_8a4d0a79d5e31b3663ba0007,
16:10 ET) reports the same exercise to Slack independently.

## Official closes (regular session, 25 Nov)

| Symbol | Close | Day % vs Tue | Wed range | After-hours | Turnover |
|---|---|---|---|---|---|
| ANF | 176.96 | **+5.27%** | 164.50–177.03 | 176.52 (−0.25%) | $374M |
| AMTM | 24.86 | +0.24% | 24.08–25.57 | 24.75 | $135M |
| COGT | 36.08 | **+9.30%** | 33.07–36.35 | 36.20 (+0.33%) | $216M |
| DHT | 21.70 | +1.78% | 20.91–21.94 | 21.50 | $91M |
| AXON | 343.05 | **+7.43%** | 304.27–347.03 | 343.05 (flat) | $680M |
| KSS (backup) | 26.70 | +5.41% | 25.30–27.28 | 26.62 | $240M |
| LDOS (backup) | 130.62 | +1.75% | 126.45–131.65 | 129.39 | $79M |
| ABBV (backup) | 294.48 | −1.93% | 293.65–302.98 | 294.50 | $1.82B |
| FRO (backup) | 47.65 | +0.25% | 46.40–48.38 | 47.65 | $98M |
| INSM (ballast) | 170.31 | +0.09% | 170.06–170.47 | 170.31 | **$5.34B, 14.4% turnover** |

All ten sec_status NORMAL, no suspensions. Earlier intraday snapshots
(ANF 173.38/173.65, COGT 35.92, AXON 338.38) were mid-afternoon prints;
ANF and AXON rallied further into the close. The after_market/overnight
sub-objects seen earlier in the day were Tuesday-night data — the
"after-hours fade" reading was a misinterpretation, corrected here.

## Capital flow (DAY bars; latest available = Tue 24 Nov)

Wed 25 Nov daily bars were NOT yet published at pull time (16:03 ET);
the flow API's newest bar is Tue. Honest limitation — Wednesday flow may
appear later tonight; the cloud refresh can re-check.

| Symbol | Tue net flow | Tue main (big+super) | 5-day picture |
|---|---|---|---|
| ANF | **+$12.6M** | +$6.5M (main ratio 41.7%) | Strong Tue institutional buying ahead of Wed +5.3% |
| AMTM | **−$10.7M** | −$1.6M | Persistent outflows all 5 days post-earnings |
| COGT | −$6.9M | −$2.2M (super −$3.5M) | Tue outflow CONTRADICTS Wed +9.3% rally — flow lag/noise; treat as neutral |
| DHT | −$1.0M | −$0.8M | Mild outflows; Wed move sector-driven |
| AXON | +$12.3M | **−$4.3M** | Net inflow but big money SELLING into strength (retail/mid buying) — caution flag |

## News verdicts (last 48h sweep, Moomoo news)

- ANF: no new deal-breakers; only older tariff-cost coverage (known risk).
  Earnings already reported this week — nothing due Friday.
- AMTM: Mon FY27 guidance $2.50–2.70 EPS vs $2.64 consensus = the fade.
  Truist Buy $35 / BTIG Buy $30 / MS Hold $27. Known since Monday.
- COGT: fresh Buy reiterations (Stifel $45, Piper $55, JPM). No negative
  headlines, no Friday catalyst found. Rally = analyst/sector momentum.
- DHT: no new company news; tanker-sector move (oil/geopolitics).
- AXON: **TD Cowen initiated Buy, $650 PT (Wed morning)** — explains the
  +7.4%. Known overhang: Skydio $1.2B deal now 90% cash (last week's 8-K).
- Backups: ABBV −1.9% (no deal-breaker found; faded from open), KSS +5.4%
  (retail sympathy with ANF), LDOS +1.8%, FRO flat. INSM printed $5.3B
  turnover at a flat price — index/rebalance-type event; ballast role intact.

## Implications for the frozen Friday plan (option A: HOLD)

1. **Verdict: HOLD all five + backup ladder unchanged.** No thesis breaks,
   no halts, no Friday earnings found.
2. Entry zones are now further below market (ANF 168–171 vs 176.96 close;
   COGT 33.50–34.50 vs 36.08; AXON 325–332 vs 343.05). This is BY DESIGN:
   zones are buy-the-dip levels, entries re-anchor from Friday's live
   opening range, and the 10:30/11:30/12:15 substitution checkpoints deploy
   capital if dips never come. No edit needed.
3. **Options moneyness moved**: ANF $175C and COGT $35C are now both ITM
   (176.96 / 36.08). The approved limits (8.85 / 2.80) will likely sit
   below market Friday. Existing plan mechanism handles this: limit near
   mid, one reprice toward ask at 11:30 only if total premium <=4% equity,
   else SKIP. Optional proposal (NOT adopted): re-strike ANF to $180C to
   restore OTM character — requires user approval + plan edit + re-upload.
4. AMTM is the weakest core (flat close vs strong market, 5-day outflows,
   guidance miss). Not broken, but it is the natural first substitution
   candidate (LDOS) if Friday opens weak — checkpoints already cover this.
5. AXON big-money selling into the TD Cowen pop = volatility caution;
   satellite sizing (~20%, stops allowed) already reflects this.

## Data limitations

- Wed daily flow bars unpublished at pull time (latest = Tue).
- News sweep via Moomoo aggregator only; no independent web cross-check
  this round (prior candidates/backups docs were cross-verified).
- One session remains; all theses are short-horizon and re-verified live
  Friday 08:00 ET by the scheduled Research run before any order.