import { NextResponse } from "next/server";
import { getOrders, saveOrders } from "@/lib/store";

const STATUSES = ["new", "work", "done"];

export async function GET() {
  const orders = await getOrders();
  orders.sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)));
  return NextResponse.json({ ok: true, orders });
}

export async function PATCH(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Некорректный запрос" }, { status: 400 });
  }

  if (!STATUSES.includes(body?.status)) {
    return NextResponse.json({ ok: false, error: "Неизвестный статус" }, { status: 400 });
  }

  const orders = await getOrders();
  const order = orders.find((item) => item.id === body.id);
  if (!order) {
    return NextResponse.json({ ok: false, error: "Заказ не найден" }, { status: 404 });
  }

  order.status = body.status;
  await saveOrders(orders);
  return NextResponse.json({ ok: true, order });
}
