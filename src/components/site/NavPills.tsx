"use client";

import Link from "next/link";
import { useSelectedLayoutSegment } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { NAV_ITEMS } from "@/lib/nav";
import { cn } from "@/lib/utils";


function Led({ on, hot }: { on: boolean; hot?: boolean }) {
  return (
    <span
      aria-hidden
      className={cn(
        "size-1.5 rounded-full transition-[background-color,box-shadow] duration-200",
        on
          ? "bg-highlight shadow-[0_0_0_3px_color-mix(in_srgb,var(--color-highlight)_20%,transparent)]"
          : hot
            ? "bg-highlight"
            : "bg-ink/20",
      )}
    />
  );
}

/**
 * Menu "nhôm": rãnh xám lõm, mục đang xem là một phím trắng nổi lên (trượt bằng motion),
 * đèn LED cam sáng ở mục đang xem / đang rê chuột.
 * `extra` là phần hiển thị thêm trong menu mobile (icon mạng xã hội, nút liên hệ).
 */
export function NavPills({ extra }: { extra?: React.ReactNode }) {
  const segment = useSelectedLayoutSegment();
  const [active, setActive] = useState("");
  const [hovered, setHovered] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const onHome = segment === null;

  useEffect(() => {
    if (!onHome) return;
    const sections = NAV_ITEMS.map((n) => document.getElementById(n.id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    const onScroll = () => {
      let current = "";
      for (const s of sections) {
        if (s.getBoundingClientRect().top < window.innerHeight * 0.45) current = s.id;
      }
      // Cuối trang: chọn mục cuối (chân trang có thể thấp hơn ngưỡng)
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) {
        current = NAV_ITEMS[NAV_ITEMS.length - 1].id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [onHome]);

  const current = onHome ? active : segment === "projects" ? "projects" : "";

  return (
    <>
      <nav
        aria-label="Điều hướng chính"
        onMouseLeave={() => setHovered(null)}
        className="isolate mx-auto hidden items-center gap-0.5 rounded-[14px] border border-steel-line bg-steel p-[5px] shadow-[inset_0_1px_3px_rgb(10_10_10/0.12),inset_0_-1px_0_rgb(255_255_255/0.7)] transition-colors duration-300 group-data-[tone=dark]/hdr:border-white/15 group-data-[tone=dark]/hdr:bg-white/10 group-data-[tone=dark]/hdr:shadow-none lg:flex"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = current === item.id;
          const isHot = hovered === item.id;
          return (
            <Link
              key={item.id}
              href={`/#${item.id}`}
              aria-current={isActive ? "true" : undefined}
              onMouseEnter={() => setHovered(item.id)}
              onFocus={() => setHovered(item.id)}
              className={cn(
                "relative flex items-center gap-2 rounded-[10px] px-4 py-2.5 font-mono text-[12.5px] font-medium tracking-[0.1em] uppercase transition-colors duration-200",
                isActive
                  ? "text-ink"
                  : isHot
                    ? "bg-white/55 text-ink group-data-[tone=dark]/hdr:bg-white/15 group-data-[tone=dark]/hdr:text-white"
                    : "text-ink/65 group-data-[tone=dark]/hdr:text-white/75",
              )}
            >
              {isActive ? (
                <motion.span
                  layoutId="nav-key"
                  aria-hidden
                  className="absolute inset-0 -z-10 rounded-[10px] bg-surface shadow-[0_1px_2px_rgb(10_10_10/0.12),0_4px_10px_-4px_rgb(10_10_10/0.25)]"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              ) : null}
              <Led on={isActive} hot={isHot} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={open ? "Đóng menu" : "Mở menu"}
        className="ml-auto grid size-10 place-items-center rounded-xl border border-steel-line bg-steel text-ink transition-colors group-data-[tone=dark]/hdr:border-white/15 group-data-[tone=dark]/hdr:bg-white/10 group-data-[tone=dark]/hdr:text-white lg:hidden"
      >
        {open ? <X className="size-5" /> : <Menu className="size-5" />}
      </button>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="absolute inset-x-3 top-full mt-2 rounded-2xl border border-steel-line bg-steel p-2 shadow-[0_20px_40px_-16px_rgb(10_10_10/0.3)] lg:hidden"
          >
            <nav aria-label="Điều hướng chính" className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.id}
                  href={`/#${item.id}`}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "flex items-center gap-3 rounded-xl px-4 py-3 font-mono text-[13px] tracking-[0.1em] uppercase",
                    current === item.id ? "bg-surface text-ink shadow-sm" : "text-ink/70",
                  )}
                >
                  <Led on={current === item.id} />
                  {item.label}
                </Link>
              ))}
            </nav>
            {extra ? <div className="mt-2 border-t border-steel-line px-2 pt-3 pb-1">{extra}</div> : null}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
