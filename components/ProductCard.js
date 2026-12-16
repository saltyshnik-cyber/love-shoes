import Link from "next/link";
import { formatPrice } from "@/lib/products";

export default function ProductCard({ product }) {
  const sizesText =
    product.sizes.length > 1
      ? `${product.sizes[0]}–${product.sizes[product.sizes.length - 1]}`
      : String(product.sizes[0]);

  return (
    <article className="card">
      <Link href={`/product/${product.slug}`} className="card-media" aria-label={product.name}>
        <img className="card-img" src={product.image} alt={product.name} loading="lazy" />
        {product.badge && <span className="card-badge">{product.badge}</span>}
      </Link>
      <div className="card-body">
        <span className="card-cat">
          {product.category} · {product.season}
        </span>
        <h3 className="card-name">
          <Link href={`/product/${product.slug}`}>{product.name}</Link>
        </h3>
        <span className="card-sizes">Размеры {sizesText}</span>
        <div className="card-price">
          <strong>{formatPrice(product.price)}</strong>
          {product.oldPrice && <s>{formatPrice(product.oldPrice)}</s>}
        </div>
      </div>
    </article>
  );
}
