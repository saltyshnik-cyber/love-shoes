import Link from "next/link";
import Carousel from "@/components/Carousel";
import ProductCard from "@/components/ProductCard";
import { FeatherIcon, PhoneIcon, RulerIcon, TruckIcon } from "@/components/Icons";
import { DELIVERY, formatPrice } from "@/lib/products";
import { SELLER } from "@/lib/site-config";
import { getProducts, getSettings } from "@/lib/store";

const PHILOSOPHY = [
  {
    icon: FeatherIcon,
    title: "Натуральные материалы",
    text: "Кожа и замша, тёплые меховые подкладки и колодки, которым комфортно доверять каждый день.",
  },
  {
    icon: RulerIcon,
    title: "Примерка перед получением",
    text: "По Екатеринбургу привезём пару на примерку, а с размером поможем по длине стельки.",
  },
  {
    icon: TruckIcon,
    title: "Доставка по России",
    text: "СДЭК, Почта России, Яндекс, WB и Ozon — по единой цене 400 ₽.",
  },
];

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [products, settings] = await Promise.all([getProducts(), getSettings()]);
  const fresh = products.slice(0, 10);

  return (
    <>
      <section className="hero-full">
        <img className="hero-bg" src={settings.heroImage} alt="Обувь из натуральной кожи и замши" />
        <div className="hero-shade" aria-hidden="true" />
        <div className="container">
          <div className="hero-content">
            <span className="hero-micro">Интернет-магазин обуви · @27floor</span>
            <h1>{settings.heroTitle}</h1>
            <p className="hero-lead">{settings.heroLead}</p>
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
              <span className="kicker">Почему мы</span>
              <h2>Три причины выбрать нас</h2>
            </div>
          </div>
          <div className="philosophy-grid">
            {PHILOSOPHY.map(({ icon: ItemIcon, title, text }) => (
              <div className="philosophy-item" key={title}>
                <span className="icon-bubble">
                  <ItemIcon size={30} />
                </span>
                <h3>{title}</h3>
                <p>{text}</p>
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
              <h2>Два способа получения</h2>
            </div>
          </div>
          <div className="delivery-grid">
            {DELIVERY.map((option) => (
              <div className="delivery-card" key={option.id}>
                <div className="delivery-card-head">
                  <h3>{option.label}</h3>
                  <strong>{formatPrice(option.price)}</strong>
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
              <h2>Связаться с нами</h2>
            </div>
          </div>
          <div className="contacts-grid">
            <a className="contact-card" href={SELLER.phoneHref}>
              <span className="icon-bubble">
                <PhoneIcon size={30} />
              </span>
              <div>
                <span className="contact-label">Телефон</span>
                <strong>{SELLER.phone}</strong>
              </div>
            </a>
            <div className="contact-card">
              <div>
                <span className="contact-label">Мессенджер</span>
                <strong>{SELLER.messengerHandle}</strong>
              </div>
            </div>
            <a className="contact-card" href={`mailto:${SELLER.email}`}>
              <div>
                <span className="contact-label">Email</span>
                <strong>{SELLER.email}</strong>
              </div>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
