"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

const CATEGORIES = ["Сапоги", "Ботинки", "Ботильоны", "Кроссовки", "Лоферы"];
const SEASONS = ["Зима", "Демисезон", "Лето"];

function slugify(text) {
  const map = {
    а: "a", б: "b", в: "v", г: "g", д: "d", е: "e", ё: "e", ж: "zh", з: "z", и: "i", й: "y",
    к: "k", л: "l", м: "m", н: "n", о: "o", п: "p", р: "r", с: "s", т: "t", у: "u", ф: "f",
    х: "h", ц: "c", ч: "ch", ш: "sh", щ: "sch", ъ: "", ы: "y", ь: "", э: "e", ю: "yu", я: "ya",
  };
  return text
    .toLowerCase()
    .split("")
    .map((ch) => map[ch] ?? ch)
    .join("")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function emptyProduct() {
  return {
    id: `p${Date.now()}`,
    slug: "",
    name: "",
    category: CATEGORIES[0],
    season: SEASONS[0],
    segment: "adult",
    sizes: [],
    price: 0,
    oldPrice: null,
    badge: "",
    material: "",
    colors: [],
    gallery: [],
    description: "",
  };
}

function parseListInput(value) {
  return value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

function parseSizesInput(value) {
  return parseListInput(value)
    .map((item) => Number(item))
    .filter((num) => Number.isFinite(num));
}

async function uploadFile(file, folder) {
  const form = new FormData();
  form.append("file", file);
  form.append("folder", folder);
  const response = await fetch("/api/admin/upload", { method: "POST", body: form });
  const data = await response.json();
  if (!response.ok || !data.ok) throw new Error(data.error || "Не удалось загрузить фото");
  return data.url;
}

export default function AdminProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [saving, setSaving] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [uploadingId, setUploadingId] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/admin/products", { cache: "no-store" });
      const data = await response.json();
      if (!response.ok || !data.ok) throw new Error(data.error || "Ошибка загрузки");
      setProducts(data.products || []);
    } catch (err) {
      setError(err.message || "Не удалось загрузить товары");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const editing = useMemo(() => products.find((item) => item.id === editingId) || null, [products, editingId]);

  const updateProduct = (id, patch) => {
    setProducts((prev) => prev.map((item) => (item.id === id ? { ...item, ...patch } : item)));
  };

  const addProduct = () => {
    const draft = emptyProduct();
    setProducts((prev) => [draft, ...prev]);
    setEditingId(draft.id);
  };

  const removeProduct = (id) => {
    if (!confirm("Удалить товар из каталога?")) return;
    setProducts((prev) => prev.filter((item) => item.id !== id));
    if (editingId === id) setEditingId(null);
  };

  const moveImage = (id, index, dir) => {
    setProducts((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const gallery = [...(item.gallery || [])];
        const next = index + dir;
        if (next < 0 || next >= gallery.length) return item;
        [gallery[index], gallery[next]] = [gallery[next], gallery[index]];
        return { ...item, gallery };
      })
    );
  };

  const removeImage = (id, index) => {
    setProducts((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const gallery = (item.gallery || []).filter((_, i) => i !== index);
        return { ...item, gallery, image: gallery[0] || "" };
      })
    );
  };

  const uploadImage = async (id, file) => {
    setUploadingId(id);
    setError("");
    try {
      const url = await uploadFile(file, `products/${id}`);
      setProducts((prev) =>
        prev.map((item) =>
          item.id === id ? { ...item, gallery: [...(item.gallery || []), url], image: item.image || url } : item
        )
      );
    } catch (err) {
      setError(err.message || "Не удалось загрузить фото");
    } finally {
      setUploadingId(null);
    }
  };

  const save = async () => {
    setSaving(true);
    setError("");
    setNotice("");
    try {
      const prepared = products.map((item) => ({
        ...item,
        slug: item.slug || slugify(item.name),
        price: Number(item.price) || 0,
        oldPrice: item.oldPrice ? Number(item.oldPrice) : null,
        image: item.gallery?.[0] || item.image || "",
      }));
      const response = await fetch("/api/admin/products", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ products: prepared }),
      });
      const data = await response.json();
      if (!response.ok || !data.ok) throw new Error(data.error || "Не удалось сохранить");
      setProducts(data.products);
      setNotice("Сохранено");
      setTimeout(() => setNotice(""), 2500);
    } catch (err) {
      setError(err.message || "Не удалось сохранить товары");
    } finally {
      setSaving(false);
    }
  };

  return (
    <section>
      <div className="admin-head">
        <div>
          <h1>Товары</h1>
          <p className="admin-muted">Всего позиций: {products.length}</p>
        </div>
        <div className="admin-head-actions">
          <button type="button" className="admin-btn admin-btn-ghost" onClick={addProduct}>
            + Новый товар
          </button>
          <button type="button" className="admin-btn admin-btn-primary" onClick={save} disabled={saving}>
            {saving ? "Сохраняю…" : "Сохранить всё"}
          </button>
        </div>
      </div>

      {error && <p className="admin-error">{error}</p>}
      {notice && <p className="admin-notice">{notice}</p>}

      {loading ? (
        <p className="admin-muted">Загружаю…</p>
      ) : (
        <div className="admin-product-grid">
          {products.map((product) => {
            const open = editingId === product.id;
            return (
              <article className="admin-card admin-product-card" key={product.id}>
                <button type="button" className="admin-product-preview" onClick={() => setEditingId(open ? null : product.id)}>
                  <img src={product.gallery?.[0] || product.image || "/placeholder.svg"} alt={product.name || "Без названия"} />
                  <div>
                    <strong>{product.name || "Без названия"}</strong>
                    <span className="admin-muted">
                      {product.category} · {product.season} · {Number(product.price || 0).toLocaleString("ru-RU")} ₽
                    </span>
                  </div>
                </button>

                {open && (
                  <div className="admin-product-form">
                    <label className="admin-field">
                      <span>Название</span>
                      <input
                        className="admin-input"
                        value={product.name}
                        onChange={(event) => updateProduct(product.id, { name: event.target.value })}
                      />
                    </label>
                    <label className="admin-field">
                      <span>Slug (адрес страницы)</span>
                      <input
                        className="admin-input"
                        value={product.slug}
                        placeholder={slugify(product.name || "")}
                        onChange={(event) => updateProduct(product.id, { slug: slugify(event.target.value) })}
                      />
                    </label>

                    <div className="admin-field-row">
                      <label className="admin-field">
                        <span>Категория</span>
                        <select
                          className="admin-input"
                          value={product.category}
                          onChange={(event) => updateProduct(product.id, { category: event.target.value })}
                        >
                          {CATEGORIES.map((item) => (
                            <option key={item} value={item}>
                              {item}
                            </option>
                          ))}
                        </select>
                      </label>
                      <label className="admin-field">
                        <span>Сезон</span>
                        <select
                          className="admin-input"
                          value={product.season}
                          onChange={(event) => updateProduct(product.id, { season: event.target.value })}
                        >
                          {SEASONS.map((item) => (
                            <option key={item} value={item}>
                              {item}
                            </option>
                          ))}
                        </select>
                      </label>
                    </div>

                    <label className="admin-field">
                      <span>Материал / подкладка</span>
                      <input
                        className="admin-input"
                        value={product.material}
                        placeholder="Натуральная кожа, натуральный мех"
                        onChange={(event) => updateProduct(product.id, { material: event.target.value })}
                      />
                    </label>

                    <div className="admin-field-row">
                      <label className="admin-field">
                        <span>Цвета (через запятую)</span>
                        <input
                          className="admin-input"
                          value={(product.colors || []).join(", ")}
                          onChange={(event) => updateProduct(product.id, { colors: parseListInput(event.target.value) })}
                        />
                      </label>
                      <label className="admin-field">
                        <span>Размеры (через запятую)</span>
                        <input
                          className="admin-input"
                          value={(product.sizes || []).join(", ")}
                          onChange={(event) => updateProduct(product.id, { sizes: parseSizesInput(event.target.value) })}
                        />
                      </label>
                    </div>

                    <div className="admin-field-row">
                      <label className="admin-field">
                        <span>Цена, ₽</span>
                        <input
                          className="admin-input"
                          type="number"
                          value={product.price}
                          onChange={(event) => updateProduct(product.id, { price: event.target.value })}
                        />
                      </label>
                      <label className="admin-field">
                        <span>Старая цена, ₽ (необязательно)</span>
                        <input
                          className="admin-input"
                          type="number"
                          value={product.oldPrice || ""}
                          onChange={(event) =>
                            updateProduct(product.id, { oldPrice: event.target.value ? Number(event.target.value) : null })
                          }
                        />
                      </label>
                      <label className="admin-field">
                        <span>Бейдж (необязательно)</span>
                        <input
                          className="admin-input"
                          value={product.badge || ""}
                          placeholder="Новинка, Хит…"
                          onChange={(event) => updateProduct(product.id, { badge: event.target.value })}
                        />
                      </label>
                    </div>

                    <label className="admin-field">
                      <span>Описание</span>
                      <textarea
                        className="admin-input admin-textarea"
                        value={product.description}
                        onChange={(event) => updateProduct(product.id, { description: event.target.value })}
                      />
                    </label>

                    <div className="admin-field">
                      <span>Фото</span>
                      <div className="admin-gallery">
                        {(product.gallery || []).map((image, index) => (
                          <div className="admin-gallery-item" key={image + index}>
                            <img src={image} alt="" />
                            <div className="admin-gallery-actions">
                              <button type="button" onClick={() => moveImage(product.id, index, -1)} disabled={index === 0}>
                                ←
                              </button>
                              <button
                                type="button"
                                onClick={() => moveImage(product.id, index, 1)}
                                disabled={index === (product.gallery?.length || 0) - 1}
                              >
                                →
                              </button>
                              <button type="button" onClick={() => removeImage(product.id, index)}>
                                Удалить
                              </button>
                            </div>
                          </div>
                        ))}
                        <label className="admin-gallery-upload">
                          {uploadingId === product.id ? "Загружаю…" : "+ Добавить фото"}
                          <input
                            type="file"
                            accept="image/*"
                            hidden
                            disabled={uploadingId === product.id}
                            onChange={(event) => {
                              const file = event.target.files?.[0];
                              if (file) uploadImage(product.id, file);
                              event.target.value = "";
                            }}
                          />
                        </label>
                      </div>
                    </div>

                    <div className="admin-product-footer">
                      <button type="button" className="admin-btn admin-btn-danger" onClick={() => removeProduct(product.id)}>
                        Удалить товар
                      </button>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
