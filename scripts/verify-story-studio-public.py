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
share_card_mode = expected == "--share-card"
previous_entry = sys.argv[2] if share_card_mode and len(sys.argv) > 2 else None
card_image = origin + "/manus-storage/ability-village-tell-your-story-card_706b3c7f.jpg"
output = Path("/home/ubuntu/reports/story-studio/public-release-results.json")
session = requests.Session()

def get(path):
    return session.get(origin + path, timeout=30, headers={"Cache-Control": "no-cache"})

for attempt in range(90):
    response = get("/share-your-story")
    entries = re.findall(r'/assets/index-[^"\s]+\.js', response.text)
    card_ready = "Ability Village | Tell Your Story" in response.text and card_image in response.text
    if (share_card_mode and card_ready and entries and entries[0] != previous_entry) or (not share_card_mode and expected in entries):
        if share_card_mode:
            expected = entries[0]
        print(f"Fresh public entry confirmed: {expected}.", flush=True)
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
    if private:
        assert card_image not in r.text, path
    if path == "/share-your-story":
        assert "Ability Village | Tell Your Story" in r.text
        image = origin + "/manus-storage/ability-village-tell-your-story-card_706b3c7f.jpg"
        assert f'<meta property="og:image" content="{image}"' in r.text
        assert f'<meta name="twitter:image" content="{image}"' in r.text
        assert '<meta property="og:image:width" content="1200"' in r.text
        assert '<meta property="og:image:height" content="630"' in r.text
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
asset_verified = False
if share_card_mode:
    import hashlib
    from io import BytesIO
    from PIL import Image
    asset = session.get(card_image, timeout=30)
    assert asset.status_code == 200
    assert Image.open(BytesIO(asset.content)).size == (1200, 630)
    local = Path("/home/ubuntu/webdev-static-assets/ability-village-tell-your-story-card.jpg").read_bytes()
    assert hashlib.sha256(asset.content).digest() == hashlib.sha256(local).digest()
    asset_verified = True
    print("Dedicated 1200x630 social card returned identical verified JPG bytes.", flush=True)
output.write_text(json.dumps({"trustedTLS": True, "entry": expected, "pages": checks, "sitemapVerified": True, "anonymousAdminDenied": True, "shareCardAssetVerified": asset_verified}, indent=2) + "\n")
print("Six trusted public/canonical/private/404 cards, sitemap and anonymous admin denial passed.", flush=True)
