// Приём заказа: сохраняем через lib/store (Blob на Vercel, локальный JSON при разработке)
// и уведомляем в Telegram. Заказы, сохранённые тут, видно в /admin/orders.
import { addOrder } from "@/lib/store";

const TELEGRAM_API = "https://api.telegram.org";
const TELEGRAM_TIMEOUT_MS = 8000;

let writeQueue = Promise.resolve();

// Очередь не даёт двум одновременным заказам затереть друг друга.
function saveOrder(order) {
  const result = writeQueue.then(() => addOrder(order));
  writeQueue = result.catch(() => {});
  return result;
}

function formatItem(item) {
  return `• ${item.name}\n   цвет: ${item.color}, размер: ${item.size}, ${item.qty} шт. — ${item.sum} ₽`;
}

function formatOrderMessage(order) {
  const { customer, delivery } = order;
  return [
    `🛍 Новый заказ ${order.id}`,
    "",
    ...order.items.map(formatItem),
    "",
    `🚚 ${delivery.label} — ${delivery.price} ₽`,
    `💰 Итого: ${order.total} ₽`,
    "",
    `👤 ${customer.name}`,
    customer.phone && `📞 ${customer.phone}`,
    customer.telegram && `✈️ Telegram: ${customer.telegram}`,
    customer.email && `✉️ ${customer.email}`,
    `📍 ${customer.city}, ${customer.address}`,
    customer.comment && `💬 ${customer.comment}`,
  ]
    .filter((line) => typeof line === "string")
    .join("\n");
}

async function notifyTelegram(order) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) return false;

  try {
    const response = await fetch(`${TELEGRAM_API}/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text: formatOrderMessage(order) }),
      signal: AbortSignal.timeout(TELEGRAM_TIMEOUT_MS),
    });
    if (!response.ok) console.error("Telegram отклонил сообщение:", order.id, response.status);
    return response.ok;
  } catch (error) {
    console.error("Telegram недоступен:", order.id, error.name);
    return false;
  }
}

// Заказ принят, если сработал хотя бы один канал: уведомление или сохранение.
export async function placeOrder(order) {
  const notified = await notifyTelegram(order);
  try {
    await saveOrder({ ...order, notified });
    return { saved: true, notified };
  } catch (error) {
    console.error("Не удалось сохранить заказ:", order.id, error.message);
    return { saved: false, notified };
  }
}
