import json
import os
import re
from urllib.parse import urljoin

import requests
from bs4 import BeautifulSoup

ROOT = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(ROOT, 'public', 'products')
os.makedirs(OUT, exist_ok=True)

BASE = 'https://m.vk.com/27floor'
MARKET = 'https://m.vk.com/market-211033517'
HEADERS = {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36',
    'Accept-Language': 'ru-RU,ru;q=0.9,en;q=0.8',
}
LIMIT = 16

session = requests.Session()
session.headers.update(HEADERS)


def fetch(url, binary=False):
    r = session.get(url, timeout=30, headers={'Referer': 'https://m.vk.com/'})
    r.raise_for_status()
    return r.content if binary else r.text


def norm(text):
    return re.sub(r'\s+', ' ', text or '').strip()


def parse_sizes(text):
    m = re.search(r'(\d{2})\s*[-\u2013\u2014]\s*(\d{2})', text)
    if not m:
        return []
    a, b = int(m.group(1)), int(m.group(2))
    if b < a or b - a > 12 or a < 20 or b > 45:
        return []
    return list(range(a, b + 1))


def parse_price(text):
    m = re.search(r'(\d[\d\s]{2,})\s*(?:\u20bd|\u0440\u0443\u0431)', text)
    if not m:
        return None
    return int(re.sub(r'\D', '', m.group(1)))


def collect_product_links(html):
    soup = BeautifulSoup(html, 'html.parser')
    links = []
    for a in soup.select('a[href*="/product-"]'):
        href = a['href'].split('?')[0]
        full = urljoin(BASE, href)
        if full not in links:
            links.append(full)
    return links


def parse_product(url):
    html = fetch(url)
    soup = BeautifulSoup(html, 'html.parser')
    title = ''
    og_title = soup.select_one('meta[property="og:title"]')
    if og_title:
        title = norm(og_title.get('content', ''))
    if not title:
        h1 = soup.select_one('h1')
        title = norm(h1.get_text(' ')) if h1 else ''
    image = ''
    og_img = soup.select_one('meta[property="og:image"]')
    if og_img:
        image = og_img.get('content', '')
    if not image:
        for img in soup.select('img[src]'):
            src = img.get('src', '')
            if 'userapi.com' in src:
                image = src
                break
    text = soup.get_text(' ')
    return {
        'source': url,
        'title': title,
        'price': parse_price(text),
        'sizes': parse_sizes(text),
        'image': image,
    }


def download(url, path):
    data = fetch(url, binary=True)
    if len(data) < 5000:
        return False
    with open(path, 'wb') as f:
        f.write(data)
    return True


def main():
    home_html = fetch(BASE)
    links = collect_product_links(home_html)
    try:
        extra = collect_product_links(fetch(MARKET))
        links += [u for u in extra if u not in links]
    except Exception as e:
        print('market page error:', e)
    print('product links:', len(links))

    items = []
    used_images = set()
    saved = 0

    for url in links:
        if saved >= LIMIT:
            break
        try:
            info = parse_product(url)
        except Exception as e:
            print('product error', url, e)
            continue
        img = info['image']
        if not img or img in used_images:
            print('skip (no image):', info['title'])
            continue
        name = 'p%02d.jpg' % (saved + 1)
        try:
            if not download(img, os.path.join(OUT, name)):
                print('too small:', img)
                continue
        except Exception as e:
            print('download error', img, e)
            continue
        used_images.add(img)
        saved += 1
        info['file'] = '/products/' + name
        items.append(info)
        print('saved', name, '|', info['title'], '|', info['price'], '|', info['sizes'])

    if saved < LIMIT:
        soups = [BeautifulSoup(home_html, 'html.parser')]
        try:
            soups.append(BeautifulSoup(fetch(BASE + '?own=1'), 'html.parser'))
        except Exception as e:
            print('wall extra error:', e)
        for soup in soups:
            for img in soup.select('img[src]'):
                if saved >= LIMIT:
                    break
                src = img.get('src', '')
                if 'userapi.com' not in src or src in used_images:
                    continue
                name = 'p%02d.jpg' % (saved + 1)
                try:
                    if not download(src, os.path.join(OUT, name)):
                        continue
                except Exception:
                    continue
                used_images.add(src)
                saved += 1
                items.append({
                    'source': BASE,
                    'title': norm(img.get('alt') or ''),
                    'price': None,
                    'sizes': [],
                    'image': src,
                    'file': '/products/' + name,
                })
                print('saved fallback', name)

    with open(os.path.join(ROOT, 'scrape.json'), 'w', encoding='utf-8') as f:
        json.dump(items, f, ensure_ascii=False, indent=2)
    print('TOTAL', len(items))


if __name__ == '__main__':
    main()
