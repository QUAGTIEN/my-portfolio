"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

/**
 * Hiển thị ảnh thật NVIDIA Jetson Nano tách nền với hiệu ứng 3D Parallax đa lớp:
 * - Lớp nền (translateZ âm): bóng đổ 3D + vòng tọa độ kỹ thuật chuyển động ngược chiều tạo chiều sâu.
 * - Lớp chính (translateZ 0): ảnh thật Jetson Nano nghiêng 3D mượt theo con trỏ chuột.
 * - Lớp nổi (translateZ dương): các thẻ HUD thông số phần cứng nổi phía trước bo mạch.
 * Tôn trọng prefers-reduced-motion và tự dừng RAF khi cuộn khỏi màn hình.
 */
export function Jetson3DShowcase() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const shadowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const stage = stageRef.current;
    const shadow = shadowRef.current;
    if (!wrap || !stage) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    let targetRx = 6;
    let targetRy = -8;
    let currRx = 6;
    let currRy = -8;
    let visible = true;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      targetRy = nx * 16 - 4;
      targetRx = -ny * 12 + 4;
    };

    const onLeave = () => {
      targetRx = 6;
      targetRy = -8;
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { threshold: 0.05 },
    );
    io.observe(wrap);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);

    let raf = 0;
    const start = performance.now();

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      if (!visible) return;

      const t = (now - start) / 1000;
      const floatY = Math.sin(t * 1.5) * 7;

      currRx += (targetRx - currRx) * 0.075;
      currRy += (targetRy - currRy) * 0.075;

      stage.style.transform = `translate3d(0, ${floatY.toFixed(2)}px, 0) rotateX(${currRx.toFixed(2)}deg) rotateY(${currRy.toFixed(2)}deg)`;

      if (shadow) {
        const sx = (-currRy * 1.6).toFixed(1);
        const sy = (currRx * 1.2 + 24).toFixed(1);
        const sc = (1 - Math.sin(t * 1.5) * 0.04).toFixed(3);
        shadow.style.transform = `translate3d(${sx}px, ${sy}px, -50px) scale(${sc})`;
      }
    };

    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      className="relative mx-auto flex h-[340px] w-full max-w-[540px] items-center justify-center select-none sm:h-[420px] lg:h-[490px]"
      style={{ perspective: "1100px" }}
    >
      <div
        ref={stageRef}
        className="relative flex size-full items-center justify-center will-change-transform"
        style={{ transformStyle: "preserve-3d", transform: "rotateX(6deg) rotateY(-8deg)" }}
      >
        {/* Lớp nền Z âm: vòng tọa độ kỹ thuật & bóng đổ mềm di chuyển tạo chiều sâu */}
        <div
          ref={shadowRef}
          aria-hidden
          className="pointer-events-none absolute inset-x-8 bottom-8 h-24 rounded-full bg-black/70 blur-2xl"
          style={{ transform: "translate3d(12px, 24px, -50px)" }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute h-[290px] w-[290px] rounded-full border border-white/10 sm:h-[360px] sm:w-[360px]"
          style={{ transform: "translateZ(-36px) rotateX(68deg)" }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute h-[220px] w-[220px] rounded-full border border-dashed border-highlight/35 sm:h-[280px] sm:w-[280px]"
          style={{ transform: "translateZ(-28px) rotateX(68deg)" }}
        />

        {/* Lớp chính: ảnh thật NVIDIA Jetson Nano tách nền sắc nét */}
        <div
          className="relative w-[86%] max-w-[460px]"
          style={{ transform: "translateZ(10px)" }}
        >
          <Image
            src="/images/jetson-nano.webp"
            alt="NVIDIA Jetson Orin Nano Developer Kit"
            width={534}
            height={431}
            priority
            sizes="(min-width: 1024px) 460px, 86vw"
            className="h-auto w-full drop-shadow-[0_28px_36px_rgba(0,0,0,0.68)]"
          />
        </div>

        {/* Lớp nổi Z dương 1: thẻ HUD góc trên phải */}
        <div
          className="pointer-events-none absolute top-4 right-0 hidden rounded-2xl border border-white/15 bg-screen/80 px-3.5 py-2 font-mono text-[10.5px] shadow-xl backdrop-blur-md sm:block"
          style={{ transform: "translateZ(56px)" }}
        >
          <span className="block text-white/50">EDGE AI · HARDWARE</span>
          <span className="mt-0.5 flex items-center gap-1.5 font-semibold text-white">
            JETSON NANO <span className="size-1.5 rounded-full bg-online" /> <span className="text-online">ONLINE</span>
          </span>
        </div>

        {/* Lớp nổi Z dương 2: thẻ HUD góc dưới trái */}
        <div
          className="pointer-events-none absolute bottom-6 left-0 hidden rounded-2xl border border-highlight/40 bg-screen/80 px-3.5 py-2 font-mono text-[10.5px] shadow-xl backdrop-blur-md sm:block"
          style={{ transform: "translateZ(48px)" }}
        >
          <span className="flex items-center gap-1.5 text-highlight">
            <span className="size-1.5 rounded-full bg-highlight" /> CUDA · TENSORRT
          </span>
          <span className="mt-0.5 block text-white/80">Realtime Computer Vision</span>
        </div>
      </div>

      {/* Nhãn gợi ý nhỏ góc dưới phải */}
      <div className="pointer-events-none absolute right-1 bottom-1 flex items-center gap-2 rounded-full border border-white/15 bg-screen/75 px-3 py-1 font-mono text-[11px] text-white/75 backdrop-blur-md">
        <span className="size-1.5 rounded-full bg-highlight" aria-hidden />
        Jetson Nano · Rê chuột nghiêng 3D
      </div>
    </div>
  );
}
