"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

export const NAV_ITEMS = [
  { id: "about", label: "About" },
  { id: "skills", label: "Kỹ năng" },
  { id: "projects", label: "Dự án" },
  { id: "contact", label: "Liên hệ" },
] as const;

/**
 * Menu chính: chữ monospace in hoa, gạch chân cam trượt tới mục đang xem.
 * `extra` là phần hiển thị thêm trong menu mobile (icon mạng xã hội, nút CV).
 */
export function NavPills({ extra }: { extra?: React.ReactNode }) {
  const pathname = usePathname();
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);
  const [bar, setBar] = useState<{ left: number; width: number } | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const onHome = pathname === "/";

  // Theo dõi phần đang xem trên trang chủ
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

  // Đặt vị trí gạch chân theo mục đang chọn
  useLayoutEffect(() => {
    const el = navRef.current?.querySelector<HTMLElement>(`[data-nav="${current}"]`);
    setBar(el ? { left: el.offsetLeft + 14, width: el.offsetWidth - 28 } : null);
  }, [current]);

  const linkClass = (id: string) =>
    cn(
      "relative rounded-lg px-3.5 py-2 font-mono text-[12.5px] font-medium tracking-[0.12em] uppercase transition-colors",
      current === id ? "text-ink" : "text-muted hover:text-ink",
    );

  return (
    <>
      <nav
        ref={navRef}
        aria-label="Điều hướng chính"
        className="relative mx-auto hidden items-center rounded-xl border border-line/80 bg-bg/60 p-1 md:flex"
      >
        {NAV_ITEMS.map((item) => (
          <Link
            key={item.id}
            data-nav={item.id}
            href={`/#${item.id}`}
            aria-current={current === item.id ? "true" : undefined}
            className={linkClass(item.id)}
          >
            {item.label}
          </Link>
        ))}
        <span
          aria-hidden
          className={cn(
            "pointer-events-none absolute bottom-1 h-[3px] rounded-full bg-highlight transition-all duration-300 ease-out",
            bar ? "opacity-100" : "opacity-0",
          )}
          style={bar ? { left: bar.left, width: bar.width } : undefined}
        />
      </nav>

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={open ? "Đóng menu" : "Mở menu"}
        className="ml-auto grid size-10 place-items-center rounded-xl border border-line bg-surface md:hidden"
      >
        {open ? <X className="size-5" /> : <Menu className="size-5" />}
      </button>

      {open ? (
        <div className="absolute inset-x-0 top-full mt-2 rounded-2xl border border-line bg-surface p-2 shadow-[0_20px_40px_-16px_rgb(10_10_10/0.3)] md:hidden">
          <nav aria-label="Điều hướng chính" className="flex flex-col">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.id}
                href={`/#${item.id}`}
                onClick={() => setOpen(false)}
                className={cn(
                  "flex items-center justify-between rounded-xl px-4 py-3 font-mono text-sm tracking-[0.1em] uppercase",
                  current === item.id ? "bg-bg text-ink" : "text-muted",
                )}
              >
                {item.label}
                {current === item.id ? <span className="size-2 rounded-full bg-highlight" /> : null}
              </Link>
            ))}
          </nav>
          {extra ? <div className="mt-2 border-t border-line px-2 pt-3 pb-1">{extra}</div> : null}
        </div>
      ) : null}
    </>
  );
}
