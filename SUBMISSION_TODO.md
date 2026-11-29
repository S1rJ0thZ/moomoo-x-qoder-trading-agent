# Submission To-Do List — Moomoo x Qoder Challenge

Stored 2026-11-26 for reference AFTER settlement. Deadline: **Mon 30 Nov 2026, 23:59 SGT**.
Judging weights (event slide, may change): Trade Strategy Modeling 55% (risk-adjusted
return / Sharpe 25% + strategy & risk design 30%), Qoder Use 30%, Easy to reuse 15%.
Owner legend: **Qoder** = agent work in this repo; **User** = you.

## 0. Friday pre-session (Fri 27 Nov, SGT daytime, before 22:30)

- [x] User: connect Slack channel — DONE 2026-11-26 (early): #moomoo-trader-alerts bound
      to Coordinator; hello/status test passed. Bot Slack name moomoo-qoder-agent (cosmetic).
- [x] Qoder: local dashboard BUILT + browser-tested 2026-11-26 (D4, auto-pull approved):
      dashboard/index.html (self-contained, 6 panels) + scripts/pull_cloud_state.py
      (read-only Files API pull → state/cloud/ + dashboard/data.js). Agents now
      DeliverArtifacts state files each run (prompts v3.1). Friday: run
      `python scripts/pull_cloud_state.py --loop 900` in background; page auto-reloads
      every 60 s. Tested with smoke #2 artifacts ($100k equity, decision log).
- [x] Qoder: read-only cloud smoke tests. #1 (sched_63f7df1b87a2a3b5175dfe24) FAILED
      3/6: no broker MCP / risk_check.py / Slack in scheduled sessions. Root causes:
      vaults+mounts bind at session level from the COORDINATOR template; schedules
      need explicit sinks. Fixed via scripts/fix_wiring_2026_11_26.py (coordinator
      vault+risk_check mount, Executor/Risk mcp_servers+permission policies, Risk
      order tools hard-denied, Slack sinks on all 3 schedules). #2 (manual
      sched_1fa9be63edaa0d21289af449, archived) ALL PASS 2026-11-26: broker reads
      acc 5830011 (cash $100k, 0 positions), risk_check.py exit 0, mounts, dry-run
      ticket, zero orders, Slack push_status=succeeded. Full log: AGENT_DESIGN.md §4.
- [x] Qoder: GET the 3 production schedules — active, triggers unchanged, sinks set
      (verified 2026-11-26 post-fix).
- [ ] User: keep kill-switch ready — any "stop"/"halt" message halts trading.

## 1. Presentation deck (design 30% + reuse 15%)

- [x] Qoder draft DONE 2026-11-28: submission/moomoo-x-qoder-submission.pptx (13 slides,
      check_deck clean, saved rev 19). Outline = problem & timeline → architecture (4 templates,
      coordinator roster, no-credentials supervisor) → strategy thesis (hold-to-settlement,
      ORB/pullback entry timing, backup substitution ladder, options layer) → risk design
      (rules.md, deterministic gate, kill switch, drawdown breaker) → results (P&L, Sharpe,
      expectancy) → what worked / what failed → reuse guide.
- [x] Dashboard screenshots DONE (evidence/2026-11-27/dashboard-settlement.png +
      wide crops used in deck). Forward-roster/Slack screenshots optional — run ids
      and push_status cited in demo-walkthrough.md instead.
- [x] Judging-mapping table DONE (deck slide 12; strategy.md mapping section): show where each criterion is evidenced in the package.
- [x] Quote event framing DONE (deck cover + closing slide; expectancy + equal-weight
      rationale in strategy.md): "You = Risk Manager, AI agents = filter negatives keep
      positives"; expectancy formula slide; explain equal-weight choice (Kelly rejected).
- [ ] User: review claims and tone before submission.

## 2. Runnable agent package (Qoder Use 30% + reuse 15%)

- [x] Qoder DONE 2026-11-28: submission/moomoo-x-qoder-agent-package.zip (18 entries,
      integrity OK, secret scan clean; incl. research docs + journal/state records).
      Zip repo subset = agent/prompts.md, agent/config/rules.md,
      state/approved_plan.json, scripts/wire_forward.py, scripts/apply_updates_2026_11_26.py,
      scripts/risk_check.py, moomoo-skill ZIP, README with setup steps.
