import Link from "next/link";
import Logo from "@/components/Logo";
import { CONTACTS } from "@/lib/products";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-about">
            <Logo light className="footer-logo" />
            <p>
              Бутик женской и детской обуви в Полевском: натуральная кожа и замша, размеры 35–41 и
              26–35, честные консультации и доставка по всей России.
            </p>
          </div>

          <div>
            <div className="footer-title">Покупателям</div>
            <div className="footer-links">
              <Link href="/catalog">Каталог</Link>
              <Link href="/#delivery">Доставка и оплата</Link>
              <Link href="/#store">Магазин в Полевском</Link>
              <Link href="/#contacts">Контакты</Link>
            </div>
          </div>

          <div>
            <div className="footer-title">Связь</div>
            <div className="footer-links">
              <a href={CONTACTS.phoneHref}>{CONTACTS.phone}</a>
              <a href={`mailto:${CONTACTS.email}`}>{CONTACTS.email}</a>
              <a href={CONTACTS.vk} target="_blank" rel="noopener noreferrer">
                ВКонтакте — {CONTACTS.vkHandle}
              </a>
              <a href={CONTACTS.instagram} target="_blank" rel="noopener noreferrer">
                Instagram — {CONTACTS.instagramHandle}
              </a>
            </div>
          </div>

          <div>
            <div className="footer-title">Адрес и реквизиты</div>
            <div className="footer-links">
              <a href={CONTACTS.mapUrl} target="_blank" rel="noopener noreferrer">
                {CONTACTS.address}
              </a>
              <span>{CONTACTS.hours}</span>
              <span>{CONTACTS.seller}</span>
              <span>ИНН {CONTACTS.inn}</span>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} «Люблю обувь» — бутик обуви, г. Полевской</span>
          <span>@27floor</span>
        </div>
      </div>
    </footer>
  );
}
