import json
d = json.load(open("_vk_posts.json", encoding="utf-8"))
for i, p in enumerate(d["posts"]):
    print("=====POST", i, "imgs", len(p["imgs"]))
    print(p["text"][:700].replace("\n", " | "))
