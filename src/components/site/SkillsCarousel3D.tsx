"use client";

import { useEffect, useRef, useState } from "react";
import {
  BrainCircuit,
  ChevronLeft,
  ChevronRight,
  Cloud,
  Code,
  Cpu,
  Pause,
  Play,
  ScanEye,
  Wifi,
  type LucideIcon,
} from "lucide-react";
import type { SkillGroupWithSkills } from "@/lib/types";
import { cn } from "@/lib/utils";

const ICONS: Record<string, LucideIcon> = {
  cpu: Cpu,
  brain: BrainCircuit,
  wifi: Wifi,
  cloud: Cloud,
  code: Code,
  eye: ScanEye,
};

/** Chuẩn hoá góc về [-180, 180] để tính chiều sâu 3D của từng màn hình. */
function normalizeDeg(deg: number) {
  let a = ((deg + 180) % 360 + 360) % 360 - 180;
  if (a === -180) a = 180;
  return a;
}

/**
 * Vòng tròn 3D các màn hình kỹ năng xoay vòng quanh (3D Cylindrical Hardware Screens).
 * - Kéo ngang tự do có quán tính (momentum) hoặc bấm vào màn hình hai bên để kéo ra chính diện.
 * - Tự động xoay mượt 60fps, tự tạm dừng khi rê chuột vào đọc hoặc khi bật prefers-reduced-motion.
 */
