import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: { default: "Admin", template: "%s · Admin" },
  robots: { index: false },
};

const MENU = [
  { href: "/admin", label: "Tổng quan" },
  { href: "/admin/profile", label: "About me" },
  { href: "/admin/skills", label: "Kỹ năng" },
  { href: "/admin/projects", label: "Dự án" },
  { href: "/admin/links", label: "Liên kết" },
];

// Giai đoạn 3: kiểm tra phiên đăng nhập (sau <Suspense>) và chuyển về /admin/login nếu chưa đăng nhập.
export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return (
    <div className="grid min-h-screen md:grid-cols-[220px_1fr]">
      <aside className="flex flex-col gap-1 bg-ink p-5 text-sm text-white/70">
        <Link href="/admin" className="mb-6 font-display text-lg font-semibold text-white">
          QT<span className="text-highlight">.</span> admin
        </Link>
        {MENU.map((item) => (
          <Link key={item.href} href={item.href} className="rounded-lg px-3 py-2 hover:bg-white/10 hover:text-white">
            {item.label}
          </Link>
        ))}
        <Link href="/" className="mt-auto rounded-lg px-3 py-2 hover:text-white">
          ← Về trang chính
        </Link>
      </aside>
      <main className="bg-bg">{children}</main>
    </div>
  );
}
