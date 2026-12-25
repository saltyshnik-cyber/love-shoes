import Link from "next/link";

export const metadata = { title: "Страница не найдена — Люблю обувь" };

export default function NotFound() {
  return (
    <section className="section">
      <div className="container empty">
        <h1>404</h1>
        <p>Такой страницы нет. Возможно, товар уже сняли с продажи.</p>
        <Link href="/catalog" className="btn btn-primary">
          Перейти в каталог
        </Link>
      </div>
    </section>
  );
}
