import Link from "next/link";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { PROJECT_STATUS_LABEL } from "@/lib/labels";
import type { Project } from "@/lib/types";
import { ProjectCardShell } from "./ProjectCardShell";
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

export function ProjectCard({ project, index = 0 }: { project: Project; index?: number }) {
  const metric = project.metrics[0];
  const isLiveEmbed = !project.cover_url && Boolean(project.demo_url);
  const domains = getProjectDomains(project);
  const quickSpecs = project.specs.slice(1, 3);

  return (
    <ProjectCardShell>
      <article className="shadow-soft relative flex h-full flex-col overflow-hidden rounded-[26px] border border-line bg-surface p-2.5 text-ink transition-colors duration-300 group-hover:border-highlight/50 group-hover:shadow-lift">
        {/* Thanh nhấn cam mảnh quét ngang đỉnh thẻ khi hover */}
        <span
          aria-hidden
          className="pointer-events-none absolute top-0 right-6 left-6 h-[2.5px] origin-left scale-x-0 rounded-full bg-highlight transition-transform duration-300 group-hover:scale-x-100"
        />

        {/* 4 góc định vị kỹ thuật ⌜ ⌝ ⌞ ⌟ bật màu cam khi hover */}
        <span aria-hidden className="pointer-events-none absolute top-2.5 left-2.5 size-2 border-t border-l border-line transition-colors duration-300 group-hover:border-highlight" />
        <span aria-hidden className="pointer-events-none absolute top-2.5 right-2.5 size-2 border-t border-r border-line transition-colors duration-300 group-hover:border-highlight" />
        <span aria-hidden className="pointer-events-none absolute bottom-2.5 left-2.5 size-2 border-b border-l border-line transition-colors duration-300 group-hover:border-highlight" />
        <span aria-hidden className="pointer-events-none absolute right-2.5 bottom-2.5 size-2 border-r border-b border-line transition-colors duration-300 group-hover:border-highlight" />

        {/* Đầu thẻ: mã PRJ_01 + nhóm + trạng thái */}
        <div className="flex items-center justify-between gap-2 px-3 pt-2 pb-2.5 font-mono text-[11px]">
          <span className="flex items-center gap-2">
            <span className="font-semibold text-accent">PRJ_{String(index + 1).padStart(2, "0")}</span>
            <span className="text-muted/70">{"//"}</span>
            <span className="text-muted uppercase">{DOMAIN_BADGE[domains[0]]}</span>
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-bg px-2.5 py-0.5 text-[10.5px] font-medium text-accent">
            <span className="size-1.5 rounded-full bg-highlight" aria-hidden />
            {PROJECT_STATUS_LABEL[project.status]}
          </span>
        </div>

        {/* Khung ảnh / live web preview + ngăn Quick Spec kính mờ trượt lên khi hover */}
        <div className="relative overflow-hidden rounded-[18px]">
          <ProjectMedia project={project} className="h-52 rounded-[18px]" />
          {quickSpecs.length > 0 && !isLiveEmbed ? (
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-2 bottom-2 translate-y-3 rounded-xl border border-white/15 bg-screen/85 px-3 py-2 text-white opacity-0 backdrop-blur-md transition duration-300 group-hover:translate-y-0 group-hover:opacity-100"
            >
              <dl className="grid gap-1 font-mono text-[10.5px]">
                {quickSpecs.map((s) => (
                  <div key={s.label} className="flex items-baseline justify-between gap-2">
                    <dt className="shrink-0 text-white/55">{s.label}</dt>
                    <dd className="truncate font-medium text-white">{s.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ) : null}
        </div>

        {/* Nội dung thẻ */}
        <div className="flex flex-1 flex-col px-3 pt-4 pb-2.5">
          <h3 className="font-display text-[22px] leading-snug font-semibold tracking-[-0.025em] transition-colors group-hover:text-accent">
            <Link
              href={`/projects/${project.slug}`}
              className="after:absolute after:inset-0 after:rounded-[26px] focus-visible:outline-none"
            >
              {project.title}
            </Link>
          </h3>

          <p className="mt-1.5 mb-4 line-clamp-3 text-sm leading-relaxed text-muted">
            {project.summary}
          </p>

          {/* Chân thẻ: chỉ số chính + nút Mở web / mũi tên */}
          <div className="mt-auto flex items-center justify-between gap-2 border-t border-line pt-3 text-[13px]">
            {metric ? (
              <span className="min-w-0 truncate">
                <b className="font-display text-[15px] font-semibold text-ink">{metric.value}</b>{" "}
                <span className="text-muted">{metric.label}</span>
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
                  className="inline-flex items-center gap-1 rounded-xl border border-line bg-surface px-2.5 py-2 font-mono text-[11px] font-medium text-ink transition hover:border-highlight hover:text-accent"
                >
                  Mở web <ExternalLink className="size-3" aria-hidden />
                </a>
              ) : null}
              <span
                aria-hidden
                className="grid size-9 place-items-center rounded-xl bg-bg text-ink transition duration-300 group-hover:bg-highlight group-hover:text-on-highlight"
              >
                <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </div>
          </div>
        </div>
      </article>
    </ProjectCardShell>
  );
}
