#!/usr/bin/env python3
"""Finite read-only release check; no subscriptions, contributor data, or account writes."""
import json
import re
import time
import urllib.request
from pathlib import Path

BASE = "https://abilityvillage.com"
OLD_ENTRY = "/assets/index-DCtS0vCR.js"
OUT = Path("/home/ubuntu/reports/november24-a11y/production")
OUT.mkdir(parents=True, exist_ok=True)


def get(path):
    req = urllib.request.Request(BASE + path, headers={"Cache-Control": "no-cache", "User-Agent": "AbilityVillage-ReadOnly-Release-QA/1.0"})
    with urllib.request.urlopen(req, timeout=30) as response:
        assert response.status == 200
        assert response.url.startswith(BASE + "/"), response.url
        return response.read().decode("utf-8")


result = None
for attempt in range(1, 37):
    try:
        home = get("/?qa_accessibility=" + str(int(time.time())))
        entry = re.search(r'src="(/assets/index-[^"/]+\.js)"', home).group(1)
        js = get(entry)
        markers = ["main-logo-link", "location-selector-trigger", "Newsletter region", "Close saved resources", "#a94d00", " — Select your location"]
        missing = [marker for marker in markers if marker not in js]
        print(f"attempt {attempt}: entry {entry}; missing {missing}", flush=True)
        if entry != OLD_ENTRY and not missing:
            story = get("/share-your-story")
            assert "ability-village-tell-your-story-card_706b3c7f.jpg" in story
            assert "Ability Village | Tell Your Story" in story
            result = {"verified_utc": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()), "entry": entry, "markers": markers, "story_card_preserved": True, "tls_certificate_validation": True}
            break
    except Exception as error:
        print(f"attempt {attempt}: {type(error).__name__}: {error}", flush=True)
    time.sleep(10)
if result is None:
    raise SystemExit("New accessibility runtime not verified within the bounded window")
(OUT / "release.json").write_text(json.dumps(result, indent=2) + "\n")
print(json.dumps(result, indent=2), flush=True)
