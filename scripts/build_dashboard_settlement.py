"""Build dashboard/data.js from the LOCAL settlement record (no cloud calls).
Same schema as scripts/pull_cloud_state.py so dashboard/index.html is unchanged.
Sources: state/portfolio_local.json, state/equity_snapshots.json,
state/settlement_local.json, state/approved_plan.json, journal/decisions.md,
evidence/2026-11-27/{session_report,risk_report}-2026-11-27.md."""
import json
import os
import time

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def text(rel):
    with open(os.path.join(ROOT, rel), encoding="utf-8") as f:
        return f.read()


def jload(rel):
    return json.loads(text(rel))


data = {
    "pulled_at": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
    "sessions_scanned": ["sess_00ws771eewjcwlqhxeng"],
    "files_pulled": ["portfolio_local.json", "equity_snapshots.json", "settlement_local.json",
                     "decisions.md", "risk_report-2026-11-27.md", "session_report-2026-11-27.md"],
    "plan": jload("state/approved_plan.json"),
    "portfolio": jload("state/portfolio_local.json"),
    "snapshots": jload("state/equity_snapshots.json"),
    "decisions_md": text("journal/decisions.md"),
    "risk_md": text("evidence/2026-11-27/risk_report-2026-11-27.md"),
    "report_md": text("evidence/2026-11-27/session_report-2026-11-27.md"),
    "manual_orders_md": "",
    "settlement": jload("state/settlement_local.json"),
}
out = os.path.join(ROOT, "dashboard", "data.js")
with open(out, "w", encoding="utf-8") as f:
    f.write("window.DASHBOARD_DATA = ")
    json.dump(data, f, ensure_ascii=False, indent=1)
    f.write(";\n")
print(f"dashboard/data.js written from local settlement record ({len(data['snapshots'])} snapshots)")