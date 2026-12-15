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

/** Mỗi nhóm kỹ năng một màu, lặp lại nếu có nhiều hơn 4 nhóm (định nghĩa trong globals.css). */
const HUES = ["hue-orange", "hue-teal", "hue-blue", "hue-yellow"];

/** Chuẩn hoá góc về [-180, 180] để tính chiều sâu 3D của từng màn hình. */
function normalizeDeg(deg: number) {
  let a = (((deg + 180) % 360) + 360) % 360 - 180;
  if (a === -180) a = 180;
  return a;
}

/**
 * Vòng tròn 3D các màn hình kỹ năng xoay vòng quanh (3D Cylindrical Hardware Screens).
 * - Mặt trước hiển thị sắc nét (backfaceVisibility: hidden), mặt lưng cùng màu nhóm, có logo QT.
 * - Không đặt opacity/filter lên phần tử preserve-3d: trình duyệt sẽ ép phẳng và mặt lưng hiện chữ ngược.
 * - Kéo ngang tự do có quán tính, bấm màn hình hai bên để kéo ra chính diện, tự dừng khi rê chuột.
 */
export function SkillsCarousel3D({ groups }: { groups: SkillGroupWithSkills[] }) {
  const count = groups.length;
  const stepDeg = count > 0 ? 360 / count : 90;

  const [angle, setAngle] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [dragging, setDragging] = useState(false);
  const [radius, setRadius] = useState(400);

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
  const narrowRef = useRef(false);
  const dwellRef = useRef(0);

  useEffect(() => {
    autoPlayRef.current = autoPlay;
  }, [autoPlay]);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const updateRadius = () => {
      const w = el.clientWidth;
      narrowRef.current = w < 540;
      if (w < 540) setRadius(230);
      else if (w < 860) setRadius(320);
      else setRadius(420);
    };
    updateRadius();
    const ro = new ResizeObserver(updateRadius);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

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
        // Đang kéo tay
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
      } else if (narrowRef.current) {
        // Màn hình hẹp: luôn dừng ở chính diện để đọc được, vài giây mới sang thẻ kế tiếp
        const facing = Math.round(angleRef.current / stepDeg) * stepDeg;
        if (Math.abs(facing - angleRef.current) > 0.1) {
          targetRef.current = facing;
          dwellRef.current = 0;
        } else if (autoPlayRef.current && !reduced) {
          dwellRef.current += dt;
          if (dwellRef.current > 5) {
            targetRef.current = facing - stepDeg;
            dwellRef.current = 0;
          }
        }
      } else if (autoPlayRef.current && !reduced && !hoveredRef.current) {
        angleRef.current -= dt * 11;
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
  }, [stepDeg]);

  const activeIndex = count > 0 ? ((Math.round(-angle / stepDeg) % count) + count) % count : 0;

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
      {/* Sân khấu 3D cao thoáng để không cắt đáy màn hình */}
      <div
        ref={stageRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        className={cn(
          "relative mx-auto h-[570px] touch-pan-y overflow-x-clip select-none max-sm:-mx-5 md:h-[540px]",
          dragging ? "cursor-grabbing" : "cursor-grab",
        )}
        style={{ perspective: "1500px", perspectiveOrigin: "50% 42%" }}
      >
        {/* Bóng đổ trung tâm mềm dưới vòng trụ */}
        <div
          aria-hidden
          className="pointer-events-none absolute bottom-4 left-1/2 h-16 w-[76%] max-w-[720px] -translate-x-1/2 rounded-full bg-ink/[0.1] blur-2xl"
        />

        {/* Trục xoay 3D chứa các màn hình */}
        <div
          className="relative size-full"
          style={{
            transformStyle: "preserve-3d",
            transform: `translateZ(-${radius}px) rotateX(-6deg)`,
          }}
        >
          {/* Mặt sàn chia độ, xoay cùng các thẻ */}
          <div
            aria-hidden
            className="pointer-events-none absolute top-[43%] left-1/2"
            style={{
              width: `${radius * 2.15}px`,
              height: `${radius * 2.15}px`,
              transform: `translate(-50%, -50%) translateY(${radius < 300 ? 262 : 232}px) rotateX(90deg) rotateZ(${-angle}deg)`,
            }}
          >
            <svg viewBox="0 0 400 400" className="size-full overflow-visible" fill="none">
              <circle cx="200" cy="200" r="192" className="stroke-ink/15" strokeWidth="1" strokeDasharray="3 6" />
              <circle cx="200" cy="200" r="168" className="stroke-line" strokeWidth="1.4" />
              <circle cx="200" cy="200" r="112" className="stroke-ink/[0.07]" strokeWidth="1" />
              {Array.from({ length: 24 }).map((_, i) => {
                const rad = (i / 24) * Math.PI * 2;
                return (
                  <line
                    key={i}
                    x1={(200 + Math.cos(rad) * 163).toFixed(2)}
                    y1={(200 + Math.sin(rad) * 163).toFixed(2)}
                    x2={(200 + Math.cos(rad) * 172).toFixed(2)}
                    y2={(200 + Math.sin(rad) * 172).toFixed(2)}
                    className="stroke-ink/20"
                    strokeWidth={1}
                  />
                );
              })}
              {/* Vạch màu nằm ngay trước chân thẻ cùng màu */}
              {groups.map((g, idx) => (
                <path
                  key={g.id}
                  d="M170 389.7A192 192 0 0 0 230 389.7"
                  transform={`rotate(${-idx * stepDeg} 200 200)`}
                  className={cn(HUES[idx % HUES.length], "stroke-(--hue)")}
                  strokeWidth={5}
                  strokeLinecap="round"
                />
              ))}
            </svg>
          </div>
          {groups.map((g, idx) => {
            const Icon = ICONS[g.icon ?? ""] ?? Code;
            const itemDeg = normalizeDeg(idx * stepDeg + angle);
            const rad = (itemDeg * Math.PI) / 180;
            const frontness = (Math.cos(rad) + 1) / 2;
            const isFront = idx === activeIndex;
            const hue = HUES[idx % HUES.length];
            // Thẻ càng xa càng nhạt về màu nền
            const veil = Number(((1 - frontness) * 0.4).toFixed(3));
            const scale = 0.84 + frontness * 0.16;
            const sheenX = Math.round(50 + Math.sin(rad) * 45);

            return (
              <div
                key={g.id}
                onClick={() => {
                  if (!dragMovedRef.current && !isFront) focusIndex(idx);
                }}
                style={{
                  transformStyle: "preserve-3d",
                  transform: `translate(-50%, -50%) rotateY(${itemDeg}deg) translateZ(${radius}px) scale(${scale.toFixed(3)})`,
                  zIndex: Math.round(frontness * 100),
                }}
                className={cn(
                  hue,
                  "absolute top-[43%] left-1/2 w-[316px] sm:w-[420px] md:w-[500px]",
                  !isFront && "cursor-pointer",
                )}
              >
                {/* Mặt lưng cùng màu nhóm, có logo QT (hiện ra khi màn hình quay lưng, không bị lật ngược chữ) */}
                <div
                  aria-hidden
                  style={{
                    transform: "rotateY(180deg) translateZ(16px)",
                    backfaceVisibility: "hidden",
                  }}
                  className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center overflow-hidden rounded-[22px] bg-(--hue) text-ink"
                >
                  <svg viewBox="0 0 64 64" className="size-16" fill="none">
                    <circle cx="23.5" cy="31.5" r="11.5" className="stroke-ink" strokeWidth="4.5" />
                    <path d="M27.5 36.5L35 44" className="stroke-white" strokeWidth="4.5" strokeLinecap="round" />
                    <path d="M36 20H52.5M44.25 20V44" className="stroke-ink" strokeWidth="4.5" strokeLinecap="round" />
                  </svg>
                  <span className="mt-3 font-display text-xl font-semibold tracking-[-0.02em]">{g.name}</span>
                  <span className="absolute inset-0 bg-bg" style={{ opacity: veil }} />
                </div>

                {/* Khung thân máy giữa tạo chiều dày 3D thật */}
                <div
                  aria-hidden
                  style={{ transform: "translateZ(-12px)" }}
                  className="pointer-events-none absolute inset-0 rounded-[23px] bg-(--hue-deep)"
                />
                <div
                  aria-hidden
                  style={{ transform: "translateZ(-6px)" }}
                  className="pointer-events-none absolute inset-[1px] rounded-[22px] bg-(--hue-deep)"
                />

                {/* Mặt màn hình chính (backfaceVisibility: hidden để không bao giờ bị nhìn ngược chữ) */}
                <article
                  style={{ backfaceVisibility: "hidden" }}
                  className={cn(
                    "relative overflow-hidden rounded-[22px] border-2 border-(--hue) bg-(--hue-soft)",
                    isFront
                      ? "shadow-lift" : "shadow-soft",
                  )}
                >
                  {/* Thanh tiêu đề: mảng màu của nhóm */}
                  <header className="relative flex items-center justify-between gap-3 bg-(--hue) px-5 py-4 text-ink">
                    <div className="flex min-w-0 items-center gap-3">
                      <span
                        className="grid size-11 shrink-0 place-items-center rounded-xl bg-surface text-(--hue-deep)"
                      >
                        <Icon className="size-5" strokeWidth={1.9} aria-hidden />
                      </span>
                      <div className="min-w-0">
                        <p className="font-mono text-[10.5px] tracking-[0.16em] text-ink/75 uppercase">
                          MOD_{String(idx + 1).padStart(2, "0")} {"//"} {String(count).padStart(2, "0")}
                        </p>
                        <h3 className="truncate font-display text-2xl leading-tight font-semibold tracking-[-0.02em]">
                          {g.name}
                        </h3>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      <span className="hidden rounded-full bg-ink px-2.5 py-1 font-mono text-[10px] text-white sm:inline">
                        {g.skills.length} kỹ năng
                      </span>
                    </div>
                  </header>

                  {/* Nội dung kỹ năng trên mặt màn hình */}
                  <div className="relative px-5 py-4">

                    {/* Vệt ánh sáng phản chiếu động theo góc xoay 3D */}
                    <div
                      aria-hidden
                      className="pointer-events-none absolute inset-0 opacity-45"
                      style={{
                        background: `linear-gradient(115deg, transparent ${sheenX - 28}%, rgb(255 255 255 / 0.75) ${sheenX}%, transparent ${sheenX + 28}%)`,
                      }}
                    />

                    <p className="relative mb-3 text-[14px] leading-snug font-medium text-(--hue-deep)">{g.description}</p>

                    <ul className="relative divide-y divide-(--hue)/25 border-t border-(--hue)/25">
                      {g.skills.map((s) => (
                        <li key={s.id} className="py-2 first:pt-2.5 last:pb-0.5">
                          <div className="flex items-start gap-2.5">
                            <span
                              className="mt-[6px] size-2 shrink-0 rotate-45 bg-(--hue)"
                              aria-hidden
                            />
                            <div className="min-w-0">
                              <span className="block text-[15px] leading-snug font-semibold text-ink">
                                {s.name}
                              </span>
                              {s.detail ? (
                                <span className="mt-0.5 block text-[13px] leading-snug text-muted">
                                  {s.detail}
                                </span>
                              ) : null}
                            </div>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div aria-hidden className="pointer-events-none absolute inset-0 bg-bg" style={{ opacity: veil }} />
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
          className="grid size-10 place-items-center rounded-full border border-line bg-surface text-ink shadow-sm transition hover:border-ink hover:bg-ink hover:text-white"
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
                  HUES[idx % HUES.length],
                  active ? "bg-(--hue) text-ink shadow-sm" : "text-ink/70 hover:text-ink",
                )}
              >
                <span
                  aria-hidden
                  className={cn(
                    "size-1.5 rounded-full transition-colors",
                    active ? "bg-ink" : "bg-(--hue)",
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
          className="grid size-10 place-items-center rounded-full border border-line bg-surface text-ink shadow-sm transition hover:border-ink hover:bg-ink hover:text-white"
        >
          <ChevronRight className="size-4" aria-hidden />
        </button>

        <button
          type="button"
          onClick={() => setAutoPlay((v) => !v)}
          aria-label={autoPlay ? "Tạm dừng xoay" : "Tiếp tục tự xoay"}
          className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3.5 py-2 font-mono text-[11px] font-medium text-muted shadow-sm transition hover:border-ink hover:text-ink"
        >
          {autoPlay ? <Pause className="size-3.5" aria-hidden /> : <Play className="size-3.5" aria-hidden />}
          {autoPlay ? "Đang xoay" : "Tạm dừng"}
        </button>
      </div>
    </div>
  );
}
