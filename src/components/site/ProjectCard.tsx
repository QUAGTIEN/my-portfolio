import Link from "next/link";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { PROJECT_STATUS_LABEL } from "@/lib/labels";
import type { Project } from "@/lib/types";
import { ProjectMedia } from "./ProjectMedia";

export function ProjectCard({ project }: { project: Project }) {
  const metric = project.metrics[0];
  const isLiveEmbed = !project.cover_url && Boolean(project.demo_url);

  return (
    <article className="shadow-soft group relative flex h-full flex-col rounded-3xl border border-line bg-surface p-2 transition duration-300 hover:shadow-lift motion-safe:hover:-translate-y-1.5">
      <div className="flex justify-between gap-3 px-3 py-3 text-xs font-medium tracking-wide">
        <span className="text-muted uppercase">{project.category}</span>
        <span className="shrink-0 text-accent">{PROJECT_STATUS_LABEL[project.status]}</span>
      </div>
      <ProjectMedia project={project} className="h-56 rounded-[18px]" />
      <div className="flex flex-1 flex-col px-3.5 pt-5 pb-3.5">
        <h3 className="font-display text-2xl font-semibold tracking-[-0.02em]">
          <Link
            href={`/projects/${project.slug}`}
            className="after:absolute after:inset-0 after:rounded-3xl focus-visible:outline-none"
          >
            {project.title}
          </Link>
        </h3>
        <p className="mt-1.5 mb-4 text-sm leading-relaxed text-muted">{project.summary}</p>
        <div className="mt-auto flex items-center justify-between gap-2 border-t border-line pt-3 text-[13px]">
          {metric ? (
            <span className="min-w-0 truncate">
              <b className="font-display text-[15px] font-semibold">{metric.value}</b>{" "}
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
              className="grid size-9 place-items-center rounded-xl bg-bg transition group-hover:bg-highlight group-hover:text-on-highlight"
            >
              <ArrowUpRight className="size-4" />
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}
