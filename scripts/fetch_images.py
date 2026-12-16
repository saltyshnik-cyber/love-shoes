import json
import os
import urllib.parse
import urllib.request

UA = "Mozilla/5.0 (compatible; LoveShoesSite/1.0; +https://love-shoes.vercel.app)"
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "public", "products")
BAD = ("drawing", "diagram", "map", "icon", "logo", "painting", "sketch", "illustration", "cartoon", "clipart", "poster")

TARGETS = [
    ("p01.jpg", "leather knee high boots", ["photo-1608256246200-53e635b5b65f", "photo-1520639888713-7851133b1ed0"]),
    ("p02.jpg", "suede winter ankle boots fur", ["photo-1520639888713-7851133b1ed0", "photo-1608256246200-53e635b5b65f"]),
    ("p03.jpg", "white sneakers", ["photo-1542291026-7eec264c27ff", "photo-1549298916-b41d501d3772"]),
    ("p04.jpg", "leather lace up boots", ["photo-1520639888713-7851133b1ed0", "photo-1543163521-1bf539c55dd2"]),
    ("p05.jpg", "loafers shoes", ["photo-1543163521-1bf539c55dd2", "photo-1518049362265-d5b2a6467637"]),
    ("p06.jpg", "ankle boots heel women", ["photo-1518049362265-d5b2a6467637", "photo-1543163521-1bf539c55dd2"]),
    ("p07.jpg", "over the knee boots", ["photo-1608256246200-53e635b5b65f", "photo-1520639888713-7851133b1ed0"]),
    ("p08.jpg", "sneakers shoes", ["photo-1549298916-b41d501d3772", "photo-1595950653106-6c9ebd614d3a"]),
    ("p09.jpg", "women sandals", ["photo-1543163521-1bf539c55dd2", "photo-1518049362265-d5b2a6467637"]),
    ("p10.jpg", "children winter boots", ["photo-1608256246200-53e635b5b65f", "photo-1520639888713-7851133b1ed0"]),
    ("p11.jpg", "children sneakers", ["photo-1595950653106-6c9ebd614d3a", "photo-1542291026-7eec264c27ff"]),
    ("p12.jpg", "rain boots rubber", ["photo-1520639888713-7851133b1ed0", "photo-1608256246200-53e635b5b65f"]),
    ("p13.jpg", "mary jane shoes", ["photo-1543163521-1bf539c55dd2", "photo-1518049362265-d5b2a6467637"]),
    ("p14.jpg", "moccasins shoes", ["photo-1543163521-1bf539c55dd2", "photo-1549298916-b41d501d3772"]),
]


def get(url, timeout=25):
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        return resp.read()


def is_jpeg(raw):
    return len(raw) > 12000 and raw[:2] == b"\xff\xd8"


def save(name, raw):
    with open(os.path.join(OUT, name), "wb") as f:
        f.write(raw)


def from_commons(query):
    params = {
        "action": "query",
        "format": "json",
        "generator": "search",
        "gsrnamespace": "6",
        "gsrsearch": "filetype:bitmap " + query,
        "gsrlimit": "14",
        "prop": "imageinfo",
        "iiprop": "url|mime|size",
        "iiurlwidth": "1200",
    }
    api = "https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode(params)
    try:
        data = json.loads(get(api))
    except Exception:
        return None
    pages = sorted(data.get("query", {}).get("pages", {}).values(), key=lambda p: p.get("index", 0))
    for page in pages:
        title = page.get("title", "").lower()
        if any(bad in title for bad in BAD):
            continue
        info = (page.get("imageinfo") or [{}])[0]
        if info.get("mime") != "image/jpeg" or info.get("width", 0) < 700:
            continue
        url = info.get("thumburl") or info.get("url")
        if not url:
            continue
        try:
            raw = get(url)
        except Exception:
            continue
        if is_jpeg(raw):
            return raw, page.get("title")
    return None


def from_unsplash(photo_id):
    url = f"https://images.unsplash.com/{photo_id}?auto=format&fit=crop&w=1200&q=80"
    try:
        raw = get(url)
    except Exception:
        return None
    return raw if is_jpeg(raw) else None


def download_one(name, query, fallbacks):
    found = from_commons(query)
    if found:
        raw, title = found
        save(name, raw)
        return {"file": name, "ok": True, "source": "commons", "title": title, "kb": len(raw) // 1024}
    for photo_id in fallbacks:
        raw = from_unsplash(photo_id)
        if raw:
            save(name, raw)
            return {"file": name, "ok": True, "source": "unsplash", "title": photo_id, "kb": len(raw) // 1024}
    return {"file": name, "ok": False}


def main():
    os.makedirs(OUT, exist_ok=True)
    report = [download_one(name, query, fallbacks) for name, query, fallbacks in TARGETS]
    with open(os.path.join(ROOT, "scripts", "fetch_report.json"), "w", encoding="utf-8") as f:
        json.dump(report, f, ensure_ascii=False, indent=1)


if __name__ == "__main__":
    main()
