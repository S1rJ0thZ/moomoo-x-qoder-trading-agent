# Trading Agent — Design & Decision Log

Living document. Plain Markdown so any model/session can pick it up cold.
Update the Decision Log whenever a design decision changes.

## 1. Competition constraints (from handbook, verified 2026-11-26)

- Trading window: **17–28 Nov 2026**. Submission deadline: **30 Nov 2026, 23:59 SGT**.
- Final settlement: regular-market **closing prices on the final competition day**.
  Last regular session in the window = **Fri 27 Nov 2026** (Thanksgiving Friday,
  early close **13:00 ET** = Sat 28 Nov 02:00 SGT). Session opens 09:30 ET = Fri 22:30 SGT.
- **Today Thu 26 Nov 2026 = Thanksgiving: US market closed. Exactly ONE trading
  session remains (Fri 27 Nov, 3.5 hours).**
- Account: paper account **5830011** only (market_id 100, US). Never trade live accounts.
- Portfolio rules: **max 40% per ticker**, **at least 3 holdings**, no reset cards.
- After-hours trades on the final day do not count.
- Submission: presentation deck + runnable agent package + strategy explanation,
  risk limits, decision log, trade fills/results, demo of what worked/failed.

## 2. Infrastructure already in place (Forward Mode)

| Resource | ID | State |
|---|---|---|
| Vault `Moomoo-MCP` | vault_00wji8vvv5qf546gxj2h | MCP OAuth connected, auto-refresh |
| Skill `moomoo-skill` | skill_00wjijlh4zf9dyxsatku | v1.0.1, bound to executor/risk/research |
| Coordinator `Challenge Coordinator` | tmpl_f4cb8138f4dbfb253a7ce67f | prompts v3 + roster [Executor, Risk+Position, Research, self]; vault BOUND (session-level binding for children) but NO mcp_servers -> coordinator itself has no broker tools; schedule capability on |
| Executor | tmpl_d4fcaa2be8fe877c47f7d843 | vault+skill+files+mcp_servers [moomoo @ https://mcp.moomoo.com/mcp]; mcp_toolset always_allow reads + paper order tools; only agent that orders |
| Risk+Position | tmpl_ea34447ab82ef91963667af7 | vault+skill+files+mcp_servers [moomoo]; reads always_allow, ALL order tools always_deny (hard gate, not just prompt) |
| Research | tmpl_a13b1d4a08a8bb5d24d6803d | vault+skill+files; no mcp_servers; prompt order ban |
| Forward Files | file_00wldvsv3z7k19c4xzk3 (rules.md v4), file_00wldvtfd6cxtabwhj2x (approved_plan.json v2), file_00wl3smv7nif5w5kiq4i (candidates), file_00wl3snqhwp358c4kbak (backups) | mounted /data/workspace/<name>; session mounts come from the COORDINATOR template |
| Forward File risk gate | file_00wldvtwugfepqkwk333 (risk_check.py v2, validates 2R exits) | mounted on Coordinator AND Risk+Position (session-level mount must be on coordinator) |
| Schedule pre-market | sched_6640708bb1fe9f2ad86a816d | once Fri 27 Nov 08:00 ET (13:00Z); auto-archives after run; Slack sink |
| Schedule session monitor | sched_fdeaede4999ef9bf1ee0f0d0 | cron */15 9-12 * * 5 America/New_York; reuse_session; max_attempts 1 (no retry = no double orders); Slack sink. **ARCHIVE SAT 28 NOV** (create API has no stop_at) |
| Schedule settlement report | sched_e1f41d938a65561762987063 | once Fri 27 Nov 13:05 ET (18:05Z); read-only; auto-archives; Slack sink |
| Schedule Wed post-close refresh | sched_8a4d0a79d5e31b3663ba0007 | once Wed 25 Nov 16:10 ET (2026-11-26T21:10Z); READ-ONLY closes+flow+news refresh -> Slack; no orders/plan edits; auto-archives (scripts/close_refresh_2026_11_26.py) |
| Environment | env_00wjhgtjt8n41ihl84ze | default |
| Identity | idn_3749834a99e71661dd5a4962 | QCA Console Admin |
| Slack channel | channel-f3517565-a5ea-4df6-aaf9-e4aee234f5bd (#moomoo-trader-alerts, room C0CLCNM6EGP) | CONNECTED 2026-11-26; bound to coordinator; all 3 production schedules deliver final responses via sinks (group target) |

Wiring script: scripts/wire_forward.py (run once 2026-11-26; re-running duplicates
resources). Prompt/file updates afterwards: scripts/apply_updates_2026_11_26.py
(uploads new snapshots, rebinds, re-applies prompts; creates nothing). Wiring fixes
after smoke #1: scripts/fix_wiring_2026_11_26.py (idempotent; vault/MCP/mount/sink).
If rules.md / approved_plan.json change locally, RE-UPLOAD and rebind (cloud copies
are snapshots, not synced) — and keep risk_check.py bound to the COORDINATOR too,
or it will not mount in scheduled sessions.

Local desktop MCP keeps SG Margin access (user-supervised). Cloud vault is the
competition path. PAT lives in `.env` (git-ignored); never print or commit it.

## 3. Agent architecture (agreed direction, v1)

Forward primitives: template = agent; coordinator = multiagent roster; child
agents = separate templates; shared sandbox filesystem = cross-agent memory.

```
COORDINATOR "Supervisor trader" (no vault, never trades)
 ├── EXECUTOR (vault; ONLY agent that orders; approved_plan.json gate)
 ├── RISK+POSITION (merged; vault for reads; prompt forbids placing orders)
 └── RESEARCH (vault for Moomoo data reads + web; propose-only, prompt order ban)
 [NEWS monitor: phase 2]  [ADVISOR: phase 3, advice only]
```

- Retail-trader persona: no HFT / low-latency strategies.
- Monitor every 10–15 min during market hours only; never weekends.
- Credentials only on agents that need them (coordinator: none).
- Pin strategy file versions per executor clone; mid-competition edits must not
  silently change live behavior.

### Shared file contract (model-transferrable: Markdown + JSON only)

| Path | Owner (only writer) | Content |
|---|---|---|
| config/rules.md | coordinator | competition + risk rules, hard limits |
| state/portfolio.json | executor | positions, cash, orders, fills |
| state/risk_report.md | risk+position | sizing math, concentration, drawdown checks |
| strategies/<name>.md | research (pinned per executor) | thesis, entry/exit rules, risk params |
| journal/decisions.md | coordinator | dated decision log for submission |
| news/alerts.md | news (phase 2) | deal-breaker / event alerts |

## 4. Decision log

- 2026-11-25: Forward Mode chosen over Managed (schedules + IM channels needed).
- 2026-11-25: Vault recreated in Forward with MCP OAuth (paper-only strategy).
- 2026-11-26: Local Bolt/Slack-CLI path abandoned; handbook Slack channel path chosen.
- 2026-11-26: Risk + Position agents MERGED for v1 (user agreed).
- 2026-11-26: Short-term priority forced by timeline: one session left. Long-horizon
  material (Adam Khoo / EIN55 fundamental notes) used only as quality filters,
  not as month-long strategies.
- 2026-11-26: Monitoring cadence 10–15 min (user's event notes); cheap now because
  only one session remains.
- 2026-11-26: Settlement-at-close implies positions must be HELD into the final
  close: pure intraday flat-at-close strategies (e.g. ORB alone) would leave 0
  holdings at settlement and breach the >=3 holdings rule. ORB usable only as
  entry-timing inside a hold-to-settlement swing plan.
- 2026-11-26: DECISION 1 = 1a: ORB/first-pullback entry timing on Fri 27 Nov,
  hold to 13:00 ET close. **5 positions**, of which >=3 are CORE (no tight stops,
  held no matter what); satellites may carry stops. Target ~20% per ticker
  (hard cap 40%).
- 2026-11-26: DECISION 2 = 2a: executor auto-places paper orders ONLY from the
  user-approved candidate list/sizes; user kill-switch anytime; manual order-list
  fallback if Moomoo connection fails.
- 2026-11-26: DECISION 3 = 3a: research proposes candidates + thesis + sizing;
  USER approves the final manual list before Friday. No unattended adoption.
- 2026-11-26: DECISION 4 = connect Slack on FRIDAY before the 22:30 SGT session
  (user time-constrained); step-by-step guide provided in chat 2026-11-26.
- 2026-11-26: USER APPROVED final 5 (ANF/AMTM/COGT/DHT core + AXON satellite)
  WITH CONDITION: backup substitution ladder so capital is deployed even if
  primary entry signals never fire. Persisted in state/approved_plan.json
  (checkpoints 10:30 / 11:30 / 12:15 ET; INSM ballast default). Extra
  sector-matched backups under research (backups-2026-11-26.md).
- 2026-11-26: Backups research COMPLETE (backups-2026-11-26.md): slot backups
  KSS (retail), LDOS (defense), ABBV (healthcare), FRO (tankers) — all verified
  vs hard filters; GAP/CELC/KTOS/AVAV/PSN/STNG/CACI REJECTED; VRDN/HII/EXE
  conditional #2s (HII ex-div Fri $1.41 headwind). INSM/RBLX/KYMR confirmed by
  second independent sources. Folded into approved_plan.json slot backups +
  12:15 min-holdings fallback (INSM + KSS + ABBV if <3 slots fill).
- 2026-11-26: USER APPROVED HYBRID strategy (stocks + long-call option satellites)
  and authorized applying system prompts to Forward templates + creating schedules.
  Options layer: BUY-only single-leg Dec 18 2026 calls — ANF $175C x2 (limit 8.85,
  max $1,860) + COGT $35C x6 (limit 2.80, max $1,860); total premium <=3.72% equity
  (cap 4%, per-name cap 2%). Quotes 26 Nov: ANF 8.40/9.30, COGT 2.55/3.10 — wide
  spreads + IV spike, limit-at-mid only. Dec 18 expiry avoids ITM auto-exercise
  inside the window. Options excluded from 40% cap (handbook). rules.md updated.
- 2026-11-26: Kelly/conviction tilt REJECTED by user: keep equal-weight ~20% per slot.
  One session does not reward Kelly sizing vs the concentration risk it adds
  (event slide 34 mentions Kelly; expectancy formula slide 33 adopted as report metric).
- 2026-11-26: D1 APPROVED: settlement report adds expectancy per trade + Sharpe estimate
  from 15-min equity snapshots (equity_snapshots.json, executor appends each cycle).
- 2026-11-26: D2 APPROVED: executor verifies every order against broker order records
  (order id = submission, not fill); only confirmed fills enter portfolio.json.
  Slack notifications: coordinator relays order/fill events + checkpoint outcomes to
  the channel once connected Friday; trading never waits on Slack.
- 2026-11-26: D3 APPROVED: deterministic scripts/risk_check.py is the risk gate (mounted
  on Risk+Position); LLM prose math only as fallback when script cannot run.
- 2026-11-26: D4 APPROVED: local dashboard built Fri pre-session (local only), populated
  post-settlement; SUBMISSION_TODO.md stored at repo root for post-settlement reference.
- 2026-11-26: Slack CONNECTED EARLY (user, ahead of Friday): channel #moomoo-trader-alerts
  bound to Coordinator Channels tab; bot display name moomoo-qoder-agent (Slack-side
  label only; routing by token/channel ID, names cosmetic). Coordinator status reply in
  Slack proved mounted approved_plan.json loads in cloud. Prompt fixed: channel stated
  CONNECTED (agent had assumed "not yet" from old Friday wording); invented "go" gate
  removed (schedules pre-authorized); rules.md clarifies flat cloud mount paths.
- 2026-11-26: D7 RESOLVED: user's notes rule (Value-Momentum "sell to protect profits:
  2R + bearish indicator turn") ADOPTED for the TWO OPTION CALLS ONLY, intraday-translated:
  mark >= 2x avg fill premium AND underlying bearish (5-min 20 EMA < 40 EMA or break of
  session VWAP / first-hour low) -> sell-to-close limit near mid, one reprice toward bid.
  Stocks/CORE unchanged (no exits before 13:00 ET). rules.md sell-to-close clause fixed;
  risk_check.py validates SELL exits (owned option qty + reason=profit_protection_2R).
  Analysis: agent/research/stop-management-notes-2026-11-26.md.
- 2026-11-26: Post-close review/re-plan layer APPROVED as roadmap only (option A):
  document now, build after settlement; see Phase 2 roadmap under §5. User's
  long-term intent: keep this agent running for real income, likely migrating
  orchestration to Codex (no Qoder Pro subscription). Portability principle:
  the "brain" (prompts.md, rules.md, approved_plan.json, risk_check.py, research
  docs, dashboard) is plain Markdown/JSON/Python and model-agnostic by design;
  only the Qoder Forward scaffolding (templates/schedules/vaults/sinks/Files API)
  is platform-specific and would need re-hosting (local cron/VPS + Slack webhook
  + Moomoo MCP/OpenAPI).
- 2026-11-26: Cloud wiring design: local repo invisible to cloud sessions ->
  rules.md / approved_plan.json / candidates md / backups md uploaded as Forward
  Files, mounted /data/workspace/<filename>; prompts reference mount paths.
  Research + Risk templates ALSO get the vault (Moomoo data reads); order ban
  enforced by prompt (only Executor orders). Coordinator: no vault, multiagent
  roster [executor, risk, research, self]. Monitor schedule uses reuse_session
  for state continuity; broker positions remain source of truth.
- 2026-11-26: SMOKE TEST #1 (sched_63f7df1b87a2a3b5175dfe24, session
  sess_00wlcqey68yrkegzprbf) FAILED 3/6 items; zero orders. Root causes (verified
  via session events + template GETs + docs):
  (a) Vaults bind at SESSION creation from the COORDINATOR template — coordinator
  had vaults {} so no scheduled session ever got Moomoo OAuth; child threads share
  session vaults but need their own mcp_servers entry matching the vault credential
  URL (https://mcp.moomoo.com/mcp). Executor/Risk had mcp_servers [] -> no broker tools.
  (b) File mounts are session-level from the coordinator template; risk_check.py was
  bound only to Risk -> never present in the shared sandbox.
  (c) Schedules had no sinks -> no Slack delivery (IM replies route via the channel
  binding, scheduled runs need an explicit sink).
  FIX (scripts/fix_wiring_2026_11_26.py, applied + GET-verified): coordinator gets
  vault + risk_check.py mount but still NO mcp_servers (cannot call broker itself);
  Executor/Risk get mcp_servers [moomoo] + mcp_toolset policies (Executor: reads +
  sim_trade order tools always_allow; Risk: reads allow, ALL order tools always_deny
  — deterministic, not just prompt); all 3 production schedules get sink
  {im_channel, channel-f3517565..., group C0CLCNM6EGP}. Prompts v3: coordinator told
  it has no broker tools (delegate reads) and no Slack tool (final response IS the
  Slack delivery). Smoke #2 = manual schedule sched_1fa9be63edaa0d21289af449
  (scripts/smoke_rerun_2026_11_26.py; ARCHIVE after verification).
- 2026-11-26 (late): RULES AUDIT (agent/research/rules-audit-2026-11-26.md): full
  handbook re-read + event-slide photos re-verified. ">=3 holdings at settlement"
  is NOT a published hard rule: handbook requires >=3 tickers only to deploy full
  capital under the 40% cap ("Holding Cash is Optional"); T&C clause 32 makes T&Cs
  prevail over deck material (slide 19 states >=3 flatly). Hard rules vs suggested
  practices catalogued in the audit. Attribution-only correction (option A)
  proposed but NOT adopted; records still label >=3 as a rule; trading behavior
  unaffected either way (plan holds 5 slots).
- 2026-11-27 (live): CLOUD MONITOR JAM diagnosed + fixed. Not wiring/OAuth: the
  14:00Z monitor turn overran execution.timeout_ms 600000 (ran 74 min); later
  crons rejected 409 "session processing a turn" (max_concurrent_runs 1,
  reuse_session) -> no Slack output; coordinator misread silence as missing
  broker tools (Research is tool-less by design; Forbidden = live-account
  endpoints). Cloud Executor DID trade (KSS 3156247 filled 14:58Z). USER chose
  LOCAL-ONLY execution to the close: pause_forward_schedule (monitor cron) +
  cancel_forward_session(sess_00wrlca2k24n4xskmngb) applied 15:13-15:14Z.
  Stale-belief issue: IM thread sess_00wjt9ihqaa68f3n2087 born 25 Nov pre-Slack
  keeps reporting "no Slack binding"; binding is platform-side (Channels tab +
  schedule sinks), agent has no Slack tool to introspect. USER APPROVED
  post-close bot fix: prompts v4 (Slack binding platform-side / never report
  missing; status replies must delegate fresh broker reads, not thread memory)
  + apply_updates re-run + monitor timeout raise + unpause-or-archive decision.
  Apply AFTER 13:00 ET close only.
- 2026-11-27 (post-close): SESSION COMPLETE + APPROVED BOT FIX APPLIED.
  Local execution finished 4/5 slots (KSS 690@27.495, AMTM 750@25.49,
  INSM 112@170.50, FRO 404@47.50); COGT limit cancelled 12:42:57 ET (0 fills,
  day low 35.52 never reached 34.50) so nothing rested into the 13:00 close.
  Close-time broker equity 99,692.76 (-0.307%); cloud 13:05 print 99,675.51
  (-0.324%) — delta is post-close sim mark drift on KSS (27.795 -> 27.77),
  not a data error. Peak-to-trough drawdown -0.72%; expectancy -75.82/position
  (75% win rate, one loser 6.6x the avg win); $0 options premium; 6 orders.
  State handoff PROVEN: scripts/upload_close_state_2026_11_27.py uploaded
  decisions/portfolio/equity (file_00ws6uhamglqa75gk8fg, file_00ws6uhx8kwzlpoffupl,
  file_00ws6uiivpon5ki7ki7q) and bound them to the coordinator at 18:04Z; the
  18:05Z settlement new_session (sess_00ws771eewjcwlqhxeng, srun_b744011450b0984e54fffb4c,
  72s, Slack push succeeded) read them and delivered 6 artifacts, saved locally
  under evidence/2026-11-27/ via scripts/fetch_settlement_artifacts_2026_11_27.py
  (content endpoint returns a presigned URL envelope — follow it, not the JSON).
  Prompts v4 applied to all 4 templates via scripts/apply_updates_2026_11_26.py
  (rules file_00ws7ht78wa9to9jwpqg, plan file_00ws7httfzmkhu5vyn4h, risk_check
  file_00ws7hutb09oh8d836ed): session-scoped sandbox + mounted dated files;
  Slack delivery platform-side and never reportable as missing; status answers
  require fresh delegated broker reads; Research tool-less BY DESIGN (not a
  fault); keep turns inside timeout_ms; Executor cash balance-vs-hold semantics,
  cancel-primary-before-backup, deterministic pre-close cancel; Risk timestamps
  every read and labels post-close drift. Monitor cron ARCHIVED 18:08:36Z
  (sched_fdeaede4999ef9bf1ee0f0d0, upcoming_runs_at []) instead of unpausing —
  no challenge session remains; recreate for Phase-2 if needed.
  Operational lesson: local watcher wakes arrived batched (12/27/52-min gaps),
  so time-critical actions were taken deterministically, not on timers.
  Next: submission package (SUBMISSION_TODO.md) due Mon 30 Nov 23:59 SGT.
- 2026-11-26 (late): OPTION 1 APPROVED by user (risk-min review): AMTM conditional
  strength-only entry. Evidence: weakest core (Wed +0.24% flat vs peers
  +1.8..+9.3%; 5-day persistent net outflows, -10.7M latest bar). Mechanism in
  approved_plan.json slot 2 entry_condition: Executor checks live quote + last-24h
  news at the entry trigger; PASS = ORB break of the live first-15-min high with
  volume AND last >= 24.86 (Wed close) AND no fresh negative catalyst; pullback
  24.40-24.80 DISABLED for AMTM only (a dip below Wed close is the distribution
  case being refused); FAIL = skip AMTM for the session, slot 2 -> LDOS via
  substitution checkpoints, else cash. No prompt / schedule / risk-gate changes.
  Re-uploaded + verified via scripts/apply_updates_2026_11_26.py: plan
  file_00wq3o4qmm4u983wqily (rules file_00wq3o4cjqbk1ch1pkix, risk_check
  file_00wq3o565z1mpm2cj5z2) bound on all 4 templates, stale bindings removed;
  cloud size_bytes == local (9878). Other 4 slots, weights, options layer unchanged.

## 5. Revised build plan (compressed for the single remaining session)

- Phase 0 (today, market closed): rules file + system prompts + state schemas;
  research agent vets a candidate list of >=3 US tickers (sector strength via
  Finviz-style screens, momentum, unusual activity, news deal-breaker check);
  user APPROVES the candidate list and sizing before the session.
- Phase 1 (today): executor + risk templates tested with read-only calls and
  dry-run order lists; coordinator roster wired.
- Phase 2 (Fri 27 Nov, 22:30 SGT onward): schedule-driven session: pre-market
  scan ~21:00 SGT, then 10–15 min monitor loop; executor places limit/market
  paper orders per approved plan; risk agent checks each fill; hold to 13:00 ET.
- Phase 3 (Sat–Mon): Slack alerts retrospective + submission package (deck,
  decision log, fills, demo). Slack channel can be connected any time.

### Phase 2 roadmap (APPROVED 2026-11-26, option A — build AFTER settlement)

Post-Close Review / Re-plan layer: daily ~16:30 ET cron (after regular close)
that reads portfolio.json + equity_snapshots.json + decisions.md + the day's
fills, grades what worked/failed, and drafts the NEXT session's plan as a
PROPOSAL to Slack. User-approval gate unchanged (DECISION 3): nothing edits
approved_plan.json without an explicit user yes. Completes the daily loop:
review -> re-plan -> pre-market verify -> execute -> review. Prototype = the
one-off Wed post-close refresh schedule (sched_8a4d0a79d5e31b3663ba0007).
Cite in the submission deck as the reusability roadmap. No live payoff inside
the challenge (no session after Fri 27 Nov).

## 6. Open decisions

All four architecture decisions RESOLVED 2026-11-26 (see Decision Log).
Remaining human gate: user approval of the final candidate list (research
output: agent/research/candidates-2026-11-26.md) before Fri 27 Nov session.

## 7. User notes inventory (source: C:\Users\jotha\Desktop\FINANCIAL EDUCATION.zip)

467 files, ~130 MB. Mostly course screenshots (AAG FA Training mods 7–12).
Usable text/doc sources:
- Beat the Market 2024: DS Hammer Strategy, High probability trading strategies (short-term)
- Quant Finance/Back-testing/MA strategy backtest.docx (backtest method reference)
- EIN55 course notes + Adam Khoo PDFs (long-horizon fundamental filters)
- Event notes (in chat): ORB starter, Finviz sector rotation, institutional copy
  (13F lag ~45 days: NOT usable in a 1-session window), 10–15 min research cadence.
Vet claims against external sources before use; do not ingest blindly.