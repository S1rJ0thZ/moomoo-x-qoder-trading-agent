"""Re-apply prompt/file updates to the EXISTING Forward templates (2026-11-26).

Unlike wire_forward.py this creates nothing: uploads new snapshots of changed
files, replaces the old rules.md binding, adds risk_check.py to Risk+Position,
and re-applies the four system prompts from agent/prompts.md.
Reads QODER_PAT from .env (never printed).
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
TEMPLATES = {
    "Coordinator": "tmpl_f4cb8138f4dbfb253a7ce67f",
    "Executor": "tmpl_d4fcaa2be8fe877c47f7d843",
    "Risk+Position": "tmpl_ea34447ab82ef91963667af7",
    "Research": "tmpl_a13b1d4a08a8bb5d24d6803d",
}
OLD_RULES = "file_00wl3sm2wt6v5pctvn7x"  # historical only; stale bindings removed by filename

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
    for b in re.split(r"\n---\n", text):
        if b.strip().startswith("## " + title):
            return b.split("\n", 1)[1].strip()
    sys.exit(f"prompt section not found: {title}")


new_rules = upload(os.path.join(ROOT, "agent", "config", "rules.md"), "rules.md")
new_plan = upload(os.path.join(ROOT, "state", "approved_plan.json"), "approved_plan.json")
new_check = upload(os.path.join(ROOT, "scripts", "risk_check.py"), "risk_check.py")

WRITABLE = ["name", "description", "tools", "managed_tool_config", "skills",
            "vaults", "files", "multiagent"]
for title, tid in TEMPLATES.items():
    cur = api("GET", "/api/v1/forward/templates/" + tid)
    files = dict(cur.get("files") or {})
    for fid in list(files):
        meta = api("GET", "/api/v1/cloud/files/" + fid)
        if meta.get("filename") in ("rules.md", "approved_plan.json", "risk_check.py"):
            del files[fid]
    files[new_rules] = {"enabled": True}
    files[new_plan] = {"enabled": True}
    if title in ("Risk+Position", "Coordinator"):
        # session mounts come from the coordinator; risk_check must live there too
        files[new_check] = {"enabled": True}
    body = {k: cur[k] for k in WRITABLE if k in cur}
    body["files"] = files
    body["system"] = prompt_section(title)
    api("POST", "/api/v1/forward/templates/" + tid, body)
    print(f"updated {title}: {tid}")

print("\nVERIFY:")
for title, tid in TEMPLATES.items():
    cur = api("GET", "/api/v1/forward/templates/" + tid)
    print(json.dumps({"template": title, "system_chars": len(cur.get("system") or ""),
                      "files": list((cur.get("files") or {}).keys()),
                      "vaults": list((cur.get("vaults") or {}).keys())}))
print(json.dumps({"new_rules_file": new_rules, "new_plan_file": new_plan,
                  "risk_check_file": new_check}))