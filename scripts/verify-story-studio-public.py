#!/usr/bin/env python3
"""Finite, read-only HTTPS verification; never proxies hosts or disables TLS."""
import json
import re
import sys
import time
from pathlib import Path
import requests

origin = "https://abilityvillage.com"
expected = sys.argv[1]
output = Path("/home/ubuntu/reports/story-studio/public-release-results.json")
session = requests.Session()

def get(path):
    return session.get(origin + path, timeout=30, headers={"Cache-Control": "no-cache"})

for attempt in range(90):
    response = get("/share-your-story")
    entries = re.findall(r'/assets/index-[^"\s]+\.js', response.text)
    if expected in entries:
        print("Exact fresh public entry confirmed.", flush=True)
        break
    if attempt % 6 == 0:
        print(f"Waiting for the fresh release; attempt {attempt + 1}/90.", flush=True)
    time.sleep(5)
else:
    raise RuntimeError("Exact public entry did not arrive within the verification window")

checks = []
for path, status, canonical in [
    ("/share-your-story", 200, "/share-your-story"),
    ("/history", 200, "/history"),
    ("/get-involved", 200, "/get-involved"),
    ("/share-your-story/withdraw", 200, "/share-your-story/withdraw"),
    ("/admin/story-studio", 200, "/admin/story-studio"),
    ("/share-your-story/not-a-real-page", 404, "/share-your-story/not-a-real-page"),
]:
    r = get(path)
    assert r.status_code == status, (path, r.status_code)
    if status == 200:
        assert re.search(r'<link[^>]+rel="canonical"[^>]+href="' + re.escape(origin + canonical) + r'"', r.text), path
    private = path.endswith("/withdraw") or path.startswith("/admin/") or status == 404
    robots = re.search(r'<meta\s+name="robots"\s+content="([^"]+)"', r.text)
    assert robots, path
    assert ("noindex" in robots.group(1)) == private, path
    if path == "/share-your-story":
        assert "Share Your Story | Ability Village" in r.text
        assert "Private by default" in r.text
        assert expected in r.text
    checks.append({"path": path, "status": status, "canonicalVerified": status == 200, "indexingVerified": True})

sitemap = get("/sitemap-pages.xml")
assert sitemap.status_code == 200
assert f"<loc>{origin}/share-your-story</loc>" in sitemap.text
assert f"<loc>{origin}/share-your-story/withdraw</loc>" not in sitemap.text
assert "/admin/story-studio" not in sitemap.text
private = get('/api/trpc/storyStudio.adminList?batch=1&input=%7B%220%22%3A%7B%22json%22%3Anull%7D%7D')
assert private.status_code == 403
output.write_text(json.dumps({"trustedTLS": True, "entry": expected, "pages": checks, "sitemapVerified": True, "anonymousAdminDenied": True}, indent=2) + "\n")
print("Six trusted public/canonical/private/404 cards, sitemap and anonymous admin denial passed.", flush=True)
