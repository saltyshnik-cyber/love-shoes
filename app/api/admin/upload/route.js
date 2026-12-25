import { NextResponse } from "next/server";
import { put, del } from "@vercel/blob";

const MAX_BYTES = 4 * 1024 * 1024;
const ALLOWED = ["image/jpeg", "image/png", "image/webp", "image/avif", "image/svg+xml"];

function mediaOptions() {
  return process.env.MEDIA_STORE_ID ? { storeId: process.env.MEDIA_STORE_ID } : {};
}

export async function POST(request) {
  if (!process.env.MEDIA_STORE_ID && !process.env.BLOB_READ_WRITE_TOKEN) {
    return NextResponse.json({ ok: false, error: "Хранилище медиа не подключено" }, { status: 503 });
  }

  const form = await request.formData();
  const file = form.get("file");
  const folder = String(form.get("folder") || "uploads").replace(/[^a-z0-9/-]/gi, "") || "uploads";

  if (!file || typeof file === "string") {
    return NextResponse.json({ ok: false, error: "Файл не передан" }, { status: 400 });
  }
  if (!ALLOWED.includes(file.type)) {
    return NextResponse.json({ ok: false, error: "Можно загружать только изображения" }, { status: 400 });
  }
  if (file.size > MAX_BYTES) {
    return NextResponse.json({ ok: false, error: "Файл больше 4 МБ — сожмите фото" }, { status: 400 });
  }

  const safeName = (file.name || "image.jpg").toLowerCase().replace(/[^a-z0-9.]+/g, "-");
  const pathname = `${folder}/${Date.now()}-${safeName}`;

  const blob = await put(pathname, file, {
    access: "public",
    addRandomSuffix: false,
    contentType: file.type,
    ...mediaOptions(),
  });

  return NextResponse.json({ ok: true, url: blob.url, pathname: blob.pathname });
}

export async function DELETE(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Некорректный запрос" }, { status: 400 });
  }

  const url = String(body?.url || "");
  if (!/^https:\/\/[a-z0-9.-]+\.public\.blob\.vercel-storage\.com\//.test(url)) {
    return NextResponse.json({ ok: false, error: "Удалять можно только загруженные в Blob файлы" }, { status: 400 });
  }

  await del(url, mediaOptions());
  return NextResponse.json({ ok: true });
}
