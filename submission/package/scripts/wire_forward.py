"""One-shot Forward wiring for the challenge agent team (2026-11-26).

Uploads shared files, creates Executor/Risk/Research templates, updates the
coordinator template (roster + system prompt, no vault), creates 3 schedules.
Reads QODER_PAT from .env (never printed). Idempotency: re-running creates
duplicate templates/schedules - run once, then use the printed IDs.
"""
import json
import os
import re
import subprocess
import sys
import urllib.request

os.environ.pop("SSLKEYLOGFILE", None)

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BASE = "https://api.qoder.com"
COORD = "tmpl_f4cb8138f4dbfb253a7ce67f"
VAULT = "vault_00wji8vvv5qf546gxj2h"
SKILL = "skill_00wjijlh4zf9dyxsatku"
ENV = "env_00wjhgtjt8n41ihl84ze"
IDENTITY = "idn_3749834a99e71661dd5a4962"

pat = None
with open(os.path.join(ROOT, ".env"), encoding="utf-8") as f:
    for line in f:
        line = line.strip()
        if line.startswith("QODER_PAT="):
            pat = line.split("=", 1)[1].strip().strip('"').strip("'")
if not pat:
    sys.exit("QODER_PAT not found in .env")


def api(method, path, body=None):
    req = urllib.request.Request(
        BASE + path,
        data=json.dumps(body).encode() if body is not None else None,
        method=method,
        headers={"Authorization": "Bearer " + pat, "Content-Type": "application/json"},
    )
    try:
        with urllib.request.urlopen(req, timeout=60) as r:
            return json.loads(r.read().decode())
    except urllib.error.HTTPError as e:
        sys.exit(f"{method} {path} -> HTTP {e.code}: {e.read().decode()[:2000]}")


def upload(path, name):
    out = subprocess.run(
        ["curl", "-s", "-m", "60", "-X", "POST", BASE + "/api/v1/cloud/files",
         "-H", "Authorization: Bearer " + pat,
         "-F", "file=@" + path, "-F", "name=" + name],
        capture_output=True, text=True, check=True).stdout
    obj = json.loads(out)
    if "id" not in obj:
        sys.exit(f"upload {name} failed: {out[:500]}")
    print(f"uploaded {name}: {obj['id']}")
    return obj["id"]


def prompt_section(title):
    text = open(os.path.join(ROOT, "agent", "prompts.md"), encoding="utf-8").read()
    blocks = re.split(r"\n---\n", text)
    for b in blocks:
        if b.strip().startswith("## " + title):
            return b.split("\n", 1)[1].strip()
    sys.exit(f"prompt section not found: {title}")


BUILTINS = ["Bash", "Read", "Write", "Edit", "Glob", "Grep", "WebFetch", "WebSearch", "DeliverArtifacts"]
TOOLSET = [{"type": "agent_toolset_20260401",
            "configs": [{"name": n, "enabled": True,
                         "permission_policy": {"type": "always_allow"}} for n in BUILTINS]}]

coord = api("GET", "/api/v1/forward/templates/" + COORD)
model = coord["model"]
print("coordinator model:", json.dumps(model))

files = {}
for rel, name in [
    ("agent/config/rules.md", "rules.md"),
    ("state/approved_plan.json", "approved_plan.json"),
    ("agent/research/candidates-2026-11-26.md", "candidates-2026-11-26.md"),
    ("agent/research/backups-2026-11-26.md", "backups-2026-11-26.md"),
]:
    files[upload(os.path.join(ROOT, rel), name)] = {"enabled": True}

children = {}
for key, title, name, desc in [
    ("executor", "Executor", "Challenge Executor",
     "Places paper orders ONLY from approved_plan.json after risk PASS; account 5830011; holds CORE to 13:00 ET close."),
    ("risk", "Risk+Position", "Challenge Risk+Position",
     "Read-only risk manager; writes risk_report.md; never orders."),
    ("research", "Research", "Challenge Research",
     "Propose-only research; premarket deal-breaker sweep; never orders."),
]:
    t = api("POST", "/api/v1/forward/templates", {
        "name": name, "description": desc, "model": model,
        "environment_id": ENV, "system": prompt_section(title),
        "tools": TOOLSET, "managed_tool_config": {"enabled_tools": []},
        "skills": [{"type": "custom", "skill_id": SKILL}],
        "vaults": {VAULT: {"enabled": True}},
        "files": files,
    })
    children[key] = t["id"]
    print(f"created {name}: {t['id']}")

