"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { CheckIcon } from "@/components/Icons";
import { useCart } from "@/components/providers";
import ColorPicker from "@/components/ColorPicker";
import { INSOLE_CM, formatPrice, getColors, getGallery } from "@/lib/products";

export default function ProductDetail({ product, related }) {
  const gallery = getGallery(product);
  const [index, setIndex] = useState(0);
  const colors = getColors(product);
  const [color, setColor] = useState(colors[0]);
  const [size, setSize] = useState(null);
  const [sizeError, setSizeError] = useState(false);
  const [added, setAdded] = useState(false);
  const trackRef = useRef(null);
  const { addItem, openCart } = useCart();

  const goTo = (next) => {
    const track = trackRef.current;
    if (!track) return;
    const clamped = Math.max(0, Math.min(gallery.length - 1, next));
    track.scrollTo({ left: clamped * track.clientWidth, behavior: "smooth" });
    setIndex(clamped);
  };

  const onScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    setIndex(Math.round(track.scrollLeft / track.clientWidth));
  };

  const addToCart = (openAfter) => {
    if (!size) {
      setSizeError(true);
      return;
    }
    setSizeError(false);
    addItem(product, size, color);
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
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
              <div className="gallery-slider">
                <div className="gallery-track" ref={trackRef} onScroll={onScroll}>
                  {gallery.map((image) => (
                    <div className="gallery-slide" key={image}>
                      <img src={image} alt={product.name} />
                    </div>
                  ))}
                </div>
                {gallery.length > 1 && (
                  <span className="gallery-counter">
                    {index + 1} / {gallery.length}
                  </span>
                )}
              </div>

              {gallery.length > 1 && (
                <>
                  <div className="gallery-dots">
                    {gallery.map((image, dotIndex) => (
                      <button
                        type="button"
                        key={image}
                        className={`gallery-dot ${dotIndex === index ? "gallery-dot-active" : ""}`}
                        onClick={() => goTo(dotIndex)}
                        aria-label={`Фото ${dotIndex + 1}`}
                      />
                    ))}
                  </div>
                  <div className="gallery-thumbs">
                    {gallery.map((image, thumbIndex) => (
                      <button
                        type="button"
                        key={image}
                        className={`gallery-thumb ${thumbIndex === index ? "gallery-thumb-active" : ""}`}
                        onClick={() => goTo(thumbIndex)}
                        aria-label={`Показать фото ${thumbIndex + 1}`}
                      >
                        <img src={image} alt={product.name} />
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

            <div className="product-info">
              <div className="product-badge-row">
                <span className="tag">
                  {product.category} · {product.season}
                </span>
                {product.badge && <span className="tag tag-accent">{product.badge}</span>}
              </div>

              <h1>{product.name}</h1>

              <div className="product-price">
                <strong>{formatPrice(product.price)}</strong>
                {product.oldPrice && <s>{formatPrice(product.oldPrice)}</s>}
              </div>

              <p className="product-desc">{product.description}</p>

              <dl className="product-specs">
                <div>
                  <dt>Материал</dt>
                  <dd>{product.material}</dd>
                </div>
                <div>
                  <dt>Сезон</dt>
                  <dd>{product.season}</dd>
                </div>
              </dl>

              <div className="product-colors">
                <span className="field-label">Цвет</span>
                <ColorPicker colors={colors} value={color} onChange={setColor} />
              </div>

              <div className="product-sizes">
                <span className="field-label">Размер</span>
                <div className="size-row">
                  {product.sizes.map((value) => (
                    <button
                      type="button"
                      key={value}
                      className={`size-chip size-chip-lg ${size === value ? "size-chip-active" : ""}`}
                      onClick={() => {
                        setSize(value);
                        setSizeError(false);
                      }}
                    >
                      {value}
                    </button>
                  ))}
                </div>
                {size && INSOLE_CM[size] && (
                  <span className="size-note">Стелька: {INSOLE_CM[size]} см</span>
                )}
                {sizeError && <span className="form-error">Пожалуйста, выберите размер</span>}
              </div>

              <div className="product-actions">
                <button type="button" className="btn btn-primary" onClick={() => addToCart(false)}>
                  {added ? (
                    <>
                      <CheckIcon size={18} /> В корзине
                    </>
                  ) : (
                    "В корзину"
                  )}
                </button>
                <button type="button" className="btn btn-ghost" onClick={() => addToCart(true)}>
                  Купить сразу
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section section-sand">
          <div className="container">
            <div className="section-head">
              <div>
                <span className="kicker">С этим смотрят</span>
                <h2>Похожие модели</h2>
              </div>
            </div>
            <div className="grid-products">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
