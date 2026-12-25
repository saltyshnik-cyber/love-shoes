"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckIcon } from "@/components/Icons";
import { useCart } from "@/components/providers";
import ColorPicker from "@/components/ColorPicker";
import { formatPrice, getColors, getImage } from "@/lib/products";

export default function ProductCard({ product }) {
  const colors = getColors(product);
  const [color, setColor] = useState(colors[0]);
  const [size, setSize] = useState(null);
  const [error, setError] = useState(false);
  const [added, setAdded] = useState(false);
  const { addItem } = useCart();

  const addToCart = () => {
    if (!size) {
      setError(true);
      return;
    }
    setError(false);
    addItem(product, size, color);
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };

  return (
    <article className="card">
      <Link href={`/product/${product.slug}`} className="card-media" aria-label={product.name}>
        <img className="card-img" src={getImage(product)} alt={product.name} loading="lazy" />
        {product.badge && <span className="card-badge">{product.badge}</span>}
      </Link>

      <div className="card-body">
        <span className="card-cat">
          {product.category} · {product.season}
        </span>
        <h3 className="card-name">
          <Link href={`/product/${product.slug}`}>{product.name}</Link>
        </h3>
        <span className="card-material">{product.material}</span>

        <ColorPicker colors={colors} value={color} onChange={setColor} />

        <div className="card-sizes" role="group" aria-label="Выбор размера">
          {product.sizes.map((value) => (
            <button
              type="button"
              key={value}
              className={`size-chip ${size === value ? "size-chip-active" : ""}`}
              onClick={() => {
                setSize(value);
                setError(false);
              }}
            >
              {value}
            </button>
          ))}
        </div>

        <div className="card-price">
          <strong>{formatPrice(product.price)}</strong>
          {product.oldPrice && <s>{formatPrice(product.oldPrice)}</s>}
        </div>

        <button
          type="button"
          className={`card-buy ${added ? "card-buy-done" : ""} ${error ? "card-buy-error" : ""}`}
          onClick={addToCart}
        >
          {added ? (
            <>
              <CheckIcon size={18} /> В корзине
            </>
          ) : error ? (
            "Выберите размер"
          ) : (
            "В корзину"
          )}
        </button>
      </div>
    </article>
  );
}
