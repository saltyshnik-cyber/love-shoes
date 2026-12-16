import re
import requests
from bs4 import BeautifulSoup

H = {'User-Agent': 'Mozilla/5.0 (Linux; Android 10; SM-G975F) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Mobile Safari/537.36',
     'Accept-Language': 'ru-RU,ru;q=0.9'}
s = requests.Session()
s.headers.update(H)

r = s.get('https://m.vk.com/27floor', timeout=30)
html = r.text
open('debug_home.html', 'w', encoding='utf-8').write(html)
print('len', len(html))

urls = sorted(set(re.findall(r'https://[^"\'\\\\ ]*userapi[^"\'\\\\ ]*', html)))
print('userapi:', len(urls))
for u in urls[:10]:
    print('  ', u[:160])

for key in ['market', 'product', 'photo', 'wall', 'no_js', '__data', 'catalog']:
    print(key, html.count(key))

m = re.search(r'\?act=no_js&hash=[0-9a-f]+', html)
print('no_js link:', m.group(0) if m else None)
if m:
    r2 = s.get('https://m.vk.com/27floor' + m.group(0), timeout=30)
    print('no_js status', r2.status_code, len(r2.text))
    open('debug_nojs.html', 'w', encoding='utf-8').write(r2.text)
    soup = BeautifulSoup(r2.text, 'html.parser')
    print('nojs title:', soup.title.get_text() if soup.title else None)
    imgs = [i.get('src') or i.get('data-src') for i in soup.select('img')]
    imgs = [i for i in imgs if i and 'userapi' in i]
    print('nojs imgs:', len(imgs))
    for i in imgs[:10]:
        print('  IMG', i[:160])
