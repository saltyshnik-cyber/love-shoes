import { notFound } from "next/navigation";
import ProductDetail from "@/components/ProductDetail";
import { PRODUCTS, getProductBySlug } from "@/lib/products";

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({ slug: product.slug }));
}

export function generateMetadata({ params }) {
  const product = getProductBySlug(params.slug);
  if (!product) {
    return { title: "Товар не найден — Люблю обувь" };
  }
  return {
    title: `${product.name} — Люблю обувь`,
    description: product.description,
  };
}

export default function ProductPage({ params }) {
  const product = getProductBySlug(params.slug);
  if (!product) notFound();

  const related = PRODUCTS.filter(
    (item) => item.id !== product.id && (item.category === product.category || item.segment === product.segment)
  ).slice(0, 4);

  return <ProductDetail product={product} related={related} />;
}
