"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

export const NAV_ITEMS = [
  { id: "about", label: "About" },
  { id: "skills", label: "Kỹ năng" },
  { id: "projects", label: "Dự án" },
  { id: "contact", label: "Liên hệ" },
] as const;

/**
 * Menu chính. Rê chuột: khối nền trắng trượt theo mục. Mục đang xem: chữ đậm + chấm cam.
 * `extra` là phần hiển thị thêm trong menu mobile (icon mạng xã hội, nút liên hệ).
 */
export function NavPills({ extra }: { extra?: React.ReactNode }) {
  const pathname = usePathname();
  const [active, setActive] = useState("");
  const [hovered, setHovered] = useState<string | null>(null);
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

  return (
    <>
      <nav
        aria-label="Điều hướng chính"
        className="mx-auto hidden items-center md:flex"
        onMouseLeave={() => setHovered(null)}
      >
        {NAV_ITEMS.map((item, i) => {
          const isActive = current === item.id;
          return (
            <Link
              key={item.id}
              href={`/#${item.id}`}
              aria-current={isActive ? "true" : undefined}
              onMouseEnter={() => setHovered(item.id)}
              onFocus={() => setHovered(item.id)}
              className={cn(
                "relative flex items-center gap-2 rounded-lg px-3.5 py-2 text-[14px] font-medium transition-colors duration-200",
                isActive || hovered === item.id ? "text-ink" : "text-muted",
              )}
            >
              {hovered === item.id ? (
                <motion.span
                  layoutId="nav-hover"
                  className="absolute inset-0 -z-10 rounded-lg border border-line bg-surface"
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                />
              ) : null}
              <span className="font-mono text-[10.5px] text-muted/70">{String(i + 1).padStart(2, "0")}</span>
              {item.label}
              <span
                aria-hidden
                className={cn(
                  "size-1.5 rounded-full bg-highlight transition-[opacity,transform] duration-300",
                  isActive ? "scale-100 opacity-100" : "scale-0 opacity-0",
                )}
              />
            </Link>
          );
        })}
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

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="absolute inset-x-3 top-full mt-2 rounded-2xl border border-line bg-surface p-2 shadow-[0_20px_40px_-16px_rgb(10_10_10/0.3)] md:hidden"
          >
            <nav aria-label="Điều hướng chính" className="flex flex-col">
              {NAV_ITEMS.map((item, i) => (
                <Link
                  key={item.id}
                  href={`/#${item.id}`}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "flex items-center gap-3 rounded-xl px-4 py-3 text-[15px] font-medium",
                    current === item.id ? "bg-bg text-ink" : "text-muted",
                  )}
                >
                  <span className="font-mono text-[11px] text-muted/70">{String(i + 1).padStart(2, "0")}</span>
                  {item.label}
                  {current === item.id ? <span className="ml-auto size-2 rounded-full bg-highlight" /> : null}
                </Link>
              ))}
            </nav>
            {extra ? <div className="mt-2 border-t border-line px-2 pt-3 pb-1">{extra}</div> : null}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