api("POST", "/api/v1/forward/templates/" + COORD, {
    "name": "Challenge Coordinator",
    "description": "Supervisor trader: delegates to Executor/Risk/Research; never trades; no vault.",
    "system": prompt_section("Coordinator"),
    "tools": TOOLSET,
    "managed_tool_config": {"enabled_tools": ["schedule"]},
    "skills": [],
    "vaults": {},
    "files": files,
    "multiagent": {"type": "coordinator", "agents": [
        {"type": "agent", "template_id": children["executor"], "name": "Executor"},
        {"type": "agent", "template_id": children["risk"], "name": "Risk+Position"},
        {"type": "agent", "template_id": children["research"], "name": "Research"},
        {"type": "self"},
    ]},
})
print("coordinator updated:", COORD)

MONITOR_MSG = (
    "Session monitor cycle. Read /data/workspace/rules.md and /data/workspace/approved_plan.json. "
    "Check current ET time: trade ONLY 09:30-13:00 ET Fri 27 Nov 2026. "
    "1) Delegate to Risk+Position: verify account 5830011 cash/positions and refresh risk_report.md. "
    "2) Delegate to Executor: evaluate live entry triggers for unfilled slots (re-anchor ORB from the live first 15-min range), "
    "place limit orders per plan only with a fresh risk PASS; at 10:30/11:30/12:15 ET run substitution_policy checkpoints "
    "(backups per slot, alternate_ladder, INSM ballast; if <3 slots filled by 12:15 use INSM+KSS+ABBV). "
    "Option satellites per options_layer only after/alongside the underlying stock fill. "
    "3) CORE fills hold to 13:00 ET close - never go flat. Kill-switch: any user stop/halt cancels working orders. "
    "Append decisions to /data/workspace/decisions.md and give one concise summary."
)

schedules = [
    ("Challenge pre-market check", {
        "identity_id": IDENTITY, "template_id": COORD,
        "name": "Challenge pre-market check",
        "initial_events": [{"type": "user.message", "content":
            "Pre-market check for Fri 27 Nov 2026 session (09:30-13:00 ET). Read /data/workspace/rules.md and approved_plan.json. "
            "Delegate to Research: premarket deal-breaker sweep on all plan names (tariffs/ANF, oil/DHT, biotech tone/COGT, "
            "halts/fraud/earnings anywhere; verify backup names KSS/LDOS/ABBV/FRO too). "
            "Delegate to Risk+Position: verify account 5830011 cash/positions, write risk_report.md. "
            "No orders now. Summarize go/no-go per slot and append to /data/workspace/decisions.md."}],
        "environment_id": ENV,
        "trigger_policy": {"type": "once", "expression": "2026-11-27T08:00:00-05:00"},
        "execution": {"session_mode": "new_session", "max_concurrent_runs": 1,
                      "max_attempts": 1, "timeout_ms": 900000},
    }),
    ("Challenge session monitor", {
        "identity_id": IDENTITY, "template_id": COORD,
        "name": "Challenge session monitor",
        "initial_events": [{"type": "user.message", "content": MONITOR_MSG}],
        "environment_id": ENV,
        "trigger_policy": {"type": "cron", "expression": "*/15 9-12 * * 5",
                           "timezone": "America/New_York"},
        "execution": {"session_mode": "reuse_session", "max_concurrent_runs": 1,
                      "max_attempts": 1, "timeout_ms": 600000},
    }),
    ("Challenge settlement report", {
        "identity_id": IDENTITY, "template_id": COORD,
        "name": "Challenge settlement report",
        "initial_events": [{"type": "user.message", "content":
            "Settlement report (read-only, market closed 13:00 ET). NO orders. "
            "Delegate to Risk+Position: final positions/cash for account 5830011 via sim_trade_position_list/sim_trade_cash_info. "
            "Compute P&L vs $100k baseline per position and total; confirm >=3 holdings at close. "
            "Collect /data/workspace/decisions.md and portfolio.json into /data/workspace/session_report.md "
            "(fills, substitutions, option premiums, what worked/failed) and deliver it as an artifact. "
            "This is submission evidence for the challenge."}],
        "environment_id": ENV,
        "trigger_policy": {"type": "once", "expression": "2026-11-27T13:05:00-05:00"},
        "execution": {"session_mode": "new_session", "max_concurrent_runs": 1,
                      "max_attempts": 1, "timeout_ms": 900000},
    }),
]
for name, body in schedules:
    s = api("POST", "/api/v1/forward/schedules", body)
    print(f"schedule {name}: {s['id']}")

print("\nDONE. Summary:")
print(json.dumps({"coordinator": COORD, "children": children,
                  "files": list(files)}, indent=2))