"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

const NAV = [
  { href: "/admin", label: "Заказы" },
  { href: "/admin/products", label: "Товары" },
  { href: "/admin/settings", label: "Тексты" },
];

export default function AdminShell({ children }) {
  const pathname = usePathname();
  const router = useRouter();
  const isLogin = pathname === "/admin/login";

  // В админке прячем витринную шапку, подвал и нижнюю навигацию.
  useEffect(() => {
    document.body.classList.add("admin-body");
    return () => document.body.classList.remove("admin-body");
  }, []);

  const logout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.replace("/admin/login");
  };

  if (isLogin) return <div className="admin-shell">{children}</div>;

  return (
    <div className="admin-shell">
      <header className="admin-top">
        <div className="admin-top-inner">
          <Link href="/admin" className="admin-brand">
            Люблю обувь · админка
          </Link>
          <nav className="admin-nav">
            {NAV.map((item) => {
              const active = item.href === "/admin" ? pathname === "/admin" : pathname.startsWith(item.href);
              return (
                <Link key={item.href} href={item.href} className={active ? "admin-nav-link admin-nav-active" : "admin-nav-link"}>
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="admin-top-actions">
            <Link href="/" className="admin-link" target="_blank" rel="noreferrer">
              На сайт
            </Link>
            <button type="button" className="admin-btn admin-btn-ghost" onClick={logout}>
              Выйти
            </button>
          </div>
        </div>
      </header>
      <main className="admin-main">{children}</main>
    </div>
  );
}
