# Decision log — live session Fri 27 Nov 2026 (local execution fallback)

Cloud monitor lost broker tools; user authorized local execution via desktop
Moomoo MCP into paper 5830011 only. All times ET.

- 09:30 Open. Live first-15-min ORB highs (re-anchored from 1-min klines):
  AMTM 25.49, COGT 36.39, DHT 22.16. Pre-plan levels superseded.
- 09:30 Slot 5 AXON: SKIP per plan (open 355.00 = +3.48% vs Wed close; rule
  "skip if opens +3% or more"). Slot 5 -> backups/ladder at checkpoints.
- ~09:57 Slot 1: ANF open 174.42 (-1.43%) -> its ORB path disabled (flat-to-up
  open required); pullback 168-171 far below tape (ANF ~183.8). KSS backup #1
  substituted EARLY (user order sheet authorized): BUY 690 @ limit 27.60,
  filled 690 @ 27.495 (order 3156247, status FILLED). Cost 18,971.55.
  Entry basis: ORB reclaim 27.30, cap chase 27.80 — within plan backup rule.
  PROVENANCE CORRECTION (10:14): this order was placed by the CLOUD Executor
  (session sess_00wrlca2k24n4xskmngb, 14:58Z), not keyed manually.
- 10:13 CLOUD DIAGNOSIS (background agent, read-only): broker tools WORK in
  cloud (Executor synced 14:01Z, Risk 14:22Z; vault OAuth refreshed 14:57Z,
  valid). "No broker tool" quote = Research child (no mcp_servers by design,
  Yahoo fallback). "Forbidden" = live-account endpoints outside paper toolset.
  REAL failure: 14:00Z monitor turn ran 72+ min > timeout_ms 600000; later
  crons 409 "session processing a turn" -> no Slack output.
  USER DECISION 10:14 (menu): LOCAL ONLY execution to the close. Applied:
  pause_forward_schedule sched_fdeaede4999ef9bf1ee0f0d0 (status paused,
  15:13:38Z) + cancel_forward_session sess_00wrlca2k24n4xskmngb (202 canceling).
  Settlement schedule sched_e1f41d938a65561762987063 (18:05Z, fresh session)
  untouched -> cloud still produces settlement report from broker truth.
  Monitor cron to UNPAUSE or ARCHIVE after close (Sat 28 Nov archive deadline).
- ~10:04 Slot 3 backup ABBV: SKIP (open 292.32 < 293.00 floor in backup rule).
- 10:04 Options: ANF 175C SKIP (ANF stock entry skipped per options_layer note;
  mark ~14.15 also far above 8.85 limit / $1,860 cap). COGT 35C: mark ~2.70,
  within limit 2.80 — but gated on COGT STOCK fill first; not keyable yet.
- 10:05 AMTM slot 2: strength-only condition NOT met (last 25.02 < ORB 25.49;
  no break). Pullback disabled per user option 1. Watching; if no ORB fire by
  10:30 checkpoint -> LDOS backup (its own triggers: pullback 128.40-129.50 /
  ORB 131.20 cap 132.50; user sheet cap 130.00 tighter — use 130.00).
- 10:06 risk_check.py PASS both tickets (equity 100,140.46; cash 81,027.46;
  40% cap 40,056.18; orders_today 1->3). Placed resting intraday-only limits:
  DHT BUY 897 @ 21.40 (order 3156275, WORKING) — slot 4 pullback zone top.
  COGT BUY 556 @ 34.50 (order 3156276, WORKING) — slot 3 pullback zone top.
  Verified via broker order records: status submitted/working, 0 filled.
- Sector gates at open: XBI +0.73% (biotech green -> COGT ORB authorized);
  BNO premarket +0.59% (Brent firm -> DHT ORB authorized).
- Standing rules: CORE holds to 13:00 ET close; no stock exits; cancel all
  working orders before 13:00; options 2R sell-to-close only; kill-switch any
  user stop message.
- 10:20 SLOT 2 FILLED: AMTM strength-only condition PASSED all three legs —
  ORB break of live 25.49 at 10:13 (bar high 25.54), confirmation 10:17 bar
  11,865 sh (~5x prior median), last 25.55 >= 24.86; 24h news sweep clean
  (newest item ~29h old: UBS hold PT 23->26; PRE 14A proxy >24h, not negative).
  risk_check PASS; BUY 750 @ limit 25.60 (order 3156302) FILLED 750 @ 25.49,
  10:20:57 ET, cost 19,117.50. LDOS stood down (slot filled).
