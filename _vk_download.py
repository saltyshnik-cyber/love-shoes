import json, os, urllib.request
from PIL import Image

ROOT = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(ROOT, "public", "products")
PUB = os.path.join(ROOT, "public")
os.makedirs(OUT, exist_ok=True)

# 1) убрать старые фото
for name in os.listdir(OUT):
    if name.lower().endswith((".jpg", ".jpeg", ".png", ".webp", ".svg")):
        os.remove(os.path.join(OUT, name))

data = json.load(open(os.path.join(ROOT, "_vk_posts.json"), encoding="utf-8"))

def fetch(url, dest):
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0", "Referer": "https://vk.com/"})
    with urllib.request.urlopen(req, timeout=30) as r, open(dest, "wb") as f:
        f.write(r.read())

seen = set()
files = []
idx = 0
for post in data["posts"]:
    for url in post["imgs"]:
        if "pp.vkuserphoto.ru" in url:  # заглушка/видео-превью
            continue
        key = url.split("?")[0]
        if key in seen:
            continue
        seen.add(key)
        idx += 1
        dest = os.path.join(OUT, f"vk{idx:02d}.jpg")
        try:
            fetch(url, dest)
            im = Image.open(dest).convert("RGB")
            w, h = im.size
            if max(w, h) > 1400:
                k = 1400 / max(w, h)
                im = im.resize((int(w * k), int(h * k)))
            im.save(dest, "JPEG", quality=86, optimize=True)
            files.append((dest, im.size))
            print("OK", os.path.basename(dest), im.size)
        except Exception as e:
            print("FAIL", url[:70], e)
            if os.path.exists(dest):
                os.remove(dest)

# 2) логотип из аватара ВК: убрать белый фон
avatar_url = data.get("avatar", "")
if avatar_url:
    raw = os.path.join(ROOT, "_avatar.jpg")
    fetch(avatar_url, raw)
    im = Image.open(raw).convert("RGBA")
    px = im.load()
    w, h = im.size
    for y in range(h):
        for x in range(w):
            r, g, b, a = px[x, y]
            if r > 240 and g > 240 and b > 240:
                px[x, y] = (r, g, b, 0)
    im.save(os.path.join(PUB, "logo.png"))
    im.convert("RGB").save(os.path.join(ROOT, "_logo_check.jpg"), quality=80)
    print("LOGO saved", im.size)

print("TOTAL", len(files))
