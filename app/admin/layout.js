import AdminShell from "@/components/AdminShell";
import "./admin.css";

export const metadata = {
  title: "Админка — Люблю обувь",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }) {
  return <AdminShell>{children}</AdminShell>;
}
