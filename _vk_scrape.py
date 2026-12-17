import json, os, re, time, urllib.request
from playwright.sync_api import sync_playwright

ROOT = os.path.dirname(os.path.abspath(__file__))
OUT_DIR = os.path.join(ROOT, "public", "products")
RAW_JSON = os.path.join(ROOT, "_vk_posts.json")

os.makedirs(OUT_DIR, exist_ok=True)

def collect(page):
    posts = page.evaluate("""() => {
      const out = [];
      const nodes = document.querySelectorAll('[data-post-id], div.wall_post, div.post');
      nodes.forEach(n => {
        const text = (n.innerText || '').trim();
        const imgs = Array.from(n.querySelectorAll('img')).map(i => i.currentSrc || i.src)
          .filter(s => s && /sun\\d+-\\d+\\.vkuserphoto\\.ru|vkuserphoto\\.ru/.test(s) && !/emoji|ava=1|DELETED/.test(s) && !/crop=/.test(s));
        if (imgs.length) out.push({text, imgs: Array.from(new Set(imgs))});
      });
      return out;
    }""")
    return posts

posts_all = []
seen = set()
with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)
    ctx = browser.new_context(
        user_agent="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36",
        viewport={"width": 1280, "height": 900},
        locale="ru-RU",
    )
    page = ctx.new_page()
    page.goto("https://vk.com/27floor", wait_until="domcontentloaded", timeout=60000)
    page.wait_for_timeout(4500)
    for step in range(14):
        page.mouse.wheel(0, 2600)
        page.wait_for_timeout(1800)
        chunk = collect(page)
        for post in chunk:
            key = (post["text"][:80], tuple(post["imgs"][:1]))
            if key in seen:
                continue
            seen.add(key)
            posts_all.append(post)
        print("step", step, "posts", len(posts_all))
    avatar = page.evaluate("""() => {
      const i = document.querySelector('img[alt*="Люблю обувь"]');
      return i ? (i.currentSrc || i.src) : '';
    }""")
    browser.close()

with open(RAW_JSON, "w", encoding="utf-8") as f:
    json.dump({"avatar": avatar, "posts": posts_all}, f, ensure_ascii=False, indent=1)

print("total posts", len(posts_all), "avatar", avatar[:120])
for i, post in enumerate(posts_all[:40]):
    m = re.search(r"Цена[^\\n\\d]*(\\d[\\d\\s]*)\\s*₽", post["text"])
    price = m.group(1) if m else ""
    print(i, "imgs", len(post["imgs"]), "price", price, "|", post["text"][:90].replace("\\n", " "))
