"""Download the cloud settlement artifacts into evidence/2026-11-27/ for the
submission package. Reads QODER_PAT from .env (never printed). Read-only."""
import json
import os
import sys
import urllib.request

os.environ.pop("SSLKEYLOGFILE", None)
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BASE = "https://api.qoder.com"
OUT = os.path.join(ROOT, "evidence", "2026-11-27")

pat = None
with open(os.path.join(ROOT, ".env"), encoding="utf-8") as f:
    for line in f:
        if line.strip().startswith("QODER_PAT="):
            pat = line.strip().split("=", 1)[1].strip().strip('"').strip("'")
if not pat:
    sys.exit("QODER_PAT not found in .env")

FILES = {
    "file_00ws7aooy8i68d2260gj": "session_report-2026-11-27.md",
    "file_00ws7aoovqltsohdto5f": "risk_report-2026-11-27.md",
    "file_00ws7aooj943ks330hnr": "decisions-cloud-2026-11-27.md",
}
os.makedirs(OUT, exist_ok=True)
for fid, name in FILES.items():
    req = urllib.request.Request(
        BASE + "/api/v1/cloud/files/" + fid + "/content",
        headers={"Authorization": "Bearer " + pat})
    try:
        with urllib.request.urlopen(req, timeout=60) as r:
            data = r.read()
    except urllib.error.HTTPError as e:
        print(f"{name}: HTTP {e.code} {e.read().decode()[:200]}")
        continue
    if data.lstrip().startswith(b"{"):
        envelope = json.loads(data.decode())
        url = envelope.get("url")
        if url:
            with urllib.request.urlopen(url, timeout=120) as r:
                data = r.read()
    with open(os.path.join(OUT, name), "wb") as f:
        f.write(data)
    print(f"{name}: {len(data)} bytes -> evidence/2026-11-27/")