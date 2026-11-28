import Link from "next/link";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { PROJECT_STATUS_LABEL } from "@/lib/labels";
import type { Project } from "@/lib/types";
import { cn } from "@/lib/utils";
import { ProjectMedia } from "./ProjectMedia";

export type ProjectDomain = "it" | "iot" | "edge-ai";

/** Phân loại dự án vào 3 nhóm chuẩn: Dự án IT, IoT, Edge AI. */
export function getProjectDomains(project: Project): ProjectDomain[] {
  const hay = `${project.category} ${project.tags.join(" ")} ${project.slug}`.toLowerCase();
  const domains: ProjectDomain[] = [];

  if (hay.includes("edge ai") || hay.includes("tinyml") || hay.includes("medical ai") || hay.includes("computer vision")) {
    domains.push("edge-ai");
  }
  if (hay.includes("iot") || hay.includes("robotics") || hay.includes("embedded") || hay.includes("esp32") || hay.includes("raspberry")) {
    domains.push("iot");
  }
  if (hay.includes("web") || hay.includes("erp") || hay.includes("next.js") || hay.includes("react") || hay.includes("civic")) {
    domains.push("it");
  }
  if (domains.length === 0) domains.push("it");
  return domains;
}

const DOMAIN_BADGE: Record<ProjectDomain, string> = {
  "edge-ai": "Edge AI",
  iot: "IoT",
  it: "Dự án IT",
};

export function ProjectCard({
  project,
  index = 0,
  wide = false,
}: {
  project: Project;
  index?: number;
  wide?: boolean;
}) {
  const metric = project.metrics[0];
  const isLiveEmbed = !project.cover_url && Boolean(project.demo_url);
  const domains = getProjectDomains(project);
  // Kết hợp Kiểu B: dự án phần cứng / AI dùng khung tối công nghiệp, dự án IT dùng khung trắng sáng
  const isDark = domains.includes("edge-ai") || domains.includes("iot");

  return (
    <article
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-[28px] border p-2.5 transition duration-300 motion-safe:hover:-translate-y-1.5",
        isDark
          ? "border-white/12 bg-screen text-white shadow-[0_24px_54px_-22px_rgb(10_10_10/0.55)] hover:border-highlight/60"
          : "shadow-soft border-line bg-surface text-ink hover:border-ink/30 hover:shadow-lift",
        wide && "lg:grid lg:grid-cols-[1.15fr_0.85fr] lg:gap-4",
      )}
    >
      {/* Khung ảnh / live web preview */}
      <div className="relative flex flex-col">
        <div className="flex items-center justify-between gap-2 px-2.5 pt-1.5 pb-2.5 font-mono text-[11px]">
          <span className="flex items-center gap-2">
            <span className="font-semibold text-highlight">{String(index + 1).padStart(2, "0")}</span>
            <span className={cn("uppercase", isDark ? "text-white/55" : "text-muted")}>
              {DOMAIN_BADGE[domains[0]]}
            </span>
          </span>
          <span
            className={cn(
              "rounded-full px-2.5 py-0.5 text-[10.5px] font-medium",
              isDark ? "bg-highlight/15 text-highlight" : "bg-bg text-accent",
            )}
          >
            {PROJECT_STATUS_LABEL[project.status]}
          </span>
        </div>

        <ProjectMedia
          project={project}
          className={cn(
            "rounded-[20px]",
            wide ? "h-60 lg:h-full lg:min-h-[300px]" : "h-56",
          )}
        />
      </div>

      {/* Nội dung thẻ */}
      <div className={cn("flex flex-1 flex-col px-3.5 pt-5 pb-3", wide && "lg:py-4 lg:pr-4")}>
        <p className={cn("font-mono text-[11px] tracking-[0.08em] uppercase", isDark ? "text-white/50" : "text-muted")}>
          {project.category}
        </p>

        <h3 className="mt-1.5 font-display text-2xl leading-tight font-semibold tracking-[-0.025em] md:text-[26px]">
          <Link
            href={`/projects/${project.slug}`}
            className="after:absolute after:inset-0 after:rounded-[28px] focus-visible:outline-none"
          >
            {project.title}
          </Link>
        </h3>

        <p
          className={cn(
            "mt-2.5 mb-4 text-sm leading-relaxed",
            isDark ? "text-white/65" : "text-muted",
          )}
        >
          {project.summary}
        </p>

        {/* Tag công nghệ ngắn gọn */}
        {project.tags.length > 0 ? (
          <ul className="mb-4 flex flex-wrap gap-1.5">
            {project.tags.slice(0, 3).map((t) => (
              <li
                key={t}
                className={cn(
                  "rounded-lg px-2.5 py-1 font-mono text-[10.5px]",
                  isDark ? "border border-white/10 bg-white/[0.05] text-white/75" : "bg-bg text-ink/80",
                )}
              >
                {t}
              </li>
            ))}
          </ul>
        ) : null}

        {/* Chân thẻ: chỉ số chính + nút Mở web / mũi tên */}
        <div
          className={cn(
            "mt-auto flex items-center justify-between gap-2 border-t pt-3.5 text-[13px]",
            isDark ? "border-white/10" : "border-line",
          )}
        >
          {metric ? (
            <span className="min-w-0 truncate">
              <b className={cn("font-display text-[16px] font-semibold", isDark ? "text-highlight" : "text-ink")}>
                {metric.value}
              </b>{" "}
              <span className={isDark ? "text-white/60" : "text-muted"}>{metric.label}</span>
            </span>
          ) : (
            <span />
          )}

          <div className="relative z-10 flex shrink-0 items-center gap-1.5">
            {isLiveEmbed && project.demo_url ? (
              <a
                href={project.demo_url}
                target="_blank"
                rel="noreferrer"
                className={cn(
                  "inline-flex items-center gap-1 rounded-xl border px-2.5 py-2 font-mono text-[11px] font-medium transition",
                  isDark
                    ? "border-white/15 bg-white/5 text-white hover:border-highlight hover:text-highlight"
                    : "border-line bg-surface text-ink hover:border-highlight hover:text-accent",
                )}
              >
                Mở web <ExternalLink className="size-3" aria-hidden />
              </a>
            ) : null}
            <span
              aria-hidden
              className={cn(
                "grid size-9 place-items-center rounded-xl transition",
                isDark
                  ? "bg-white/10 text-white group-hover:bg-highlight group-hover:text-on-highlight"
                  : "bg-bg text-ink group-hover:bg-highlight group-hover:text-on-highlight",
              )}
            >
              <ArrowUpRight className="size-4" />
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}
