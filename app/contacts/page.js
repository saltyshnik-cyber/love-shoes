import LegalPage from "@/components/LegalPage";
import { SELLER } from "@/lib/site-config";

export const metadata = {
  title: "Контакты и реквизиты — Люблю обувь",
  description: "Телефон, email и реквизиты продавца интернет-магазина «Люблю обувь».",
};

const SECTIONS = [
  [
    "Как связаться",
    `Телефон: ${SELLER.phone}. Email: ${SELLER.email}. Мессенджер: ${SELLER.messengerHandle}.`,
  ],
];

export default function ContactsPage() {
  return <LegalPage title="Контакты" sections={SECTIONS} />;
}
