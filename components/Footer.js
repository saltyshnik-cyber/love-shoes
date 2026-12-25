import Link from "next/link";
import { LEGAL_LINKS, SELLER } from "@/lib/site-config";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <img className="footer-logo" src="/logo-footer.png" alt="Люблю обувь" />
          <p>Интернет-магазин обуви из натуральной кожи и замши.</p>
        </div>

        <div className="footer-col">
          <h3>Покупателям</h3>
          <Link href="/catalog">Каталог</Link>
          <Link href="/#new">Новинки</Link>
          <Link href="/#delivery">Доставка</Link>
          {LEGAL_LINKS.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
        </div>

        <div className="footer-col">
          <h3>Связаться</h3>
          <a href={SELLER.phoneHref}>{SELLER.phone}</a>
          <a href={`mailto:${SELLER.email}`}>{SELLER.email}</a>
          <span>Мессенджер {SELLER.messengerHandle}</span>
          <a href={SELLER.vk} target="_blank" rel="noreferrer">
            ВКонтакте
          </a>
          <a href={SELLER.instagram} target="_blank" rel="noreferrer">
            Instagram
          </a>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>
          {SELLER.name} · ИНН {SELLER.inn} · ОГРНИП {SELLER.ogrnip}
        </span>
        <span>
          © {new Date().getFullYear()} {SELLER.brand}
        </span>
      </div>
    </footer>
  );
}
