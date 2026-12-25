import { NextResponse } from "next/server";
import { DELIVERY, getColors } from "@/lib/products";
import { placeOrder } from "@/lib/orders";
import { getProducts } from "@/lib/store";
import { SELLER } from "@/lib/site-config";

function makeOrderId() {
  const date = new Date().toISOString().slice(0, 10).replaceAll("-", "");
  const code = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `LO-${date}-${code}`;
}

function clean(value, max = 300) {
  return String(value ?? "").trim().slice(0, max);
}

function fail(error, status = 400) {
  return NextResponse.json({ ok: false, error }, { status });
}

function buildItem(raw, products) {
  const product = products.find((item) => item.id === raw?.id);
  const size = Number(raw?.size);
  if (!product || !product.sizes.includes(size) || !getColors(product).includes(raw?.color)) {
    return null;
  }
  const qty = Math.min(9, Math.max(1, Math.floor(Number(raw.qty)) || 1));
  const { id, name, price } = product;
  return { id, name, color: raw.color, size, qty, price, sum: price * qty };
}

function readCustomer(source = {}) {
  return {
    name: clean(source.name, 120),
    phone: clean(source.phone, 40),
    telegram: clean(source.telegram, 60),
    email: clean(source.email, 120),
    city: clean(source.city, 120),
    address: clean(source.address, 300),
    comment: clean(source.comment, 600),
  };
}

function findCustomerError(customer) {
  if (customer.name.length < 2) return "Укажите имя";
  if (customer.phone.replace(/\D/g, "").length < 10) return "Укажите корректный телефон";
  if (!customer.city || !customer.address) return "Укажите город и адрес доставки";
  return null;
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return fail("Некорректный запрос");
  }

  if (body?.consent !== true) return fail("Нужно согласие с офертой и политикой обработки данных");

  const rawItems = Array.isArray(body.items) ? body.items.slice(0, 30) : [];
  if (!rawItems.length) return fail("Корзина пуста");

  const products = await getProducts();
  const items = rawItems.map((raw) => buildItem(raw, products));
  if (items.includes(null)) return fail("Товар, цвет или размер недоступен. Очистите корзину.");

  const customer = readCustomer(body.customer);
  const customerError = findCustomerError(customer);
  if (customerError) return fail(customerError);

  const delivery = DELIVERY.find((option) => option.id === body.delivery);
  if (!delivery) return fail("Выберите способ доставки");

  const subtotal = items.reduce((sum, item) => sum + item.sum, 0);
  const order = {
    id: makeOrderId(),
    createdAt: new Date().toISOString(),
    status: "new",
    consentAt: new Date().toISOString(),
    items,
    subtotal,
    delivery: { id: delivery.id, label: delivery.label, price: delivery.price },
    total: subtotal + delivery.price,
    customer,
  };

  const { saved, notified } = await placeOrder(order);
  if (!saved && !notified) {
    return fail(`Не удалось оформить заказ. Позвоните нам: ${SELLER.phone}.`, 503);
  }

  return NextResponse.json({
    ok: true,
    orderId: order.id,
    items,
    subtotal,
    delivery: order.delivery,
    total: order.total,
    message: "Заказ принят. Менеджер свяжется с вами для подтверждения.",
  });
}
