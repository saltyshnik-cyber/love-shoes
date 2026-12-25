import { notFound } from "next/navigation";
import ProductDetail from "@/components/ProductDetail";
import { getProducts, getProductBySlug } from "@/lib/store";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }) {
  const product = await getProductBySlug(params.slug);
  if (!product) {
    return { title: "Товар не найден — Люблю обувь" };
  }
  return {
    title: `${product.name} — Люблю обувь`,
    description: product.description,
  };
}

export default async function ProductPage({ params }) {
  const product = await getProductBySlug(params.slug);
  if (!product) notFound();

  const products = await getProducts();
  const related = products
    .filter((item) => item.id !== product.id && (item.category === product.category || item.segment === product.segment))
    .slice(0, 4);

  return <ProductDetail product={product} related={related} />;
}
