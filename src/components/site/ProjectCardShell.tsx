"use client";

import { useRef } from "react";
import { cn } from "@/lib/utils";

/**
 * Khung tương tác cho thẻ dự án:
 * - Spotlight màu cam tinh tế chạy theo vị trí con trỏ chuột.
 * - Nghiêng 3D rất nhẹ (~2.5°) tạo cảm giác vật lý khi rê chuột.
 * - Tự tắt trên cảm ứng và khi bật prefers-reduced-motion.
 */
export function ProjectCardShell({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rx = ((0.5 - y / rect.height) * 4.5).toFixed(2);
    const ry = ((x / rect.width - 0.5) * 4.5).toFixed(2);
    el.style.setProperty("--px", `${x}px`);
    el.style.setProperty("--py", `${y}px`);
    el.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
  };

  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = "";
  };

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={cn(
        "group relative h-full rounded-[26px] transition-[transform,box-shadow] duration-300 ease-out will-change-transform",
        className,
      )}
    >
      {/* Vầng spotlight cam mảnh chạy theo con trỏ chuột */}
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-px rounded-[26px] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(280px circle at var(--px, 50%) var(--py, 50%), color-mix(in srgb, var(--color-highlight) 26%, transparent), transparent 65%)",
        }}
      />
      {children}
    </div>
  );
}
