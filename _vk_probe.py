import os, sys, json
from playwright.sync_api import sync_playwright

out = os.path.join(os.path.dirname(os.path.abspath(__file__)), "_vk_probe.json")
data = {}
with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)
    ctx = browser.new_context(
        user_agent="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36",
        viewport={"width": 1280, "height": 900},
        locale="ru-RU",
    )
    page = ctx.new_page()
    try:
        page.goto("https://vk.com/27floor", wait_until="domcontentloaded", timeout=60000)
        page.wait_for_timeout(5000)
        data["url"] = page.url
        data["title"] = page.title()
        data["text"] = page.inner_text("body")[:3000]
        imgs = page.eval_on_selector_all("img", "els => els.map(e => ({src: e.currentSrc || e.src, alt: e.alt || '', w: e.naturalWidth, h: e.naturalHeight}))")
        data["imgs"] = [i for i in imgs if i["src"].startswith("http")][:80]
        links = page.eval_on_selector_all("a", "els => els.map(e => e.href)")
        data["links"] = [l for l in links if "photo" in l or "market" in l or "wall" in l or "album" in l][:80]
    except Exception as e:
        data["error"] = repr(e)
    browser.close()

with open(out, "w", encoding="utf-8") as f:
    json.dump(data, f, ensure_ascii=False, indent=1)
print("saved", out)
print(json.dumps({k: data.get(k) for k in ("url", "title", "error")}, ensure_ascii=False))
print((data.get("text") or "")[:1500])
print("IMGS", len(data.get("imgs", [])), "LINKS", len(data.get("links", [])))
