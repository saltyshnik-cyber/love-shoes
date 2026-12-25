"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

const STATUS_LABEL = { new: "Новый", work: "В работе", done: "Выполнен" };
const STATUS_ORDER = ["new", "work", "done"];

function money(value) {
  return `${Number(value || 0).toLocaleString("ru-RU")} ₽`;
}

function formatDate(iso) {
  if (!iso) return "";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleString("ru-RU", { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" });
}

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [openId, setOpenId] = useState(null);
  const [savingId, setSavingId] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/admin/orders", { cache: "no-store" });
      const data = await response.json();
      if (!response.ok || !data.ok) throw new Error(data.error || "Ошибка загрузки");
      setOrders(data.orders || []);
    } catch (err) {
      setError(err.message || "Не удалось загрузить заказы");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return orders.filter((order) => {
      if (statusFilter !== "all" && order.status !== statusFilter) return false;
      if (!needle) return true;
      const haystack = [
        order.id,
        order.customer?.name,
        order.customer?.phone,
        order.customer?.telegram,
        order.customer?.email,
        order.customer?.city,
        ...(order.items || []).map((item) => item.name),
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return haystack.includes(needle);
    });
  }, [orders, query, statusFilter]);

  const counts = useMemo(() => {
    const total = { all: orders.length, new: 0, work: 0, done: 0 };
    for (const order of orders) total[order.status] = (total[order.status] || 0) + 1;
    return total;
  }, [orders]);

  const setStatus = async (id, status) => {
    setSavingId(id);
    try {
      const response = await fetch("/api/admin/orders", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status }),
      });
      const data = await response.json();
      if (!response.ok || !data.ok) throw new Error(data.error || "Не удалось сохранить статус");
      setOrders((prev) => prev.map((order) => (order.id === id ? { ...order, status } : order)));
    } catch (err) {
      setError(err.message || "Не удалось сохранить статус");
    } finally {
      setSavingId(null);
    }
  };

  return (
    <section>
      <div className="admin-head">
        <div>
          <h1>Заказы</h1>
          <p className="admin-muted">Всего заявок: {orders.length}</p>
        </div>
        <button type="button" className="admin-btn admin-btn-ghost" onClick={load} disabled={loading}>
          Обновить
        </button>
      </div>

      <div className="admin-filters">
        <input
          className="admin-input"
          type="search"
          placeholder="Поиск: номер, имя, телефон, город…"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <div className="admin-chips">
          {["all", ...STATUS_ORDER].map((value) => (
            <button
              key={value}
              type="button"
              className={`admin-chip ${statusFilter === value ? "admin-chip-active" : ""}`}
              onClick={() => setStatusFilter(value)}
            >
              {value === "all" ? "Все" : STATUS_LABEL[value]} · {counts[value] ?? 0}
            </button>
          ))}
        </div>
      </div>

      {error && <p className="admin-error">{error}</p>}

      {loading ? (
        <p className="admin-muted">Загружаю…</p>
      ) : filtered.length === 0 ? (
        <div className="admin-card admin-empty">
          <p>Заказов пока нет.</p>
          <p className="admin-muted">Когда покупатель оформит заказ на сайте, он появится здесь.</p>
        </div>
      ) : (
        <div className="admin-list">
          {filtered.map((order) => {
            const open = openId === order.id;
            return (
              <article className={`admin-card admin-order admin-order-${order.status}`} key={order.id}>
                <button
                  type="button"
                  className="admin-order-head"
                  onClick={() => setOpenId(open ? null : order.id)}
                  aria-expanded={open}
                >
                  <div>
                    <strong>{order.id}</strong>
                    <span className="admin-muted"> · {formatDate(order.createdAt)}</span>
                  </div>
                  <div className="admin-order-head-right">
                    <span className={`admin-status admin-status-${order.status}`}>{STATUS_LABEL[order.status]}</span>
                    <strong>{money(order.total)}</strong>
                  </div>
                </button>

                <div className="admin-order-summary">
                  {order.customer?.name} · {order.customer?.phone} · {order.customer?.city}
                </div>

                {open && (
                  <div className="admin-order-body">
                    <div className="admin-order-grid">
                      <div>
                        <h3>Состав заказа</h3>
                        <ul className="admin-items">
                          {(order.items || []).map((item, index) => (
                            <li key={`${item.id}-${index}`}>
                              <span>
                                {item.name}
                                <span className="admin-muted"> · {item.color}, {item.size} р-р</span>
                              </span>
                              <span>
                                {item.qty} шт. · {money(item.sum)}
                              </span>
                            </li>
                          ))}
                        </ul>
                        <div className="admin-totals">
                          <span>Товары: {money(order.subtotal)}</span>
                          <span>Доставка: {money(order.delivery?.price)}</span>
                          <strong>Итого: {money(order.total)}</strong>
                        </div>
                      </div>

                      <div>
                        <h3>Покупатель</h3>
                        <dl className="admin-dl">
                          <dt>Имя</dt>
                          <dd>{order.customer?.name || "—"}</dd>
                          <dt>Телефон</dt>
                          <dd>
                            {order.customer?.phone ? (
                              <a href={`tel:${order.customer.phone}`}>{order.customer.phone}</a>
                            ) : (
                              "—"
                            )}
                          </dd>
                          <dt>Telegram</dt>
                          <dd>{order.customer?.telegram || "—"}</dd>
                          <dt>Email</dt>
                          <dd>{order.customer?.email || "—"}</dd>
                          <dt>Доставка</dt>
                          <dd>
                            {order.customer?.city}, {order.customer?.address}
                          </dd>
                          <dt>Способ</dt>
                          <dd>{order.delivery?.label || "—"}</dd>
                          {order.customer?.comment && (
                            <>
                              <dt>Комментарий</dt>
                              <dd>{order.customer.comment}</dd>
                            </>
                          )}
                        </dl>
                      </div>
                    </div>

                    <div className="admin-status-row">
                      <span className="admin-muted">Статус:</span>
                      {STATUS_ORDER.map((status) => (
                        <button
                          key={status}
                          type="button"
                          className={`admin-chip ${order.status === status ? "admin-chip-active" : ""}`}
                          disabled={savingId === order.id || order.status === status}
                          onClick={() => setStatus(order.id, status)}
                        >
                          {STATUS_LABEL[status]}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
