"use client";

import Link from "next/link";
import { BagIcon } from "@/components/Icons";
import { useCart } from "@/components/providers";

const NAV = [
  { href: "/catalog", label: "Каталог" },
  { href: "/#new", label: "Новинки" },
  { href: "/#delivery", label: "Доставка" },
  { href: "/#contacts", label: "Контакты" },
];

export default function Header() {
  const { count, openCart } = useCart();

  return (
    <header className="header">
      <div className="container header-inner">
        <Link href="/" className="brand" aria-label="Люблю обувь — на главную">
          <img className="brand-logo" src="/logo.png" alt="Люблю обувь" />
        </Link>

        <nav className="nav" aria-label="Основная навигация">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>

        <button type="button" className="cart-button" onClick={openCart} aria-label="Открыть корзину">
          <BagIcon size={24} />
          <span className="cart-button-label">Корзина</span>
          {count > 0 && <span className="cart-count">{count}</span>}
        </button>
      </div>
    </header>
  );
}
