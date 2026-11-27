"use client";

import { useEffect, useRef } from "react";

const pad = (n: number) => String(Math.max(0, Math.round(n))).padStart(4, "0");

/**
 * Hiệu ứng chuột kiểu máy đo: lưới chấm sáng cam quanh con trỏ, vòng tròn + đường ngắm
 * và nhãn toạ độ. Phóng to, chuyển cam khi rê vào link/nút; đổi màu trên nền tối.
 * Chỉ bật với chuột (pointer: fine) và khi không bật prefers-reduced-motion.
 * Cập nhật DOM trực tiếp trong requestAnimationFrame, không gây render React.
 */
export function CursorProbe() {
  const glowRef = useRef<HTMLDivElement>(null);
  const probeRef = useRef<HTMLDivElement>(null);
  const tagRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const glow = glowRef.current;
    const probe = probeRef.current;
    const tag = tagRef.current;
    if (!glow || !probe || !tag || !fine.matches || reduce.matches) return;

    const root = document.documentElement;
    let x = -999;
    let y = -999;
    let overLink = false;
    let overDark = false;
    let raf = 0;

    const render = () => {
      raf = 0;
      root.style.setProperty("--mx", `${x}px`);
      root.style.setProperty("--my", `${y}px`);
      root.style.setProperty("--sy", `${window.scrollY % 24}px`);
      probe.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      probe.dataset.link = String(overLink);
      probe.dataset.dark = String(overDark);
      tag.innerHTML = `x <b>${pad(x)}</b> · y <b>${pad(y + window.scrollY)}</b>`;
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(render);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x = e.clientX;
      y = e.clientY;
      const target = e.target instanceof Element ? e.target : null;
      overLink = !!target?.closest("a, button, [role='button'], input, textarea, select, label");
      overDark = !!target?.closest("[data-surface='dark']");
      glow.style.opacity = overDark ? "0" : "1";
      probe.style.opacity = "1";
      schedule();
    };
    const onLeave = (e: PointerEvent) => {
      if (e.relatedTarget) return;
      glow.style.opacity = "0";
      probe.style.opacity = "0";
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

  return (
    <>
      <div ref={glowRef} aria-hidden className="cursor-glow" />
      <div ref={probeRef} aria-hidden className="cursor-probe">
        <span className="hair-x" />
        <span className="hair-y" />
        <span className="ring" />
        <span className="dot" />
        <span ref={tagRef} className="tag" />
      </div>
    </>
  );
}
