"use client";

import { useMemo, useState } from "react";
import { CheckIcon, CloseIcon } from "@/components/Icons";
import { useCart } from "@/components/providers";
import { DELIVERY, formatPrice } from "@/lib/products";

const EMPTY_FORM = {
  name: "",
  phone: "",
  email: "",
  city: "",
  address: "",
  comment: "",
};

export default function CartDrawer() {
  const { items, subtotal, open, closeCart, changeQty, removeItem, clear, toast } = useCart();
  const [deliveryId, setDeliveryId] = useState("pickup");
  const [form, setForm] = useState(EMPTY_FORM);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [order, setOrder] = useState(null);

  const delivery = useMemo(
    () => DELIVERY.find((option) => option.id === deliveryId) || DELIVERY[0],
    [deliveryId]
  );
  const total = subtotal + delivery.price;

  const updateField = (key) => (event) => {
    setForm((prev) => ({ ...prev, [key]: event.target.value }));
  };

  const submitOrder = async (event) => {
    event.preventDefault();
    setError("");
    setSending(true);
    try {
      const response = await fetch("/api/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map(({ id, size, qty }) => ({ id, size, qty })),
          customer: form,
          delivery: deliveryId,
        }),
      });
      const data = await response.json();
      if (!response.ok || !data.ok) {
        setError(data.error || "Не удалось оформить заказ. Попробуйте ещё раз.");
        return;
      }
      setOrder(data);
      clear();
      setForm(EMPTY_FORM);
      setDeliveryId("pickup");
    } catch {
      setError("Нет связи с сервером. Проверьте интернет и попробуйте снова.");
    } finally {
      setSending(false);
    }
  };

  if (!open) {
    return toast ? <div className="toast">{toast}</div> : null;
  }

  const needAddress = delivery.id !== "pickup";

  return (
    <>
      <div className="cart-overlay" onClick={closeCart} aria-hidden="true" />
      <aside className="cart-panel" aria-label="Корзина">
        <div className="cart-head">
          <h2>{order ? "Заказ оформлен" : "Корзина"}</h2>
          <button type="button" className="cart-close" onClick={closeCart} aria-label="Закрыть корзину">
            <CloseIcon size={24} />
          </button>
        </div>

        {order ? (
          <div className="cart-done">
            <span className="cart-done-icon">
              <CheckIcon size={34} />
            </span>
            <h3>Спасибо за заказ!</h3>
            <p>Номер заказа: {order.orderId || order.id || "—"}</p>
            <p>Мы свяжемся с вами в ближайшее время для подтверждения.</p>
            <button type="button" className="btn btn-primary btn-block" onClick={closeCart}>
              Продолжить покупки
            </button>
          </div>
        ) : items.length === 0 ? (
          <div className="cart-empty">
            <p>Корзина пока пуста</p>
            <button type="button" className="btn btn-primary btn-block" onClick={closeCart}>
              Перейти в каталог
            </button>
          </div>
        ) : (
          <form className="cart-form" onSubmit={submitOrder}>
            <div className="cart-scroll">
              <ul className="cart-items">
                {items.map((item) => (
                  <li className="cart-item" key={`${item.id}-${item.size}`}>
                    <img src={item.image} alt={item.name} />
                    <div className="cart-item-info">
                      <span className="cart-item-name">{item.name}</span>
                      <span className="cart-item-meta">Размер {item.size}</span>
                      <div className="cart-item-row">
                        <div className="qty">
                          <button
                            type="button"
                            onClick={() => changeQty(item.id, item.size, item.qty - 1)}
                            aria-label="Уменьшить"
                          >
                            −
                          </button>
                          <span>{item.qty}</span>
                          <button
                            type="button"
                            onClick={() => changeQty(item.id, item.size, item.qty + 1)}
                            aria-label="Увеличить"
                          >
                            +
                          </button>
                        </div>
                        <strong>{formatPrice(item.price * item.qty)}</strong>
                      </div>
                    </div>
                    <button
                      type="button"
                      className="cart-item-remove"
                      onClick={() => removeItem(item.id, item.size)}
                      aria-label="Удалить товар"
                    >
                      <CloseIcon size={18} />
                    </button>
                  </li>
                ))}
              </ul>

              <div className="cart-section">
                <span className="cart-section-title">Способ получения</span>
                <div className="delivery-options">
                  {DELIVERY.map((option) => (
                    <label
                      key={option.id}
                      className={`delivery-option ${deliveryId === option.id ? "delivery-option-active" : ""}`}
                    >
                      <input
                        type="radio"
                        name="delivery"
                        value={option.id}
                        checked={deliveryId === option.id}
                        onChange={() => setDeliveryId(option.id)}
                      />
                      <span className="delivery-radio" aria-hidden="true" />
                      <span className="delivery-main">
                        <span className="delivery-name">{option.label}</span>
                        <span className="delivery-term">{option.term}</span>
                      </span>
                      <strong className="delivery-price">
                        {option.price === 0 ? "0 ₽" : formatPrice(option.price)}
                      </strong>
                    </label>
                  ))}
                </div>
              </div>

              <div className="cart-section">
                <span className="cart-section-title">Ваши данные</span>
                <div className="cart-fields">
                  <div className="field">
                    <label htmlFor="order-name">Имя *</label>
                    <input
                      id="order-name"
                      value={form.name}
                      onChange={updateField("name")}
                      placeholder="Как к вам обращаться"
                      required
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="order-phone">Телефон *</label>
                    <input
                      id="order-phone"
                      type="tel"
                      value={form.phone}
                      onChange={updateField("phone")}
                      placeholder="+7 900 000-00-00"
                      required
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="order-email">Email</label>
                    <input
                      id="order-email"
                      type="email"
                      value={form.email}
                      onChange={updateField("email")}
                      placeholder="необязательно"
                    />
                  </div>
                  {needAddress && (
                    <>
                      <div className="field">
                        <label htmlFor="order-city">Город *</label>
                        <input
                          id="order-city"
                          value={form.city}
                          onChange={updateField("city")}
                          placeholder="Полевской"
                          required
                        />
                      </div>
                      <div className="field">
                        <label htmlFor="order-address">Пункт выдачи или адрес *</label>
                        <input
                          id="order-address"
                          value={form.address}
                          onChange={updateField("address")}
                          placeholder="Адрес доставки"
                          required
                        />
                      </div>
                    </>
                  )}
                  <div className="field">
                    <label htmlFor="order-comment">Комментарий</label>
                    <textarea
                      id="order-comment"
                      rows={3}
                      value={form.comment}
                      onChange={updateField("comment")}
                      placeholder="Пожелания к заказу"
                    />
                  </div>
                </div>
              </div>

              {error && <div className="form-error">{error}</div>}
            </div>

            <div className="cart-foot">
              <div className="cart-total-row">
                <span>Товары</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className="cart-total-row">
                <span>{delivery.label}</span>
                <span>{delivery.price === 0 ? "0 ₽" : formatPrice(delivery.price)}</span>
              </div>
              <div className="cart-total-row cart-total-grand">
                <span>Итого</span>
                <strong>{formatPrice(total)}</strong>
              </div>
              <button type="submit" className="btn btn-accent btn-block" disabled={sending}>
                {sending ? "Отправляем…" : "Оформить заказ"}
              </button>
            </div>
          </form>
        )}
      </aside>
    </>
  );
}
