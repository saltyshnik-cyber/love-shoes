import Link from "next/link";
import Carousel from "@/components/Carousel";
import { CONTACTS, DELIVERY, PRODUCTS, formatPrice } from "@/lib/products";

const PHILOSOPHY = [
  {
    num: "01",
    title: "Натуральные материалы",
    text: "Кожа и замша, тёплые меховые подкладки и колодки, которым комфортно доверять каждый день.",
  },
  {
    num: "02",
    title: "Примерка без спешки",
    text: "В бутике в Полевском можно спокойно примерить пару, а мы поможем подобрать размер по стельке.",
  },
  {
    num: "03",
    title: "Доставка по России",
    text: "Отправляем СДЭК и Почтой России, самовывоз из бутика на Коммунистической, 5 — бесплатно.",
  },
];

export default function HomePage() {
  const fresh = PRODUCTS.slice(0, 10);

  return (
    <>
      <section className="hero-full">
        <img
          className="hero-bg"
          src="/products/vk04.jpg"
          alt="Высокие сапоги из натуральной кожи"
        />
        <div className="container">
          <div className="hero-content">
            <span className="hero-micro">Бутик обуви · Полевской · @27floor</span>
            <h1>Коллекция, в которой каждая пара — событие</h1>
            <p className="hero-lead">
              Сапоги, ботильоны и ботинки из натуральной кожи и замши. Подбор по размеру и
              доставка по всей России.
            </p>
            <Link href="/catalog" className="btn btn-light">
              Смотреть коллекцию
            </Link>
          </div>
        </div>
      </section>

      <section className="section section-sand" id="philosophy">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="kicker">Философия бутика</span>
              <h2>Три причины выбрать нас</h2>
            </div>
          </div>
          <div className="philosophy-grid">
            {PHILOSOPHY.map((item) => (
              <div className="philosophy-item" key={item.num}>
                <span className="philo-num">{item.num}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="new">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="kicker">Свежий завоз</span>
              <h2>Новинки недели</h2>
            </div>
            <Link href="/catalog" className="link-more">
              Весь каталог →
            </Link>
          </div>
          <Carousel products={fresh} />
        </div>
      </section>

      <section className="store-dark" id="store">
        <div className="container">
          <div className="store-grid">
            <div className="store-photo">
              <img src="/products/vk10.jpg" alt="Бутик «Люблю обувь» в Полевском" loading="lazy" />
            </div>

            <div>
              <span className="kicker">Офлайн-бутик в Полевском</span>
              <h2>Примерьте пару вживую</h2>

              <div className="store-list">
                <div className="store-line">
                  <span className="store-line-icon">⌖</span>
                  <div>
                    <small>Адрес</small>
                    <strong className="store-address">{CONTACTS.address}</strong>
                  </div>
                </div>
                <div className="store-line">
                  <span className="store-line-icon">◷</span>
                  <div>
                    <small>Часы работы</small>
                    <strong className="store-hours">{CONTACTS.hours}</strong>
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

              <div className="store-rating">
                <b>{CONTACTS.rating}</b>
                <span>рейтинг на Яндекс Картах · ждём в гости</span>
              </div>

              <a
                href={CONTACTS.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-accent"
              >
                Открыть в Яндекс Картах
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="delivery">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="kicker">Доставка и оплата</span>
              <h2>Как получить заказ</h2>
            </div>
          </div>
          <div className="delivery-grid">
            {DELIVERY.map((item) => (
              <div className="delivery-card" key={item.id}>
                <div className="delivery-card-price">
                  {item.price === 0 ? "0 ₽" : formatPrice(item.price)}
                </div>
                <h3>{item.label}</h3>
                <p>{item.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-sand" id="contacts">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="kicker">Связаться с нами</span>
              <h2>Контакты и реквизиты</h2>
            </div>
          </div>

          <div className="contacts-grid">
            <div className="contacts-cards">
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
        </div>
      </section>
    </>
  );
}
