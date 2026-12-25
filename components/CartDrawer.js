"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckIcon, CloseIcon } from "@/components/Icons";
import { useCart } from "@/components/providers";
import { DELIVERY, formatPrice } from "@/lib/products";

const EMPTY_FORM = {
  name: "",
  phone: "",
  telegram: "",
  email: "",
  city: "",
  address: "",
  comment: "",
};

const FIELDS = [
  { key: "name", label: "Имя", placeholder: "Как к вам обращаться", required: true },
  { key: "phone", label: "Телефон", type: "tel", placeholder: "+7 900 000-00-00", required: true },
  { key: "telegram", label: "Telegram", placeholder: "@username, необязательно" },
  { key: "email", label: "Email", type: "email", placeholder: "необязательно" },
  { key: "city", label: "Город", placeholder: "Екатеринбург", required: true },
  { key: "address", label: "Адрес или пункт выдачи", placeholder: "Улица, дом, квартира", required: true },
];

export default function CartDrawer() {
  const { items, subtotal, open, closeCart, changeQty, removeItem, clear, toast } = useCart();
  const [deliveryId, setDeliveryId] = useState(DELIVERY[0].id);
  const [form, setForm] = useState(EMPTY_FORM);
  const [consent, setConsent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [order, setOrder] = useState(null);

  const delivery = DELIVERY.find((option) => option.id === deliveryId);
  const total = subtotal + delivery.price;

  const updateField = (key) => (event) => {
    setForm((prev) => ({ ...prev, [key]: event.target.value }));
  };

  const close = () => {
    setOrder(null);
    closeCart();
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
          items: items.map(({ id, size, color, qty }) => ({ id, size, color, qty })),
          customer: form,
          delivery: deliveryId,
          consent,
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
      setConsent(false);
    } catch {
      setError("Нет связи с сервером. Проверьте интернет и попробуйте снова.");
    } finally {
      setSending(false);
    }
  };

  if (!open) {
    return toast ? <div className="toast">{toast}</div> : null;
  }

  return (
    <>
      <div className="cart-overlay" onClick={close} aria-hidden="true" />
      <aside className="cart-panel" aria-label="Корзина">
        <div className="cart-head">
          <h2>{order ? "Заказ оформлен" : "Корзина"}</h2>
          <button type="button" className="cart-close" onClick={close} aria-label="Закрыть корзину">
            <CloseIcon size={24} />
          </button>
        </div>

        {order ? (
          <div className="cart-done">
            <span className="cart-done-icon">
              <CheckIcon size={34} />
            </span>
            <h3>Спасибо за заказ!</h3>
            <p>Номер заказа: {order.orderId}</p>
            <p>{order.message}</p>
            <button type="button" className="btn btn-primary btn-block" onClick={close}>
              Продолжить покупки
            </button>
          </div>
        ) : items.length === 0 ? (
          <div className="cart-empty">
            <p>Корзина пока пуста</p>
            <Link href="/catalog" className="btn btn-primary btn-block" onClick={close}>
              Перейти в каталог
            </Link>
          </div>
        ) : (
          <form className="cart-form" onSubmit={submitOrder}>
            <div className="cart-scroll">
              <ul className="cart-items">
                {items.map((item) => (
                  <li className="cart-item" key={item.key}>
                    <img src={item.image} alt={item.name} />
                    <div className="cart-item-info">
                      <span className="cart-item-name">{item.name}</span>
                      <span className="cart-item-meta">
                        {item.color} · размер {item.size}
                      </span>
                      <div className="cart-item-row">
                        <div className="qty">
                          <button type="button" onClick={() => changeQty(item.key, -1)} aria-label="Уменьшить">
                            −
                          </button>
                          <span>{item.qty}</span>
                          <button type="button" onClick={() => changeQty(item.key, 1)} aria-label="Увеличить">
                            +
                          </button>
                        </div>
                        <strong>{formatPrice(item.price * item.qty)}</strong>
                      </div>
                    </div>
                    <button
                      type="button"
                      className="cart-item-remove"
                      onClick={() => removeItem(item.key)}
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
                      <span className="delivery-price">{formatPrice(option.price)}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="cart-fields">
                {FIELDS.map(({ key, label, type = "text", ...props }) => (
                  <div className="field" key={key}>
                    <label htmlFor={`order-${key}`}>{label}</label>
                    <input id={`order-${key}`} type={type} value={form[key]} onChange={updateField(key)} {...props} />
                  </div>
                ))}
                <div className="field">
                  <label htmlFor="order-comment">Комментарий</label>
                  <textarea
                    id="order-comment"
                    placeholder="Пожелания к заказу"
                    value={form.comment}
                    onChange={updateField("comment")}
                  />
                </div>
              </div>
            </div>

            <div className="cart-foot">
              <div className="cart-total-row">
                <span>Товары</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className="cart-total-row">
                <span>Доставка</span>
                <span>{formatPrice(delivery.price)}</span>
              </div>
              <div className="cart-total-row cart-total-grand">
                <span>Итого</span>
                <strong>{formatPrice(total)}</strong>
              </div>
              <label className="consent">
                <input type="checkbox" checked={consent} onChange={(event) => setConsent(event.target.checked)} />
                <span>
                  Принимаю условия{" "}
                  <Link href="/oferta" target="_blank">оферты</Link> и{" "}
                  <Link href="/privacy" target="_blank">политики обработки персональных данных</Link>
                </span>
              </label>
              {error && <span className="form-error">{error}</span>}
              <button type="submit" className="btn btn-accent btn-block" disabled={!consent || sending}>
                {sending ? "Отправляем…" : "Оформить заказ"}
              </button>
            </div>
          </form>
        )}
      </aside>
    </>
  );
}
