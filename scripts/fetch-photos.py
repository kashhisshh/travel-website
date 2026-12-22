#!/usr/bin/env python3
"""Fetch freely licensed photographs of the route from Wikimedia Commons.

Writes public/photos/<slug>.jpg plus lib/photo-credits.json with the title,
author, licence and licence URL for each, so the site can credit them.
"""
import json
import os
import re
import time
import urllib.parse
import urllib.request

UA = "manali-leh-portfolio/1.0 (personal project; contact: kashishnarang311@gmail.com)"
API = "https://commons.wikimedia.org/w/api.php"
OUT = "/workspace/manali-leh/public/photos"
os.makedirs(OUT, exist_ok=True)

# slug: (category on Commons, search fallback, must-appear-in-title hint)
TARGETS = {
    "manali": ("Manali", "Manali Himachal Pradesh", "manali"),
    "atal": ("Atal Tunnel", "Atal Tunnel", "tunnel"),
    "sissu": ("Sissu", "Sissu Lahaul", "sissu"),
    "keylong": ("Keylong", "Keylong", "keylong"),
    "jispa": ("Jispa", "Jispa", "jispa"),
    "darcha": ("Darcha", "Darcha", "darcha"),
    "baralacha": ("Baralacha La", "Baralacha La", "baralacha"),
    "sarchu": ("Sarchu", "Sarchu", "sarchu"),
    "pang": ("Pang, Ladakh", "Pang Ladakh", "pang"),
    "tanglang": ("Tanglang La", "Tanglang La", "tanglang"),
    "upshi": ("Upshi", "Upshi", "upshi"),
    "leh": ("Leh", "Leh Ladakh", "leh"),
    "highway": ("Leh-Manali Highway", "Leh Manali highway", "highway"),
    "gata": ("Gata Loops", "Gata loops", "gata"),
    "more": ("More Plains", "More plains", "more"),
    "surajtal": ("Suraj Tal", "Suraj Tal", "suraj"),
}

FREE = ("cc0", "cc by", "cc-by", "public domain", "pd", "cc by-sa", "cc-by-sa")


def api(params):
    params["format"] = "json"
    url = API + "?" + urllib.parse.urlencode(params)
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    return json.load(urllib.request.urlopen(req, timeout=30))


def by_category(cat, limit=40):
    d = api({
        "action": "query",
        "generator": "categorymembers",
        "gcmtitle": f"Category:{cat}",
        "gcmtype": "file",
        "gcmlimit": str(limit),
        "prop": "imageinfo",
        "iiprop": "url|size|extmetadata",
        "iiurlwidth": "1800",
    })
    return list((d.get("query", {}).get("pages") or {}).values())


def by_search(term, limit=15):
    d = api({
        "action": "query",
        "generator": "search",
        "gsrsearch": term,
        "gsrnamespace": "6",
        "gsrlimit": str(limit),
        "prop": "imageinfo",
        "iiprop": "url|size|extmetadata",
        "iiurlwidth": "1800",
    })
    return list((d.get("query", {}).get("pages") or {}).values())


def licence_ok(meta):
    lic = (meta.get("LicenseShortName", {}) or {}).get("value", "")
    low = lic.lower()
    if not any(f in low for f in FREE):
        return False, lic
    if "nc" in low or "nd" in low:
        return False, lic
    return True, lic


def clean(html):
    text = re.sub(r"<[^>]+>", "", html or "")
    text = re.sub(r"\s+", " ", text).strip()
    # Commons author fields are often long boilerplate; keep a short attribution.
    for cut in (" This Photo", " Please contact", " Feel free", " I would", " Please do", " Otherwise"):
        if cut in text:
            text = text.split(cut)[0]
    return text[:70].strip(" .,;") or "Unknown"


def rank(p, hint):
    info = (p.get("imageinfo") or [{}])[0]
    w, h = info.get("width", 0), info.get("height", 0)
    title = p.get("title", "").lower()
    score = 0
    if hint in title:
        score += 100
    if w > h:
        score += 40
    if w >= 2000:
        score += 20
    score += min(w, 6000) / 400
    return score


def main():
    manifest = {}
    for slug, (cat, term, hint) in TARGETS.items():
        pages = []
        try:
            pages = by_category(cat)
        except Exception:
            pages = []
        if not pages:
            try:
                pages = by_search(term)
            except Exception:
                pages = []
        candidates = []
        for p in pages:
            info = (p.get("imageinfo") or [{}])[0]
            meta = info.get("extmetadata") or {}
            ok, lic = licence_ok(meta)
            if not ok or info.get("width", 0) < 1100:
                continue
            candidates.append((rank(p, hint), p, info, meta, lic))
        candidates.sort(key=lambda c: -c[0])
        if not candidates:
            print(f"{slug}: nothing usable")
            continue
        _, p, info, meta, lic = candidates[0]
        thumb = info.get("thumburl") or info.get("url")
        dest = os.path.join(OUT, f"{slug}.jpg")
        try:
            req = urllib.request.Request(thumb, headers={"User-Agent": UA})
            data = urllib.request.urlopen(req, timeout=60).read()
            with open(dest, "wb") as f:
                f.write(data)
        except Exception as e:
            print(f"{slug}: download failed {e}")
            continue
        manifest[slug] = {
            "title": p.get("title", "").replace("File:", ""),
            "author": clean((meta.get("Artist") or {}).get("value", "")),
            "licence": lic,
            "licence_url": (meta.get("LicenseUrl") or {}).get("value", ""),
            "page": info.get("descriptionurl", ""),
            "width": info.get("width"),
            "height": info.get("height"),
            "bytes": len(data),
        }
        print(f"{slug:10s} {manifest[slug]['width']}x{manifest[slug]['height']} {lic:14s} {manifest[slug]['author'][:34]:34s} {p.get('title','')[:60]}")
        time.sleep(0.5)

    with open("/workspace/manali-leh/lib/photo-credits.json", "w") as f:
        json.dump(manifest, f, indent=2)
    print("saved", len(manifest))


if __name__ == "__main__":
    main()
