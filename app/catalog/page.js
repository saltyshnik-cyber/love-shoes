"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Carousel from "@/components/Carousel";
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

  const groups = useMemo(
    () =>
      CATEGORIES.filter((name) => name !== "Все")
        .map((name) => ({
          name,
          items: filtered.filter((product) => product.category === name),
        }))
        .filter((group) => group.items.length > 0),
    [filtered]
  );

  const hasFilters = category !== "Все" || season !== "Все" || size !== "Все";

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

      <div className="catalog-bar">
        <div className="container">
          <div className="catalog-tabs" role="tablist" aria-label="Категории">
            {CATEGORIES.map((item) => (
              <button
                type="button"
                key={item}
                role="tab"
                aria-selected={category === item}
                className={`tab-pill ${category === item ? "tab-pill-active" : ""}`}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="catalog-filters">
            <div className="filter-chips">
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
            <label className="filter-size">
              <span className="filter-label">Размер</span>
              <select
                className="select"
                value={size}
                onChange={(event) => setSize(event.target.value)}
                aria-label="Размер"
              >
                <option value="Все">Любой</option>
                {UNIQUE_SIZES.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </label>
            {hasFilters && (
              <button type="button" className="chip chip-reset" onClick={reset}>
                Сбросить
              </button>
            )}
          </div>
        </div>
      </div>

      <section className="catalog-layout">
        <div className="container">
          <div className="toolbar">
            <span>
              Найдено: <strong>{filtered.length}</strong>
            </span>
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
            <div className="catalog-groups">
              {groups.map((group) => (
                <section className="catalog-group" key={group.name}>
                  <div className="catalog-group-head">
                    <h2>
                      {group.name}
                      <span className="catalog-group-count">{group.items.length}</span>
                    </h2>
                    <Link
                      href={`/catalog?category=${encodeURIComponent(group.name)}`}
                      className="group-more"
                      onClick={(event) => {
                        event.preventDefault();
                        setCategory(group.name);
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                    >
                      Смотреть все
                    </Link>
                  </div>
                  <Carousel label={`${group.name} — модели`}>
                    {group.items.map((product) => (
                      <ProductCard key={product.id} product={product} />
                    ))}
                  </Carousel>
                </section>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
