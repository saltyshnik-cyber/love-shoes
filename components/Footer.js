import Link from "next/link";
import { ClockIcon, MapPinIcon, PhoneIcon } from "@/components/Icons";
import { CONTACTS } from "@/lib/products";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <img className="footer-logo" src="/logo.png" alt="Люблю обувь" />
          <p>Бутик женской и детской обуви из натуральной кожи и замши.</p>
        </div>

        <div className="footer-col">
          <h3>Покупателям</h3>
          <Link href="/catalog">Каталог</Link>
          <Link href="/#new">Новинки</Link>
          <Link href="/#delivery">Доставка и оплата</Link>
          <Link href="/#contacts">Контакты</Link>
        </div>

        <div className="footer-col">
          <h3>Бутик</h3>
          <span className="footer-line">
            <MapPinIcon size={28} />
            {CONTACTS.address}
          </span>
          <span className="footer-line">
            <ClockIcon size={28} />
            {CONTACTS.hours}
          </span>
          <a className="footer-line" href={CONTACTS.phoneHref}>
            <PhoneIcon size={28} />
            {CONTACTS.phone}
          </a>
        </div>

        <div className="footer-col">
          <h3>Мы в сети</h3>
          <a href={CONTACTS.vk} target="_blank" rel="noreferrer">
            ВКонтакте {CONTACTS.vkHandle}
          </a>
          <a href={CONTACTS.instagram} target="_blank" rel="noreferrer">
            Instagram {CONTACTS.instagramHandle}
          </a>
          <a href={`mailto:${CONTACTS.email}`}>{CONTACTS.email}</a>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>
          {CONTACTS.seller} · ИНН {CONTACTS.inn}
        </span>
        <span>© {new Date().getFullYear()} {CONTACTS.brand}</span>
      </div>
    </footer>
  );
}
