"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, ExternalLink, Pause, Play } from "lucide-react";
import { cn } from "@/lib/utils";

export type RingProject = {
  id: string;
  slug: string;
  title: string;
  summary: string;
  category: string;
  cover_url: string | null;
  demo_url: string | null;
  metric?: { value: string; label: string };
};

function normalizeDeg(deg: number) {
  let a = (((deg + 180) % 360) + 360) % 360 - 180;
  if (a === -180) a = 180;
  return a;
}

function displayHost(url: string) {
  try {
    return new URL(url).host;
  } catch {
    return url;
  }
}

/**
 * Vòng nhẫn 3D xoay tròn các dự án (kiểu Circular Carousel trên nền tối):
 * - Các thẻ ảnh dự án xếp thành vòng trụ 3D có chiều sâu mờ dần ở phía sau.
 * - Kéo ngang tự do có quán tính, bấm thẻ hai bên để xoay ra chính diện, bấm thẻ chính diện để xem chi tiết.
 */
export function ProjectCircularRing({ projects }: { projects: RingProject[] }) {
  const count = projects.length;
  const stepDeg = count > 0 ? 360 / count : 60;

  const [angle, setAngle] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [dragging, setDragging] = useState(false);
  const [radius, setRadius] = useState(370);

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

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const updateRadius = () => {
      const w = el.clientWidth;
      if (w < 520) setRadius(210);
      else if (w < 860) setRadius(300);
      else setRadius(count <= 3 ? 280 : 375);
    };
    updateRadius();
    const ro = new ResizeObserver(updateRadius);
    ro.observe(el);
    return () => ro.disconnect();
  }, [count]);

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
      } else if (autoPlayRef.current && !reduced && !hoveredRef.current) {
        angleRef.current -= dt * 13;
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

  if (count === 0) return null;

  const activeIndex = ((Math.round(-angle / stepDeg) % count) + count) % count;
  const activeProject = projects[activeIndex] ?? projects[0];

  const focusIndex = (index: number) => {
    const desired = -index * stepDeg;
    const current = angleRef.current;
    const delta = normalizeDeg(desired - current);
    velocityRef.current = 0;
    targetRef.current = current + delta;
  };

  const stepBy = (dir: 1 | -1) => {
    focusIndex((activeIndex + dir + count) % count);
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("a, button")) return;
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
    const deltaDeg = dx * 0.3;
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

  return (
    <div
      data-surface="dark"
      onMouseEnter={() => {
        hoveredRef.current = true;
      }}
      onMouseLeave={() => {
        hoveredRef.current = false;
      }}
      className="relative overflow-hidden rounded-[30px] border border-white/10 bg-screen text-white shadow-[0_32px_70px_-24px_rgb(10_10_10/0.55)]"
    >
      {/* Hiệu ứng ánh sáng dịu trung tâm sân khấu */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/2 left-1/2 h-80 w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-highlight/[0.08] blur-3xl"
      />

      {/* Sân khấu vòng nhẫn 3D */}
      <div
        ref={stageRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        className={cn(
          "relative mx-auto h-[400px] w-full overflow-hidden select-none sm:h-[440px] md:h-[470px]",
          dragging ? "cursor-grabbing" : "cursor-grab",
        )}
        style={{ perspective: "1350px", perspectiveOrigin: "50% 46%" }}
      >
        <div
          className="relative size-full"
          style={{
            transformStyle: "preserve-3d",
            transform: `translateZ(-${Math.round(radius * 0.38)}px) rotateX(-5deg)`,
          }}
        >
          {projects.map((p, idx) => {
            const itemDeg = normalizeDeg(idx * stepDeg + angle);
            const rad = (itemDeg * Math.PI) / 180;
            const frontness = (Math.cos(rad) + 1) / 2;
            const isFront = idx === activeIndex;
            const opacity = 0.22 + frontness * 0.78;
            const brightness = 0.42 + frontness * 0.58;
            const scale = 0.84 + frontness * 0.16;

            return (
              <div
                key={p.id}
                onClick={() => {
                  if (!dragMovedRef.current && !isFront) focusIndex(idx);
                }}
                style={{
                  transform: `translate(-50%, -50%) rotateY(${itemDeg}deg) translateZ(${radius}px) scale(${scale.toFixed(3)})`,
                  opacity: Number(opacity.toFixed(3)),
                  filter: `brightness(${brightness.toFixed(2)})`,
                  zIndex: Math.round(frontness * 100),
                }}
                className={cn(
                  "absolute top-[48%] left-1/2 h-[270px] w-[240px] overflow-hidden rounded-[22px] border bg-screen transition-[border-color,box-shadow] duration-300 sm:h-[310px] sm:w-[290px] md:h-[330px] md:w-[320px]",
                  isFront
                    ? "border-highlight/80 shadow-[0_28px_60px_-16px_rgba(0,0,0,0.85)]"
                    : "cursor-pointer border-white/15 shadow-[0_20px_40px_-16px_rgba(0,0,0,0.7)]",
                )}
              >
                {/* Ảnh bìa dự án hoặc preview iframe */}
                {p.cover_url ? (
                  <Image
                    src={p.cover_url}
                    alt={p.title}
                    fill
                    draggable={false}
                    sizes="320px"
                    className="object-cover"
                  />
                ) : p.demo_url ? (
                  <div className="relative size-full bg-surface">
                    <iframe
                      src={p.demo_url}
                      title={`Bản xem trước ${p.title}`}
                      loading="lazy"
                      tabIndex={-1}
                      className="pointer-events-none absolute top-0 left-0 h-[286%] w-[286%] origin-top-left scale-[0.35] border-0"
                    />
                    <span className="absolute top-3 left-3 rounded-full bg-screen/80 px-2.5 py-1 font-mono text-[10px] text-white backdrop-blur-sm">
                      ● {displayHost(p.demo_url)}
                    </span>
                  </div>
                ) : (
                  <div className="grid size-full place-items-center bg-screen font-mono text-xs text-white/50">
                    {p.title}
                  </div>
                )}

                {/* Lớp phủ đáy hiện mã + tên dự án */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/55 to-transparent p-4 pt-12">
                  <div className="flex items-center justify-between gap-2 font-mono text-[10px] text-white/65">
                    <span className="text-highlight">PRJ_{String(idx + 1).padStart(2, "0")}</span>
                    <span className="truncate uppercase">{p.category}</span>
                  </div>
                  <h3 className="mt-1 truncate font-display text-lg font-semibold text-white">{p.title}</h3>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Thanh thông tin dự án chính diện + điều khiển vòng xoay */}
      <div className="relative z-10 flex flex-col gap-4 border-t border-white/10 bg-white/[0.03] px-5 py-4 backdrop-blur-md md:flex-row md:items-center md:justify-between md:px-8">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 font-mono text-[11px] text-white/55">
            <span className="text-highlight">
              {String(activeIndex + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
            </span>
            <span>·</span>
            <span className="truncate uppercase">{activeProject.category}</span>
          </div>
          <p className="mt-0.5 truncate font-display text-lg font-semibold text-white">
            {activeProject.title}
            {activeProject.metric ? (
              <span className="ml-2.5 font-mono text-xs font-normal text-white/60">
                ({activeProject.metric.value} {activeProject.metric.label})
              </span>
            ) : null}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            href={`/projects/${activeProject.slug}`}
            className="inline-flex items-center gap-1.5 rounded-full bg-highlight px-4 py-2 text-xs font-semibold text-on-highlight transition hover:brightness-110"
          >
            Xem chi tiết <ArrowUpRight className="size-3.5" aria-hidden />
          </Link>
          {activeProject.demo_url ? (
            <a
              href={activeProject.demo_url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-3.5 py-2 font-mono text-xs text-white/85 transition hover:border-white/50 hover:text-white"
            >
              Mở web <ExternalLink className="size-3" aria-hidden />
            </a>
          ) : null}

          <div className="ml-1 flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => stepBy(-1)}
              aria-label="Dự án trước"
              className="grid size-9 place-items-center rounded-full border border-white/15 bg-white/5 text-white transition hover:border-highlight hover:bg-highlight"
            >
              <ChevronLeft className="size-4" aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => stepBy(1)}
              aria-label="Dự án tiếp theo"
              className="grid size-9 place-items-center rounded-full border border-white/15 bg-white/5 text-white transition hover:border-highlight hover:bg-highlight"
            >
              <ChevronRight className="size-4" aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => setAutoPlay((v) => !v)}
              aria-label={autoPlay ? "Tạm dừng xoay" : "Tiếp tục xoay"}
              className="grid size-9 place-items-center rounded-full border border-white/15 bg-white/5 text-white/80 transition hover:border-white/40 hover:text-white"
            >
              {autoPlay ? <Pause className="size-3.5" aria-hidden /> : <Play className="size-3.5" aria-hidden />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
