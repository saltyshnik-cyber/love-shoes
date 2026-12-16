import "./globals.css";

export const metadata = {
  title: "Люблю обувь — женская и детская обувь",
  description:
    "Женская и детская обувь из натуральной кожи и замши: сапоги, ботинки, кроссовки и лоферы. Размеры 35–41 и 26–35. Доставка СДЭК, Почта России и самовывоз.",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#141413",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
