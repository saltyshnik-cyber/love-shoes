"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BagIcon, GridIcon, HomeIcon, StoreIcon } from "@/components/Icons";
import { useCart } from "@/components/providers";

export default function TabBar() {
  const pathname = usePathname();
  const { count, openCart } = useCart();
  const inCatalog = pathname.startsWith("/catalog") || pathname.startsWith("/product");

  return (
    <nav className="tabbar" aria-label="Нижняя навигация">
      <Link href="/" className={`tab ${pathname === "/" ? "tab-active" : ""}`}>
        <HomeIcon size={24} />
        <span>Главная</span>
      </Link>
      <Link href="/catalog" className={`tab ${inCatalog ? "tab-active" : ""}`}>
        <GridIcon size={24} />
        <span>Каталог</span>
      </Link>
      <Link href="/#contacts" className="tab">
        <StoreIcon size={24} />
        <span>Магазин</span>
      </Link>
      <button type="button" className="tab" onClick={openCart}>
        <span className="tab-icon">
          <BagIcon size={24} />
          {count > 0 && <span className="tab-count">{count}</span>}
        </span>
        <span>Корзина</span>
      </button>
    </nav>
  );
}
