# Moomoo x Qoder AI Trading Agent — Runnable Agent Package

Reusable subset of the challenge entry for the **Moomoo x Qoder AI Trading Agent
Challenge** (judging: Trade Strategy Modeling 55%, Qoder Use 30%, Easy to reuse 15%).
This package serves **Qoder Use** and **Easy to reuse**: everything a judge needs to
recreate the cloud agent team in their own Qoder workspace.

The live competition session already happened — **Fri 27 Nov 2026, 09:30–13:00 ET,
paper account 5830011** — and is settled. Nothing in this package trades against or
modifies the original cloud state. Running the wiring scripts creates **new**
resources in **your** workspace (and the scripts contain the original deployment's
IDs as constants — see "Rebuilding in a new workspace" below).

## Architecture

Qoder Cloud Agents **Forward** templates, one coordinator + three children:

```
COORDINATOR "Challenge Coordinator"  (supervisor; NEVER orders; no broker MCP tools;
 │                                    vault bound here so children inherit it at
 │                                    session creation; schedule capability on)
 ├── EXECUTOR        the ONLY agent that may place paper orders (account 5830011),
 │                   and only from approved_plan.json after a fresh risk PASS
 ├── RISK+POSITION   read-only risk manager; ALL order tools always_deny (hard gate,
 │                   not just prompt); runs the deterministic risk_check.py script
 └── RESEARCH        propose-only; NO broker MCP tools BY DESIGN (web research only;
                     a child saying "I have no broker tool" is not a platform fault)
```

- **Shared state** travels as uploaded **Forward Files**, mounted flat at
  `/data/workspace/<filename>` inside a session (rules.md, approved_plan.json,
  risk_check.py, candidates/backups research). Agents write risk_report.md,
  portfolio.json, decisions.md, equity_snapshots.json, session_report.md there.
- **Vault**: holds the Moomoo OAuth credential (`https://mcp.moomoo.com/mcp`).
  Vaults bind at **session creation from the coordinator template**; each child
  that needs broker access must ALSO declare its own `mcp_servers` entry whose URL
  matches the credential URL, plus per-tool permission policies.
- **Slack delivery is platform-side** (schedule sinks / IM channel binding). No
  agent has a Slack tool and none can inspect the binding. Agents put alerts in
  their final response; the platform delivers it to the channel.

## Prerequisites

