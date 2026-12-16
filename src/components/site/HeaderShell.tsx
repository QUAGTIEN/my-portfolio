"use client";

import { useSelectedLayoutSegment } from "next/navigation";
import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { cn } from "@/lib/utils";

/**
 * Khung header:
 * - Trên trang chủ khi đang ở vùng Hero tối: trong suốt, chữ trắng (data-tone="dark").
 * - Khi cuộn xuống qua Hero hoặc ở các trang con nền sáng: nền sáng đặc (không để hero tối lộ xám qua lớp mờ), chữ đen.
 */
export function HeaderShell({ children }: { children: React.ReactNode }) {
  // Dựa vào cây route thay vì URL: khi Vercel làm mới trang tĩnh, usePathname() của trang chủ không còn là "/".
  const isHome = useSelectedLayoutSegment() === null;
  const [scrolled, setScrolled] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 260, damping: 40, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      setPastHero(window.scrollY > window.innerHeight * 0.78);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const overDark = isHome && !pastHero;

  return (
    <header
      data-tone={overDark ? "dark" : "light"}
      className={cn(
        "group/hdr sticky top-0 z-40 border-b backdrop-blur-xl transition-[background-color,border-color,color] duration-300",
        overDark
          ? scrolled
            ? "border-white/10 bg-screen/80 text-white shadow-[0_8px_28px_-12px_rgb(0_0_0/0.6)]"
            : "border-transparent bg-screen/0 text-white"
          : "border-line bg-bg text-ink shadow-[0_6px_24px_-12px_rgb(10_10_10/0.14)]",
      )}
    >
      <div className="relative mx-auto flex h-[68px] max-w-[1240px] items-center gap-4 px-5 md:px-12">{children}</div>
      <motion.div
        aria-hidden
        className="absolute bottom-[-1px] left-0 h-[2px] w-full origin-left bg-highlight"
        style={{ scaleX: progress }}
      />
    </header>
  );
}
