import "./globals.css";
import { CartProvider } from "@/components/providers";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";

export const metadata = {
  title: "Люблю обувь — бутик женской и детской обуви в Полевском",
  description:
    "Женская и детская обувь из натуральной кожи и замши: сапоги, ботинки, кроссовки и лоферы. Размеры 35–41 и 26–35. Самовывоз в Полевском, СДЭК и Почта России.",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FDF4F9",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <CartProvider>
          <Header />
          <main>{children}</main>
          <Footer />
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
