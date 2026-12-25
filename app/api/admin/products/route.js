import { NextResponse } from "next/server";
import { getProducts, saveProducts } from "@/lib/store";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json({ ok: true, products: await getProducts() });
}

export async function PUT(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Некорректный запрос" }, { status: 400 });
  }

  const products = Array.isArray(body?.products) ? body.products : null;
  if (!products) {
    return NextResponse.json({ ok: false, error: "Нужен список товаров" }, { status: 400 });
  }

  const slugs = new Set();
  for (const product of products) {
    const slug = String(product?.slug || "").trim();
    if (!slug || !String(product?.name || "").trim()) {
      return NextResponse.json({ ok: false, error: "У товара должны быть название и slug" }, { status: 400 });
    }
    if (slugs.has(slug)) {
      return NextResponse.json({ ok: false, error: `Slug «${slug}» повторяется` }, { status: 400 });
    }
    slugs.add(slug);
  }

  await saveProducts(products);
  return NextResponse.json({ ok: true, products });
}
