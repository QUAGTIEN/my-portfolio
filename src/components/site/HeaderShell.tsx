"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { cn } from "@/lib/utils";

/**
 * Khung header:
 * - Trên trang chủ khi đang ở vùng Hero tối: trong suốt, chữ trắng (data-tone="dark").
 * - Khi cuộn xuống qua Hero hoặc ở các trang con nền sáng: nền sáng mờ #f7f8fa/90, chữ đen.
 */
export function HeaderShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isHome = pathname === "/";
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
            ? "border-white/10 bg-screen/75 text-white"
            : "border-transparent bg-screen/0 text-white"
          : scrolled
            ? "border-line bg-bg/90 text-ink"
            : "border-transparent bg-bg/0 text-ink",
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
