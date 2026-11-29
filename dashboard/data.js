window.DASHBOARD_DATA = {
 "pulled_at": "2026-11-27T18:31:35Z",
 "sessions_scanned": [
  "sess_00ws771eewjcwlqhxeng"
 ],
 "files_pulled": [
  "portfolio_local.json",
  "equity_snapshots.json",
  "settlement_local.json",
  "decisions.md",
  "risk_report-2026-11-27.md",
  "session_report-2026-11-27.md"
 ],
 "plan": {
  "approved_at": "2026-11-26",
  "approved_by": "user (chat approval of candidates-2026-11-26.md final 5 + backup-substitution condition)",
  "account": {
   "acc_id": "5830011",
   "market": 100
  },
  "session": {
   "date": "2026-11-27",
   "open_et": "09:30",
   "close_et": "13:00",
   "note": "Thanksgiving Friday early close; settlement at 13:00 ET regular close"
  },
  "equity_baseline_usd": 100000,
  "max_positions": 5,
  "target_weight_per_slot": 0.2,
  "hard_rules_ref": "agent/config/rules.md",
  "slots": [
   {
    "slot": 1,
    "primary": {
     "symbol": "US.ANF",
     "role": "CORE",
     "entry": "first pullback 168-171 preferred; ORB over first-15-min high only if flat-to-up open; skip if gap >4%",
     "levels_basis": "Wed 25 Nov close; re-anchor live at 09:30 ET"
    },
    "backups": [
     {
      "symbol": "US.KSS",
      "rank": 1,
      "entry": "pullback limit 25.40-26.00 preferred; ORB break 27.30 with volume, cap chase 27.80; SKIP if opens below 25.30 or retail tape down >2% at open",
      "note": "Q3 beat Tue 24 Nov (adj EPS 1.76 vs 0.10, guide raised), gap held; main-force +2.58M Tue; caveat: price ~22% above mean PT 21.73, negative ratings cluster = momentum/squeeze trade",
      "source": "backups-2026-11-26.md §4.1"
     },
     {
      "symbol": "US.RBLX",
      "rank": 2,
      "entry": "per alternate_ladder",
      "note": "re-verified second source; GAP REJECTED (stale catalyst, downgrade cluster) - never substitute GAP"
     }
    ]
   },
   {
    "slot": 2,
    "primary": {
     "symbol": "US.AMTM",
     "role": "CORE",
     "entry": "CONDITIONAL strength-only (user approved 2026-11-26, option 1): ORB over the LIVE first-15-min high (pre-plan 25.30-25.50) with volume, last >= 24.86 (Wed close), and no fresh negative catalyst in last 24h; pullback zone 24.40-24.80 DISABLED (a dip below Wed close is the distribution case being refused); stand aside if opens below 23.80; if the condition fails or ORB never fires -> skip AMTM for the session, slot 2 follows its backups (LDOS) per substitution_policy checkpoints, else cash",
     "levels_basis": "Wed 25 Nov close; re-anchor live",
     "entry_condition": {
      "approved_at": "2026-11-26",
      "approval": "user chat option 1 (risk-min review): AMTM = weakest core (Wed +0.24% flat vs peers +1.8..+9.3%; 5-day persistent net outflows, -10.7M latest bar)",
      "check_at": "entry trigger, by Executor: live quote + news_search last 24h before placing the order",
      "pass": "ORB break of live first-15-min high with volume AND last_price >= 24.86 AND no fresh negative catalyst (fraud / litigation / halt / guidance cut / downgrade cluster)",
      "fail_action": "skip US.AMTM for the session; slot 2 uses backups in rank order (US.LDOS) at their own entry triggers via substitution_policy checkpoints; else hold cash",
      "disabled_entry": "pullback 24.40-24.80 removed for AMTM only; other slots unchanged"
     }
    },
    "backups": [
     {
      "symbol": "US.LDOS",
      "rank": 1,
      "entry": "pullback limit 128.40-129.50; ORB break 131.20 with volume, cap chase 132.50; SKIP if opens below 126.40 or fresh budget-cut/shutdown headlines",
      "note": "PE ~11.8, JPM PT 142->146, Marine Corps contract; ex-div 15 Dec (no Friday impact)",
      "source": "backups-2026-11-26.md §4.2"
     },
     {
      "symbol": "US.HII",
      "rank": 2,
      "entry": "only if LDOS fails; price in ~0.47% ex-div headwind",
      "note": "EX-DIV FRI 27 NOV $1.41 - mechanical drop on scoring day; use reluctantly",
      "source": "backups-2026-11-26.md §3.2"
     }
    ]
   },
   {
    "slot": 3,
    "primary": {
     "symbol": "US.COGT",
     "role": "CORE",
     "entry": "pullback 33.50-34.50 preferred; ORB over 35.80-36.00 only if biotech sector green at open",
     "levels_basis": "Wed 25 Nov close; re-anchor live"
    },
    "backups": [
     {
      "symbol": "US.ABBV",
      "rank": 1,
      "entry": "pullback limit 294.00-297.00; ORB break 303.00 with volume, cap chase 305; SKIP if opens below 293.00 or healthcare reverses hard",
      "note": "RINVOQ vitiligo FDA approval 23 Nov; Tue inflow +27.9M (main +23.7M); mega-liquidity ballast-plus; not needed if COGT fills",
      "source": "backups-2026-11-26.md §4.3"
     },
     {
      "symbol": "US.VRDN",
      "rank": 2,
      "entry": "pullback 35.70-36.50; ORB only above 37.53 with volume; SKIP if opens below 34.75",
      "note": "CONDITIONAL: catalyst 19 Nov (stale-ish), Tue flow -3.36M despite +11.95% - require live tape/flow confirmation; CELC REJECTED (thin)",
      "source": "backups-2026-11-26.md §3.1"
     }
    ]
   },
   {
    "slot": 4,
    "primary": {
     "symbol": "US.DHT",
     "role": "CORE",
     "entry": "pullback 21.10-21.40; ORB over 21.75 only if Brent firm premarket; patient limits",
     "levels_basis": "Wed 25 Nov close; re-anchor live"
    },
    "backups": [
     {
      "symbol": "US.FRO",
      "rank": 1,
      "entry": "pullback limit 46.90-47.50; ORB break 48.12 with volume, cap chase 48.60; SKIP if opens below 46.30 or crude reverses >2% at open",
      "note": "Pareto Hold->Buy PT 51.20 (23 Nov); Tue flow +11.98M reversal; skip if DHT already filled (no double shipping)",
      "source": "backups-2026-11-26.md §4.4"
     },
     {
      "symbol": "US.EXE",
      "rank": 2,
      "entry": "CONDITIONAL: screener-verified only (Wed +5.37%, $156.5M turnover); Research must confirm catalyst/flow live before use",
      "note": "nat-gas weighted, oil thesis weaker than FRO; prefer INSM if unverified; STNG REJECTED (thin)",
      "source": "backups-2026-11-26.md §3.3"
     }
    ]
   },
   {
    "slot": 5,
    "primary": {
     "symbol": "US.AXON",
     "role": "SATELLITE",
     "entry": "pullback 325-332 ONLY; skip if opens +3% or more",
     "levels_basis": "Wed 25 Nov close; re-anchor live"
    },
    "backups": [
     "US.INSM",
     "US.RBLX",
     "US.KYMR"
    ],
    "backups_note": "all three re-verified via second independent sources 2026-11-26 (backups-2026-11-26.md §5); RBLX minor: CFO sold ~$796k 23 Nov (routine)"
   }
  ],
  "alternate_ladder": [
   {
    "symbol": "US.INSM",
    "role": "BALLAST",
    "entry": "limit 169.50-170.50, no signal needed; cash-deal arb ~2.7% capped; drop on any deal-break headline"
   },
   {
    "symbol": "US.RBLX",
    "role": "SATELLITE",
    "entry": "pullback 52.50-53.50 only; skip if Nasdaq futures red >1% at open"
   },
   {
    "symbol": "US.KYMR",
    "role": "SATELLITE",
    "entry": "ORB reclaim of 172 with volume only; size 10-15% if used"
   }
  ],
  "substitution_policy": {
   "purpose": "user condition 2026-11-26: maximise capital deployment if primary entry signals never fire",
   "checkpoints_et": [
    {
     "by": "10:30",
     "action": "slot unfilled -> attempt its sector-matched backup #1 (same ~20% size, same risk checks)"
    },
    {
     "by": "11:30",
     "action": "still unfilled -> attempt backup #2 or alternate_ladder name whose entry trigger is met"
    },
    {
     "by": "12:15",
     "action": "any empty slot -> deploy ballast US.INSM at limit near mid (no signal required) unless deal-break news; else hold cash"
    },
    {
     "by": "12:15",
     "action": "if fewer than 3 slots filled: prioritize INSM + strongest verified backups (KSS, ABBV) to satisfy >=3 holdings rather than forcing rejected names"
    }
   ],
   "constraints": [
    "substitution only BEFORE a fill; once filled, CORE holds to 13:00 ET close",
    "never exceed 5 positions or 40% per-ticker cap; every order still needs risk_report PASS",
    ">=3 holdings at settlement always satisfied by filled CORE slots",
    "exact ORB levels set live from first 15-min range; pre-plan levels are estimates",
    "premarket re-check ~09:00 ET: tariff headlines (ANF), oil (DHT), biotech tone (COGT), halts/news on all names"
   ]
  },
  "options_layer": {
   "approved_at": "2026-11-26",
   "mode": "hybrid: stocks + long-call satellites (user approved)",
   "constraints": "BUY single-leg long calls only to open; sell-to-close of owned calls only under exit_rule; expiry after challenge window; premium <=2% equity per name, <=4% total; limit near mid, no chasing; excluded from 40% cap; never replaces >=3 CORE stock holdings",
   "quotes_asof": "2026-11-26 (Wed 25 Nov close basis; re-quote live Friday before ordering)",
   "contracts": [
    {
     "symbol": "US.ANF261218C175000",
     "underlying": "US.ANF",
     "expiry": "2026-12-18",
     "strike": 175,
     "side": "BUY",
     "qty": 2,
     "limit_price": 8.85,
     "quote_bid_ask": [
      8.4,
      9.3
     ],
     "max_premium_usd": 1860,
     "note": "ATM-ish call on strongest-flow CORE name; enter alongside/after ANF stock fill; skip if ANF entry skipped"
    },
    {
     "symbol": "US.COGT261218C35000",
     "underlying": "US.COGT",
     "expiry": "2026-12-18",
     "strike": 35,
     "side": "BUY",
     "qty": 6,
     "limit_price": 2.8,
     "quote_bid_ask": [
      2.55,
      3.1
     ],
     "max_premium_usd": 1860,
     "note": "ATM call on FDA-approval momentum; enter alongside/after COGT stock fill; skip if COGT entry skipped"
    }
   ],
   "total_max_premium_usd": 3720,
   "exit_rule": {
    "adopted_at": "2026-11-26",
    "source": "user notes Value-Momentum 'sell to protect profits: 2R + bearish indicator turn', intraday-translated; agent/research/stop-management-notes-2026-11-26.md",
    "scope": "options_layer contracts ONLY; never stocks, never CORE",
    "trigger": "contract mark >= 2x average fill premium AND underlying bearish intraday (5-min 20 EMA below 40 EMA, OR price breaks session VWAP or first-hour low)",
    "action": "SELL TO CLOSE held qty (full or partial), limit near mid; one reprice toward bid allowed, else hold to close; record realized P&L in portfolio.json and decisions.md",
    "gate": "risk_check.py PASS with order reason=profit_protection_2R; executor verifies live quotes before acting",
    "window": "09:30-13:00 ET only"
   },
   "unfilled_policy": "if limit unfilled by 11:30 ET: one reprice toward ask allowed if total premium stays <=4% equity, else skip",
   "risk_note": "max loss = premium paid (3.72% equity worst case); wide spreads + IV spike vs last close (ANF 6.65->9.30 ask, COGT 1.38->3.10 ask) = do not chase"
  },
  "kill_switch": "any user stop/halt message cancels working orders and halts trading"
 },
 "portfolio": {
  "asof_et": "2026-11-27 13:00 (regular close)",
  "equity_usd": 99692.76,
  "cash_usd": 23620.99,
  "cash_available_usd": 23620.99,
  "cash_held_usd": 0,
  "positions": [
   {
    "symbol": "US.KSS",
    "kind": "stock",
    "qty": 690,
    "avg_price": 27.495,
    "last_price": 27.795
   },
   {
    "symbol": "US.AMTM",
    "kind": "stock",
    "qty": 750,
    "avg_price": 25.49,
    "last_price": 24.71
   },
   {
    "symbol": "US.INSM",
    "kind": "stock",
    "qty": 112,
    "avg_price": 170.5,
    "last_price": 170.59
   },
   {
    "symbol": "US.FRO",
    "kind": "stock",
    "qty": 404,
    "avg_price": 47.5,
    "last_price": 47.66
   }
  ],
  "orders_today": 6,
  "working_orders": [],
  "cancelled_orders": [
   {
    "symbol": "US.DHT",
    "order_id": "3156275",
    "reason": "10:30 checkpoint substitution to FRO (never DHT+FRO together)"
   },
   {
    "symbol": "US.COGT",
    "order_id": "3156276",
    "reason": "12:42:57 ET pre-close cancel (early vs 12:50 schedule: watcher wakes batched 52 min; limit 34.50 never approached, day low 35.52)"
   }
  ],
  "orders": [
   {
    "time_et": "09:57:58",
    "symbol": "US.KSS",
    "side": "BUY",
    "qty": 690,
    "limit_price": 27.6,
    "order_id": "3156247",
    "status": "FILLED"
   },
   {
    "time_et": "10:06:16",
    "symbol": "US.DHT",
    "side": "BUY",
    "qty": 897,
    "limit_price": 21.4,
    "order_id": "3156275",
    "status": "CANCELLED 10:21:43 (10:30 checkpoint sub to FRO)"
   },
   {
    "time_et": "10:06:17",
    "symbol": "US.COGT",
    "side": "BUY",
    "qty": 556,
    "limit_price": 34.5,
    "order_id": "3156276",
    "status": "CANCELLED 12:42:57 (pre-close hygiene)"
   },
   {
    "time_et": "10:20:57",
    "symbol": "US.AMTM",
    "side": "BUY",
    "qty": 750,
    "limit_price": 25.6,
    "order_id": "3156302",
    "status": "FILLED"
   },
   {
    "time_et": "10:21:49",
    "symbol": "US.FRO",
    "side": "BUY",
    "qty": 404,
    "limit_price": 47.5,
    "order_id": "3156305",
    "status": "FILLED"
   },
   {
    "time_et": "10:21:50",
    "symbol": "US.INSM",
    "side": "BUY",
    "qty": 112,
    "limit_price": 170.5,
    "order_id": "3156306",
    "status": "FILLED"
   }
  ],
  "fills": [
   {
    "time_et": "09:58:03",
    "symbol": "US.KSS",
    "qty": 690,
    "fill_price": 27.495,
    "order_id": "3156247",
    "verified": true
   },
   {
    "time_et": "10:21:00",
    "symbol": "US.AMTM",
    "qty": 750,
    "fill_price": 25.49,
    "order_id": "3156302",
    "verified": true
   },
   {
    "time_et": "10:51:03",
    "symbol": "US.INSM",
    "qty": 112,
    "fill_price": 170.5,
    "order_id": "3156306",
    "verified": true
   },
   {
    "time_et": "11:41:03",
    "symbol": "US.FRO",
    "qty": 404,
    "fill_price": 47.5,
    "order_id": "3156305",
    "verified": true
   }
  ],
  "premium_paid_usd": {},
  "provenance": "local MCP sim order/position records acc 5830011 market 100; order/fill times from sim_trade_history_order_list (create_time/update_time, microsecond epoch); settlement marks = sim_trade_position_list + cash_info read 13:00:13 ET"
 },
 "snapshots": [
  {
   "et_time": "2026-11-27 10:04",
   "equity_usd": 100140.46
  },
  {
   "et_time": "2026-11-27 10:22",
   "equity_usd": 100302.76
  },
  {
   "et_time": "2026-11-27 10:29",
   "equity_usd": 100416.91
  },
  {
   "et_time": "2026-11-27 10:40",
   "equity_usd": 100089.6
  },
  {
   "et_time": "2026-11-27 10:50",
   "equity_usd": 99943.18
  },
  {
   "et_time": "2026-11-27 11:00",
   "equity_usd": 99970.33
  },
  {
   "et_time": "2026-11-27 11:10",
   "equity_usd": 99822.99
  },
  {
   "et_time": "2026-11-27 11:20",
   "equity_usd": 99753.68
  },
  {
   "et_time": "2026-11-27 11:44",
   "equity_usd": 99873.34
  },
  {
   "et_time": "2026-11-27 11:50",
   "equity_usd": 99973.25
  },
  {
   "et_time": "2026-11-27 12:42",
   "equity_usd": 99729.36
  },
  {
   "et_time": "2026-11-27 13:00",
   "equity_usd": 99692.76
  }
 ],
 "decisions_md": "# Decision log — live session Fri 27 Nov 2026 (local execution fallback)\n\nCloud monitor lost broker tools; user authorized local execution via desktop\nMoomoo MCP into paper 5830011 only. All times ET.\n\n- 09:30 Open. Live first-15-min ORB highs (re-anchored from 1-min klines):\n  AMTM 25.49, COGT 36.39, DHT 22.16. Pre-plan levels superseded.\n- 09:30 Slot 5 AXON: SKIP per plan (open 355.00 = +3.48% vs Wed close; rule\n  \"skip if opens +3% or more\"). Slot 5 -> backups/ladder at checkpoints.\n- ~09:57 Slot 1: ANF open 174.42 (-1.43%) -> its ORB path disabled (flat-to-up\n  open required); pullback 168-171 far below tape (ANF ~183.8). KSS backup #1\n  substituted EARLY (user order sheet authorized): BUY 690 @ limit 27.60,\n  filled 690 @ 27.495 (order 3156247, status FILLED). Cost 18,971.55.\n  Entry basis: ORB reclaim 27.30, cap chase 27.80 — within plan backup rule.\n  PROVENANCE CORRECTION (10:14): this order was placed by the CLOUD Executor\n  (session sess_00wrlca2k24n4xskmngb, 14:58Z), not keyed manually.\n- 10:13 CLOUD DIAGNOSIS (background agent, read-only): broker tools WORK in\n  cloud (Executor synced 14:01Z, Risk 14:22Z; vault OAuth refreshed 14:57Z,\n  valid). \"No broker tool\" quote = Research child (no mcp_servers by design,\n  Yahoo fallback). \"Forbidden\" = live-account endpoints outside paper toolset.\n  REAL failure: 14:00Z monitor turn ran 72+ min > timeout_ms 600000; later\n  crons 409 \"session processing a turn\" -> no Slack output.\n  USER DECISION 10:14 (menu): LOCAL ONLY execution to the close. Applied:\n  pause_forward_schedule sched_fdeaede4999ef9bf1ee0f0d0 (status paused,\n  15:13:38Z) + cancel_forward_session sess_00wrlca2k24n4xskmngb (202 canceling).\n  Settlement schedule sched_e1f41d938a65561762987063 (18:05Z, fresh session)\n  untouched -> cloud still produces settlement report from broker truth.\n  Monitor cron to UNPAUSE or ARCHIVE after close (Sat 28 Nov archive deadline).\n- ~10:04 Slot 3 backup ABBV: SKIP (open 292.32 < 293.00 floor in backup rule).\n- 10:04 Options: ANF 175C SKIP (ANF stock entry skipped per options_layer note;\n  mark ~14.15 also far above 8.85 limit / $1,860 cap). COGT 35C: mark ~2.70,\n  within limit 2.80 — but gated on COGT STOCK fill first; not keyable yet.\n- 10:05 AMTM slot 2: strength-only condition NOT met (last 25.02 < ORB 25.49;\n  no break). Pullback disabled per user option 1. Watching; if no ORB fire by\n  10:30 checkpoint -> LDOS backup (its own triggers: pullback 128.40-129.50 /\n  ORB 131.20 cap 132.50; user sheet cap 130.00 tighter — use 130.00).\n- 10:06 risk_check.py PASS both tickets (equity 100,140.46; cash 81,027.46;\n  40% cap 40,056.18; orders_today 1->3). Placed resting intraday-only limits:\n  DHT BUY 897 @ 21.40 (order 3156275, WORKING) — slot 4 pullback zone top.\n  COGT BUY 556 @ 34.50 (order 3156276, WORKING) — slot 3 pullback zone top.\n  Verified via broker order records: status submitted/working, 0 filled.\n- Sector gates at open: XBI +0.73% (biotech green -> COGT ORB authorized);\n  BNO premarket +0.59% (Brent firm -> DHT ORB authorized).\n- Standing rules: CORE holds to 13:00 ET close; no stock exits; cancel all\n  working orders before 13:00; options 2R sell-to-close only; kill-switch any\n  user stop message.\n- 10:20 SLOT 2 FILLED: AMTM strength-only condition PASSED all three legs —\n  ORB break of live 25.49 at 10:13 (bar high 25.54), confirmation 10:17 bar\n  11,865 sh (~5x prior median), last 25.55 >= 24.86; 24h news sweep clean\n  (newest item ~29h old: UBS hold PT 23->26; PRE 14A proxy >24h, not negative).\n  risk_check PASS; BUY 750 @ limit 25.60 (order 3156302) FILLED 750 @ 25.49,\n  10:20:57 ET, cost 19,117.50. LDOS stood down (slot filled).\n- 10:22 CHECKPOINT 10:30 (run early, \"by 10:30\"): slot 4 DHT unfilled ->\n  substituted to backup #1 FRO per user sheet (\"never DHT+FRO together\"):\n  CANCELLED DHT limit 3156275 (0 fills), risk PASS, placed FRO BUY 404 @ 47.50\n  (3156305, working) = pullback zone 46.90-47.50 top. Slot 5 empty -> backup #1\n  INSM ballast: risk PASS, BUY 112 @ 170.50 (3156306, working) = ladder zone\n  169.50-170.50 top, no signal required. Slot 3 COGT limit 3156276 KEPT\n  (backup #1 ABBV is a plan SKIP: open 292.32 < 293.00 floor).\n  Cash after AMTM fill 61,909.96; equity mark 100,302.76 (KSS 27.87, AMTM 25.55).\n  If all three working limits fill: 5 holdings, cash ~4,442 — still enough for\n  COGT 35C x6 @ <=2.80 (1,620) once COGT stock fills.\n- 10:51 SLOT 5 FILLED: INSM 112 @ 170.50 (order 3156306), cost 19,096.00.\n  THREE holdings now (KSS, AMTM, INSM) — >=3 practice satisfied well before\n  close. Cash 42,813.96. Remaining working: COGT 34.50 (3156276), FRO 47.50\n  (3156305). Equity mark 11:00 = 99,970.33.\n- 11:41 SLOT 4 FILLED: FRO 404 @ 47.50 (order 3156305, update_time 1795797663\n  = 11:41:03 ET), cost 19,190.00. FOUR holdings (KSS, AMTM, INSM, FRO).\n  Cash 23,623.96. Only working ticket left: COGT 556 @ 34.50 (3156276).\n- 11:42 CHECKPOINT 11:30 (ran ~12 min LATE: watcher wakes for 11:29/11:39\n  arrived batched at 16:41Z; lateness logged, no order was missed — FRO filled\n  on its own resting limit). Only empty slot = 3 (COGT limit still working,\n  last 35.755 vs limit 34.50).\n  VRDN backup #2 REFUSED: plan condition requires live tape/flow confirmation.\n  quote_capital_flow US.VRDN last valid 11:42:11 ET = net -2,659,266 USD\n  (super -1,485,852; big -989,475) while price 39.20 = +3.4% vs Wed close\n  37.91. Same price-up / money-out divergence as Tue (-3.36M) -> confirmation\n  FAILS. Pullback zone 35.70-36.50 also not met; ORB 37.53 gapped through at\n  open 38.00 (no clean reclaim to trade).\n  KYMR ladder REFUSED: net flow -3,851,794 USD at 11:41:49 ET (big -549,570,\n  mid -522,250, small -2.78M) despite last 174.66 above the 172 reclaim level.\n  Satellite 10-15% size not justified into that outflow; risk-min stance.\n  RBLX ladder: pullback 52.50-53.50 not met (last 58.74) -> no.\n  DECISION: no new order. KEEP COGT 34.50 resting limit as the single slot-3\n  ticket (never two live tickets per slot); hold ~23.6k cash otherwise.\n  Equity mark 11:42 = 99,807.54 (-0.19% vs 100k start). Breaker (-10%) far.\n  AMTM 25.14 (-263 vs fill) held per CORE rule; no stock exits.\n- 11:44 BROKER VERIFICATION (sim_trade_cash_info + position_list, acc 5830011):\n  total_asset 99,873.34; mv 76,252.35; balance (free) 4,438.00; hold 19,182.99\n  (= COGT 556 x 34.50 resting limit). Positions confirmed: KSS 690 @ 27.495\n  (+58.65), AMTM 750 @ 25.49 (-258.75), INSM 112 @ 170.50 (+16.80),\n  FRO 404 @ 47.50 (+60.60). cash_usd in portfolio_local.json = TOTAL cash\n  (free + held); cash_available_usd = 4,438 is the only spendable amount while\n  the COGT limit rests. If COGT fills, free cash stays ~4,438 -> COGT 35C x6\n  @ <=2.80 (max 1,680, cap 1,860) still fits; no other new ticket fits.\n- 12:42 CHECKPOINT 12:15 (ran ~27 min LATE: watcher delivered the 17:00-17:40Z\n  polls + the 12:15 checkpoint as one batch at 17:42Z; 52-min silent gap from\n  11:50. No fills occurred in the gap - COGT 0 filled throughout).\n  Slot 3 still empty. VRDN last 38.72 (pullback zone 35.70-36.50 NOT met; ORB\n  37.53 gapped through at open 38.00; flow already refused at 11:42).\n  KYMR last 175.70 above the 172 reclaim but net flow -3.85M at 11:41 and only\n  18 min to the early close -> REFUSED (no fresh confirmation, no time edge).\n  RBLX pullback not met. Free cash 4,438 while COGT hold 19,182.99 -> a new\n  ~19.2k slot ticket was impossible without cancelling COGT first, and no\n  plan-valid trigger existed to justify that switch. DECISION: no new order.\n- 12:42:57 PRE-CLOSE CANCEL (early vs the 12:50 schedule): CANCELLED COGT\n  3156276, 0 fills, status 5 verified. Rationale: watcher wake delivery proved\n  unreliable (two batched late deliveries), so the \"nothing working into the\n  13:00 ET close\" rule was satisfied deterministically instead of by timer.\n  Limit 34.50 was 3.4% below tape (35.70) and day low 35.52 never approached\n  it -> negligible expected value lost. COGT 35C option stays SKIPPED (gated\n  on COGT stock fill, which never happened).\n  FINAL BOOK into close: 4 holdings KSS 690 @ 27.495, AMTM 750 @ 25.49,\n  INSM 112 @ 170.50, FRO 404 @ 47.50; cash 23,620.99 (all free);\n  equity 99,729.36 at 12:42. Orders today 6 (4 filled, 2 cancelled) - far\n  under the 200 executed-order cap; max single-name exposure ~19.2k = 19.2%\n  of initial assets, under the 40% cap; no options premium paid.\n- 13:00 REGULAR CLOSE (early close, Thanksgiving Friday). Final broker truth\n  (sim_trade_cash_info + position_list): total_asset 99,692.76; cash 23,620.99\n  (hold 0); mv 76,071.77. Marks: KSS 27.795 (+207.00), AMTM 24.71 (-585.00),\n  INSM 170.59 (+10.08), FRO 47.66 (+64.64). Session P&L -303.28 = -0.30% on\n  the 100,000 baseline. 4 holdings at close (>=3 practice met). No working\n  orders, no options premium, no stock exits (CORE hold rule honored).\n  AMTM was the only loser: strength-only ORB entry at 25.49 faded with the\n  tape; held per plan rather than stopped out intraday.\n- 13:05 CLOUD SETTLEMENT RUN completed (srun_b744011450b0984e54fffb4c,\n  sess_00ws771eewjcwlqhxeng, 72s, push_status succeeded -> Slack). It read the\n  three local files uploaded+bound at 18:04Z (decisions/portfolio/equity),\n  proving the new_session state handoff works. 6 artifacts delivered; the\n  report, risk audit and cloud decision log are saved under\n  evidence/2026-11-27/.\n  MARK RECONCILIATION: cloud broker read at ~13:05 ET gives KSS 27.77 /\n  equity 99,675.51; my local read at 13:00:13 ET gives KSS 27.795 / equity\n  99,692.76; a further read at ~13:07 gives 99,658.79. The deltas are\n  POST-CLOSE mark drift in sim cur_price, not a data error (the cloud report's\n  claim that my marks were \"11:41 intraday quotes\" is wrong - they came from\n  sim_trade_position_list at 13:00:13). Settlement basis for the challenge is\n  the 13:00 ET regular close: use 99,692.76 (-0.307%) as primary, cite\n  99,675.51 (-0.324%) as the cloud 13:05 print. Both are broker truth at\n  their own timestamps; difference $17.25 = 690 x 0.025 on KSS only.\n  DRAWDOWN DEFINITIONS: local -0.7211% is peak-to-trough (100,416.91 at 10:29\n  -> 99,692.76); cloud's \"-0.32%\" is close-vs-baseline. Use peak-to-trough.\n  EXPECTANCY: local -75.82/position uses close-time marks (avg win 93.91);\n  cloud -80.13/trade uses its 13:05 marks (avg win 88.16). Same structure:\n  75% win rate, one loser 6.6x the average winner.",
 "risk_md": "# Risk Report — Challenge Risk+Position\n\nAccount 5830011 (paper, market_id 100 / US). Role: independent risk gate + broker-truth source.\nNo order was placed, modified or cancelled in producing this report.\n\n---\n\n## SETTLEMENT AUDIT 2026-11-27 13:00 ET\n\n**Mode:** SETTLEMENT, READ-ONLY. Market closed (13:00 ET early close, Thanksgiving Friday).\n**Broker tools used:** `sim_trade_position_list` (acc 5830011, market 100) and `sim_trade_cash_info` — both returned `ret_code: 0 success`. Order records: `sim_trade_history_order_list` (market 100) — `ret_code: 0 success`.\n**Source of truth:** broker. File `portfolio-2026-11-27.json` cross-checked, not substituted.\n\n### 1. Broker-verified positions (as of 13:00 ET settlement)\n\n| Symbol | Qty | Avg cost | Last (broker) | Market value | Unrealized P&L | P&L % | Role (plan) |\n|---|---|---|---|---|---|---|---|\n| FRO | 404 | 47.50 | 47.66 | 19,254.64 | +64.64 | +0.3368% | CORE (slot 4, DHT→FRO sub) |\n| INSM | 112 | 170.50 | 170.59 | 19,106.08 | +10.08 | +0.0528% | BALLAST (slot 5 backup #1) |\n| AMTM | 750 | 25.49 | 24.71 | 18,532.50 | −585.00 | −3.0600% | CORE (slot 2) |\n| KSS | 690 | 27.495 | 27.77 | 19,161.30 | +189.75 | +1.0002% | CORE (slot 1, ANF→KSS sub) |\n| **Total** | **4 holdings** | | | **76,054.52** | **−320.53** | **−0.4200%** on cost | |\n\nPer-position arithmetic (qty × (last − avg)):\n- FRO: 404 × (47.66 − 47.50) = 404 × 0.16 = **+64.64**; MV 404 × 47.66 = 19,254.64\n- INSM: 112 × (170.59 − 170.50) = 112 × 0.09 = **+10.08**; MV 112 × 170.59 = 19,106.08\n- AMTM: 750 × (24.71 − 25.49) = 750 × (−0.78) = **−585.00**; MV 750 × 24.71 = 18,532.50\n- KSS: 690 × (27.77 − 27.495) = 690 × 0.275 = **+189.75**; MV 690 × 27.77 = 19,161.30\n\n### 2. Broker-verified cash and account totals\n\n| Field | Broker value (USD) |\n|---|---|\n| Free cash (`balance`) | 23,620.99 |\n| Held/frozen cash (`hold`) | 0.00 |\n| Total cash | 23,620.99 |\n| Long market value (`long_mv` / `mv`) | 76,054.52 |\n| Short MV | 0.00 |\n| **Total asset (`total_asset`)** | **99,675.51** |\n| Max buying power (long) | 123,296.50 |\n\nReconciliation: 76,054.52 + 23,620.99 = **99,675.51** ✓ equals `total_asset`.\n\n### 3. Total P&L vs $100,000 baseline\n\n- Total account P&L = 99,675.51 − 100,000.00 = **−324.49 USD**\n- Percent = −324.49 / 100,000 = **−0.32449%**\n\nDecomposition (auditable):\n- Sum of cost basis = (404×47.50) + (112×170.50) + (750×25.49) + (690×27.495)\n  = 19,190.00 + 19,096.00 + 19,117.50 + 18,971.55 = **76,375.05**\n- Cost basis + cash = 76,375.05 + 23,620.99 = 99,996.04 → **−3.96** vs 100k before marks\n- Unrealized marks = **−320.53**\n- Total = −3.96 + (−320.53) = **−324.49** ✓ matches `total_asset`\n- Note: the −3.96 pre-mark residual is derived arithmetic only (broker `realized_profit` is null); most consistent with commissions/fees on the 4 fills. **Not broker-labelled.**\n\n### 4. Holdings count at 13:00 ET close\n\n**4 holdings held at the close** → requirement \">= 3 holdings at settlement\" **MET** (4 ≥ 3).\nCORE count = 3 (KSS, AMTM, FRO) + 1 ballast (INSM) → \">= 3 CORE\" **MET**.\nDrawdown breaker: no trigger. Equity never near 90,000 (−10%); session low 99,675.51 (−0.32% vs baseline), intraday peak 100,416.91 → close −0.74% off peak.\n\n### 5. Cross-check vs /data/workspace/portfolio-2026-11-27.json\n\n| Item | File | Broker | Match |\n|---|---|---|---|\n| KSS qty / avg | 690 / 27.495 | 690 / 27.495 | ✓ |\n| AMTM qty / avg | 750 / 25.49 | 750 / 25.49 | ✓ |\n| INSM qty / avg | 112 / 170.50 | 112 / 170.50 | ✓ |\n| FRO qty / avg | 404 / 47.50 | 404 / 47.50 | ✓ |\n| AMTM last | 24.71 | 24.71 | ✓ |\n| INSM last | 170.59 | 170.59 | ✓ |\n| FRO last | 47.66 | 47.66 | ✓ |\n| **KSS last** | **27.795** | **27.77** | **✗ DISCREPANCY** |\n| Cash | 23,620.99 | 23,620.99 | ✓ |\n| Held cash | 0 | 0 | ✓ |\n| **Equity** | **99,692.76** | **99,675.51** | **✗ DISCREPANCY (−17.25)** |\n\n**Discrepancy detail (single root cause):**\n- KSS mark: file 27.795 vs broker close 27.77 → Δ −0.025/sh × 690 = **−17.25 MV**.\n- File-implied KSS MV = 690 × 27.795 = 19,178.55 vs broker 19,161.30 (−17.25).\n- File equity 99,692.76 − 17.25 = 99,675.51 = broker `total_asset` ✓ — the −17.25 equity gap is fully explained by the KSS mark.\n- File `provenance` states marks came from 11:41–11:42 ET `quote_stock_quote`, i.e. an intraday mark, not the 13:00 settlement print. Broker `cur_price` is the settlement mark.\n- No quantity, average-price, cash or non-KSS mark discrepancies. File `premium_paid_usd` {} consistent — no options held.\n\n**Settlement figures to submit: use broker values** — equity **99,675.51**, total P&L **−324.49 (−0.32449%)**, cash **23,620.99**, 4 holdings.\n\n### 6. Order records (broker, market 100, page has_more=false)\n\n| Order ID | Symbol | Side | Qty | Limit | Avg fill | Status | Note |\n|---|---|---|---|---|---|---|---|\n| 3156247 | KSS | BUY | 690 | 27.60 | 27.495 | FILLED (4) | slot1 sub for ANF; ORB reclaim 27.30 cap 27.80 |\n| 3156302 | AMTM | BUY | 750 | 25.60 | 25.49 | FILLED (4) | slot2 CORE strength-only ORB |\n| 3156305 | FRO | BUY | 404 | 47.50 | 47.50 | FILLED (4) | slot4 DHT→FRO at 10:30 checkpoint |\n| 3156306 | INSM | BUY | 112 | 170.50 | 170.50 | FILLED (4) | slot5 backup#1 ballast |\n| 3156275 | DHT | BUY | 897 | 21.40 | 0 | CANCELLED (5) | never filled |\n| 3156276 | COGT | BUY | 556 | 34.50 | 0 | CANCELLED (5) | never filled |\n\n- 4 filled + 2 cancelled = 6 order records, consistent with `orders_today: 6`.\n- **No working/open orders remain** (all 6 terminal: status 4 or 5); file `working_orders: []` confirmed.\n- Cancelled IDs match file exactly (DHT 3156275, COGT 3156276). Filled order IDs (3156247/3156302/3156305/3156306) are additionally broker-verified.\n\n### 7. Audit conclusion\n\n- Broker truth reconciled: MV 76,054.52 + cash 23,620.99 = 99,675.51.\n- Holdings 4 (3 CORE + 1 ballast) → ≥3 holdings and ≥3 CORE requirements satisfied at close.\n- No working orders; no orders placed in this audit.\n- One file discrepancy, fully explained: KSS mark 27.795 (11:41 intraday) vs 27.77 (13:00 close) → equity overstated by 17.25 in the file. **Submit broker equity 99,675.51 / P&L −324.49 (−0.32449%).**\n- Residual −3.96 vs a pure cost+marks reconciliation is derived (fees), not broker-labelled — flag if exact attribution is required.\n",
 "report_md": "# Session Report — Settlement\n## Moomoo x Qoder AI Trading Agent Challenge — paper account 5830011\n\n**Session:** Friday 27 November 2026, 09:30–13:00 ET (Thanksgiving Friday, early close)\n**Settlement:** regular-session closing prices at 13:00 ET\n**Report type:** READ-ONLY settlement. No orders placed, modified or cancelled after 13:00 ET.\n**Broker truth:** `sim_trade_position_list`, `sim_trade_cash_info`, `sim_trade_history_order_list`\n(acc 5830011, market 100, US) — all `ret_code: 0 success`, verified by Risk+Position at settlement.\n**Baseline:** $100,000.00 equity at session start.\n\n---\n\n## 1. Headline result\n\n| Metric | Value |\n|---|---|\n| Final equity (broker) | **$99,675.51** |\n| Total P&L vs $100k | **−$324.49 (−0.32449%)** |\n| Cash | $23,620.99 (all free, none held) |\n| Position market value | $76,054.52 |\n| Holdings at 13:00 ET close | **4** (requirement: ≥3) — **MET** |\n| CORE holdings | **3** (KSS, AMTM, FRO) — **MET** |\n| Day high equity | $100,416.91 (10:29 ET, +0.42%) |\n| Close vs day high | −0.74% |\n| Max drawdown vs baseline | −0.32% (breaker −10% never approached) |\n| Orders executed | 6 submitted → 4 filled, 2 cancelled, 0 working at close |\n| Options premium paid | $0.00 (no option position opened) |\n\nDecomposition of the −$324.49: cost basis $76,375.05 + cash $23,620.99 = $99,996.04\n(−$3.96 vs baseline, fees/rounding; broker `realized_profit` is null so this is derived),\nplus −$320.53 of unrealized marks = **−$324.49**.\n\n---\n\n## 2. Positions at settlement (broker closing marks)\n\n| Symbol | Role | Qty | Avg cost | Close | Cost basis | Market value | P&L $ | P&L % | Weight |\n|---|---|---|---|---|---|---|---|---|---|\n| KSS | CORE (slot 1, ANF→KSS) | 690 | 27.495 | 27.77 | 18,971.55 | 19,161.30 | **+189.75** | +1.000% | 19.2% |\n| AMTM | CORE (slot 2) | 750 | 25.49 | 24.71 | 19,117.50 | 18,532.50 | **−585.00** | −3.060% | 18.6% |\n| FRO | CORE (slot 4, DHT→FRO) | 404 | 47.50 | 47.66 | 19,190.00 | 19,254.64 | **+64.64** | +0.337% | 19.3% |\n| INSM | BALLAST (slot 5 backup) | 112 | 170.50 | 170.59 | 19,096.00 | 19,106.08 | **+10.08** | +0.053% | 19.2% |\n| **Total** | **4 holdings** | | | | **76,375.05** | **76,054.52** | **−320.53** | **−0.420%** | **76.3%** |\n\nPer-position arithmetic: qty × (close − avg cost).\n- KSS: 690 × 0.275 = +189.75\n- AMTM: 750 × (−0.78) = −585.00\n- FRO: 404 × 0.16 = +64.64\n- INSM: 112 × 0.09 = +10.08\n\nLargest single-name exposure: KSS $18,971.55 cost = **19.0%** of initial equity, well inside the\n40% per-ticker cap. No margin, no shorting, no options premium at risk.\n\n---\n\n## 3. Fills — all 4 confirmed against broker order records\n\n| # | Time ET | Symbol | Side | Qty | Limit | Fill price | Cost | Order ID | Status |\n|---|---|---|---|---|---|---|---|---|---|\n| 1 | ~09:57 | US.KSS | BUY | 690 | 27.60 | 27.495 | 18,971.55 | 3156247 | FILLED |\n| 2 | 10:20:57 | US.AMTM | BUY | 750 | 25.60 | 25.490 | 19,117.50 | 3156302 | FILLED |\n| 3 | 11:41:03 | US.FRO | BUY | 404 | 47.50 | 47.500 | 19,190.00 | 3156305 | FILLED |\n| 4 | 10:51 | US.INSM | BUY | 112 | 170.50 | 170.500 | 19,096.00 | 3156306 | FILLED |\n\nEvery fill printed at or better than its limit. No partials. No fill slippage beyond plan levels.\n\n### Cancelled — 0 fills on both\n| Symbol | Order ID | Reason |\n|---|---|---|\n| US.DHT | 3156275 | 10:30 substitution checkpoint → slot 4 switched to FRO (never DHT + FRO together) |\n| US.COGT | 3156276 | Pre-close cancel at 12:42:57 ET; limit 34.50 was 3.4% below tape (last 35.70, day low 35.52) — never approached |\n\n`working_orders` at close: **none** (verified). All 6 tickets terminal. 6 orders vs the 200-executed-order cap.\n\n---\n\n## 4. Substitution checkpoints — what the policy actually did\n\nPlan slots were 5 with a rank-ordered substitution policy at 10:30 / 11:30 / 12:15 ET.\n\n| Slot | Primary | Outcome | Final holder |\n|---|---|---|---|\n| 1 | ANF | Open 174.42 (−1.43%) → flat-to-up ORB path disabled; pullback 168–171 far below tape (~183.8). KSS backup #1 substituted early (authorized order sheet) at ORB reclaim 27.30, within the 27.80 chase cap | **KSS** FILLED |\n| 2 | AMTM | Strength-only condition PASSED all three legs at 10:20 — ORB break of live 25.49 (bar high 25.54), 10:17 volume 11,865 sh (~5x median), last 25.55 ≥ 24.86, 24h news clean | **AMTM** FILLED |\n| 3 | COGT | Resting limit 34.50 held all session; day low 35.52 never touched it. ABBV backup refused (open 292.32 < 293.00 floor). VRDN refused on flow divergence; KYMR refused on net outflow (−$3.85M); RBLX pullback not met | **CASH** (0 filled) |\n| 4 | DHT | Resting 897 @ 21.40 unfilled → 10:30 checkpoint cancelled and substituted to FRO 404 @ 47.50 (pullback zone 46.90–47.50 top) | **FRO** FILLED |\n| 5 | AXON | SKIP per plan (open 355.00 = +3.48%, rule: skip if opens ≥+3%). INSM ballast deployed at 170.50, no signal required per ladder | **INSM** FILLED |\n\nCheckpoint log: 10:30 ran early and cleanly (DHT→FRO, INSM deployed). 11:30 ran ~12 min late\n(batched watcher wakes) — no order missed, FRO filled on its own resting limit. 12:15 ran ~27 min\nlate; slot 3 remained empty and no plan-valid trigger existed, so no order was forced.\n≥3 holdings were satisfied at 10:51 ET, over two hours before close.\n\n### Options layer — 2 approved satellites, 0 executed\n| Contract | Approved | Outcome |\n|---|---|---|\n| US.ANF261218C175000 (2 @ 8.85) | gated on ANF stock fill | SKIPPED — ANF stock never entered; mark ~14.15 also ~60% above the 8.85 limit and past the $1,860 cap |\n| US.COGT261218C35000 (6 @ 2.80) | gated on COGT stock fill | SKIPPED — COGT stock never filled; mark ~2.70 was inside the limit but the gate never opened |\n\nResult: **$0 premium paid**, $0 of the $3,720 options budget deployed. No 2R sell-to-close event arose.\n\n---\n\n## 5. Risk management — what was enforced\n\n- **Deterministic gate:** `risk_check.py` was run and PASSed before every ticket; no hand-computed fallback was needed.\n- **Pre-trade checks:** equity $100,140.46, cash $81,027.46, 40% cap $40,056.18 at the 10:06 batch.\n- **Concentration:** all four names landed at 18.6–19.3% cost weight — near the 20% target, roughly half the 40% cap. No sector double-up (shipping: DHT vs FRO resolved to FRO only).\n- **CORE discipline:** no stock exits at any point. AMTM was −3.06% at the close and was *held*, per the CORE rule (no tight stops).\n- **Kill-switch:** never triggered; no halt message received.\n- **Late data handling:** two monitor checkpoints arrived late (12 and 27 min) because of batched watcher delivery. This was logged each time and mitigated by cancelling the last working ticket at 12:42:57 ET, satisfying the \"nothing working into the close\" rule deterministically rather than on a timer.\n\n---\n\n## 6. Risk-adjusted metrics (submission evidence)\n\n### Expectancy per trade — over the 4 confirmed fills\n| Component | Value |\n|---|---|\n| Win rate | 3 / 4 = **75.0%** |\n| Average win | (189.75 + 64.64 + 10.08) / 3 = **$88.16** |\n| Loss rate | 1 / 4 = 25.0% |\n| Average loss | **−$585.00** |\n| **Expectancy** | (0.75 × 88.16) − (0.25 × 585.00) = 66.12 − 146.25 = **−$80.13 per trade** |\n\nRead this honestly: the hit rate was good (3 of 4) but the single loser (AMTM, −$585) was ~6.6x\nthe average winner, so expectancy is negative. The distribution is not the problem — the loss\nsize is. An AMTM-sized loss needs roughly 3 average winners to offset it.\n\n### Sharpe estimate — from 15-min equity snapshots (ESTIMATE, single session)\n11 snapshot returns across 12 observations (10:04 → 13:00 ET), close mark corrected to the\nbroker settlement print of $99,675.51.\n\n| Component | Value |\n|---|---|\n| Mean snapshot return | −0.0422% per bar |\n| Std dev of returns | 0.1617% per bar |\n| Per-bar Sharpe | −0.26 |\n| Annualised (14 bars/day × 252 days) | **≈ −15.5** |\n\nLabel: **estimate only.** One session, 11 observations, and the snapshot spacing is irregular\n(8 to 52 minutes, because of batched watcher wakes) rather than a true 15-minute grid. Do not\ntreat this as a statistically meaningful Sharpe; it is directionally \"slightly negative, low\nvolatility\" — realised vol was ~0.16% per bar, i.e. the book moved very little either way.\n\n---\n\n## 7. What worked / what failed\n\n**Worked**\n1. **Substitution policy.** It did exactly its job: 2 of 5 slots (slots 1 and 4) would have been empty on primary entries alone, and both were filled by backups (KSS, FRO) that finished green. KSS was the best name in the book (+1.00%).\n2. **Conditional AMTM entry gate.** The strength-only rule let AMTM in on a genuine ORB break with 5x volume rather than on a passive dip. It was still the loser, but the entry was per plan, not a rule breach.\n3. **Refusing flow-divergent backups.** VRDN (+3.4% price, −$2.66M net flow) and KYMR (−$3.85M) were both declined at 11:30/12:15. Both would have been momentum chases into distribution; avoiding them protected capital.\n4. **Risk gates and pre-close hygiene.** Six terminal orders, zero working at close, no options premium at risk, max name 19.3%, breaker untouched.\n5. **≥3 holdings satisfied early** — 10:51 ET, not scrambling at 12:50.\n\n**Failed / weak**\n1. **Slot 3 never filled.** A single resting limit at 34.50 sat 3.4% below tape all session while the name traded 35.5–36.4. The pullback-zone entry was simply too far from where COGT actually traded — a limit nearer mid (or an ORB entry, which the plan authorised once XBI was green) would likely have filled. Cost: one fewer position, ~19k of cash idle, and the COGT option satellite auto-skipped with it.\n2. **AMTM was the wrong core.** Pre-trade risk review had already flagged it as the weakest (flat +0.24% vs peers +1.8–9.3%, 5-day net outflows −$10.7M). It broke out, filled, and gave back −3.06% — the entire session loss.\n3. **Monitor cadence reliability.** Batched watcher wakes produced 12- and 27-minute gaps plus a 52-minute silent stretch. No order was lost, but this is the single largest operational risk exposed today; it was mitigated by manual/deterministic cancels rather than fixed.\n4. **Options layer unused end-to-end.** Both satellites were gated behind stock fills and neither stock filled, so 3.7% of planned risk capacity went unexercised. Correct per plan, but it means the hybrid design was never actually tested live.\n\n**Net:** a −0.32% session. Defensive posture held (3 CORE + 1 ballast, 4 holdings, no premium burn),\nbut the P&L shortfall came from one oversized loser (AMTM) and one entry level that was never\nreachable (COGT).\n\n---\n\n## 8. File reconciliation note (for the record)\n\n`portfolio-2026-11-27.json` shows KSS last 27.795 and equity 99,692.76 — those marks were\ncaptured from 11:41–11:42 ET intraday quotes, not the settlement print. Broker close is\n**KSS 27.77 / equity $99,675.51**. Delta −$17.25. All other quantities, average prices, marks,\ncash and order records match broker truth exactly. **This report uses broker settlement numbers.**\nThe portfolio file is owned by Executor and was not modified by the coordinator.\n\n---\n\n*Sources: broker position/cash/order records (acc 5830011) via Risk+Position settlement audit\n(`risk_report.md`); `decisions-2026-11-27.md`; `portfolio-2026-11-27.json`;\n`equity-snapshots-2026-11-27.json`; `approved_plan.json`.*\n",
 "manual_orders_md": "",
 "settlement": {
  "session": "2026-11-27 09:30-13:00 ET (early close)",
  "account": "5830011 (paper)",
  "baseline_usd": 100000.0,
  "close_equity_usd": 99692.76,
  "total_return_pct": -0.3072,
  "session_pnl_usd": -307.24,
  "mark_basis": "broker sim_trade_position_list/cash_info read 13:00:13 ET (closest to the regular close)",
  "cloud_settlement_print": {
   "read_et": "2026-11-27 ~13:05",
   "equity_usd": 99675.51,
   "total_return_pct": -0.32449,
   "kss_close": 27.77,
   "note": "post-close sim mark drift vs the 13:00:13 read (KSS 27.795); delta 17.25 = 690 x 0.025. A ~13:07 read gave 99658.79, confirming drift."
  },
  "expectancy_cloud_variant_usd": -80.13,
  "max_drawdown_pct": -0.7211,
  "equity_peak_usd": 100416.91,
  "observations": 12,
  "avg_interval_minutes": 16,
  "sharpe_per_interval": -0.2512,
  "sharpe_annualized_approx": -19.689,
  "sharpe_note": "interval = consecutive equity snapshots (avg 16.0 min); annualized = per-interval Sharpe x sqrt(252 x 390/avg_min). Single-session estimate, wide error bars.",
  "holdings_at_close": 4,
  "per_position_pnl_usd": {
   "US.KSS": 207.0,
   "US.AMTM": -585.0,
   "US.INSM": 10.08,
   "US.FRO": 64.64
  },
  "win_rate": 0.75,
  "avg_win_usd": 93.91,
  "avg_loss_usd": -585.0,
  "expectancy_usd_per_position": -75.82,
  "invested_usd": 76071.77,
  "cash_usd": 23620.99,
  "largest_name_pct_of_baseline": 19.25,
  "orders_submitted": 6,
  "orders_filled": 4,
  "orders_cancelled": 2,
  "options_premium_usd": 0,
  "working_orders_at_close": 0
 }
};
