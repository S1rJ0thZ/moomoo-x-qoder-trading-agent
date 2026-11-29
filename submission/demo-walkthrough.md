# Demo walkthrough — what fired, what passed, what filled, what alerted

An annotated evidence sequence for the live session (Fri 27 Nov 2026) and the
post-close fix. Each step points at a concrete artifact; screenshots are in
`evidence/2026-11-27/` and `state/settlement/`.

## Step 1 — Schedule fires (cloud)

- Settlement schedule `sched_e1f41d938a65561762987063` fired 18:05Z into a **fresh**
  session `sess_00ws771eewjcwlqhxeng`, run `srun_b744011450b0984e54fffb4c`.
- It read the mounted dated files (`decisions-2026-11-27.md`,
  `portfolio-2026-11-27.json`, `equity-snapshots-2026-11-27.json`) uploaded at 18:04Z —
  proof that cross-session handoff works only through mounted Forward Files.
- Evidence: `AGENT_DESIGN.md` §4 (27 Nov entries); `state/settlement/session_report-2026-11-27.md`.
- The 15-min monitor cron `sched_fdeaede4999ef9bf1ee0f0d0` fired repeatedly during the
  session until paused 15:13:38Z; archived 27 Nov 18:08:36Z post-close.

## Step 2 — Risk gate PASS before every ticket

- Deterministic gate: `python3 risk_check.py --plan approved_plan.json --portfolio
  portfolio.json --order '<ticket>'`; PASS/FAIL pasted verbatim into `risk_report.md`.
- Six verbatim demo runs (PASS and real FAILs: 40% cap, cash/no-margin, stock SELL,
  missing exit reason, and the same SELL passing with `reason=profit_protection_2R`):
  `submission/risk-evidence.md` §3.
- Live gate outputs: `state/settlement/risk_report-2026-11-27.md` (settlement audit,
  broker-verified, read-only).

## Step 3 — Order placed, then fill verified

- Executor (cloud) placed KSS 3156247 at 09:57:58; local desktop MCP placed the rest
  after the user-approved local-only switch at 10:14 ET.
- An order id means SUBMITTED. Fills were confirmed against
  `sim_trade_history_order_list`: KSS 09:58:03, AMTM 10:21:00, INSM 10:51:03,
  FRO 11:41:03. Full cross-check table: `submission/results.md` §1.
- Pre-close hygiene: COGT 3156276 cancelled 12:42:57 (early, because watcher wakes were
  batched); broker status 5 confirmed; zero working orders into the 13:00 close.

## Step 4 — Slack alert path (platform-side)

- No agent holds a Slack tool. Delivery is the schedule sink / IM binding on
  `#moomoo-trader-alerts` (channel-f3517565-a5ea-4df6-aaf9-e4aee234f5bd).
- The settlement run's final response was delivered with `push_status=succeeded`
  (run record, `AGENT_DESIGN.md` §4). Alerts live in the final response text:
  orders, confirmed fills, checkpoint outcomes, kill-switch confirmations.
- Honest failure: off-hours reports parroted stale "no Slack binding" thread history.
  Prompts v4 now forbid that claim and require fresh delegated broker reads.

## Step 5 — Dashboard updates (read-only pull)

- `scripts/pull_cloud_state.py` (Files API, read-only) and
  `scripts/build_dashboard_settlement.py` (local settlement record) write
  `dashboard/data.js`; `dashboard/index.html` auto-reloads every 60 s.
- Settlement render, full page: `evidence/2026-11-27/dashboard-settlement.png`
  (also copied to `state/settlement/`).
- Slide-ready crops: `evidence/2026-11-27/dash-book-slide.png` (account + book +
  options) and `evidence/2026-11-27/dash-metrics-wide.png` (equity curve, Sharpe /
  expectancy / drawdown, order + fill tables).

![Dashboard book at settlement](../evidence/2026-11-27/dash-book-wide.png)

![Dashboard metrics and fills](../evidence/2026-11-27/dash-metrics-wide.png)

## Failure annotations (the honest list)

1. **Cloud jam.** 14:00Z monitor turn ran 72+ min > `execution.timeout_ms` 600000; the
   single session slot then returned 409 "Session is currently processing a turn" for
   every later cron; Slack silent. Not a credential fault (vault OAuth valid; Executor
   and Risk broker reads worked). Fix: local-only execution to the close, monitor
   paused then archived, prompts v4 keep runs inside the timeout.
2. **Batched/late watcher wakes** (12 / 27 / 52 min). Logged each time; no order missed
   because resting limits filled on their own; pre-close cancel made deterministic.
3. **Options never entered.** Wide spreads + unmet entry gates → $0 premium. Accepted.
4. **COGT limit never approached** (day low 35.52 vs limit 34.50) → slot 3 empty;
   cancelled pre-close rather than chased.
5. **Momentum chases refused** on live negative capital flow (VRDN −$2.66M,
   KYMR −$3.85M) exactly as the plan's confirmation gate required.
6. **Single-session metrics are estimates.** Sharpe −19.69 annualised and expectancy
   −$75.82 carry wide error bars; cloud drifted-mark variants disclosed side by side.