- 10:22 CHECKPOINT 10:30 (run early, "by 10:30"): slot 4 DHT unfilled ->
  substituted to backup #1 FRO per user sheet ("never DHT+FRO together"):
  CANCELLED DHT limit 3156275 (0 fills), risk PASS, placed FRO BUY 404 @ 47.50
  (3156305, working) = pullback zone 46.90-47.50 top. Slot 5 empty -> backup #1
  INSM ballast: risk PASS, BUY 112 @ 170.50 (3156306, working) = ladder zone
  169.50-170.50 top, no signal required. Slot 3 COGT limit 3156276 KEPT
  (backup #1 ABBV is a plan SKIP: open 292.32 < 293.00 floor).
  Cash after AMTM fill 61,909.96; equity mark 100,302.76 (KSS 27.87, AMTM 25.55).
  If all three working limits fill: 5 holdings, cash ~4,442 — still enough for
  COGT 35C x6 @ <=2.80 (1,620) once COGT stock fills.
- 10:51 SLOT 5 FILLED: INSM 112 @ 170.50 (order 3156306), cost 19,096.00.
  THREE holdings now (KSS, AMTM, INSM) — >=3 practice satisfied well before
  close. Cash 42,813.96. Remaining working: COGT 34.50 (3156276), FRO 47.50
  (3156305). Equity mark 11:00 = 99,970.33.
- 11:41 SLOT 4 FILLED: FRO 404 @ 47.50 (order 3156305, update_time 1795797663
  = 11:41:03 ET), cost 19,190.00. FOUR holdings (KSS, AMTM, INSM, FRO).
  Cash 23,623.96. Only working ticket left: COGT 556 @ 34.50 (3156276).
- 11:42 CHECKPOINT 11:30 (ran ~12 min LATE: watcher wakes for 11:29/11:39
  arrived batched at 16:41Z; lateness logged, no order was missed — FRO filled
  on its own resting limit). Only empty slot = 3 (COGT limit still working,
  last 35.755 vs limit 34.50).
  VRDN backup #2 REFUSED: plan condition requires live tape/flow confirmation.
  quote_capital_flow US.VRDN last valid 11:42:11 ET = net -2,659,266 USD
  (super -1,485,852; big -989,475) while price 39.20 = +3.4% vs Wed close
  37.91. Same price-up / money-out divergence as Tue (-3.36M) -> confirmation
  FAILS. Pullback zone 35.70-36.50 also not met; ORB 37.53 gapped through at
  open 38.00 (no clean reclaim to trade).
  KYMR ladder REFUSED: net flow -3,851,794 USD at 11:41:49 ET (big -549,570,
  mid -522,250, small -2.78M) despite last 174.66 above the 172 reclaim level.
  Satellite 10-15% size not justified into that outflow; risk-min stance.
  RBLX ladder: pullback 52.50-53.50 not met (last 58.74) -> no.
  DECISION: no new order. KEEP COGT 34.50 resting limit as the single slot-3
  ticket (never two live tickets per slot); hold ~23.6k cash otherwise.
  Equity mark 11:42 = 99,807.54 (-0.19% vs 100k start). Breaker (-10%) far.
  AMTM 25.14 (-263 vs fill) held per CORE rule; no stock exits.
- 11:44 BROKER VERIFICATION (sim_trade_cash_info + position_list, acc 5830011):
  total_asset 99,873.34; mv 76,252.35; balance (free) 4,438.00; hold 19,182.99
  (= COGT 556 x 34.50 resting limit). Positions confirmed: KSS 690 @ 27.495
  (+58.65), AMTM 750 @ 25.49 (-258.75), INSM 112 @ 170.50 (+16.80),
  FRO 404 @ 47.50 (+60.60). cash_usd in portfolio_local.json = TOTAL cash
  (free + held); cash_available_usd = 4,438 is the only spendable amount while
  the COGT limit rests. If COGT fills, free cash stays ~4,438 -> COGT 35C x6
  @ <=2.80 (max 1,680, cap 1,860) still fits; no other new ticket fits.
- 12:42 CHECKPOINT 12:15 (ran ~27 min LATE: watcher delivered the 17:00-17:40Z
  polls + the 12:15 checkpoint as one batch at 17:42Z; 52-min silent gap from
  11:50. No fills occurred in the gap - COGT 0 filled throughout).
  Slot 3 still empty. VRDN last 38.72 (pullback zone 35.70-36.50 NOT met; ORB
  37.53 gapped through at open 38.00; flow already refused at 11:42).
  KYMR last 175.70 above the 172 reclaim but net flow -3.85M at 11:41 and only
  18 min to the early close -> REFUSED (no fresh confirmation, no time edge).
  RBLX pullback not met. Free cash 4,438 while COGT hold 19,182.99 -> a new
  ~19.2k slot ticket was impossible without cancelling COGT first, and no
  plan-valid trigger existed to justify that switch. DECISION: no new order.
- 12:42:57 PRE-CLOSE CANCEL (early vs the 12:50 schedule): CANCELLED COGT
  3156276, 0 fills, status 5 verified. Rationale: watcher wake delivery proved
  unreliable (two batched late deliveries), so the "nothing working into the
  13:00 ET close" rule was satisfied deterministically instead of by timer.
  Limit 34.50 was 3.4% below tape (35.70) and day low 35.52 never approached
  it -> negligible expected value lost. COGT 35C option stays SKIPPED (gated
  on COGT stock fill, which never happened).
  FINAL BOOK into close: 4 holdings KSS 690 @ 27.495, AMTM 750 @ 25.49,
  INSM 112 @ 170.50, FRO 404 @ 47.50; cash 23,620.99 (all free);
  equity 99,729.36 at 12:42. Orders today 6 (4 filled, 2 cancelled) - far
  under the 200 executed-order cap; max single-name exposure ~19.2k = 19.2%
  of initial assets, under the 40% cap; no options premium paid.
- 13:00 REGULAR CLOSE (early close, Thanksgiving Friday). Final broker truth
  (sim_trade_cash_info + position_list): total_asset 99,692.76; cash 23,620.99
  (hold 0); mv 76,071.77. Marks: KSS 27.795 (+207.00), AMTM 24.71 (-585.00),
  INSM 170.59 (+10.08), FRO 47.66 (+64.64). Session P&L -303.28 = -0.30% on
  the 100,000 baseline. 4 holdings at close (>=3 practice met). No working
  orders, no options premium, no stock exits (CORE hold rule honored).
  AMTM was the only loser: strength-only ORB entry at 25.49 faded with the
  tape; held per plan rather than stopped out intraday.
- 13:05 CLOUD SETTLEMENT RUN completed (srun_b744011450b0984e54fffb4c,
  sess_00ws771eewjcwlqhxeng, 72s, push_status succeeded -> Slack). It read the
  three local files uploaded+bound at 18:04Z (decisions/portfolio/equity),
  proving the new_session state handoff works. 6 artifacts delivered; the
  report, risk audit and cloud decision log are saved under
  evidence/2026-11-27/.
  MARK RECONCILIATION: cloud broker read at ~13:05 ET gives KSS 27.77 /
  equity 99,675.51; my local read at 13:00:13 ET gives KSS 27.795 / equity
  99,692.76; a further read at ~13:07 gives 99,658.79. The deltas are
  POST-CLOSE mark drift in sim cur_price, not a data error (the cloud report's
  claim that my marks were "11:41 intraday quotes" is wrong - they came from
  sim_trade_position_list at 13:00:13). Settlement basis for the challenge is
  the 13:00 ET regular close: use 99,692.76 (-0.307%) as primary, cite
  99,675.51 (-0.324%) as the cloud 13:05 print. Both are broker truth at
  their own timestamps; difference $17.25 = 690 x 0.025 on KSS only.
  DRAWDOWN DEFINITIONS: local -0.7211% is peak-to-trough (100,416.91 at 10:29
  -> 99,692.76); cloud's "-0.32%" is close-vs-baseline. Use peak-to-trough.
  EXPECTANCY: local -75.82/position uses close-time marks (avg win 93.91);
  cloud -80.13/trade uses its 13:05 marks (avg win 88.16). Same structure:
  75% win rate, one loser 6.6x the average winner.

---

# Appendix A — cloud coordinator decision log (settlement session)

# Decision log — live session Fri 27 Nov 2026 (local execution fallback)

Cloud monitor lost broker tools; user authorized local execution via desktop
Moomoo MCP into paper 5830011 only. All times ET.

- 09:30 Open. Live first-15-min ORB highs (re-anchored from 1-min klines):
  AMTM 25.49, COGT 36.39, DHT 22.16. Pre-plan levels superseded.
- 09:30 Slot 5 AXON: SKIP per plan (open 355.00 = +3.48% vs Wed close; rule
  "skip if opens +3% or more"). Slot 5 -> backups/ladder at checkpoints.
- ~09:57 Slot 1: ANF open 174.42 (-1.43%) -> its ORB path disabled (flat-to-up
  open required); pullback 168-171 far below tape (ANF ~183.8). KSS backup #1
  substituted EARLY (user order sheet authorized): BUY 690 @ limit 27.60,
  filled 690 @ 27.495 (order 3156247, status FILLED). Cost 18,971.55.
  Entry basis: ORB reclaim 27.30, cap chase 27.80 — within plan backup rule.
  PROVENANCE CORRECTION (10:14): this order was placed by the CLOUD Executor
  (session sess_00wrlca2k24n4xskmngb, 14:58Z), not keyed manually.
- 10:13 CLOUD DIAGNOSIS (background agent, read-only): broker tools WORK in
  cloud (Executor synced 14:01Z, Risk 14:22Z; vault OAuth refreshed 14:57Z,
  valid). "No broker tool" quote = Research child (no mcp_servers by design,
  Yahoo fallback). "Forbidden" = live-account endpoints outside paper toolset.
  REAL failure: 14:00Z monitor turn ran 72+ min > timeout_ms 600000; later
  crons 409 "session processing a turn" -> no Slack output.
  USER DECISION 10:14 (menu): LOCAL ONLY execution to the close. Applied:
  pause_forward_schedule sched_fdeaede4999ef9bf1ee0f0d0 (status paused,
  15:13:38Z) + cancel_forward_session sess_00wrlca2k24n4xskmngb (202 canceling).
  Settlement schedule sched_e1f41d938a65561762987063 (18:05Z, fresh session)
  untouched -> cloud still produces settlement report from broker truth.
  Monitor cron to UNPAUSE or ARCHIVE after close (Sat 28 Nov archive deadline).
- ~10:04 Slot 3 backup ABBV: SKIP (open 292.32 < 293.00 floor in backup rule).
- 10:04 Options: ANF 175C SKIP (ANF stock entry skipped per options_layer note;
  mark ~14.15 also far above 8.85 limit / $1,860 cap). COGT 35C: mark ~2.70,
  within limit 2.80 — but gated on COGT STOCK fill first; not keyable yet.
- 10:05 AMTM slot 2: strength-only condition NOT met (last 25.02 < ORB 25.49;
  no break). Pullback disabled per user option 1. Watching; if no ORB fire by
  10:30 checkpoint -> LDOS backup (its own triggers: pullback 128.40-129.50 /
  ORB 131.20 cap 132.50; user sheet cap 130.00 tighter — use 130.00).
- 10:06 risk_check.py PASS both tickets (equity 100,140.46; cash 81,027.46;
  40% cap 40,056.18; orders_today 1->3). Placed resting intraday-only limits:
  DHT BUY 897 @ 21.40 (order 3156275, WORKING) — slot 4 pullback zone top.
  COGT BUY 556 @ 34.50 (order 3156276, WORKING) — slot 3 pullback zone top.
  Verified via broker order records: status submitted/working, 0 filled.
- Sector gates at open: XBI +0.73% (biotech green -> COGT ORB authorized);
  BNO premarket +0.59% (Brent firm -> DHT ORB authorized).
- Standing rules: CORE holds to 13:00 ET close; no stock exits; cancel all
  working orders before 13:00; options 2R sell-to-close only; kill-switch any
  user stop message.
- 10:20 SLOT 2 FILLED: AMTM strength-only condition PASSED all three legs —
  ORB break of live 25.49 at 10:13 (bar high 25.54), confirmation 10:17 bar
  11,865 sh (~5x prior median), last 25.55 >= 24.86; 24h news sweep clean
  (newest item ~29h old: UBS hold PT 23->26; PRE 14A proxy >24h, not negative).
  risk_check PASS; BUY 750 @ limit 25.60 (order 3156302) FILLED 750 @ 25.49,
  10:20:57 ET, cost 19,117.50. LDOS stood down (slot filled).
- 10:22 CHECKPOINT 10:30 (run early, "by 10:30"): slot 4 DHT unfilled ->
  substituted to backup #1 FRO per user sheet ("never DHT+FRO together"):
  CANCELLED DHT limit 3156275 (0 fills), risk PASS, placed FRO BUY 404 @ 47.50
  (3156305, working) = pullback zone 46.90-47.50 top. Slot 5 empty -> backup #1
  INSM ballast: risk PASS, BUY 112 @ 170.50 (3156306, working) = ladder zone
  169.50-170.50 top, no signal required. Slot 3 COGT limit 3156276 KEPT
  (backup #1 ABBV is a plan SKIP: open 292.32 < 293.00 floor).
  Cash after AMTM fill 61,909.96; equity mark 100,302.76 (KSS 27.87, AMTM 25.55).
  If all three working limits fill: 5 holdings, cash ~4,442 — still enough for
  COGT 35C x6 @ <=2.80 (1,620) once COGT stock fills.
- 10:51 SLOT 5 FILLED: INSM 112 @ 170.50 (order 3156306), cost 19,096.00.
  THREE holdings now (KSS, AMTM, INSM) — >=3 practice satisfied well before
  close. Cash 42,813.96. Remaining working: COGT 34.50 (3156276), FRO 47.50
  (3156305). Equity mark 11:00 = 99,970.33.
- 11:41 SLOT 4 FILLED: FRO 404 @ 47.50 (order 3156305, update_time 1795797663
  = 11:41:03 ET), cost 19,190.00. FOUR holdings (KSS, AMTM, INSM, FRO).
  Cash 23,623.96. Only working ticket left: COGT 556 @ 34.50 (3156276).
- 11:42 CHECKPOINT 11:30 (ran ~12 min LATE: watcher wakes for 11:29/11:39
  arrived batched at 16:41Z; lateness logged, no order was missed — FRO filled
  on its own resting limit). Only empty slot = 3 (COGT limit still working,
  last 35.755 vs limit 34.50).
  VRDN backup #2 REFUSED: plan condition requires live tape/flow confirmation.
  quote_capital_flow US.VRDN last valid 11:42:11 ET = net -2,659,266 USD
  (super -1,485,852; big -989,475) while price 39.20 = +3.4% vs Wed close
  37.91. Same price-up / money-out divergence as Tue (-3.36M) -> confirmation
  FAILS. Pullback zone 35.70-36.50 also not met; ORB 37.53 gapped through at
  open 38.00 (no clean reclaim to trade).
  KYMR ladder REFUSED: net flow -3,851,794 USD at 11:41:49 ET (big -549,570,
  mid -522,250, small -2.78M) despite last 174.66 above the 172 reclaim level.
  Satellite 10-15% size not justified into that outflow; risk-min stance.
  RBLX ladder: pullback 52.50-53.50 not met (last 58.74) -> no.
  DECISION: no new order. KEEP COGT 34.50 resting limit as the single slot-3
  ticket (never two live tickets per slot); hold ~23.6k cash otherwise.
  Equity mark 11:42 = 99,807.54 (-0.19% vs 100k start). Breaker (-10%) far.
  AMTM 25.14 (-263 vs fill) held per CORE rule; no stock exits.
- 11:44 BROKER VERIFICATION (sim_trade_cash_info + position_list, acc 5830011):
  total_asset 99,873.34; mv 76,252.35; balance (free) 4,438.00; hold 19,182.99
  (= COGT 556 x 34.50 resting limit). Positions confirmed: KSS 690 @ 27.495
  (+58.65), AMTM 750 @ 25.49 (-258.75), INSM 112 @ 170.50 (+16.80),
  FRO 404 @ 47.50 (+60.60). cash_usd in portfolio_local.json = TOTAL cash
  (free + held); cash_available_usd = 4,438 is the only spendable amount while
  the COGT limit rests. If COGT fills, free cash stays ~4,438 -> COGT 35C x6
  @ <=2.80 (max 1,680, cap 1,860) still fits; no other new ticket fits.
- 12:42 CHECKPOINT 12:15 (ran ~27 min LATE: watcher delivered the 17:00-17:40Z
  polls + the 12:15 checkpoint as one batch at 17:42Z; 52-min silent gap from
  11:50. No fills occurred in the gap - COGT 0 filled throughout).
  Slot 3 still empty. VRDN last 38.72 (pullback zone 35.70-36.50 NOT met; ORB
  37.53 gapped through at open 38.00; flow already refused at 11:42).
  KYMR last 175.70 above the 172 reclaim but net flow -3.85M at 11:41 and only
  18 min to the early close -> REFUSED (no fresh confirmation, no time edge).
  RBLX pullback not met. Free cash 4,438 while COGT hold 19,182.99 -> a new
  ~19.2k slot ticket was impossible without cancelling COGT first, and no
  plan-valid trigger existed to justify that switch. DECISION: no new order.
- 12:42:57 PRE-CLOSE CANCEL (early vs the 12:50 schedule): CANCELLED COGT
  3156276, 0 fills, status 5 verified. Rationale: watcher wake delivery proved
  unreliable (two batched late deliveries), so the "nothing working into the
  13:00 ET close" rule was satisfied deterministically instead of by timer.
  Limit 34.50 was 3.4% below tape (35.70) and day low 35.52 never approached
  it -> negligible expected value lost. COGT 35C option stays SKIPPED (gated
  on COGT stock fill, which never happened).
  FINAL BOOK into close: 4 holdings KSS 690 @ 27.495, AMTM 750 @ 25.49,
  INSM 112 @ 170.50, FRO 404 @ 47.50; cash 23,620.99 (all free);
  equity 99,729.36 at 12:42. Orders today 6 (4 filled, 2 cancelled) - far
  under the 200 executed-order cap; max single-name exposure ~19.2k = 19.2%
  of initial assets, under the 40% cap; no options premium paid.
- 13:00 CLOSE / SETTLEMENT (coordinator, read-only, NO orders after 13:00). Broker truth
  via Risk+Position: sim_trade_position_list + sim_trade_cash_info + sim_trade_history_order_list,
  acc 5830011, all ret_code 0. FINAL: 4 holdings, 3 CORE (KSS 690@27.495 close 27.77;
  AMTM 750@25.49 close 24.71; FRO 404@47.50 close 47.66) + INSM 112@170.50 close 170.59
  ballast. Cash 23,620.99 (all free, 0 held). MV 76,054.52. Total asset 99,675.51 =
  -324.49 vs $100k (-0.32449%). >=3 holdings MET; >=3 CORE MET. 4 filled / 2 cancelled /
  0 working. Options premium paid $0 (both satellites gated on stock fills that never came).
  MARK CORRECTION: portfolio-2026-11-27.json carries KSS 27.795 / equity 99,692.76 from
  11:41-11:42 ET intraday quotes; settlement print is 27.77 / 99,675.51 (delta -17.25).
  Submission evidence uses broker numbers; portfolio file (Executor-owned) left unmodified.
  METRICS: expectancy/trade = (0.75 x 88.16) - (0.25 x 585.00) = -80.13; Sharpe estimate
  from 11 snapshot returns, mean -0.0422%/bar sd 0.1617%/bar => per-bar -0.26, annualised
  ~-15.5 (ESTIMATE, single session, irregular spacing). No drawdown breaker, no kill-switch.
  Post-session TODO (not trading): monitor cron sched_fdeaede4999ef9bf1ee0f0d0 remains
  PAUSED -> archive by Sat 28 Nov deadline; settlement schedule untouched/complete.


---

# Appendix B — post-close entries (local repo, dated)

- 2026-11-27 ~13:05 ET: cloud settlement session sess_00ws771eewjcwlqhxeng (run
  srun_b744011450b0984e54fffb4c) read the uploaded dated files and delivered six
  artifacts; Slack push_status=succeeded. Mark reconciliation: local 13:00:13 read
  99,692.76 is primary; cloud ~13:05 print 99,675.51 = post-close sim drift.
- 2026-11-27 post-close (user-approved): prompts v4 applied via
  scripts/apply_updates_2026_11_26.py (session-scoped sandbox, Slack platform-side,
  fresh-read status answers, Research tool-less by design, run-inside-timeout).
- 2026-11-27 18:08:36Z: monitor cron sched_fdeaede4999ef9bf1ee0f0d0 ARCHIVED
  (create API has no stop_at; leaving it live would fire Fri 4 Dec).
- 2026-11-28: submission package assembled (deck, runnable zip, strategy.md,
  risk-evidence.md, this merged log, results tables, demo walkthrough).
