// C:\Users\yaego\love-shoes\components\Header.js
"use client";

import Link from "next/link";
import Logo from "@/components/Logo";
import { useCart } from "@/components/providers";

export default function Header() {
  const { count, openCart } = useCart();

  return (
    <header className="header">
      <div className="container header-inner">
        <Link href="/" className="brand" aria-label="Люблю обувь — на главную">
          <Logo className="logo-svg" />
        </Link>

        <nav className="nav" aria-label="Основная навигация">
          <Link href="/catalog">Каталог</Link>
          <Link href="/#about">О бутике</Link>
          <Link href="/#store">Магазин</Link>
          <Link href="/#delivery">Доставка</Link>
          <Link href="/#contacts">Контакты</Link>
        </nav>

        <button type="button" className="cart-btn" onClick={openCart} aria-label="Открыть корзину">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <path d="M6 8h12l-1 12H7L6 8Z" strokeLinejoin="round" />
            <path d="M9 8V6a3 3 0 0 1 6 0v2" strokeLinecap="round" />
          </svg>
          <span className="cart-label">Корзина</span>
          {count > 0 && <span className="cart-count">{count}</span>}
        </button>
      </div>
    </header>
  );
}
