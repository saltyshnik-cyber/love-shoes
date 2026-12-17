"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "@/components/providers";

const ICONS = {
  home: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <path d="M4 10.5 12 4l8 6.5V20h-5.5v-6h-5v6H4v-9.5Z" strokeLinejoin="round" />
    </svg>
  ),
  catalog: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <rect x="4" y="4" width="6.5" height="6.5" />
      <rect x="13.5" y="4" width="6.5" height="6.5" />
      <rect x="4" y="13.5" width="6.5" height="6.5" />
      <rect x="13.5" y="13.5" width="6.5" height="6.5" />
    </svg>
  ),
  store: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <path d="M12 21s7-5.4 7-11a7 7 0 1 0-14 0c0 5.6 7 11 7 11Z" strokeLinejoin="round" />
      <circle cx="12" cy="10" r="2.6" />
    </svg>
  ),
  cart: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <path d="M6 8h12l-1 12H7L6 8Z" strokeLinejoin="round" />
      <path d="M9 8V6a3 3 0 0 1 6 0v2" strokeLinecap="round" />
    </svg>
  ),
};

export default function TabBar() {
  const pathname = usePathname();
  const { count, openCart } = useCart();

  return (
    <nav
      className="tabbar fixed bottom-0 inset-x-0 z-50 md:hidden bg-white/95 backdrop-blur-md border-t border-[#E6DFD6]"
      aria-label="Мобильная навигация"
    >
      <Link href="/" className={`tabbar-item ${pathname === "/" ? "active" : ""}`}>
        {ICONS.home}
        <span>Главная</span>
      </Link>

      <Link
        href="/catalog"
        className={`tabbar-item ${pathname.startsWith("/catalog") ? "active" : ""}`}
      >
        {ICONS.catalog}
        <span>Каталог</span>
      </Link>

      <Link href="/#store" className="tabbar-item">
        {ICONS.store}
        <span>Магазин</span>
      </Link>

      <button type="button" className="tabbar-item" onClick={openCart}>
        {ICONS.cart}
        <span>Корзина</span>
        {count > 0 && <span className="tabbar-badge">{count}</span>}
      </button>
    </nav>
  );
}
