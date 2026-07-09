import urllib.request
import json
import sys

# Force UTF-8 output on Windows terminals
sys.stdout.reconfigure(encoding='utf-8', errors='replace')

base = 'http://127.0.0.1:8000'

print("=" * 55)
print("  LIVE AI BACKEND END-TO-END TEST")
print("=" * 55)

# ── Test 1: Health ──────────────────────────────────────────
req = urllib.request.urlopen(f'{base}/health')
health = json.loads(req.read())
assert health == {"status": "healthy"}, f"Health check failed: {health}"
print("\n[PASS] Health check:", health)

# ── Test 2: Subject Optimizer ───────────────────────────────
print("\n[RUNNING] Subject Optimizer ...")
data = json.dumps({'subject': '50% off summer sale ends tonight'}).encode()
req = urllib.request.Request(
    f'{base}/api/v1/ai/optimize-subject',
    data=data,
    headers={'Content-Type': 'application/json'}
)
resp = json.loads(urllib.request.urlopen(req, timeout=30).read())
suggestions = resp.get('suggestions', [])
assert len(suggestions) > 0, "No suggestions returned"
print(f"[PASS] Subject Optimizer returned {len(suggestions)} suggestions:")
for s in suggestions:
    stype = s['type']
    text  = s['text']
    score = s['score']
    print(f"       [{stype}] {text!r} (open rate: {score}%)")

# ── Test 3: Spam Analyzer ───────────────────────────────────
print("\n[RUNNING] Spam Analyzer ...")
data = json.dumps({'content': 'CLICK HERE NOW to get FREE MONEY!!! Make money fast guaranteed!!'}).encode()
req = urllib.request.Request(
    f'{base}/api/v1/ai/analyze-spam',
    data=data,
    headers={'Content-Type': 'application/json'}
)
resp = json.loads(urllib.request.urlopen(req, timeout=30).read())
score        = resp['score']
deliverability = resp['deliverability']
issues       = resp.get('issues', [])
print(f"[PASS] Spam Analyzer - Score: {score}/100, Deliverability: {deliverability}")
for issue in issues:
    itype = issue['type']
    itext = issue['text']
    print(f"       [{itype}] {itext}")

print("\n" + "=" * 55)
print("  ALL LIVE TESTS PASSED!")
print("=" * 55)
