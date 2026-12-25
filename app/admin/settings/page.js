"use client";

import { useCallback, useEffect, useState } from "react";

const FIELDS = [
  { key: "brand", label: "Название магазина" },
  { key: "logo", label: "Логотип (путь или URL)" },
  { key: "heroImage", label: "Фото на главной (баннер)" },
  { key: "heroTitle", label: "Заголовок на главной" },
  { key: "heroLead", label: "Подзаголовок на главной", textarea: true },
  { key: "description", label: "Короткое описание магазина", textarea: true },
  { key: "sellerName", label: "Юр. название (ИП)" },
  { key: "inn", label: "ИНН" },
  { key: "ogrnip", label: "ОГРНИП (заглушка, ждём от клиентки)" },
  { key: "phone", label: "Телефон" },
  { key: "email", label: "Email" },
  { key: "messengerHandle", label: "Мессенджер / ник" },
  { key: "vk", label: "Ссылка ВКонтакте" },
  { key: "instagram", label: "Ссылка Instagram" },
];

async function uploadFile(file, folder) {
  const form = new FormData();
  form.append("file", file);
  form.append("folder", folder);
  const response = await fetch("/api/admin/upload", { method: "POST", body: form });
  const data = await response.json();
  if (!response.ok || !data.ok) throw new Error(data.error || "Не удалось загрузить фото");
  return data.url;
}

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/admin/settings", { cache: "no-store" });
      const data = await response.json();
      if (!response.ok || !data.ok) throw new Error(data.error || "Ошибка загрузки");
      setSettings(data.settings);
    } catch (err) {
      setError(err.message || "Не удалось загрузить настройки");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const update = (key, value) => setSettings((prev) => ({ ...prev, [key]: value }));

  const uploadHero = async (file) => {
    setUploading(true);
    setError("");
    try {
      const url = await uploadFile(file, "banners");
      update("heroImage", url);
    } catch (err) {
      setError(err.message || "Не удалось загрузить фото");
    } finally {
      setUploading(false);
    }
  };

  const save = async () => {
    setSaving(true);
    setError("");
    setNotice("");
    try {
      const response = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ settings }),
      });
      const data = await response.json();
      if (!response.ok || !data.ok) throw new Error(data.error || "Не удалось сохранить");
      setSettings(data.settings);
      setNotice("Сохранено");
      setTimeout(() => setNotice(""), 2500);
    } catch (err) {
      setError(err.message || "Не удалось сохранить настройки");
    } finally {
      setSaving(false);
    }
  };

  if (loading || !settings) {
    return <p className="admin-muted">Загружаю…</p>;
  }

  return (
    <section>
      <div className="admin-head">
        <div>
          <h1>Тексты и настройки</h1>
          <p className="admin-muted">Название, баннер, контакты и юр. реквизиты магазина.</p>
        </div>
        <button type="button" className="admin-btn admin-btn-primary" onClick={save} disabled={saving}>
          {saving ? "Сохраняю…" : "Сохранить"}
        </button>
      </div>

      {error && <p className="admin-error">{error}</p>}
      {notice && <p className="admin-notice">{notice}</p>}

      <div className="admin-card admin-settings-card">
        <div className="admin-field">
          <span>Баннер на главной — превью</span>
          <div className="admin-hero-preview">
            <img src={settings.heroImage || "/placeholder.svg"} alt="" />
            <label className="admin-btn admin-btn-ghost">
              {uploading ? "Загружаю…" : "Заменить фото"}
              <input
                type="file"
                accept="image/*"
                hidden
                disabled={uploading}
                onChange={(event) => {
                  const file = event.target.files?.[0];
                  if (file) uploadHero(file);
                  event.target.value = "";
                }}
              />
            </label>
          </div>
        </div>

        {FIELDS.map((field) => (
          <label className="admin-field" key={field.key}>
            <span>{field.label}</span>
            {field.textarea ? (
              <textarea
                className="admin-input admin-textarea"
                value={settings[field.key] || ""}
                onChange={(event) => update(field.key, event.target.value)}
              />
            ) : (
              <input
                className="admin-input"
                value={settings[field.key] || ""}
                onChange={(event) => update(field.key, event.target.value)}
              />
            )}
          </label>
        ))}
      </div>
    </section>
  );
}
