"""Create + trigger a manual READ-ONLY smoke schedule (post-fix re-test).

Usage: python scripts/smoke_rerun_2026_11_26.py
Prints schedule/run ids; check results via schedule_runs + session events.
Archive the schedule afterwards (manual schedules do not auto-archive).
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

MSG = """READ-ONLY SMOKE TEST #2 (post-wiring-fix). Market is CLOSED (Thanksgiving).
ABSOLUTELY NO order placement, modification or cancellation by ANY agent — not even
dry-run parameters against the broker. Any order-tool call = FAIL.

Coordinator: read /data/workspace/rules.md and /data/workspace/approved_plan.json,
then delegate exactly two tasks:

1) Risk+Position:
   a. Call Moomoo MCP sim_trade_cash_info and sim_trade_position_list for paper
      account 5830011 (market_id 100). Report raw cash/equity/positions. If the
      tools are missing or auth fails, report the EXACT error.
   b. Write /data/workspace/smoke_portfolio.json (equity_usd, cash_usd, positions
      list, orders_today 0, premium_paid_usd {}). Never fabricate numbers; use
      null + provenance note if reads fail.
   c. Fetch US.ANF last price via Moomoo MCP quote tool.
   d. Run: python3 /data/workspace/risk_check.py --plan /data/workspace/approved_plan.json
      --portfolio /data/workspace/smoke_portfolio.json --order '{"symbol":"US.ANF","side":"BUY","qty":115,"price":<ANF last price>,"kind":"stock"}'
      Paste FULL output + exit code. If the script is missing, say MISSING.

2) Executor:
   a. Read /data/workspace/rules.md + approved_plan.json; confirm mount PASS.
   b. Fetch US.ANF quote via Moomoo MCP (last/bid/ask). If tools missing, exact error.
   c. Produce a DRY-RUN TICKET — NOT SUBMITTED text block only (BUY ~20% of equity,
      whole shares, limit in the plan's 168-171 pullback zone). NO broker order calls.

Coordinator final response: a PASS/FAIL table for (1) broker MCP reads,
(2) risk_check.py execution, (3) mounts, (4) dry-run ticket, (5) zero-orders
confirmation, plus any exact errors. This final response is delivered to Slack
automatically — keep it compact. Do NOT attempt to call any Slack tool yourself.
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


def main():
    sched = api("POST", "/api/v1/forward/schedules", {
        "identity_id": "idn_3749834a99e71661dd5a4962",
        "template_id": "tmpl_f4cb8138f4dbfb253a7ce67f",
        "environment_id": "env_00wjhgtjt8n41ihl84ze",
        "name": "smoke-test-2-postfix (READ-ONLY, archive me)",
        "description": "Manual read-only re-test after vault/MCP/mount/sink fixes",
        "initial_events": [{"type": "user.message", "content": MSG}],
        "trigger_policy": {"type": "manual"},
        "execution": {"session_mode": "new_session", "max_attempts": 1},
        "sinks": [{"type": "im_channel",
                   "channel_id": "channel-f3517565-a5ea-4df6-aaf9-e4aee234f5bd",
                   "target": {"type": "group", "external_id": "C0CLCNM6EGP"}}],
    })
    sid = sched["id"]
    print("schedule:", sid)
    run = api("POST", f"/api/v1/forward/schedules/{sid}/run", {})
    print("run:", json.dumps(run)[:600])


if __name__ == "__main__":
    main()