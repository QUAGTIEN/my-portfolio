"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { cn } from "@/lib/utils";

/** Thư viện ảnh tương tác cho trang chi tiết dự án (chọn ảnh + phóng to lightbox). */
export function ProjectGallery({ images, title }: { images: string[]; title: string }) {
  const [active, setActive] = useState(0);
  const [lightbox, setLightbox] = useState(false);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(false);
      if (e.key === "ArrowRight") setActive((i) => (i + 1) % images.length);
      if (e.key === "ArrowLeft") setActive((i) => (i - 1 + images.length) % images.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox, images.length]);

  if (images.length === 0) return null;

  return (
    <section className="mt-8" aria-label="Hình ảnh thực tế dự án">
      <div className="mb-3 flex items-center justify-between gap-3">
        <p className="flex items-center gap-2.5 font-mono text-[12px] font-medium tracking-[0.16em] text-accent uppercase">
          <span className="size-2 bg-highlight" aria-hidden />
          Hình ảnh thực tế ({images.length})
        </p>
        <button
          type="button"
          onClick={() => setLightbox(true)}
          className="inline-flex items-center gap-1.5 font-mono text-xs text-muted transition hover:text-ink"
        >
          <Expand className="size-3.5" aria-hidden /> Phóng to
        </button>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {images.map((src, i) => (
          <button
            key={src}
            type="button"
            onClick={() => {
              setActive(i);
              setLightbox(true);
            }}
            className={cn(
              "group relative aspect-[16/10] overflow-hidden rounded-2xl border bg-tint text-left transition duration-300 hover:-translate-y-0.5 hover:shadow-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-highlight",
              active === i ? "border-highlight" : "border-line",
            )}
          >
            <Image
              src={src}
              alt={`${title} — hình ${i + 1}`}
              fill
              sizes="(min-width: 1024px) 280px, (min-width: 640px) 48vw, 100vw"
              className="object-cover transition duration-500 group-hover:scale-[1.03]"
            />
            <span className="absolute right-2 bottom-2 rounded-md bg-ink/75 px-2 py-0.5 font-mono text-[10.5px] text-white opacity-0 transition group-hover:opacity-100">
              {String(i + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
            </span>
          </button>
        ))}
      </div>

      {lightbox ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Xem ảnh ${title}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/90 p-4 backdrop-blur-sm md:p-10"
          onClick={() => setLightbox(false)}
        >
          <button
            type="button"
            onClick={() => setLightbox(false)}
            aria-label="Đóng"
            className="absolute top-4 right-4 grid size-11 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
          >
            <X className="size-5" />
          </button>

          {images.length > 1 ? (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setActive((i) => (i - 1 + images.length) % images.length);
                }}
                aria-label="Ảnh trước"
                className="absolute left-3 grid size-11 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/20 md:left-6"
              >
                <ChevronLeft className="size-6" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setActive((i) => (i + 1) % images.length);
                }}
                aria-label="Ảnh tiếp theo"
                className="absolute right-3 grid size-11 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/20 md:right-6"
              >
                <ChevronRight className="size-6" />
              </button>
            </>
          ) : null}

          <div
            className="relative h-[78vh] w-full max-w-5xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={images[active]}
              alt={`${title} — hình ${active + 1}`}
              fill
              sizes="90vw"
              className="object-contain"
            />
            <p className="absolute -bottom-8 left-1/2 -translate-x-1/2 font-mono text-xs text-white/75">
              {active + 1} / {images.length}
            </p>
          </div>
        </div>
      ) : null}
    </section>
  );
}
