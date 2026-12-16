"use client";

import { useEffect, useMemo, useState } from "react";
import {
  PRODUCTS,
  DELIVERY,
  CATEGORIES,
  SEASONS,
  ALL_SIZES,
  CONTACTS,
} from "@/lib/products";

const UNIQUE_SIZES = [...new Set(ALL_SIZES)].sort((a, b) => a - b);
const CART_KEY = "love-shoes-cart";

const money = (value) => `${value.toLocaleString("ru-RU")} ₽`;

function plural(count, one, few, many) {
  const mod10 = count % 10;
  const mod100 = count % 100;
  if (mod10 === 1 && mod100 !== 11) return one;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
  return many;
}

export default function HomePage() {
  const [category, setCategory] = useState("Все");
  const [season, setSeason] = useState("Все");
  const [size, setSize] = useState("Все");
  const [picked, setPicked] = useState({});
  const [hint, setHint] = useState(null);
  const [broken, setBroken] = useState({});

  const [cart, setCart] = useState([]);
  const [hydrated, setHydrated] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [deliveryId, setDeliveryId] = useState(DELIVERY[0].id);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    city: "",
    address: "",
    comment: "",
  });
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [orderId, setOrderId] = useState("");
  const [toast, setToast] = useState("");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(CART_KEY);
      if (saved) setCart(JSON.parse(saved));
    } catch {
      setCart([]);
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {
      /* приватный режим браузера — корзина живёт только в памяти */
    }
  }, [cart, hydrated]);

  useEffect(() => {
    document.body.style.overflow = cartOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [cartOpen]);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(""), 2200);
    return () => clearTimeout(timer);
  }, [toast]);

  const filtered = useMemo(
    () =>
      PRODUCTS.filter(
        (product) =>
          (category === "Все" || product.category === category) &&
          (season === "Все" || product.season === season) &&
          (size === "Все" || product.sizes.includes(Number(size)))
      ),
    [category, season, size]
  );

  const lines = useMemo(
    () =>
      cart
        .map((item) => {
          const product = PRODUCTS.find((entry) => entry.id === item.id);
          return product ? { ...item, product, sum: product.price * item.qty } : null;
        })
        .filter(Boolean),
    [cart]
  );

  const subtotal = lines.reduce((sum, line) => sum + line.sum, 0);
  const count = lines.reduce((sum, line) => sum + line.qty, 0);
  const delivery = DELIVERY.find((option) => option.id === deliveryId) || DELIVERY[0];
  const total = lines.length ? subtotal + delivery.price : 0;
  const filtersActive = category !== "Все" || season !== "Все" || size !== "Все";

  function markBroken(id) {
    setBroken((prev) => ({ ...prev, [id]: true }));
  }

  function resetFilters() {
    setCategory("Все");
    setSeason("Все");
    setSize("Все");
  }

  function addToCart(productId) {
    const chosen = picked[productId];
    if (!chosen) {
      setHint(productId);
      return;
    }
    setCart((prev) => {
      const index = prev.findIndex((item) => item.id === productId && item.size === chosen);
      if (index >= 0) {
        return prev.map((item, i) =>
          i === index ? { ...item, qty: Math.min(9, item.qty + 1) } : item
        );
      }
      return [...prev, { id: productId, size: chosen, qty: 1 }];
    });
    const product = PRODUCTS.find((entry) => entry.id === productId);
    setToast(`${product ? product.name : "Товар"} — в корзине`);
  }

  function changeQty(id, itemSize, delta) {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id && item.size === itemSize
          ? { ...item, qty: Math.min(9, Math.max(1, item.qty + delta)) }
          : item
      )
    );
  }

  function removeItem(id, itemSize) {
    setCart((prev) => prev.filter((item) => !(item.id === id && item.size === itemSize)));
  }

  function updateField(field) {
    return (event) => setForm((prev) => ({ ...prev, [field]: event.target.value }));
  }

  async function submitOrder(event) {
    event.preventDefault();
    if (!lines.length || sending) return;

    setError("");
    if (form.name.trim().length < 2) {
      setError("Укажите имя");
      return;
    }
    if (form.phone.replace(/\D/g, "").length < 10) {
      setError("Укажите корректный телефон");
      return;
    }
    if (delivery.id !== "pickup" && (form.city.trim().length < 2 || form.address.trim().length < 4)) {
      setError("Укажите город и адрес доставки");
      return;
    }

    setSending(true);
    try {
      const response = await fetch("/api/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: lines.map((line) => ({ id: line.id, size: line.size, qty: line.qty })),
          delivery: delivery.id,
          customer: form,
        }),
      });
      const data = await response.json();
      if (!response.ok || !data.ok) {
        throw new Error(data.error || "Не удалось оформить заказ");
      }
      setOrderId(data.orderId);
      setCart([]);
      setForm({ name: "", phone: "", email: "", city: "", address: "", comment: "" });
    } catch (err) {
      setError(err.message || "Ошибка сети — попробуйте ещё раз");
    } finally {
      setSending(false);
    }
  }

  return (
    <>
      <header className="header">
        <div className="container">
          <div className="header-bar">
            <a className="logo" href="#top" aria-label="Люблю обувь — на главную">
              <img src="/logo.svg" alt="Люблю обувь" />
            </a>
            <nav className="nav">
              <a href="#catalog">Каталог</a>
              <a href="#delivery">Доставка</a>
              <a href="#contacts">Контакты</a>
            </nav>
            <button
              type="button"
              className="btn btn-pink btn-sm"
              onClick={() => setCartOpen(true)}
            >
              Корзина{count ? ` · ${count}` : ""}
            </button>
          </div>
        </div>
      </header>

      <main>
        <section className="section section-dark hero" id="top">
          <div className="plus-bg-dark" aria-hidden="true" />
          <div className="container">
            <span className="hero-num" aria-hidden="true">01</span>
            <p className="eyebrow">— КОЛЛЕКЦИЯ @27FLOOR</p>
            <h1 className="h2">
              Женская и детская обувь, которую любят с первого шага
            </h1>
            <p className="hero-lead">
              Натуральная кожа и замша, тёплый мех и удобная колодка. Взрослые
              размеры 35–41, детские 26–35. Подберём пару и отправим СДЭКом,
              Почтой России или отдадим самовывозом.
            </p>
            <div className="hero-actions">
              <a className="btn btn-pink" href="#catalog">
                Смотреть каталог
              </a>
              <a
                className="btn btn-ghost"
                href={CONTACTS.instagram}
                target="_blank"
                rel="noreferrer"
              >
                Мы в Instagram · {CONTACTS.instagramHandle}
              </a>
            </div>
            <div className="hero-stats">
              <div className="stat">
                <b>{PRODUCTS.length}</b>
                <span>моделей сезона</span>
              </div>
              <div className="stat">
                <b>35–41</b>
                <span>взрослые размеры</span>
              </div>
              <div className="stat">
                <b>26–35</b>
                <span>детские размеры</span>
              </div>
              <div className="stat">
                <b>0 ₽</b>
                <span>самовывоз</span>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="catalog">
          <div className="plus-bg" aria-hidden="true" />
          <div className="container">
            <div className="section-head">
              <div>
                <span className="sec-num">02</span>
                <p className="eyebrow">— КАТАЛОГ МОДЕЛЕЙ</p>
                <h2 className="h2">Обувь на каждый сезон</h2>
              </div>
              <p className="section-sub">
                Фильтруйте по категории, сезону и размеру. Сомневаетесь с
                полнотой — напишите нам, поможем выбрать.
              </p>
            </div>

            <div className="filters">
              <div className="filter-row">
                <span className="filter-label">Категория</span>
                <div>
                  {CATEGORIES.map((item) => (
                    <button
                      key={item}
                      type="button"
                      className={`chip${category === item ? " active" : ""}`}
                      onClick={() => setCategory(item)}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              <div className="filter-row">
                <span className="filter-label">Сезон</span>
                <div>
                  {SEASONS.map((item) => (
                    <button
                      key={item}
                      type="button"
                      className={`chip${season === item ? " active" : ""}`}
                      onClick={() => setSeason(item)}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              <div className="filter-row">
                <span className="filter-label">Размер</span>
                <div>
                  <button
                    type="button"
                    className={`chip-size${size === "Все" ? " active" : ""}`}
                    onClick={() => setSize("Все")}
                  >
                    Все
                  </button>
                  {UNIQUE_SIZES.map((item) => (
                    <button
                      key={item}
                      type="button"
                      className={`chip-size${String(item) === size ? " active" : ""}`}
                      onClick={() => setSize(String(item))}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              <div className="filter-row">
                <span className="catalog-count">Найдено моделей: {filtered.length}</span>
                {filtersActive && (
                  <button type="button" className="filters-reset" onClick={resetFilters}>
                    Сбросить фильтры
                  </button>
                )}
              </div>
            </div>

            {filtered.length === 0 ? (
              <div className="empty">
                По выбранным фильтрам ничего не нашлось. Попробуйте другой
                размер или сбросьте фильтры.
              </div>
            ) : (
              <div className="grid-products">
                {filtered.map((product) => (
                  <article className="card" key={product.id}>
                    <div className="card-media">
                      {product.badge ? <span className="badge">{product.badge}</span> : null}
                      {broken[product.id] ? (
                        <div className="card-fallback">{product.name}</div>
                      ) : (
                        <img
                          src={product.image}
                          alt={product.name}
                          loading="lazy"
                          onError={() => markBroken(product.id)}
                        />
                      )}
                    </div>
                    <div className="card-body">
                      <div className="card-meta">
                        <span>{product.category}</span>
                        <span>
                          {product.season} · {product.material}
                        </span>
                      </div>
                      <h3 className="card-name">{product.name}</h3>
                      <p className="card-desc">{product.description}</p>
                      <div className="card-sizes">
                        {product.sizes.map((item) => (
                          <button
                            key={item}
                            type="button"
                            className={`size-btn${picked[product.id] === item ? " active" : ""}`}
                            onClick={() => {
                              setPicked((prev) => ({ ...prev, [product.id]: item }));
                              if (hint === product.id) setHint(null);
                            }}
                          >
                            {item}
                          </button>
                        ))}
                      </div>
                      {hint === product.id ? (
                        <p className="size-hint">Сначала выберите размер</p>
                      ) : null}
                      <div className="card-foot">
                        <div>
                          <span className="price">{money(product.price)}</span>
                          {product.oldPrice ? (
                            <span className="price-old">{money(product.oldPrice)}</span>
                          ) : null}
                        </div>
                        <button
                          type="button"
                          className="btn btn-dark btn-sm"
                          onClick={() => addToCart(product.id)}
                        >
                          В корзину
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        <section className="section section-dark" id="about">
          <div className="plus-bg-dark" aria-hidden="true" />
          <div className="container">
            <div className="section-head">
              <div>
                <span className="sec-num">03</span>
                <p className="eyebrow">— ПОЧЕМУ МЫ</p>
                <h2 className="h2">Три причины выбрать «Люблю обувь»</h2>
              </div>
            </div>
            <div className="benefits">
              <div className="benefit">
                <span className="benefit-num">01</span>
                <h3>Натуральные материалы</h3>
                <p>
                  Кожа и замша, тёплый мех и мягкая подкладка. Обувь дышит,
                  держит форму и радует не один сезон.
                </p>
              </div>
              <div className="benefit">
                <span className="benefit-num">02</span>
                <h3>Взрослые и детские размеры</h3>
                <p>
                  Женская линейка 35–41 и детская 26–35. Поможем подобрать
                  размер по стельке и особенности полноты.
                </p>
              </div>
              <div className="benefit">
                <span className="benefit-num">03</span>
                <h3>Честная оплата и доставка</h3>
                <p>
                  Подтверждаем наличие и стоимость до отправки. Оплата после
                  подтверждения — переводом на карту или по СБП.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="delivery">
          <div className="plus-bg" aria-hidden="true" />
          <div className="container">
            <div className="section-head">
              <div>
                <p className="eyebrow">— ДОСТАВКА И ОПЛАТА</p>
                <h2 className="h2">Привезём удобно и без сюрпризов</h2>
              </div>
              <p className="section-sub">
                Стоимость доставки считается автоматически при оформлении
                заказа в корзине.
              </p>
            </div>

            <div className="delivery-grid">
              <div className="delivery-card">
                {DELIVERY.map((option) => (
                  <div className="delivery-row" key={option.id}>
                    <div>
                      <b>{option.label}</b>
                      <p className="card-desc">{option.note}</p>
                    </div>
                    <span className="delivery-price">
                      {option.price === 0 ? "Бесплатно" : money(option.price)}
                    </span>
                  </div>
                ))}
              </div>
              <div className="pay-card">
                <h3>Оплата и подтверждение</h3>
                <p>
                  После оформления заказа мы связываемся с вами, подтверждаем
                  наличие размеров и отправляем реквизиты для оплаты. Перевод
                  по СБП или на карту — без предоплаты за доставку.
                </p>
                <a className="btn btn-pink" href={CONTACTS.phoneHref}>
                  {CONTACTS.phone}
                </a>
              </div>
            </div>

            <div className="requisites">
              <h3>Реквизиты продавца</h3>
              <p className="org">{CONTACTS.seller}</p>
              <p>ИНН {CONTACTS.inn}</p>
              <p>
                Телефон: <a href={CONTACTS.phoneHref}>{CONTACTS.phone}</a>
              </p>
              <p>
                Почта: <a href={`mailto:${CONTACTS.email}`}>{CONTACTS.email}</a>
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer" id="contacts">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-about">
              <img src="/logo.svg" alt="Люблю обувь" />
              <p>
                Женская и детская обувь из натуральной кожи и замши. Сапоги,
                ботинки, кроссовки и лоферы — заказывайте онлайн с доставкой по
                всей России.
              </p>
            </div>
            <div className="footer-links">
              <h4>Мы в соцсетях</h4>
              <a href={CONTACTS.instagram} target="_blank" rel="noreferrer">
                Instagram · {CONTACTS.instagramHandle}
              </a>
              <a href={CONTACTS.vk} target="_blank" rel="noreferrer">
                ВКонтакте · {CONTACTS.instagramHandle}
              </a>
            </div>
            <div className="footer-links">
              <h4>Контакты</h4>
              <a href={CONTACTS.phoneHref}>{CONTACTS.phone}</a>
              <a href={`mailto:${CONTACTS.email}`}>{CONTACTS.email}</a>
              <span>{CONTACTS.seller}</span>
              <span>ИНН {CONTACTS.inn}</span>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© Люблю обувь</span>
            <span>
              {CONTACTS.seller} · ИНН {CONTACTS.inn}
            </span>
          </div>
        </div>
      </footer>

      {count > 0 ? (
        <div
          className="mobile-cart show"
          role="button"
          tabIndex={0}
          onClick={() => setCartOpen(true)}
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === " ") setCartOpen(true);
          }}
        >
          <div className="mobile-cart-text">
            <b>
              Корзина · {count} {plural(count, "пара", "пары", "пар")}
            </b>
            <span>{money(total)}</span>
          </div>
          <span className="mobile-cart-go">Перейти к заказу</span>
          <span className="mobile-cart-badge">{count}</span>
        </div>
      ) : null}

      <div
        className={`overlay${cartOpen ? " open show" : ""}`}
        onClick={() => setCartOpen(false)}
        aria-hidden="true"
      />

      <aside
        className={`drawer${cartOpen ? " open show" : ""}`}
        aria-hidden={!cartOpen}
        aria-label="Корзина"
      >
        <div className="drawer-head">
          <h3 className="drawer-title">Корзина{count ? ` · ${count}` : ""}</h3>
          <button
            type="button"
            className="drawer-close"
            onClick={() => setCartOpen(false)}
            aria-label="Закрыть корзину"
          >
            ×
          </button>
        </div>

        <div className="drawer-body">
          {orderId ? (
            <div className="order-success">
              <b>Заказ оформлен!</b>
              <span className="order-success-id">{orderId}</span>
              <p>
                Мы свяжемся с вами для подтверждения наличия и оплаты. Спасибо,
                что выбрали «Люблю обувь».
              </p>
              <button
                type="button"
                className="btn btn-pink"
                onClick={() => {
                  setOrderId("");
                  setError("");
                  setCartOpen(false);
                }}
              >
                Готово
              </button>
            </div>
          ) : lines.length === 0 ? (
            <div className="cart-empty">
              <p>В корзине пока пусто. Выберите модель и размер в каталоге.</p>
              <button
                type="button"
                className="btn btn-dark btn-sm"
                onClick={() => setCartOpen(false)}
              >
                Перейти в каталог
              </button>
            </div>
          ) : (
            <>
              {lines.map((line) => (
                <div className="cart-item" key={`${line.id}-${line.size}`}>
                  <div className="cart-item-row">
                    <div className="cart-item-media">
                      {broken[line.product.id] ? (
                        <div className="card-fallback">{line.product.name}</div>
                      ) : (
                        <img
                          src={line.product.image}
                          alt={line.product.name}
                          onError={() => markBroken(line.product.id)}
                        />
                      )}
                    </div>
                    <div className="cart-item-info">
                      <span className="cart-item-name">{line.product.name}</span>
                      <span className="cart-item-meta">
                        Размер {line.size} · {line.product.category}
                      </span>
                      <div className="qty">
                        <button
                          type="button"
                          className="size-btn"
                          aria-label="Уменьшить количество"
                          onClick={() => changeQty(line.id, line.size, -1)}
                        >
                          −
                        </button>
                        <span>{line.qty}</span>
                        <button
                          type="button"
                          className="size-btn"
                          aria-label="Увеличить количество"
                          onClick={() => changeQty(line.id, line.size, 1)}
                        >
                          +
                        </button>
                      </div>
                    </div>
                    <div>
                      <span className="cart-item-price">{money(line.sum)}</span>
                      <button
                        type="button"
                        className="cart-remove"
                        onClick={() => removeItem(line.id, line.size)}
                      >
                        Убрать
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              <form className="drawer-block" onSubmit={submitOrder}>
                <h4 className="drawer-block-title">Доставка</h4>
                <div className="delivery-options">
                  {DELIVERY.map((option) => (
                    <button
                      type="button"
                      key={option.id}
                      className={`delivery-opt${deliveryId === option.id ? " active" : ""}`}
                      onClick={() => setDeliveryId(option.id)}
                    >
                      <span>
                        {option.label}
                        <small>{option.note}</small>
                      </span>
                      <b>{option.price === 0 ? "0 ₽" : money(option.price)}</b>
                    </button>
                  ))}
                </div>
              </form>

              <form className="drawer-block" onSubmit={submitOrder}>
                <h4 className="drawer-block-title">Данные для заказа</h4>
                <div className="field">
                  <label htmlFor="order-name">Имя</label>
                  <input
                    id="order-name"
                    className="input"
                    value={form.name}
                    onChange={updateField("name")}
                    placeholder="Как к вам обращаться"
                    required
                  />
                </div>
                <div className="field">
                  <label htmlFor="order-phone">Телефон</label>
                  <input
                    id="order-phone"
                    className="input"
                    value={form.phone}
                    onChange={updateField("phone")}
                    placeholder="+7 900 000 00 00"
                    inputMode="tel"
                    required
                  />
                </div>
                <div className="field">
                  <label htmlFor="order-email">Почта</label>
                  <input
                    id="order-email"
                    className="input"
                    type="email"
                    value={form.email}
                    onChange={updateField("email")}
                    placeholder="Для чека и связи"
                  />
                </div>
                {delivery.id !== "pickup" ? (
                  <>
                    <div className="field">
                      <label htmlFor="order-city">Город</label>
                      <input
                        id="order-city"
                        className="input"
                        value={form.city}
                        onChange={updateField("city")}
                        placeholder="Например, Екатеринбург"
                        required
                      />
                    </div>
                    <div className="field">
                      <label htmlFor="order-address">
                        {delivery.id === "cdek" ? "Адрес или пункт выдачи СДЭК" : "Адрес отделения Почты России"}
                      </label>
                      <input
                        id="order-address"
                        className="input"
                        value={form.address}
                        onChange={updateField("address")}
                        placeholder="Улица, дом, квартира или адрес ПВЗ"
                        required
                      />
                    </div>
                  </>
                ) : (
                  <p className="card-desc">
                    Самовывоз — бесплатно, в день заказа по договорённости.
                    Адрес и время согласуем по телефону.
                  </p>
                )}
                <div className="field">
                  <label htmlFor="order-comment">Комментарий</label>
                  <textarea
                    id="order-comment"
                    className="input"
                    value={form.comment}
                    onChange={updateField("comment")}
                    placeholder="Пожелания к заказу, удобное время связи"
                  />
                </div>

                <div className="cart-summary">
                  <div className="summary-row">
                    <span>Товары</span>
                    <span>{money(subtotal)}</span>
                  </div>
                  <div className="summary-row">
                    <span>Доставка · {delivery.label}</span>
                    <span>{delivery.price === 0 ? "Бесплатно" : money(delivery.price)}</span>
                  </div>
                  <div className="summary-row total">
                    <span>Итого</span>
                    <span>{money(total)}</span>
                  </div>
                </div>

                {error ? <p className="form-error">{error}</p> : null}

                <button
                  type="submit"
                  className="btn btn-pink"
                  disabled={sending}
                >
                  {sending ? "Отправляем заказ…" : "Оформить заказ"}
                </button>
              </form>
            </>
          )}
        </div>
      </aside>

      <div className={`toast${toast ? " show" : ""}`}>{toast}</div>
    </>
  );
}
