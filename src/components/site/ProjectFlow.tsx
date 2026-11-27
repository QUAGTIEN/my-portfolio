"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";

function Step({
  label,
  index,
  total,
  progress,
}: {
  label: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  // Nút i sáng lên khi đường cam chạy tới vị trí của nó
  const at = total > 1 ? index / (total - 1) : 0;
  const on = useTransform(progress, [Math.max(0, at - 0.04), at + 0.02], [0, 1]);
  const lift = useTransform(on, [0, 1], [6, 0]);

  return (
    <li className="relative flex items-start gap-4 md:flex-col md:items-center md:gap-0 md:text-center">
      <span className="relative z-10 grid size-10 shrink-0 place-items-center rounded-full border border-line bg-surface font-mono text-[13px] font-semibold text-muted">
        {String(index + 1).padStart(2, "0")}
        <motion.span
          aria-hidden
          style={{ opacity: on }}
          className="absolute inset-[-1px] grid place-items-center rounded-full bg-highlight text-on-highlight"
        >
          {String(index + 1).padStart(2, "0")}
        </motion.span>
      </span>
      <motion.span
        style={{ y: lift }}
        className="pt-2 text-[15px] leading-snug font-semibold md:mt-4 md:max-w-[170px] md:pt-0"
      >
        {label}
      </motion.span>
    </li>
  );
}

/** Sơ đồ luồng hệ thống của dự án, đường nối vẽ dần theo thao tác cuộn trang. */
export function ProjectFlow({ steps }: { steps: string[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.55"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });
  const full = useTransform(smooth, () => 1);
  const progress = reduce ? full : smooth;

  if (steps.length === 0) return null;
  // Tâm cột đầu/cuối nằm cách mép 50/n %
  const inset = { left: `${50 / steps.length}%`, right: `${50 / steps.length}%` };

  return (
    <div ref={ref} className="shadow-soft rounded-[26px] border border-line bg-surface p-6 md:p-9">
      <p className="mb-7 flex items-center gap-2.5 font-mono text-[12px] font-medium tracking-[0.16em] text-accent uppercase">
        <span className="size-2 bg-highlight" aria-hidden />
        Luồng hệ thống
      </p>
      <div className="relative">
        {/* Đường nối: ngang trên desktop, dọc trên mobile */}
        <span aria-hidden style={inset} className="absolute top-5 hidden h-[2px] bg-line md:block" />
        <motion.span
          aria-hidden
          style={{ ...inset, scaleX: progress }}
          className="absolute top-5 hidden h-[2px] origin-left bg-highlight md:block"
        />
        <span aria-hidden className="absolute top-5 bottom-5 left-5 w-[2px] -translate-x-1/2 bg-line md:hidden" />
        <motion.span
          aria-hidden
          style={{ scaleY: progress }}
          className="absolute top-5 bottom-5 left-5 w-[2px] origin-top -translate-x-1/2 bg-highlight md:hidden"
        />
        <ol
          className="relative flex flex-col gap-6 md:grid md:gap-4"
          style={{ gridTemplateColumns: `repeat(${steps.length}, minmax(0, 1fr))` }}
        >
          {steps.map((s, i) => (
            <Step key={s} label={s} index={i} total={steps.length} progress={progress} />
          ))}
        </ol>
      </div>
    </div>
  );
}
