"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Hiện dần phần tử khi cuộn tới.
 * - HTML từ server luôn hiển thị (không mất nội dung khi JS chưa chạy hoặc bị lỗi).
 * - Sau khi mount, chỉ phần tử nằm dưới màn hình mới bị ẩn để chờ cuộn tới.
 * - Tôn trọng prefers-reduced-motion (dùng biến thể motion-safe).
 */
export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"static" | "hidden" | "shown">("static");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return; // đã trong màn hình
    setState("hidden");
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setState("shown");
          io.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={state === "shown" ? { transitionDelay: `${delay}ms` } : undefined}
      className={cn(
        "motion-safe:transition motion-safe:duration-700 motion-safe:ease-out",
        state === "hidden" && "motion-safe:translate-y-6 motion-safe:opacity-0",
        className,
      )}
    >
      {children}
    </div>
  );
}
