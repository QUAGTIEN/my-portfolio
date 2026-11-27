"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

export const NAV_ITEMS = [
  { id: "about", label: "About" },
  { id: "skills", label: "Kỹ năng" },
  { id: "projects", label: "Dự án" },
  { id: "contact", label: "Thông tin" },
] as const;

/** Thanh menu dạng viên thuốc: tô sáng mục ứng với phần đang xem. */
export function NavPills() {
  const pathname = usePathname();
  const [active, setActive] = useState<string>("");
  const [open, setOpen] = useState(false);
  const onHome = pathname === "/";

  useEffect(() => {
    if (!onHome) return;
    const sections = NAV_ITEMS.map((n) => document.getElementById(n.id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    const onScroll = () => {
      let current = "";
      for (const s of sections) {
        if (s.getBoundingClientRect().top < window.innerHeight * 0.4) current = s.id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [onHome]);

  const current = onHome ? active : pathname.startsWith("/projects") ? "projects" : "";

  const links = NAV_ITEMS.map((item) => (
    <Link
      key={item.id}
      href={`/#${item.id}`}
      onClick={() => setOpen(false)}
      aria-current={current === item.id ? "true" : undefined}
      className={cn(
        "rounded-xl px-4 py-2 text-[15px] font-medium transition-colors",
        current === item.id ? "bg-highlight text-on-highlight" : "text-muted hover:text-ink",
      )}
    >
      {item.label}
    </Link>
  ));

  return (
    <>
      <nav aria-label="Điều hướng chính" className="ml-auto hidden gap-1 rounded-2xl bg-surface p-1.5 md:flex">
        {links}
      </nav>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={open ? "Đóng menu" : "Mở menu"}
        className="ml-auto grid size-11 place-items-center rounded-xl bg-surface md:hidden"
      >
        {open ? <X className="size-5" /> : <Menu className="size-5" />}
      </button>
      {open ? (
        <nav
          aria-label="Điều hướng chính"
          className="absolute inset-x-4 top-full mt-2 flex flex-col gap-1 rounded-2xl bg-surface p-2 shadow-lg md:hidden"
        >
          {links}
        </nav>
      ) : null}
    </>
  );
}
