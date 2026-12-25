import { NextResponse } from "next/server";

const TELEGRAM_API = "https://api.telegram.org";
const SITE_URL = "https://love-shoes.vercel.app";

const GREETING =
  "Здравствуйте! Это бот заказов магазина «Люблю обувь» (love-shoes). " +
  "Сюда приходят заказы с сайта. Менеджер свяжется с вами в ближайшее время.";

const HELP =
  "Этот бот присылает уведомления о новых заказах с сайта " +
  `${SITE_URL}. Если у вас вопрос по заказу — напишите менеджеру, он ответит в этом же чате.`;

function isPrivate(chat) {
  return chat?.type === "private";
}

async function sendMessage(token, chatId, text) {
  const response = await fetch(`${TELEGRAM_API}/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: chatId,
      text,
      reply_markup: {
        inline_keyboard: [[{ text: "Открыть сайт", url: SITE_URL }]],
      },
    }),
    signal: AbortSignal.timeout(8000),
  });
  return response.ok;
}

function pickReply(message) {
  const text = (message.text || "").trim().toLowerCase();
  const command = text.split(/\s+/)[0].split("@")[0];
  if (command === "/help") return HELP;
  return GREETING;
}

export async function POST(request) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  if (!token) return NextResponse.json({ ok: false }, { status: 503 });

  const secret = process.env.TELEGRAM_WEBHOOK_SECRET;
  if (secret && request.headers.get("x-telegram-bot-api-secret-token") !== secret) {
    return NextResponse.json({ ok: false }, { status: 401 });
  }

  let update;
  try {
    update = await request.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const message = update.message || update.edited_message;
  if (!message || !message.chat) return NextResponse.json({ ok: true });

  // В группах молчим, чтобы не спамить: отвечаем только в личке.
  if (!isPrivate(message.chat)) return NextResponse.json({ ok: true });

  await sendMessage(token, message.chat.id, pickReply(message));
  return NextResponse.json({ ok: true });
}

export async function GET() {
  return NextResponse.json({ ok: true });
}
