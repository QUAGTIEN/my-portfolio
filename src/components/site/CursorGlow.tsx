"use client";

import { useEffect, useRef } from "react";

/**
 * Hiệu ứng nền theo chuột: lưới chấm sáng cam quanh con trỏ, nằm phía sau nội dung.
 * Giữ nguyên con trỏ mặc định của hệ điều hành. Ẩn trên nền tối (chân trang).
 * Chỉ bật với chuột (pointer: fine) và khi không bật prefers-reduced-motion.
 * Cập nhật CSS variable trong requestAnimationFrame, không gây render React.
 */
export function CursorGlow() {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const glow = glowRef.current;
    const fine = window.matchMedia("(pointer: fine)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!glow || !fine.matches || reduce.matches) return;

    const root = document.documentElement;
    let x = -999;
    let y = -999;
    let raf = 0;

    const render = () => {
      raf = 0;
      root.style.setProperty("--mx", `${x}px`);
      root.style.setProperty("--my", `${y}px`);
      root.style.setProperty("--sy", `${window.scrollY % 24}px`);
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(render);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x = e.clientX;
      y = e.clientY;
      const overDark = e.target instanceof Element && !!e.target.closest("[data-surface='dark']");
      glow.style.opacity = overDark ? "0" : "1";
      schedule();
    };
    const onLeave = (e: PointerEvent) => {
      if (!e.relatedTarget) glow.style.opacity = "0";
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", schedule, { passive: true });
    document.addEventListener("pointerout", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", schedule);
      document.removeEventListener("pointerout", onLeave);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return <div ref={glowRef} aria-hidden className="cursor-glow" />;
}
