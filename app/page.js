import Link from "next/link";
import Carousel from "@/components/Carousel";
import ProductCard from "@/components/ProductCard";
import { ClockIcon, FeatherIcon, MapPinIcon, PhoneIcon, RulerIcon, TruckIcon } from "@/components/Icons";
import { CONTACTS, DELIVERY, PRODUCTS } from "@/lib/products";

const PHILOSOPHY = [
  {
    icon: FeatherIcon,
    title: "Натуральные материалы",
    text: "Кожа и замша, тёплые меховые подкладки и колодки, которым комфортно доверять каждый день.",
  },
  {
    icon: RulerIcon,
    title: "Примерка без спешки",
    text: "В бутике в Полевском можно спокойно примерить пару, а мы поможем подобрать размер по стельке.",
  },
  {
    icon: TruckIcon,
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
        <div className="hero-shade" aria-hidden="true" />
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
            {PHILOSOPHY.map((item) => {
              const ItemIcon = item.icon;
              return (
                <div className="philosophy-item" key={item.title}>
                  <span className="icon-bubble">
                    <ItemIcon size={30} />
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              );
            })}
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
            <Link href="/catalog" className="group-more">
              Смотреть все
            </Link>
          </div>
          <Carousel label="Новинки недели">
            {fresh.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </Carousel>
        </div>
      </section>

      <section className="section section-sand" id="delivery">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="kicker">Доставка</span>
              <h2>Получите заказ любым способом</h2>
            </div>
          </div>
          <div className="delivery-grid">
            {DELIVERY.map((option) => (
              <div className="delivery-card" key={option.id}>
                <div className="delivery-card-head">
                  <h3>{option.label}</h3>
                  <strong>{option.price === 0 ? "0 ₽" : `${option.price} ₽`}</strong>
                </div>
                <span className="delivery-term">{option.term}</span>
                <p>{option.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="contacts">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="kicker">Контакты</span>
              <h2>Бутик «{CONTACTS.brand}»</h2>
            </div>
          </div>
          <div className="contacts-grid">
            <a className="contact-card" href={CONTACTS.mapUrl} target="_blank" rel="noreferrer">
              <span className="icon-bubble">
                <MapPinIcon size={30} />
              </span>
              <div>
                <span className="contact-label">Адрес</span>
                <strong>{CONTACTS.address}</strong>
              </div>
            </a>
            <div className="contact-card">
              <span className="icon-bubble">
                <ClockIcon size={30} />
              </span>
              <div>
                <span className="contact-label">Часы работы</span>
                <strong>{CONTACTS.hours}</strong>
              </div>
            </div>
            <a className="contact-card" href={CONTACTS.phoneHref}>
              <span className="icon-bubble">
                <PhoneIcon size={30} />
              </span>
              <div>
                <span className="contact-label">Телефон</span>
                <strong>{CONTACTS.phone}</strong>
              </div>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
