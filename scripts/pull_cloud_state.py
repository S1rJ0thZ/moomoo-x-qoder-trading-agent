"""Pull cloud agent state files into local state/cloud/ and build dashboard/data.js.

READ-ONLY against the cloud: lists recent coordinator sessions, lists their
delivered artifacts (Files API scope_id), downloads the newest copy of each
known state file. Never writes anything to the cloud.

Usage:
  python scripts/pull_cloud_state.py            # one pull
  python scripts/pull_cloud_state.py --loop 900 # auto-pull every 15 min (Friday)
  python scripts/pull_cloud_state.py --session sess_xxx  # only this session

The dashboard (dashboard/index.html) reads dashboard/data.js and auto-reloads
it every 60 s, so a running --loop keeps the page fresh with no browser action.
"""
import argparse
import json
import os
import time
import urllib.request

os.environ.pop("SSLKEYLOGFILE", None)
BASE = "https://api.qoder.com"
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PAT = [l.strip().split("=", 1)[1].strip().strip('"').strip("'")
       for l in open(os.path.join(ROOT, ".env"), encoding="utf-8")
       if l.strip().startswith("QODER_PAT=")][0]
COORD = "tmpl_f4cb8138f4dbfb253a7ce67f"
WANTED = {
    "portfolio.json", "equity_snapshots.json", "decisions.md", "risk_report.md",
    "session_report.md", "manual_orders.md", "smoke_portfolio.json",
    "smoke_test_report.md",
}
OUT_DIR = os.path.join(ROOT, "state", "cloud")
DATA_JS = os.path.join(ROOT, "dashboard", "data.js")


def get(path):
    req = urllib.request.Request(BASE + path,
                                 headers={"Authorization": "Bearer " + PAT})
    with urllib.request.urlopen(req, timeout=90) as r:
        return json.load(r)


def download(file_id):
    meta = get(f"/api/v1/cloud/files/{file_id}/content")
    url = meta.get("url")
    if not url:
        raise RuntimeError(f"no download url for {file_id}")
    with urllib.request.urlopen(url, timeout=90) as r:
        return r.read().decode("utf-8", errors="replace")


def recent_sessions(limit=8):
    d = get(f"/api/v1/forward/sessions?limit={limit}")
    items = d.get("data") or []
    return [s for s in items
            if (s.get("template") or {}).get("id") == COORD
            or s.get("template_id") == COORD]


def parse_snapshots(text):
    if not text:
        return []
    try:
        v = json.loads(text)
        return v if isinstance(v, list) else [v]
    except json.JSONDecodeError:
        out = []
        for line in text.splitlines():
            line = line.strip().rstrip(",")
            if not line or line in "[]":
                continue
            try:
                out.append(json.loads(line))
            except json.JSONDecodeError:
                pass
        return out


def pull_once(only_session=None):
    os.makedirs(OUT_DIR, exist_ok=True)
    sessions = ([{"id": only_session}] if only_session else recent_sessions())
    newest = {}  # filename -> (created_at, file_id, session_id)
    for s in sessions:
        sid = s["id"]
        try:
            files = get(f"/api/v1/cloud/files?scope_id={sid}").get("data") or []
        except Exception as e:
            print(f"  {sid}: list failed: {e}")
            continue
        for f in files:
            name = f.get("filename")
            if name in WANTED and f.get("downloadable"):
                key = (f.get("created_at") or "", f["id"])
                if name not in newest or key > newest[name][:2]:
                    newest[name] = (f.get("created_at") or "", f["id"], sid)
    texts = {}
    for name, (created, fid, sid) in sorted(newest.items()):
        try:
            text = download(fid)
        except Exception as e:
            print(f"  download {name} failed: {e}")
            continue
        with open(os.path.join(OUT_DIR, name), "w", encoding="utf-8") as fh:
            fh.write(text)
        texts[name] = text
        print(f"  pulled {name} ({len(text)} chars, {created}, from {sid})")

    def jload(name):
        try:
            return json.loads(texts.get(name, ""))
        except (json.JSONDecodeError, TypeError):
            return None

    plan = jload_local("state/approved_plan.json")
    portfolio = jload("portfolio.json") or jload("smoke_portfolio.json")
    data = {
        "pulled_at": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
        "sessions_scanned": [s["id"] for s in sessions],
        "files_pulled": sorted(texts),
        "plan": plan,
        "portfolio": portfolio,
        "snapshots": parse_snapshots(texts.get("equity_snapshots.json")),
        "decisions_md": texts.get("decisions.md", ""),
        "risk_md": texts.get("risk_report.md", ""),
        "report_md": texts.get("session_report.md")
                     or texts.get("smoke_test_report.md", ""),
        "manual_orders_md": texts.get("manual_orders.md", ""),
    }
    os.makedirs(os.path.dirname(DATA_JS), exist_ok=True)
    with open(DATA_JS, "w", encoding="utf-8") as fh:
        fh.write("window.DASHBOARD_DATA = ")
        json.dump(data, fh, ensure_ascii=False, indent=1)
        fh.write(";\n")
    print(f"dashboard/data.js written ({len(data['files_pulled'])} files)")
    return data


def jload_local(rel):
    try:
        with open(os.path.join(ROOT, rel), encoding="utf-8") as fh:
            return json.load(fh)
    except (OSError, json.JSONDecodeError):
        return None


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--loop", type=int, default=0,
                    help="repeat every N seconds (e.g. 900)")
    ap.add_argument("--session", default=None)
    args = ap.parse_args()
    while True:
        print(time.strftime("[%H:%M:%S] pull"))
        try:
            pull_once(args.session)
        except Exception as e:
            print("pull error:", e)
        if not args.loop:
            break
        time.sleep(args.loop)


if __name__ == "__main__":
    main()