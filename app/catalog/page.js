import CatalogView from "@/components/CatalogView";
import { getProducts } from "@/lib/store";

export const dynamic = "force-dynamic";

export default async function CatalogPage() {
  const products = await getProducts();
  return <CatalogView products={products} />;
}
