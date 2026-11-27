"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

/** Khung header nổi: thêm bóng đậm hơn khi trang đã cuộn xuống. */
export function HeaderShell({ children }: { children: React.ReactNode }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-40 px-3 pt-3 md:px-6">
      <div
        className={cn(
          "relative mx-auto flex max-w-[1240px] items-center gap-3 rounded-2xl border px-3 py-2.5 backdrop-blur-xl transition-[box-shadow,background-color,border-color] duration-300 md:px-4",
          scrolled
            ? "border-line bg-surface/90 shadow-[0_1px_2px_rgb(10_10_10/0.05),0_16px_40px_-18px_rgb(10_10_10/0.28)]"
            : "border-line/70 bg-surface/70 shadow-[0_1px_2px_rgb(10_10_10/0.04)]",
        )}
      >
        {children}
      </div>
    </header>
  );
}
