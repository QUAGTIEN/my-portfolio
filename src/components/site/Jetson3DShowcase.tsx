"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Hiển thị ảnh thật NVIDIA Jetson Nano tách nền với tương tác 3D trực tiếp:
 * - Cầm chuột kéo để xoay/nghiêng tự do (±40° X/Y + xoay nhẹ Z), có quán tính đàn hồi mượt.
 * - Rê chuột qua tự nghiêng 3D + vòng tọa độ & bóng đổ di chuyển ngược chiều tạo chiều sâu.
 */
export function Jetson3DShowcase() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const shadowRef = useRef<HTMLDivElement>(null);
  const [dragging, setDragging] = useState(false);

  const draggingRef = useRef(false);
  const lastPosRef = useRef({ x: 0, y: 0 });
  const dragOffsetRef = useRef({ rx: 0, ry: 0, rz: 0 });
  const hoverTargetRef = useRef({ rx: 6, ry: -8 });

  useEffect(() => {
    const wrap = wrapRef.current;
    const stage = stageRef.current;
    const shadow = shadowRef.current;
    if (!wrap || !stage) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let currRx = 6;
    let currRy = -8;
    let currRz = 0;
    let visible = true;

    const onWindowMove = (e: PointerEvent) => {
      if (draggingRef.current) {
        const dx = e.clientX - lastPosRef.current.x;
        const dy = e.clientY - lastPosRef.current.y;
        lastPosRef.current = { x: e.clientX, y: e.clientY };

        dragOffsetRef.current.ry = Math.max(-42, Math.min(42, dragOffsetRef.current.ry + dx * 0.35));
        dragOffsetRef.current.rx = Math.max(-34, Math.min(34, dragOffsetRef.current.rx - dy * 0.32));
        dragOffsetRef.current.rz = Math.max(-14, Math.min(14, dragOffsetRef.current.rz + dx * 0.06));
        return;
      }

      if (e.pointerType !== "mouse") return;
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      hoverTargetRef.current = { rx: -ny * 12 + 4, ry: nx * 16 - 4 };
    };

    const onWindowUp = () => {
      if (!draggingRef.current) return;
      draggingRef.current = false;
      setDragging(false);
    };

    const onLeave = () => {
      if (!draggingRef.current) {
        hoverTargetRef.current = { rx: 6, ry: -8 };
      }
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { threshold: 0.05 },
    );
    io.observe(wrap);

    window.addEventListener("pointermove", onWindowMove, { passive: true });
    window.addEventListener("pointerup", onWindowUp);
    window.addEventListener("pointercancel", onWindowUp);
    document.addEventListener("pointerleave", onLeave);

    let raf = 0;
    const start = performance.now();

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      if (!visible) return;

      const t = (now - start) / 1000;
      const floatY = reduced || draggingRef.current ? 0 : Math.sin(t * 1.6) * 7;

      // Khi thả chuột: tự đàn hồi mượt về góc cân bằng tự nhiên
      if (!draggingRef.current) {
        dragOffsetRef.current.rx *= 0.94;
        dragOffsetRef.current.ry *= 0.94;
        dragOffsetRef.current.rz *= 0.92;
      }

      const targetRx = (reduced ? 6 : hoverTargetRef.current.rx) + dragOffsetRef.current.rx;
      const targetRy = (reduced ? -8 : hoverTargetRef.current.ry) + dragOffsetRef.current.ry;
      const targetRz = dragOffsetRef.current.rz;

      const ease = draggingRef.current ? 0.24 : 0.085;
      currRx += (targetRx - currRx) * ease;
      currRy += (targetRy - currRy) * ease;
      currRz += (targetRz - currRz) * ease;

      stage.style.transform = `translate3d(0, ${floatY.toFixed(2)}px, 0) rotateX(${currRx.toFixed(2)}deg) rotateY(${currRy.toFixed(2)}deg) rotateZ(${currRz.toFixed(2)}deg)`;

      if (shadow) {
        const sx = (-currRy * 1.4).toFixed(1);
        const sy = (currRx * 1.1 + 26).toFixed(1);
        const sc = (1 - Math.sin(t * 1.6) * 0.035).toFixed(3);
        shadow.style.transform = `translate3d(${sx}px, ${sy}px, -54px) scale(${sc})`;
      }
    };

    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("pointermove", onWindowMove);
      window.removeEventListener("pointerup", onWindowUp);
      window.removeEventListener("pointercancel", onWindowUp);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    setDragging(true);
    lastPosRef.current = { x: e.clientX, y: e.clientY };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  return (
    <div
      ref={wrapRef}
      onPointerDown={onPointerDown}
      role="img"
      aria-label="Mô hình 3D tương tác NVIDIA Jetson Nano — kéo chuột để xoay nghiêng"
      className={cn(
        "relative mx-auto flex h-[340px] w-full max-w-[540px] touch-none items-center justify-center select-none sm:h-[420px] lg:h-[490px]",
        dragging ? "cursor-grabbing" : "cursor-grab",
      )}
      style={{ perspective: "1050px" }}
    >
      <div
        ref={stageRef}
        className="relative flex size-full items-center justify-center will-change-transform"
        style={{ transformStyle: "preserve-3d", transform: "rotateX(6deg) rotateY(-8deg)" }}
      >
        {/* Lớp nền Z âm: bóng đổ & vòng tọa độ 3D */}
        <div
          ref={shadowRef}
          aria-hidden
          className="pointer-events-none absolute inset-x-8 bottom-8 h-24 rounded-full bg-black/75 blur-2xl"
          style={{ transform: "translate3d(12px, 26px, -54px)" }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute h-[290px] w-[290px] rounded-full border border-white/10 sm:h-[360px] sm:w-[360px]"
          style={{ transform: "translateZ(-38px) rotateX(68deg)" }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute h-[220px] w-[220px] rounded-full border border-dashed border-highlight/35 sm:h-[280px] sm:w-[280px]"
          style={{ transform: "translateZ(-28px) rotateX(68deg)" }}
        />

        {/* Lớp chính: ảnh thật NVIDIA Jetson Nano tách nền */}
        <div
          className="pointer-events-none relative w-[88%] max-w-[470px]"
          style={{ transform: "translateZ(18px)" }}
        >
          <Image
            src="/images/jetson-nano.webp"
            alt="NVIDIA Jetson Nano Developer Kit"
            width={530}
            height={426}
            priority
            draggable={false}
            sizes="(min-width: 1024px) 470px, 88vw"
            className="h-auto w-full drop-shadow-[0_32px_40px_rgba(0,0,0,0.72)]"
          />
        </div>
      </div>
    </div>
  );
}
