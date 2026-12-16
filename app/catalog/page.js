"use client";

import { useMemo, useState } from "react";
import ProductCard from "@/components/ProductCard";
import { ALL_SIZES, CATEGORIES, PRODUCTS, SEASONS } from "@/lib/products";

const UNIQUE_SIZES = [...new Set(ALL_SIZES)].sort((a, b) => a - b).map(String);

export default function CatalogPage() {
  const [category, setCategory] = useState("Все");
  const [season, setSeason] = useState("Все");
  const [size, setSize] = useState("Все");

  const filtered = useMemo(
    () =>
      PRODUCTS.filter(
        (product) =>
          (category === "Все" || product.category === category) &&
          (season === "Все" || product.season === season) &&
          (size === "Все" || product.sizes.includes(Number(size)))
      ),
    [category, season, size]
  );

  const reset = () => {
    setCategory("Все");
    setSeason("Все");
    setSize("Все");
  };

  return (
    <>
      <section className="page-head">
        <div className="container">
          <h1>Каталог обуви</h1>
          <p>
            Женские модели 35–41 и детские 26–35. Фильтруйте по категории, сезону и размеру —
            подберём пару под ваш запрос.
          </p>
        </div>
      </section>

      <section className="catalog-layout">
        <div className="container">
          <div className="filters">
            <div className="filter-row">
              <span className="filter-label">Категория</span>
              {CATEGORIES.map((item) => (
                <button
                  type="button"
                  key={item}
                  className={`chip ${category === item ? "chip-active" : ""}`}
                  onClick={() => setCategory(item)}
                >
                  {item}
                </button>
              ))}
            </div>
            <div className="filter-row">
              <span className="filter-label">Сезон</span>
              {SEASONS.map((item) => (
                <button
                  type="button"
                  key={item}
                  className={`chip ${season === item ? "chip-active" : ""}`}
                  onClick={() => setSeason(item)}
                >
                  {item}
                </button>
              ))}
            </div>
            <div className="filter-row">
              <span className="filter-label">Размер</span>
              <select
                className="select"
                value={size}
                onChange={(event) => setSize(event.target.value)}
                aria-label="Размер"
              >
                <option value="Все">Любой размер</option>
                {UNIQUE_SIZES.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="toolbar">
            <span>
              Найдено: <strong>{filtered.length}</strong>
            </span>
            {(category !== "Все" || season !== "Все" || size !== "Все") && (
              <button type="button" className="chip" onClick={reset}>
                Сбросить фильтры
              </button>
            )}
          </div>

          {filtered.length === 0 ? (
            <div className="empty">
              <h3>Ничего не нашлось</h3>
              <p>Попробуйте изменить фильтры или посмотрите весь каталог.</p>
              <button type="button" className="btn btn-primary" onClick={reset}>
                Показать всё
              </button>
            </div>
          ) : (
            <div className="grid-products">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