export function SkillsCarousel3D({ groups }: { groups: SkillGroupWithSkills[] }) {
  const count = groups.length;
  const stepDeg = count > 0 ? 360 / count : 90;

  const [angle, setAngle] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [dragging, setDragging] = useState(false);
  const [radius, setRadius] = useState(340);

  const stageRef = useRef<HTMLDivElement>(null);
  const angleRef = useRef(0);
  const targetRef = useRef<number | null>(null);
  const velocityRef = useRef(0);
  const hoveredRef = useRef(false);
  const draggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragLastXRef = useRef(0);
  const dragMovedRef = useRef(false);
  const autoPlayRef = useRef(true);
  const visibleRef = useRef(true);

  useEffect(() => {
    autoPlayRef.current = autoPlay;
  }, [autoPlay]);

  // Điều chỉnh bán kính vòng trụ 3D theo độ rộng màn hình
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const updateRadius = () => {
      const w = el.clientWidth;
      if (w < 540) setRadius(215);
      else if (w < 860) setRadius(280);
      else setRadius(355);
    };
    updateRadius();
    const ro = new ResizeObserver(updateRadius);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Vòng lặp animation 60fps: tự xoay + quán tính kéo + snap mượt khi bấm chọn
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const io = new IntersectionObserver(
      ([entry]) => {
        visibleRef.current = entry.isIntersecting;
      },
      { threshold: 0.05 },
    );
    io.observe(el);

    let raf = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      if (!visibleRef.current) {
        lastTime = now;
        return;
      }
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      let changed = false;

      if (draggingRef.current) {
        // Kéo tay trực tiếp: góc đã cập nhật ở pointermove
      } else if (targetRef.current !== null) {
        const diff = targetRef.current - angleRef.current;
        if (Math.abs(diff) < 0.08) {
          angleRef.current = targetRef.current;
          targetRef.current = null;
        } else {
          angleRef.current += diff * Math.min(1, dt * 8.5);
        }
        changed = true;
      } else if (Math.abs(velocityRef.current) > 0.04) {
        angleRef.current += velocityRef.current * dt * 60;
        velocityRef.current *= Math.pow(0.92, dt * 60);
        changed = true;
      } else if (autoPlayRef.current && !reduced && !hoveredRef.current) {
        // Tự động xoay nhẹ theo chiều kim đồng hồ
        angleRef.current -= dt * 11.5;
        changed = true;
      }

      if (changed) {
        setAngle(angleRef.current);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, []);

  // Tính nhóm đang ở chính diện nhất
  const activeIndex =
    count > 0
      ? (Math.round(-angle / stepDeg) % count + count) % count
      : 0;

  /** Xoay ngắn nhất để đưa màn hình thứ `index` ra chính diện (0°). */
  const focusIndex = (index: number) => {
    const desired = -index * stepDeg;
    const current = angleRef.current;
    const delta = normalizeDeg(desired - current);
    velocityRef.current = 0;
    targetRef.current = current + delta;
  };

  const stepBy = (dir: 1 | -1) => {
    const nextIdx = (activeIndex + dir + count) % count;
    focusIndex(nextIdx);
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("button")) return;
    draggingRef.current = true;
    dragMovedRef.current = false;
    setDragging(true);
    dragStartXRef.current = e.clientX;
    dragLastXRef.current = e.clientX;
    targetRef.current = null;
    velocityRef.current = 0;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    const dx = e.clientX - dragLastXRef.current;
    if (Math.abs(e.clientX - dragStartXRef.current) > 6) {
      dragMovedRef.current = true;
    }
    dragLastXRef.current = e.clientX;
    const deltaDeg = dx * 0.28;
    angleRef.current += deltaDeg;
    velocityRef.current = deltaDeg;
    setAngle(angleRef.current);
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    setDragging(false);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  if (count === 0) return null;

  return (
    <div
      className="relative"
      onMouseEnter={() => {
        hoveredRef.current = true;
      }}
      onMouseLeave={() => {
        hoveredRef.current = false;
      }}
    >
      {/* Sân khấu 3D */}
      <div
        ref={stageRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        className={cn(
          "relative mx-auto h-[450px] w-full overflow-hidden select-none sm:h-[490px] md:h-[530px]",
          dragging ? "cursor-grabbing" : "cursor-grab",
        )}
        style={{ perspective: "1350px", perspectiveOrigin: "50% 44%" }}
      >
        {/* Vòng quỹ đạo chia độ 3D dưới sàn */}
        <div
          aria-hidden
          className="pointer-events-none absolute top-[62%] left-1/2 -translate-x-1/2 -translate-y-1/2"
          style={{
            width: `${radius * 2.25}px`,
            height: `${radius * 2.25}px`,
            transform: `translate(-50%, -50%) rotateX(78deg) rotateZ(${angle}deg)`,
          }}
        >
          <svg viewBox="0 0 400 400" className="size-full overflow-visible" fill="none">
            <circle cx="200" cy="200" r="192" className="stroke-ink/15" strokeWidth="1" strokeDasharray="3 6" />
            <circle cx="200" cy="200" r="168" className="stroke-line" strokeWidth="1.2" />
            <circle cx="200" cy="200" r="112" className="stroke-ink/[0.06]" strokeWidth="1" />
            {/* 24 vạch chia độ quanh vòng sàn */}
            {Array.from({ length: 24 }).map((_, i) => {
              const rad = (i / 24) * Math.PI * 2;
              const major = i % 6 === 0;
              const r1 = major ? 156 : 163;
              const r2 = 172;
              return (
                <line
                  key={i}
                  x1={200 + Math.cos(rad) * r1}
                  y1={200 + Math.sin(rad) * r1}
                  x2={200 + Math.cos(rad) * r2}
                  y2={200 + Math.sin(rad) * r2}
                  className={major ? "stroke-highlight" : "stroke-ink/20"}
                  strokeWidth={major ? 2.2 : 1}
                />
              );
            })}
          </svg>
        </div>

        {/* Bóng đổ trung tâm mềm dưới vòng trụ */}
        <div
          aria-hidden
          className="pointer-events-none absolute bottom-10 left-1/2 h-16 w-[74%] max-w-[680px] -translate-x-1/2 rounded-full bg-ink/[0.08] blur-2xl"
        />

        {/* Trục xoay 3D chứa các màn hình */}
        <div
          className="relative size-full"
          style={{
            transformStyle: "preserve-3d",
            transform: `translateZ(-${Math.round(radius * 0.25)}px) rotateX(-5deg)`,
          }}
        >
          {groups.map((g, idx) => {
            const Icon = ICONS[g.icon ?? ""] ?? Code;
            const itemDeg = normalizeDeg(idx * stepDeg + angle);
            const rad = (itemDeg * Math.PI) / 180;
            // frontness: 1 khi ở chính diện (0°), 0 khi ở phía sau (±180°)
            const frontness = (Math.cos(rad) + 1) / 2;
            const isFront = idx === activeIndex;
            const opacity = 0.28 + frontness * 0.72;
            const scale = 0.86 + frontness * 0.14;
            const sheenX = 50 + Math.sin(rad) * 45;

            return (
              <div
                key={g.id}
                onClick={() => {
                  if (!dragMovedRef.current && !isFront) focusIndex(idx);
                }}
                style={{
                  transformStyle: "preserve-3d",
                  transform: `translate(-50%, -50%) rotateY(${itemDeg}deg) translateZ(${radius}px) scale(${scale.toFixed(3)})`,
                  opacity: Number(opacity.toFixed(3)),
                  zIndex: Math.round(frontness * 100),
                }}
                className={cn(
                  "absolute top-[46%] left-1/2 w-[310px] sm:w-[390px] md:w-[440px]",
                  !isFront && "cursor-pointer",
                )}
              >
                {/* Lớp thân máy 3D phía sau tạo độ dày vật lý thật cho màn hình */}
                <div
                  aria-hidden
                  style={{ transform: "translateZ(-14px)" }}
                  className="pointer-events-none absolute inset-0 rounded-[24px] border border-ink/25 bg-ink shadow-[0_32px_60px_-24px_rgb(10_10_10/0.45)]"
                />
                <div
                  aria-hidden
                  style={{ transform: "translateZ(-7px)" }}
                  className="pointer-events-none absolute inset-[2px] rounded-[22px] border border-white/10 bg-ink/90"
                />

                {/* Mặt màn hình chính (Hardware Display Module) */}
                <article
                  className={cn(
                    "relative overflow-hidden rounded-[22px] border bg-surface transition-colors duration-300",
                    isFront
                      ? "border-ink/80 shadow-[0_28px_60px_-22px_rgb(10_10_10/0.35)]"
                      : "border-line shadow-soft",
                  )}
                >
                  {/* Thanh nhấn cam Safety Orange ở đỉnh màn hình chính diện */}
                  <div
                    className={cn(
                      "h-1.5 w-full transition-colors duration-300",
                      isFront ? "bg-highlight" : "bg-ink/20",
                    )}
                  />

                  {/* Thanh tiêu đề kiểu thiết bị phần cứng (Dark Instrument Bezel) */}
                  <header className="relative flex items-center justify-between gap-3 bg-ink px-5 py-3.5 text-white">
                    <div className="flex min-w-0 items-center gap-3">
                      <span
                        className={cn(
                          "grid size-10 shrink-0 place-items-center rounded-xl transition-colors duration-300",
                          isFront ? "bg-highlight text-on-highlight" : "bg-white/10 text-white/80",
                        )}
                      >
                        <Icon className="size-5" strokeWidth={1.9} aria-hidden />
                      </span>
                      <div className="min-w-0">
                        <p className="font-mono text-[10.5px] tracking-[0.16em] text-white/55 uppercase">
                          MOD_{String(idx + 1).padStart(2, "0")} {"//"} {String(count).padStart(2, "0")}
                        </p>
                        <h3 className="truncate font-display text-xl leading-tight font-semibold tracking-[-0.02em]">
                          {g.name}
                        </h3>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      <span className="hidden rounded-md border border-white/15 bg-white/[0.06] px-2 py-0.5 font-mono text-[10px] text-white/70 sm:inline">
                        {g.skills.length} SKILLS
                      </span>
                      <span
                        aria-hidden
                        className={cn(
                          "size-2 rounded-full",
                          isFront ? "bg-online shadow-[0_0_8px_var(--color-online)]" : "bg-white/25",
                        )}
                      />
                    </div>
                  </header>

                  {/* Nội dung kỹ năng trên mặt màn hình */}
                  <div className="relative p-5">
                    {/* Góc định vị kỹ thuật ⌜ ⌝ ⌞ ⌟ */}
                    <span aria-hidden className="pointer-events-none absolute top-2.5 left-2.5 size-2.5 border-t border-l border-ink/25" />
                    <span aria-hidden className="pointer-events-none absolute top-2.5 right-2.5 size-2.5 border-t border-r border-ink/25" />
                    <span aria-hidden className="pointer-events-none absolute bottom-2.5 left-2.5 size-2.5 border-b border-l border-ink/25" />
                    <span aria-hidden className="pointer-events-none absolute right-2.5 bottom-2.5 size-2.5 border-r border-b border-ink/25" />

                    {/* Vệt ánh sáng phản chiếu động theo góc xoay 3D */}
                    <div
                      aria-hidden
                      className="pointer-events-none absolute inset-0 opacity-40"
                      style={{
                        background: `linear-gradient(115deg, transparent ${sheenX - 28}%, rgb(255 255 255 / 0.7) ${sheenX}%, transparent ${sheenX + 28}%)`,
                      }}
                    />

                    <p className="mb-3.5 text-[13px] leading-relaxed text-muted">{g.description}</p>

                    <ul className="divide-y divide-line border-t border-line">
                      {g.skills.map((s) => (
                        <li key={s.id} className="py-2.5 first:pt-3 last:pb-0.5">
                          <div className="flex items-start gap-2.5">
                            <span
                              className={cn(
                                "mt-[6px] size-1.5 shrink-0 rotate-45 transition-colors",
                                isFront ? "bg-highlight" : "bg-ink/30",
                              )}
                              aria-hidden
                            />
                            <div className="min-w-0">
                              <span className="block text-[14px] leading-snug font-semibold text-ink">
                                {s.name}
                              </span>
                              {s.detail ? (
                                <span className="mt-0.5 block text-[12.5px] leading-relaxed text-muted">
                                  {s.detail}
                                </span>
                              ) : null}
                            </div>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      </div>

      {/* Thanh điều khiển dưới vòng 3D */}
      <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => stepBy(-1)}
          aria-label="Nhóm kỹ năng trước"
          className="grid size-10 place-items-center rounded-full border border-line bg-surface text-ink transition hover:border-ink hover:bg-ink hover:text-white"
        >
          <ChevronLeft className="size-4" aria-hidden />
        </button>

        <div className="flex flex-wrap items-center justify-center gap-1.5 rounded-full border border-steel-line bg-steel p-1.5 shadow-[inset_0_1px_2px_rgb(10_10_10/0.1)]">
          {groups.map((g, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={g.id}
                type="button"
                onClick={() => focusIndex(idx)}
                aria-pressed={active}
                className={cn(
                  "flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-[11px] font-medium tracking-[0.06em] uppercase transition-all",
                  active
                    ? "bg-surface text-ink shadow-sm"
                    : "text-ink/60 hover:text-ink",
                )}
              >
                <span
                  aria-hidden
                  className={cn(
                    "size-1.5 rounded-full transition-colors",
                    active ? "bg-highlight" : "bg-ink/20",
                  )}
                />
                <span className="hidden sm:inline">{g.name}</span>
                <span className="sm:hidden">{String(idx + 1).padStart(2, "0")}</span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => stepBy(1)}
          aria-label="Nhóm kỹ năng tiếp theo"
          className="grid size-10 place-items-center rounded-full border border-line bg-surface text-ink transition hover:border-ink hover:bg-ink hover:text-white"
        >
          <ChevronRight className="size-4" aria-hidden />
        </button>

        <button
          type="button"
          onClick={() => setAutoPlay((v) => !v)}
          aria-label={autoPlay ? "Tạm dừng xoay" : "Tiếp tục tự xoay"}
          className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3.5 py-2 font-mono text-[11px] font-medium text-muted transition hover:border-ink hover:text-ink"
        >
          {autoPlay ? <Pause className="size-3.5" aria-hidden /> : <Play className="size-3.5" aria-hidden />}
          {autoPlay ? "Đang xoay" : "Tạm dừng"}
        </button>
      </div>
    </div>
  );
}
