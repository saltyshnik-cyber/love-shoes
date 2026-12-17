import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import Carousel from "@/components/Carousel";
import { CONTACTS, DELIVERY, PRODUCTS, formatPrice } from "@/lib/products";

const PERKS = [
  {
    icon: "✦",
    title: "Натуральные материалы",
    text: "Кожа и замша, тёплые меховые подкладки и колодки, в которых удобно весь день.",
  },
  {
    icon: "✿",
    title: "Женские и детские",
    text: "Размеры 35–41 для женщин и 26–35 для детей — подберём пару и малышу, и маме.",
  },
  {
    icon: "♥",
    title: "Личный подбор",
    text: "Поможем с размером по замерам стельки и подскажем по посадке в переписке.",
  },
  {
    icon: "↗",
    title: "Доставка по России",
    text: "Самовывоз в Полевском бесплатно, СДЭК и Почта России — по всей стране.",
  },
];

export default function HomePage() {
  const hits = PRODUCTS.filter((product) => product.badge);

  return (
    <>
      <section className="hero">
        <div className="container">
          <div className="hero-grid">
            <div>
              <span className="eyebrow">Бутик обуви в Полевском · @27floor</span>
              <h1>
                Обувь, в которую <span className="accent">влюбляешься</span> с первого шага
              </h1>
              <p className="lead">
                «Люблю обувь» — небольшой бутик женской и детской обуви из натуральной кожи и
                замши. Сапоги, ботинки, кроссовки и лоферы, которым рады и ноги, и зеркало.
              </p>
              <div className="hero-actions">
                <Link href="/catalog" className="btn btn-primary">
                  Смотреть каталог
                </Link>
                <a href="#store" className="btn btn-ghost">
                  Где нас найти
                </a>
              </div>
              <div className="hero-stats">
                <div>
                  <strong>35–41</strong>
                  <span>женские размеры</span>
                </div>
                <div>
                  <strong>26–35</strong>
                  <span>детские размеры</span>
                </div>
                <div>
                  <strong>11:00–20:00</strong>
                  <span>ежедневно</span>
                </div>
              </div>
            </div>

            <div className="hero-media">
              <img className="hero-img" src="/products/vk01.jpg" alt="Сапоги из натуральной кожи «Аврора»" />
              <span className="hero-badge">
                Хит сезона — <b>{formatPrice(PRODUCTS[0].price)}</b>
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-blush">
        <div className="container">
          <div className="perks">
            {PERKS.map((perk) => (
              <div className="perk" key={perk.title}>
                <span className="perk-icon">{perk.icon}</span>
                <h3>{perk.title}</h3>
                <p>{perk.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="kicker">Популярное</span>
              <h2>Хиты бутика</h2>
              <p className="section-sub">
                Модели, которые чаще всего забирают из магазина первыми.
              </p>
            </div>
            <Link href="/catalog" className="link-more">
              Весь каталог →
            </Link>
          </div>
          <Carousel products={hits} />
        </div>
      </section>

      <section className="section section-blush" id="about">
        <div className="container about-grid about">
          <div className="about-text">
            <span className="kicker">О бутике</span>
            <h2>Люблю обувь — это про внимание к деталям</h2>
            <p>
              Мы — маленький семейный бутик в Полевском. Сами выбираем каждую пару на складах у
              производителей, проверяем качество и носим то же, что продаём.
            </p>
            <p>
              В зале всегда можно посидеть, спокойно примерить, сравнить несколько моделей и
              уйти в обуви, в которой действительно удобно. А если не успеваете заехать —
              покажем фото и замеры стельки в сообщениях.
            </p>
          </div>
          <div className="about-cards">
            <div className="about-card">
              <b>6 лет</b>
              <h3>Рядом с покупателями</h3>
              <p>Каждый сезон заново пересобираем ассортимент и слушаем запросы.</p>
            </div>
            <div className="about-card">
              <b>100%</b>
              <h3>Честные материалы</h3>
              <p>В описании каждой пары — что именно на ноге и изнутри.</p>
            </div>
            <div className="about-card">
              <b>4</b>
              <h3>Категории</h3>
              <p>Сапоги, ботинки, кроссовки, лоферы и отдельная полка для детей.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="kicker">Новинки и хиты</span>
              <h2>Свежий завоз</h2>
            </div>
            <Link href="/catalog" className="link-more">
              Весь каталог →
            </Link>
          </div>
          <div className="grid-products">
            {PRODUCTS.slice(0, 8).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section-blush" id="store">
        <div className="container store">
          <span className="kicker">Офлайн-магазин</span>
          <h2>Заходите в гости</h2>
          <div className="store-grid" style={{ marginTop: 26 }}>
            <div className="store-info">
              <div className="store-list">
                <div className="store-line">
                  <span className="store-line-icon">⌖</span>
                  <div>
                    <small>Адрес</small>
                    <strong>{CONTACTS.address}</strong>
                  </div>
                </div>
                <div className="store-line">
                  <span className="store-line-icon">◷</span>
                  <div>
                    <small>Часы работы</small>
                    <strong>{CONTACTS.hours}</strong>
                  </div>
                </div>
                <div className="store-line">
                  <span className="store-line-icon">☎</span>
                  <div>
                    <small>Телефон</small>
                    <strong>
                      <a href={CONTACTS.phoneHref}>{CONTACTS.phone}</a>
                    </strong>
                  </div>
                </div>
              </div>
              <a
                href={CONTACTS.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                Открыть в Яндекс Картах
              </a>
            </div>

            <div className="store-card">
              <div>
                <div className="store-card-big">Примерка без спешки</div>
                <p>
                  В бутике можно спокойно примерить всё, что понравилось на сайте: размеры
                  женской и детской линейки есть в наличии на месте.
                </p>
              </div>
              <div className="hours-pill">
                <i />
                {CONTACTS.hours}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="delivery">
        <div className="container delivery">
          <span className="kicker">Доставка</span>
          <h2>Получить заказ можно тремя способами</h2>
          <div className="delivery-grid">
            {DELIVERY.map((option) => (
              <div className="delivery-card" key={option.id}>
                <div className="delivery-card-top">
                  <h3>{option.label}</h3>
                  <span className="delivery-price">
                    {option.price === 0 ? "Бесплатно" : formatPrice(option.price)}
                  </span>
                </div>
                <p>{option.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-blush" id="contacts">
        <div className="container contacts">
          <span className="kicker">Контакты и реквизиты</span>
          <h2>Связаться с нами</h2>
          <div className="contacts-grid">
            <a href={CONTACTS.phoneHref} className="contact-card">
              <small>Телефон</small>
              <strong>{CONTACTS.phone}</strong>
              <span>Звонки и мессенджеры</span>
            </a>
            <a href={`mailto:${CONTACTS.email}`} className="contact-card">
              <small>Почта</small>
              <strong>{CONTACTS.email}</strong>
              <span>Для вопросов по заказам</span>
            </a>
            <a
              href={CONTACTS.vk}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-card"
            >
              <small>ВКонтакте</small>
              <strong>vk.ru/27floor</strong>
              <span>{CONTACTS.vkHandle}</span>
            </a>
            <a
              href={CONTACTS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-card"
            >
              <small>Instagram</small>
              <strong>instagram.com/27floor</strong>
              <span>{CONTACTS.instagramHandle}</span>
            </a>
          </div>
          <div className="info-block">
            <h2>Реквизиты</h2>
            <ul className="info-list">
              <li>
                <b>{CONTACTS.seller}</b>
              </li>
              <li>ИНН {CONTACTS.inn}</li>
              <li>{CONTACTS.address}</li>
              <li>{CONTACTS.hours}</li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
