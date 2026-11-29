"""Upload the local execution record and bind it to the coordinator template
so the 13:05 ET settlement new_session can read it. Reads QODER_PAT from .env
(never printed). Run once after the 13:00 ET close."""
import json
import os
import subprocess
import sys
import urllib.request

os.environ.pop("SSLKEYLOGFILE", None)
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BASE = "https://api.qoder.com"
COORD = "tmpl_f4cb8138f4dbfb253a7ce67f"

pat = None
with open(os.path.join(ROOT, ".env"), encoding="utf-8") as f:
    for line in f:
        if line.strip().startswith("QODER_PAT="):
            pat = line.strip().split("=", 1)[1].strip().strip('"').strip("'")
if not pat:
    sys.exit("QODER_PAT not found in .env")


def api(method, path, body=None):
    req = urllib.request.Request(
        BASE + path,
        data=json.dumps(body).encode() if body is not None else None,
        method=method,
        headers={"Authorization": "Bearer " + pat, "Content-Type": "application/json"},
    )
    with urllib.request.urlopen(req, timeout=60) as r:
        return json.loads(r.read().decode())


def upload(rel, name):
    out = subprocess.run(
        ["curl", "-s", "-m", "60", "-X", "POST", BASE + "/api/v1/cloud/files",
         "-H", "Authorization: Bearer " + pat,
         "-F", "file=@" + os.path.join(ROOT, rel), "-F", "name=" + name],
        capture_output=True, text=True, check=True).stdout
    obj = json.loads(out)
    if "id" not in obj:
        sys.exit(f"upload {name} failed: {out[:400]}")
    print(f"uploaded {name}: {obj['id']} ({obj.get('size_bytes')} bytes)")
    return obj["id"]


new = {}
for rel, name in [
    ("journal/decisions.md", "decisions-2026-11-27.md"),
    ("state/portfolio_local.json", "portfolio-2026-11-27.json"),
    ("state/equity_snapshots.json", "equity-snapshots-2026-11-27.json"),
]:
    new[upload(rel, name)] = {"enabled": True}

t = api("GET", "/api/v1/forward/templates/" + COORD)
files = dict(t.get("files") or {})
files.update(new)
body = {k: t[k] for k in ("name", "description", "model", "environment_id", "system",
                          "tools", "managed_tool_config", "skills", "vaults", "multiagent")
        if k in t}
body["files"] = files
api("POST", "/api/v1/forward/templates/" + COORD, body)
print("coordinator files now:", json.dumps(list(files)))
print("DONE")