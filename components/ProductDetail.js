"use client";

import { useState } from "react";
import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { useCart } from "@/components/providers";
import { INSOLE_CM, formatPrice } from "@/lib/products";

export default function ProductDetail({ product, related }) {
  const gallery = product.gallery?.length ? product.gallery : [product.image];
  const [activeImage, setActiveImage] = useState(gallery[0]);
  const [size, setSize] = useState(null);
  const [sizeError, setSizeError] = useState("");
  const { addItem, openCart } = useCart();

  const addToCart = (openAfter) => {
    if (!size) {
      setSizeError("Пожалуйста, выберите размер");
      return;
    }
    setSizeError("");
    addItem(product, size, 1);
    if (openAfter) openCart();
  };

  return (
    <>
      <section className="product-page">
        <div className="container">
          <nav className="breadcrumbs" aria-label="Хлебные крошки">
            <Link href="/">Главная</Link>
            <span>/</span>
            <Link href="/catalog">Каталог</Link>
            <span>/</span>
            <Link href="/catalog">{product.category}</Link>
            <span>/</span>
            <span>{product.name}</span>
          </nav>

          <div className="product-grid">
            <div className="gallery">
              <div className="gallery-main">
                <img src={activeImage} alt={product.name} />
              </div>
              {gallery.length > 1 && (
                <div className="gallery-thumbs">
                  {gallery.map((image) => (
                    <button
                      type="button"
                      key={image}
                      className={`gallery-thumb ${
                        activeImage === image ? "gallery-thumb-active" : ""
                      }`}
                      onClick={() => setActiveImage(image)}
                      aria-label="Показать фото"
                    >
                      <img src={image} alt={product.name} />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="product-info">
              <div className="product-badge-row">
                <span className="tag">
                  {product.category} · {product.season}
                </span>
                {product.badge && <span className="tag">{product.badge}</span>}
              </div>
              <h1>{product.name}</h1>

              <div className="price-row">
                <strong>{formatPrice(product.price)}</strong>
                {product.oldPrice && <s>{formatPrice(product.oldPrice)}</s>}
              </div>

              <p className="product-desc">{product.description}</p>

              <span className="option-label">Размер</span>
              <div className="size-picker">
                {product.sizes.map((value) => (
                  <button
                    type="button"
                    key={value}
                    className={`size-btn ${size === value ? "size-btn-active" : ""}`}
                    onClick={() => {
                      setSize(value);
                      setSizeError("");
                    }}
                  >
                    {value}
                  </button>
                ))}
              </div>
              {size && (
                <p className="insole-note">
                  Стелька для размера {size}: <strong>{INSOLE_CM[size]} см</strong>
                </p>
              )}
              {sizeError && <div className="form-error">{sizeError}</div>}

              <div className="product-actions">
                <button type="button" className="btn btn-primary" onClick={() => addToCart(false)}>
                  Добавить в корзину
                </button>
                <button type="button" className="btn btn-ghost" onClick={() => addToCart(true)}>
                  Купить сразу
                </button>
              </div>

              <div className="info-block">
                <h2>Характеристики</h2>
                <ul className="info-list">
                  <li>
                    <b>Материал:</b> {product.material}
                  </li>
                  <li>
                    <b>Категория:</b> {product.category}
                  </li>
                  <li>
                    <b>Сезон:</b> {product.season}
                  </li>
                  <li>
                    <b>Размеры:</b> {product.sizes.join(", ")}
                  </li>
                </ul>
              </div>

              <div className="info-block">
                <h2>Замеры стельки</h2>
                <table className="insole-table">
                  <thead>
                    <tr>
                      <th>Размер</th>
                      <th>Длина стельки</th>
                    </tr>
                  </thead>
                  <tbody>
                    {product.sizes.map((value) => (
                      <tr key={value}>
                        <td>{value}</td>
                        <td>{INSOLE_CM[value]} см</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <p className="insole-note">
                  Замеры ориентировочные: лучше измерить стопу и сравнить с длиной стельки.
                  Сомневаетесь — напишите нам, поможем подобрать размер.
                </p>
              </div>
            </div>
          </div>

          {related.length > 0 && (
            <div className="related">
              <div className="section-head">
                <div>
                  <span className="kicker">С этим смотрят</span>
                  <h2>Похожие модели</h2>
                </div>
                <Link href="/catalog" className="link-more">
                  Весь каталог →
                </Link>
              </div>
              <div className="grid-products">
                {related.map((item) => (
                  <ProductCard key={item.id} product={item} />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
