import os, sys, glob

print("python", sys.version.split()[0])
for mod in ("playwright", "PIL", "requests"):
    try:
        __import__(mod)
        print(mod, "OK")
    except Exception as e:
        print(mod, "MISSING", e)

root = os.path.dirname(os.path.abspath(__file__))
for pat in ("*.pdf", "*.png", "public/*.png", "public/*.svg"):
    found = glob.glob(os.path.join(root, pat))
    for f in found:
        print("FOUND", os.path.relpath(f, root), os.path.getsize(f))
print("public/products:", sorted(os.listdir(os.path.join(root, "public", "products"))))
