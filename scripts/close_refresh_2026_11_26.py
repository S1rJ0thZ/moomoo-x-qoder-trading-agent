"""One-off READ-ONLY cloud schedule: Wed 25 Nov post-close refresh (2026-11-26).

Fires 2026-11-26T21:10Z (16:10 ET, after the 16:00 ET close). Coordinator
delegates data reads to Risk+Position (Research has no broker MCP), Research
synthesizes, coordinator delivers a compact refresh table to Slack + artifact.
NO orders, NO plan edits. Once-schedules auto-archive after the run.
"""
import json
import os
import urllib.error
import urllib.request

os.environ.pop("SSLKEYLOGFILE", None)
BASE = "https://api.qoder.com"
HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PAT = [l.strip().split("=", 1)[1].strip().strip('"').strip("'")
       for l in open(os.path.join(HERE, ".env"), encoding="utf-8")
       if l.strip().startswith("QODER_PAT=")][0]

MSG = """READ-ONLY POST-CLOSE REFRESH (Wed 25 Nov 2026, after 16:00 ET close).
ABSOLUTELY NO order placement/modification/cancellation by any agent. Do NOT
edit approved_plan.json or rules.md. Next trading session: Fri 27 Nov 09:30 ET.

Coordinator: read /data/workspace/rules.md + approved_plan.json, then delegate:

1) Risk+Position (you have the Moomoo MCP reads):
   a. quote_stock_quote batch for US.ANF, US.AMTM, US.COGT, US.DHT, US.AXON,
      US.KSS, US.LDOS, US.ABBV, US.FRO, US.INSM. Report official Wed close
      (last_price), prev_close, day change %, high/low. If a field is stale
      (data_time before 21:00Z), say so honestly.
   b. quote_capital_flow_history period_type DAY count 5 for the five plan
      names (ANF, AMTM, COGT, DHT, AXON): report Wed net inflow/outflow and
      the 5-day trend direction.
   c. news_search (lang en, sort TIME, page_size 5) for each of the five plan
      names: flag ONLY items published in the last 48h that are deal-breakers
      (fraud, halt, litigation, earnings inside Fri holding window) or that
      explain today's big moves (COGT +8.8%, AXON +6% intraday).
   d. Write all raw findings to /data/workspace/close_refresh_data.md.

2) Research (no broker tools — use the data file Risk wrote):
   Read /data/workspace/close_refresh_data.md + candidates-2026-11-26.md +
   backups-2026-11-26.md. Assess: does any name's thesis break? Do the plan's
   entry zones / option limits need re-anchoring given Wed closes (COGT ~35.9
   vs 35C strike; AXON ~338 vs 325-332 zone)? Propose-only: list any suggested
   tweaks as PROPOSALS for user approval, never self-adopt.

Coordinator final response (delivered to Slack automatically — keep compact):
a table of the 10 names (Wed close, day %, one-line news verdict), then
'HOLD plan as-is' or 'PROPOSED tweaks (need user approval): ...'. Append the
decision to /data/workspace/decisions.md and DeliverArtifacts for
close_refresh_data.md + decisions.md. No Slack tool calls yourself.
"""


def api(method, path, body=None):
    data = json.dumps(body).encode() if body is not None else None
    req = urllib.request.Request(
        BASE + path, data=data, method=method,
        headers={"Authorization": "Bearer " + PAT,
                 "Content-Type": "application/json"})
    try:
        with urllib.request.urlopen(req, timeout=90) as r:
            return json.load(r)
    except urllib.error.HTTPError as e:
        print("HTTP", e.code, e.read().decode()[:800])
        raise


sched = api("POST", "/api/v1/forward/schedules", {
    "identity_id": "idn_3749834a99e71661dd5a4962",
    "template_id": "tmpl_f4cb8138f4dbfb253a7ce67f",
    "environment_id": "env_00wjhgtjt8n41ihl84ze",
    "name": "wed-post-close-refresh (READ-ONLY, once)",
    "description": "One-off Wed 25 Nov close refresh -> Slack; no orders, no plan edits",
    "initial_events": [{"type": "user.message", "content": MSG}],
    "trigger_policy": {"type": "once", "expression": "2026-11-26T21:10:00Z"},
    "execution": {"session_mode": "new_session", "max_attempts": 1},
    "sinks": [{"type": "im_channel",
               "channel_id": "channel-f3517565-a5ea-4df6-aaf9-e4aee234f5bd",
               "target": {"type": "group", "external_id": "C0CLCNM6EGP"}}],
})
print("schedule:", sched["id"])
check = api("GET", "/api/v1/forward/schedules/" + sched["id"])
print(json.dumps({k: check.get(k) for k in ("status", "trigger_policy")}))