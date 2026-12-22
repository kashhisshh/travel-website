#!/bin/bash
# Publish manali-leh: create the GitHub repo, push, deploy on Vercel.
# Usage: publish.sh <github-token-file> <vercel-token-file>
set -uo pipefail

GT="$1"
VT="$2"
REPO_DIR=/workspace/manali-leh
cd "$REPO_DIR" || exit 1

echo "== 1. create repo =="
python3 - "$GT" <<'PY'
import json, sys, urllib.request, urllib.error
tok = open(sys.argv[1]).read().strip()
body = json.dumps({
    "name": "manali-leh",
    "description": "A scroll-driven ride down the Manali to Leh highway, and a day-by-day planner for it.",
    "private": False,
    "has_issues": True,
    "has_wiki": False,
    "has_projects": False,
}).encode()
req = urllib.request.Request(
    "https://api.github.com/user/repos",
    data=body,
    method="POST",
    headers={
        "Authorization": "Bearer " + tok,
        "Accept": "application/vnd.github+json",
        "Content-Type": "application/json",
        "User-Agent": "instinct-agent",
    },
)
try:
    d = json.load(urllib.request.urlopen(req, timeout=40))
    print("CREATED", d["full_name"], d["html_url"])
except urllib.error.HTTPError as e:
    msg = e.read().decode()[:400]
    print("HTTP", e.code, msg)
    if e.code != 422:
        sys.exit(1)
PY

echo "== 2. push =="
cat > /tmp/askpass.sh <<'SH'
#!/bin/sh
case "$1" in
  Username*) echo "x-access-token" ;;
  *) cat "$GIT_TOKEN_FILE" ;;
esac
SH
chmod +x /tmp/askpass.sh
export GIT_ASKPASS=/tmp/askpass.sh
export GIT_TERMINAL_PROMPT=0
export GIT_TOKEN_FILE="$GT"

git remote remove origin 2>/dev/null
git remote add origin https://github.com/kashhisshh/manali-leh.git
git -c credential.helper= push -u origin main 2>&1 | sed -e 's/x-access-token:[^@]*@/x-access-token:***@/g'
echo "push exit: ${PIPESTATUS[0]}"

echo "== 3. vercel deploy =="
export VERCEL_TOKEN="$(cat "$VT")"
npx --yes vercel@latest deploy --prod --yes --token "$VERCEL_TOKEN" 2>&1 | tail -25
