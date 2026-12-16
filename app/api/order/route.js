import { NextResponse } from "next/server";
import { DELIVERY, PRODUCTS } from "@/lib/products";

function makeOrderId() {
  const now = new Date();
  const pad = (value) => String(value).padStart(2, "0");
  const date = `${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}`;
  const code = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `LO-${date}-${code}`;
}

function clean(value, max = 300) {
  return String(value ?? "").trim().slice(0, max);
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Некорректный запрос" }, { status: 400 });
  }

  const rawItems = Array.isArray(body?.items) ? body.items : [];
  if (!rawItems.length) {
    return NextResponse.json({ ok: false, error: "Корзина пуста" }, { status: 400 });
  }

  const items = [];
  let subtotal = 0;

  for (const raw of rawItems) {
    const product = PRODUCTS.find((item) => item.id === raw?.id);
    const size = Number(raw?.size);
    if (!product || !product.sizes.includes(size)) {
      return NextResponse.json({ ok: false, error: "Товар или размер недоступен" }, { status: 400 });
    }
    const qty = Math.min(9, Math.max(1, Math.floor(Number(raw?.qty)) || 1));
    const sum = product.price * qty;
    subtotal += sum;
    items.push({ id: product.id, name: product.name, size, qty, price: product.price, sum });
  }

  const customer = body?.customer ?? {};
  const name = clean(customer.name, 120);
  const phone = clean(customer.phone, 40);
  const email = clean(customer.email, 120);
  const city = clean(customer.city, 120);
  const address = clean(customer.address, 300);
  const comment = clean(customer.comment, 600);

  if (name.length < 2) {
    return NextResponse.json({ ok: false, error: "Укажите имя" }, { status: 400 });
  }
  if (phone.replace(/\D/g, "").length < 10) {
    return NextResponse.json({ ok: false, error: "Укажите корректный телефон" }, { status: 400 });
  }

  const delivery = DELIVERY.find((option) => option.id === body?.delivery) ?? DELIVERY[0];
  if (delivery.id !== "pickup" && (city.length < 2 || address.length < 4)) {
    return NextResponse.json({ ok: false, error: "Укажите город и адрес доставки" }, { status: 400 });
  }

  const order = {
    id: makeOrderId(),
    createdAt: new Date().toISOString(),
    items,
    subtotal,
    delivery: { id: delivery.id, label: delivery.label, price: delivery.price },
    total: subtotal + delivery.price,
    customer: { name, phone, email, city, address, comment },
  };

  return NextResponse.json({
    ok: true,
    orderId: order.id,
    subtotal,
    deliveryPrice: delivery.price,
    total: order.total,
  });
}
