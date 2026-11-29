"""One-shot wiring fix after the 2026-11-25 smoke test FAIL.

Root causes found:
1. Vaults bind at SESSION level from the coordinator template; coordinator had
   vaults {} -> no Moomoo OAuth in any scheduled session -> children had no
   broker MCP tools.
2. Executor/Risk templates had mcp_servers [] -> even with a vault bound, the
   Moomoo MCP server must be declared in the agent config (credential URL must
   match mcp_servers URL).
3. File mounts are session-level from the coordinator template; risk_check.py
   was bound only to Risk -> never mounted in the shared sandbox.
4. Production schedules had no sinks -> no Slack delivery of run results.

Fixes: coordinator gets vault + risk_check.py mount (still NO mcp_servers, so
the coordinator itself cannot call broker tools); Executor/Risk get the moomoo
MCP server + explicit permission policies (Risk: order tools always_deny);
all three production schedules get the Slack channel sink.

Run once: python scripts/fix_wiring_2026_11_26.py
"""
import json
import os
import urllib.request

os.environ.pop("SSLKEYLOGFILE", None)
BASE = "https://api.qoder.com"
HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PAT = None
for line in open(os.path.join(HERE, ".env"), encoding="utf-8"):
    line = line.strip()
    if line.startswith("QODER_PAT="):
        PAT = line.split("=", 1)[1].strip().strip('"').strip("'")
assert PAT, "QODER_PAT missing from .env"

VAULT = "vault_00wji8vvv5qf546gxj2h"
RISK_CHECK_FILE = "file_00wldvtwugfepqkwk333"
MCP_URL = "https://mcp.moomoo.com/mcp"
CHANNEL = "channel-f3517565-a5ea-4df6-aaf9-e4aee234f5bd"
SLACK_ROOM = "C0CLCNM6EGP"  # #moomoo-trader-alerts

COORD = "tmpl_f4cb8138f4dbfb253a7ce67f"
EXEC = "tmpl_d4fcaa2be8fe877c47f7d843"
RISK = "tmpl_ea34447ab82ef91963667af7"
SCHEDULES = {
    "pre-market": "sched_6640708bb1fe9f2ad86a816d",
    "monitor": "sched_fdeaede4999ef9bf1ee0f0d0",
    "settlement": "sched_e1f41d938a65561762987063",
}

READ_TOOLS = [
    "sim_trade_account_list", "sim_trade_cash_info", "sim_trade_position_list",
    "sim_trade_max_buy_sell", "sim_trade_history_order_list",
    "quote_stock_quote", "quote_rt_data", "quote_rt_ticker", "quote_order_book",
    "quote_cur_kline", "quote_market_state", "quote_capital_flow",
    "quote_capital_distribution", "news_search",
]
ORDER_TOOLS = [
    "sim_trade_input_order", "sim_trade_modify_order", "sim_trade_cancel_order",
    "trading_order_place", "trading_order_replace", "trading_order_confirm",
    "trading_order_cancel",
    "crypto_account_create_order", "crypto_account_modify_order",
    "crypto_account_cancel_order",
]


def api(method, path, body=None):
    data = json.dumps(body).encode() if body is not None else None
    req = urllib.request.Request(
        BASE + path, data=data, method=method,
        headers={"Authorization": "Bearer " + PAT,
                 "Content-Type": "application/json"})
    with urllib.request.urlopen(req, timeout=90) as r:
        return json.load(r)


def mcp_toolset(configs):
    return {"type": "mcp_toolset", "mcp_server_name": "moomoo",
            "configs": configs}


def allow(names):
    return [{"name": n, "enabled": True,
             "permission_policy": {"type": "always_allow"}} for n in names]


def deny(names):
    return [{"name": n, "enabled": False,
             "permission_policy": {"type": "always_deny"}} for n in names]


def main():
    # 1) Coordinator: bind vault (session-level) + mount risk_check.py.
    cur = api("GET", "/api/v1/forward/templates/" + COORD)
    files = dict(cur.get("files") or {})
    files.pop("file_00wlc3j7y7wu87m0h2lu", None)  # stale risk_check upload
    files[RISK_CHECK_FILE] = {"enabled": True}
    api("POST", "/api/v1/forward/templates/" + COORD,
        {"vaults": {VAULT: {"enabled": True}}, "files": files})
    print("coordinator: vault bound + risk_check.py mounted")

    # 2) Executor: moomoo MCP server, reads + paper order tools allowed.
    cur = api("GET", "/api/v1/forward/templates/" + EXEC)
    tools = [t for t in (cur.get("tools") or [])
             if t.get("type") != "mcp_toolset"]
    tools.append(mcp_toolset(allow(READ_TOOLS + ORDER_TOOLS[:3])))
    api("POST", "/api/v1/forward/templates/" + EXEC,
        {"mcp_servers": [{"type": "http", "name": "moomoo", "url": MCP_URL}],
         "tools": tools})
    print("executor: moomoo MCP + allow policies")

    # 3) Risk: moomoo MCP server, reads allowed, ALL order tools hard-denied.
    cur = api("GET", "/api/v1/forward/templates/" + RISK)
    tools = [t for t in (cur.get("tools") or [])
             if t.get("type") != "mcp_toolset"]
    tools.append(mcp_toolset(allow(READ_TOOLS) + deny(ORDER_TOOLS)))
    api("POST", "/api/v1/forward/templates/" + RISK,
        {"mcp_servers": [{"type": "http", "name": "moomoo", "url": MCP_URL}],
         "tools": tools})
    print("risk: moomoo MCP + read allow / order deny")

    # 4) Production schedules: Slack delivery sink.
    sink = [{"type": "im_channel", "channel_id": CHANNEL,
             "target": {"type": "group", "external_id": SLACK_ROOM}}]
    for label, sid in SCHEDULES.items():
        api("POST", "/api/v1/forward/schedules/" + sid, {"sinks": sink})
        print(f"schedule {label}: sink added")

    # 5) Verify.
    for label, tid in [("coordinator", COORD), ("executor", EXEC), ("risk", RISK)]:
        t = api("GET", "/api/v1/forward/templates/" + tid)
        print("VERIFY", label, json.dumps({
            "vaults": list((t.get("vaults") or {}).keys()),
            "mcp": [m.get("url") for m in (t.get("mcp_servers") or [])],
            "files": len(t.get("files") or {}),
            "mcp_toolset": any(x.get("type") == "mcp_toolset"
                               for x in (t.get("tools") or [])),
        }))
    for label, sid in SCHEDULES.items():
        s = api("GET", "/api/v1/forward/schedules/" + sid)
        print("VERIFY schedule", label, "sinks:", json.dumps(s.get("sinks")))


if __name__ == "__main__":
    main()