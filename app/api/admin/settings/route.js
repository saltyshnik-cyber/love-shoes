import { NextResponse } from "next/server";
import { getSettings, saveSettings } from "@/lib/store";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json({ ok: true, settings: await getSettings() });
}

export async function PUT(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Некорректный запрос" }, { status: 400 });
  }

  const source = body?.settings;
  if (!source || typeof source !== "object") {
    return NextResponse.json({ ok: false, error: "Нужен объект настроек" }, { status: 400 });
  }

  const settings = {};
  for (const [key, value] of Object.entries(source)) {
    settings[key] = String(value ?? "").slice(0, 500);
  }

  await saveSettings(settings);
  return NextResponse.json({ ok: true, settings: await getSettings() });
}
