from PIL import Image

im = Image.open('public/products/p01.jpg').convert('RGBA')
w, h = im.size
px = im.load()
opaque = sum(1 for y in range(h) for x in range(w) if px[x, y][3] > 200)
print('size', w, h, 'opaque', opaque, 'of', w * h)
# coarse ascii preview
for y in range(0, h, 4):
    row = ''
    for x in range(0, w, 2):
        r, g, b, a = px[x, y]
        lum = (r + g + b) / 3
        row += ' ' if a < 100 or lum > 230 else ('.' if lum > 170 else ('o' if lum > 100 else '#'))
    print(row)
print('meta', Image.open('public/products/p01.jpg').info.keys())
