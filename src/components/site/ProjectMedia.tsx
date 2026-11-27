import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/types";
import { cn } from "@/lib/utils";
import { DeviceScreen } from "./DeviceScreen";

function seedOf(slug: string) {
  return [...slug].reduce((n, c) => n + c.charCodeAt(0), 0) % 17;
}

function displayHost(url: string) {
  try {
    return new URL(url).host;
  } catch {
    return url;
  }
}

/**
 * Ảnh minh hoạ dự án:
 * - Có `cover_url` → hiển thị ảnh bìa thật.
 * - Không có `cover_url` nhưng có `demo_url` → nhúng trực tiếp website thật qua iframe
 *   (tương tác đầy đủ ở `interactive`, thu nhỏ live preview ở thẻ `card`).
 * - Chưa có cả hai → vẽ màn hình dashboard từ dữ liệu dự án.
 */
export function ProjectMedia({
  project,
  variant = "card",
  interactive = false,
  className,
}: {
  project: Project;
  variant?: "card" | "featured";
  interactive?: boolean;
  className?: string;
}) {
  if (project.cover_url) {
    return (
      <div className={cn("relative overflow-hidden bg-tint", className)}>
        <Image
          src={project.cover_url}
          alt={project.title}
          fill
          priority={variant === "featured"}
          sizes={variant === "featured" ? "(min-width: 1024px) 1140px, 100vw" : "(min-width: 1024px) 400px, 100vw"}
          className="object-cover transition duration-500 group-hover:scale-[1.02]"
        />
      </div>
    );
  }

  if (project.demo_url) {
    const host = displayHost(project.demo_url);

    if (interactive) {
      return (
        <div
          className={cn(
            "shadow-lift flex flex-col overflow-hidden border border-line bg-surface",
            className,
          )}
        >
          <div className="flex items-center justify-between gap-3 border-b border-line bg-bg/90 px-4 py-2.5">
            <div className="flex min-w-0 items-center gap-3">
              <span className="flex items-center gap-1.5" aria-hidden>
                <span className="size-2.5 rounded-full bg-ink/20" />
                <span className="size-2.5 rounded-full bg-ink/20" />
                <span className="size-2.5 rounded-full bg-ink/20" />
              </span>
              <span className="flex min-w-0 items-center gap-2 rounded-lg border border-line bg-surface px-3 py-1 font-mono text-[12px] text-muted">
                <span className="size-1.5 shrink-0 rounded-full bg-online" aria-hidden />
                <span className="truncate">{host}</span>
              </span>
            </div>
            <a
              href={project.demo_url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-ink px-3 py-1.5 font-mono text-[11.5px] font-medium text-white transition hover:bg-highlight"
            >
              Mở tab mới <ArrowUpRight className="size-3.5" aria-hidden />
            </a>
          </div>
          <div className="relative flex-1 bg-surface">
            <iframe
              src={project.demo_url}
              title={`Xem trực tiếp ${project.title}`}
              loading="lazy"
              allow="fullscreen"
              className="size-full border-0"
            />
          </div>
        </div>
      );
    }

    return (
      <div className={cn("relative overflow-hidden border border-line/70 bg-surface", className)}>
        <div className="flex items-center justify-between gap-2 border-b border-line bg-bg/90 px-3 py-1.5">
          <span className="flex items-center gap-1" aria-hidden>
            <span className="size-1.5 rounded-full bg-ink/25" />
            <span className="size-1.5 rounded-full bg-ink/25" />
            <span className="size-1.5 rounded-full bg-ink/25" />
          </span>
          <span className="flex min-w-0 items-center gap-1.5 font-mono text-[10px] text-muted">
            <span className="size-1.5 shrink-0 rounded-full bg-online" aria-hidden />
            <span className="truncate">{host}</span>
          </span>
        </div>
        <div className="relative h-[calc(100%-26px)] w-full overflow-hidden bg-surface">
          <iframe
            src={project.demo_url}
            title={`Bản xem trước ${project.title}`}
            loading="lazy"
            tabIndex={-1}
            className="pointer-events-none absolute top-0 left-0 h-[286%] w-[286%] origin-top-left scale-[0.35] border-0"
          />
        </div>
      </div>
    );
  }

  const seed = seedOf(project.slug);
  const rows = project.specs.slice(1).map((s) => ({ label: s.label, value: s.value }));

  if (variant === "featured") {
    return (
      <div className={cn("relative overflow-hidden bg-tint", className)}>
        <DeviceScreen
          title={`${project.title} · Dashboard`}
          stats={project.metrics}
          rows={rows}
          seed={seed}
          className="absolute top-[16%] left-[4%] w-[58%]"
        />
        <DeviceScreen
          title={`${project.category} · Live`}
          stats={[...project.metrics].reverse()}
          rows={[{ label: "Trạng thái", value: "OK" }, ...rows]}
          seed={seed + 3}
          className="absolute top-[30%] left-[40%] w-[56%]"
        />
      </div>
    );
  }

  return (
    <div className={cn("relative overflow-hidden bg-tint", className)}>
      <DeviceScreen
        title={project.title}
        stats={project.metrics}
        rows={rows}
        seed={seed}
        className="absolute top-[14%] left-[10%] w-[80%] transition duration-500 group-hover:-translate-y-1.5"
      />
    </div>
  );
}
