"use client";

import { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";

/**
 * Số đếm tăng dần khi xuất hiện. HTML từ server đã có sẵn giá trị cuối (không mất số liệu khi JS chưa chạy).
 * Hỗ trợ số thập phân: "98.5" → đếm với 1 chữ số sau dấu chấm.
 */
export function CountUp({ value, duration = 1.4 }: { value: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduce = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    const target = Number(value.replace(",", "."));
    if (!el || !inView || reduce || !Number.isFinite(target)) return;
    const decimals = value.includes(".") ? value.split(".")[1].length : 0;
    const controls = animate(0, target, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        el.textContent = v.toFixed(decimals);
      },
    });
    return () => controls.stop();
  }, [inView, reduce, value, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {value}
    </span>
  );
}
