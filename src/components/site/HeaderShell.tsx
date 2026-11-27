"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { cn } from "@/lib/utils";

/** Khung header: hiện đường kẻ khi đã cuộn và thanh tiến độ đọc trang màu cam ở đáy. */
export function HeaderShell({ children }: { children: React.ReactNode }) {
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 260, damping: 40, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b backdrop-blur-xl transition-[background-color,border-color] duration-300",
        scrolled ? "border-line bg-bg/85" : "border-transparent bg-bg/0",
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
