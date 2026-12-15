"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Cánh tay robot công nghiệp (CAD thật) kẹp quả cầu kính chứa linh kiện rời.
 * Three.js chỉ tải sau khi trang hiển thị, nên chữ và nút của Hero không phải chờ.
 */
export function HeroRobot() {
  const ref = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const container = ref.current;
    if (!container) return;
    const abort = new AbortController();
    let dispose: (() => void) | undefined;

    (async () => {
      try {
        const { createHeroScene } = await import("./scene");
        if (abort.signal.aborted) return;
        const scene = await createHeroScene(
          container,
          {
            reducedMotion: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
            onReady: () => setReady(true),
          },
          abort.signal,
        );
        if (abort.signal.aborted) scene.dispose();
        else dispose = scene.dispose;
      } catch (error) {
        // Không có WebGL hoặc lỗi mạng: Hero vẫn đầy đủ nội dung, chỉ thiếu khối 3D.
        if (!abort.signal.aborted) console.warn("Không tải được mô hình 3D", error);
      }
    })();

    return () => {
      abort.abort();
      dispose?.();
    };
  }, []);

  return (
    <div
      ref={ref}
      role="img"
      aria-label="Cánh tay robot công nghiệp màu bạc kẹp một quả cầu kính, bên trong là nhiều vi xử lý, bo mạch và linh kiện điện tử rời"
      className={`absolute inset-0 touch-pan-y transition-opacity duration-700 select-none ${ready ? "opacity-100" : "opacity-0"}`}
    />
  );
}