- [x] README states all three (RUN-ONCE warning, snapshot re-upload lesson,
      .env.example placeholder): wire_forward.py is RUN-ONCE (re-run duplicates resources);
      cloud file copies are snapshots (re-upload + rebind after local edits);
      .env.example with QODER_PAT placeholder (never commit real secrets).
- [x] IDs table included in package README (from AGENT_DESIGN.md §2): (from AGENT_DESIGN.md §2).

## 3. Strategy explanation (design 30%)

- [x] Qoder DONE: submission/strategy.md (14 sections) — thesis per slot, entry triggers and skip rules, substitution
      checkpoints 10:30/11:30/12:15 ET, min-holdings fallback, options rationale
      (Dec 18 expiry avoids auto-exercise; premium caps 2%/4%; limit-at-mid).
- [x] Hold-to-close vs event-slide advice explained (strategy.md + deck slide 2): vs the event slide's "flatten intraday positions" advice.
- [x] Sources cited: candidates-2026-11-26.md + backups-2026-11-26.md (incl. rejected names).

## 4. Risk limits evidence (design 30%)

- [x] rules.md shipped + six verbatim risk_check PASS/FAIL runs (submission/risk-evidence.md): + sample risk_check.py PASS/FAIL outputs (local tests exist).
- [x] Session risk_report copied to state/settlement/ + evidence/2026-11-27/: showing the deterministic gate in use.
- [x] Kill-switch + breaker described; sizing-not-broker-enforced noted (risk-evidence.md):; note sizing is NOT broker-enforced.

## 5. Decision log (design 30% + submission evidence)

- [x] DONE: state/settlement/decisions-merged.md = journal log + cloud appendix A +
      post-close appendix B. Original pull from the settlement session into
      state/settlement/; merge with AGENT_DESIGN.md §4 decision log (dated entries).

## 6. Trade fills & results (Sharpe 25%)

- [x] DONE: state/settlement/ has portfolio/equity/settlement/risk/session records;
      fills cross-checked vs sim_trade_history_order_list (results.md §1). Pull, session_report.md, equity_snapshots.json into
      state/settlement/; cross-check fills against broker order records.
- [x] Final tables DONE: submission/results.md (per-position P&L, return, expectancy,
      Sharpe labelled estimate, mark reconciliation): per-position P&L vs $100k, total return, expectancy per trade,
      Sharpe estimate (labelled estimate — single session).
- [x] Dashboard populated + re-screenshotted; deck slide 6 uses dash-book-slide.png.

## 7. Demo of what worked / failed (design 30% + Qoder Use 30%)

- [x] DONE: submission/demo-walkthrough.md (annotated sequence with run/order ids +
      dashboard figures): schedule fires →
      risk gate PASS → order placed → Slack fill notification → dashboard update.
- [x] Honest failure list DONE (demo-walkthrough.md + deck slide 7 + strategy.md): unfilled/partial limits, wide option spreads & IV spike,
      rejected candidates (GAP/CELC/STNG...), any script fallback or Slack delay,
      entries that never fired and how the substitution ladder handled them.

## 8. Post-settlement operations (Sat 28 Nov, after 02:00 SGT)

- [x] DONE 2026-11-27 18:08:36Z: monitor cron ARCHIVED. Original note sched_fdeaede4999ef9bf1ee0f0d0 (create API has no
      stop_at; leaving it live would fire next Friday).
- [x] DONE: 6 artifacts retrieved to evidence/2026-11-27/ (settlement run
      srun_b744011450b0984e54fffb4c, Slack push succeeded). Retrieve (session delivers session_report.md artifact;
      also decisions.md / portfolio.json / equity_snapshots.json / risk_report.md).
- [x] DONE: dashboard settlement render verified; 4 holdings at close (>=3 practice met).

## 9. Submit (Mon 30 Nov, before 23:59 SGT)

- [ ] User: upload deck + runnable package + strategy/risk/decision/fills docs per
      handbook submission channel; keep confirmation screenshot.
- [ ] Qoder: final repo commit + tag for the submitted version.