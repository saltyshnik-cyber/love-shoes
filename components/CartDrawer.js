"use client";

import { useMemo, useState } from "react";
import { DELIVERY, formatPrice } from "@/lib/products";
import { useCart } from "@/components/providers";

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

  const restart = () => {
    setOrder(null);
    setError("");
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
            ×
          </button>
        </div>

        <div className="cart-body">
          {order ? (
            <div className="order-success">
              <div className="order-success-icon">✓</div>
              <h3>Спасибо за заказ!</h3>
              <p>{order.message}</p>
              <span className="order-success-id">№ {order.orderId}</span>
              <p>
                Сумма к оплате: <strong>{formatPrice(order.total)}</strong>
              </p>
              <button type="button" className="btn btn-primary" onClick={restart}>
                Вернуться в каталог
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="cart-empty">
              <strong>В корзине пока пусто</strong>
              <p>Загляните в каталог — там сапоги, ботинки, кроссовки и детская обувь.</p>
              <button type="button" className="btn btn-primary" onClick={closeCart}>
                Перейти к покупкам
              </button>
            </div>
          ) : (
            <>
              <div className="cart-items">
                {items.map((item) => (
                  <div className="cart-item" key={`${item.id}-${item.size}`}>
                    <img className="cart-item-img" src={item.image} alt={item.name} />
                    <div className="cart-item-info">
                      <div className="cart-item-name">{item.name}</div>
                      <div className="cart-item-meta">Размер {item.size}</div>
                      <div className="cart-item-row">
                        <div className="qty">
                          <button
                            type="button"
                            onClick={() => changeQty(item.id, item.size, -1)}
                            aria-label="Уменьшить количество"
                          >
                            −
                          </button>
                          <span>{item.qty}</span>
                          <button
                            type="button"
                            onClick={() => changeQty(item.id, item.size, 1)}
                            aria-label="Увеличить количество"
                          >
                            +
                          </button>
                        </div>
                        <span className="cart-item-price">{formatPrice(item.price * item.qty)}</span>
                      </div>
                      <button
                        type="button"
                        className="cart-remove"
                        onClick={() => removeItem(item.id, item.size)}
                      >
                        Удалить
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <form className="cart-form" onSubmit={submitOrder}>
                <h3>Оформление заказа</h3>

                <div className="delivery-options">
                  {DELIVERY.map((option) => (
                    <label
                      key={option.id}
                      className={`delivery-option ${
                        deliveryId === option.id ? "delivery-option-active" : ""
                      }`}
                    >
                      <input
                        type="radio"
                        name="delivery"
                        value={option.id}
                        checked={deliveryId === option.id}
                        onChange={() => setDeliveryId(option.id)}
                      />
                      <div>
                        <strong>{option.label}</strong>
                        <span>{option.note}</span>
                      </div>
                      <em>{option.price === 0 ? "Бесплатно" : formatPrice(option.price)}</em>
                    </label>
                  ))}
                </div>

                <div className="form-grid">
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
                      value={form.phone}
                      onChange={updateField("phone")}
                      placeholder="+7 912 000 00 00"
                      required
                    />
                  </div>
                  <div className="field field-full">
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
                        <label htmlFor="order-address">Пункт выдачи / адрес *</label>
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
                  <div className="field field-full">
                    <label htmlFor="order-comment">Комментарий</label>
                    <textarea
                      id="order-comment"
                      value={form.comment}
                      onChange={updateField("comment")}
                      placeholder="Пожелания к заказу"
                    />
                  </div>
                </div>

                {error && <div className="form-error">{error}</div>}

                <div className="cart-total">
                  <div className="cart-total-row">
                    <span>Товары</span>
                    <strong>{formatPrice(subtotal)}</strong>
                  </div>
                  <div className="cart-total-row">
                    <span>{delivery.label}</span>
                    <strong>{delivery.price === 0 ? "Бесплатно" : formatPrice(delivery.price)}</strong>
                  </div>
                  <div className="cart-total-row cart-total-grand">
                    <span>Итого</span>
                    <strong>{formatPrice(total)}</strong>
                  </div>
                </div>

                <button type="submit" className="btn btn-primary" disabled={sending}>
                  {sending ? "Отправляем…" : "Оформить заказ"}
                </button>
              </form>
            </>
          )}
        </div>
      </aside>

      {toast && <div className="toast">{toast}</div>}
    </>
  );
}