- Qoder Desktop with **Cloud Agents (Forward mode)** access
- A Qoder **personal access token** (PAT) for `api.qoder.com`
- A **Moomoo paper account** and the official Moomoo MCP / Moomoo Global Skills
  (Skills Hub: https://www.moomoo.com/skillhub, MCP endpoint `https://mcp.moomoo.com/mcp`)
- **Python 3** (stdlib only — no pip installs needed)
- **curl** (used by the upload helpers)

## Setup — step by step

1. **Create `.env`** next to this README (package root): copy `.env.example` to
   `.env` and set `QODER_PAT=<your token>`. Never commit or share the real `.env`.
   All scripts read the PAT from `.env` at runtime and never print it.
2. **Connect the Moomoo MCP and create the vault credential.** In Qoder Cloud
   Agents, create a vault with an MCP OAuth credential for
   `https://mcp.moomoo.com/mcp` and complete the Moomoo OAuth flow in the browser
   (paper account). Upload `moomoo-skill.zip` (Skills → Create Skill) and note the
   new skill ID. Create/choose an environment and an identity, and create an empty
   coordinator template. Put your new IDs into the constants at the top of
   `scripts/wire_forward.py` (COORD, VAULT, SKILL, ENV, IDENTITY).
3. **Run `wire_forward.py` ONCE**: `python scripts/wire_forward.py`. It uploads the
   shared files, creates the Executor / Risk+Position / Research templates, updates
   the coordinator (roster + system prompt), and creates the 3 schedules
   (pre-market, session monitor, settlement). It prints every new ID — save them.
   Note: it also uploads `agent/research/candidates-2026-11-26.md` and
   `backups-2026-11-26.md`. The 26 Nov versions are shipped here as worked
   examples — replace them with your own research for a new session (or edit
   the upload list).
4. **Run `fix_wiring_2026_11_26.py` ONCE** (after updating its ID constants to your
   new IDs): binds the vault + risk_check.py mount on the **coordinator** (session
   mounts and vaults come from the coordinator, or children get neither), adds
   `mcp_servers` + permission policies to Executor (reads + paper order tools
   allowed) and Risk (reads allowed, ALL order tools hard-denied), and adds the
   Slack sink to all 3 schedules. Research intentionally gets no MCP server.
5. **Verify with a read-only smoke run.** Create a one-off manual schedule/session
   that: reads account cash/positions via Risk+Position, confirms the mounted files
   exist in `/data/workspace`, runs `python3 /data/workspace/risk_check.py` on a
   dry-run ticket, places ZERO orders, and checks the Slack sink push status.
   Only proceed when every item passes.
6. **Bind Slack sinks.** Connect your Slack channel to the coordinator (Channels
   tab) and set each production schedule's sink to
   `{type: im_channel, channel_id: <your channel>, target: {type: group, external_id: <your Slack room ID>}}`
   (fix_wiring does this for the original IDs). Scheduled runs deliver the agent's
   final response to the channel automatically.
7. **Upload state files and bind them to the coordinator BEFORE any `new_session`
   that must read them.** `/data/workspace` is session-scoped (see lessons below):
   a settlement `new_session` starts empty. `upload_close_state_2026_11_27.py`
   shows the pattern — upload local records (it expects `journal/decisions.md`,
   `state/portfolio_local.json`, `state/equity_snapshots.json`; the 27 Nov
   records are shipped as examples — supply your own for a new session),
   then merge the new file IDs into the coordinator template's `files` map.
   `fetch_settlement_artifacts_2026_11_27.py` downloads delivered artifacts
   afterwards (replace its file IDs with your own; the content endpoint returns a
   presigned-URL envelope — follow the URL, not the JSON).

## Warnings and lessons learned (read before running anything)

### RUN-ONCE: wire_forward.py is not idempotent
Re-running `wire_forward.py` **DUPLICATES templates and schedules**. Run it once,
save the printed IDs, and afterwards use **`apply_updates_2026_11_26.py`** to
re-apply prompts/files to the EXISTING templates — it creates nothing: it uploads
new snapshots of rules.md / approved_plan.json / risk_check.py, removes stale
bindings by filename, rebinds, and re-applies all four system prompts from
`agent/prompts.md`. (`fix_wiring_2026_11_26.py` is idempotent for its own fixes.)

### SNAPSHOT: cloud file copies are frozen uploads
Forward Files are **snapshots, not synced copies**. After ANY local edit to
rules.md, approved_plan.json, risk_check.py or a prompt, you must **re-upload and
rebind** (apply_updates does this), otherwise every new session reads **stale
state**. Keep `risk_check.py` bound to the **coordinator** too — session-level
mounts come from the coordinator, so a file bound only to a child never appears in
the shared sandbox.

### SESSION-SCOPED sandbox
`/data/workspace` is **session-scoped**: a `new_session` starts EMPTY and does not
inherit another session's files. Cross-session handoff happens only through
mounted Forward Files (e.g. the dated decisions/portfolio/equity uploads in step 7).
The monitor schedule uses `reuse_session` for continuity within the trading day;
the settlement report runs as a `new_session` and therefore needed the explicit
state upload + rebind, which was proven live on 27 Nov.

### SINGLE-TURN-SLOT jam (409)
A schedule with `reuse_session` + `max_concurrent_runs: 1` has ONE turn slot. A
turn that overruns `execution.timeout_ms` keeps holding the slot, and **every later
cron fire fails with 409 "Session is currently processing a turn"** — this happened
live (a 74-minute turn against a 600000 ms timeout jammed the monitor and silenced
Slack). **Fix: pause the schedule and cancel the stuck session**, then unpause or
archive. Prevention: keep every run well inside the timeout — delegate, collect,
summarize, finish; never idle-wait inside a turn. The create API has no `stop_at`,
so ARCHIVE a cron schedule when its season is over (the monitor was paused, then
archived 2026-11-27T18:08:36Z, or it would fire again next Friday).

### Other live lessons baked into prompts v4
- Slack binding is platform-side and NOT introspectable from a session — agents
  must never claim "no Slack binding" (an old IM thread kept parroting it from
  stale history).
- Status questions must be answered with FRESH delegated broker reads, never from
  thread history or a previous run's summary.
- `sim_trade_cash_info`: `balance` = free cash, `hold` = cash reserved by working
  limits; size against balance, and cancel the primary limit BEFORE keying a
  backup for the same slot.
- An order id means SUBMITTED, not filled — verify against broker order records;
  only confirmed fills enter portfolio.json.
- Sim marks keep drifting after the 13:00 ET close — timestamp every read and
  label post-close drift in settlement reports.

## Original deployment IDs (verified against AGENT_DESIGN.md and the scripts)

These belong to the settled original deployment. When rebuilding, replace them
with your own newly created IDs.

| Resource | ID | Notes |
|---|---|---|
| Coordinator template | `tmpl_f4cb8138f4dbfb253a7ce67f` | supervisor; vault bound, no broker MCP tools |
| Executor template | `tmpl_d4fcaa2be8fe877c47f7d843` | only agent that may order |
| Risk+Position template | `tmpl_ea34447ab82ef91963667af7` | read-only; order tools always_deny |
| Research template | `tmpl_a13b1d4a08a8bb5d24d6803d` | propose-only; no broker MCP by design |
| Vault (Moomoo OAuth) | `vault_00wji8vvv5qf546gxj2h` | auto-refresh; verified working live 27 Nov |
| Environment | `env_00wjhgtjt8n41ihl84ze` | default |
| Identity | `idn_3749834a99e71661dd5a4962` | QCA Console Admin |
| Skill `moomoo-skill` | `skill_00wjijlh4zf9dyxsatku` | v1.0.1; bound to executor/risk/research |
| Slack channel binding | `channel-f3517565-a5ea-4df6-aaf9-e4aee234f5bd` | #moomoo-trader-alerts |
| Slack group (room) | `C0CLCNM6EGP` | sink target for all 3 schedules |
| Schedule: pre-market | `sched_6640708bb1fe9f2ad86a816d` | once 27 Nov 08:00 ET; ran; auto-archived |
| Schedule: session monitor | `sched_fdeaede4999ef9bf1ee0f0d0` | cron `*/15 9-12 * * 5` America/New_York; PAUSED then ARCHIVED 2026-11-27T18:08:36Z |
| Schedule: settlement | `sched_e1f41d938a65561762987063` | once 27 Nov 13:05 ET; ran successfully 18:05Z |

## File manifest

| File | Bytes | Purpose |
|---|---|---|
| `README.md` | — | this guide |
| `.env.example` | 192 | PAT placeholder; copy to `.env`, never commit a real token |
| `agent/prompts.md` | 13162 | system prompts v4 for all four agents (split on `---`, `## <Title>`) |
| `agent/config/rules.md` | 4448 | hard rules file — wins over any prompt instruction |
| `state/approved_plan.json` | 9878 | user-approved 5-slot plan + backups, substitution policy, options layer |
| `agent/research/candidates-2026-11-26.md` | 18488 | worked example: research shortlist (wire_forward uploads it) |
| `agent/research/backups-2026-11-26.md` | 22553 | worked example: backup ladder + caps (wire_forward uploads it) |
| `journal/decisions.md` | 10375 | live-session decision log, broker-verified (upload_close_state expects it) |
| `state/portfolio_local.json` | 2720 | settlement book: orders, fills, positions at the 13:00 ET close |
| `state/equity_snapshots.json` | 738 | equity curve snapshots used for Sharpe / drawdown |
| `state/settlement_local.json` | 1556 | headline settlement metrics (primary 13:00:13 ET mark basis) |
| `scripts/risk_check.py` | 5555 | deterministic pre-order risk gate (stdlib only; PASS/FAIL + exit code) |
| `scripts/wire_forward.py` | 8684 | one-shot team wiring: files, 3 child templates, coordinator, 3 schedules |
| `scripts/apply_updates_2026_11_26.py` | 4110 | re-apply prompts + re-upload/rebind files to EXISTING templates (creates nothing) |
| `scripts/fix_wiring_2026_11_26.py` | 5976 | vault/MCP/mount/sink fixes after smoke-test failures (idempotent) |
| `scripts/upload_close_state_2026_11_27.py` | 2353 | upload local close records + bind to coordinator for a settlement new_session |
| `scripts/fetch_settlement_artifacts_2026_11_27.py` | 1673 | read-only download of delivered cloud artifacts |
| `moomoo-skill.zip` | 2005 | QCA skill package (single top-level `moomoo-skill/`), rebuilt locally from the installed official skill v1.0.1 — the original upload ZIP was not kept in the repo. Local format validation passed; QCA decides acceptance at upload. |

Not shipped (out of scope for reuse): `scripts/pull_cloud_state.py` + `dashboard/`
(local monitoring loop), and the evidence/deck files (they live in the submission
folder next to this zip). The real `.env` is deliberately NOT included. No copied
file contains any token or secret; scripts read `QODER_PAT` from `.env` at runtime.

## How to adapt to a new session (checklist)

1. **Edit `state/approved_plan.json`**: new session date/window, new slots,
   backups, entry triggers, options contracts — and get explicit **user approval**
   (the human approval gate is mandatory: nothing trades that the user has not
   approved; research proposes, the user adopts).
2. **Re-upload + rebind**: run `scripts/apply_updates_2026_11_26.py` so the cloud
   snapshots match your local edits (and update the dated trigger times inside
   `wire_forward.py`'s schedule bodies / your existing schedules).
3. **Set schedule trigger times** for the new session (pre-market `once`, monitor
   `cron` in the exchange timezone, settlement `once` after the close). Archive
   old crons when done — the create API has no `stop_at`.
4. **Keep the human approval gate**: kill-switch ("stop"/"halt" cancels working
   orders), risk PASS before every order, Executor-only ordering, no live account.
5. Before any settlement/`new_session` that must read prior state: upload the
   dated state files and bind them to the **coordinator** (step 7 above).
6. Smoke-test read-only first; verify Slack sink delivery; then arm the schedules.