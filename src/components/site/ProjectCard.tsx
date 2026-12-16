import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Project } from "@/lib/types";
import { ProjectCover } from "./ProjectCover";

export type ProjectDomain = "web" | "iot" | "edge-ai";

/** Phân loại dự án vào 3 nhóm: Edge AI, IoT, Web. */
export function getProjectDomains(project: Project): ProjectDomain[] {
  const hay = `${project.category} ${project.tags.join(" ")} ${project.slug}`.toLowerCase();
  const domains: ProjectDomain[] = [];

  if (hay.includes("edge ai") || hay.includes("tinyml") || hay.includes("medical ai") || hay.includes("computer vision")) {
    domains.push("edge-ai");
  }
  if (hay.includes("iot") || hay.includes("robotics") || hay.includes("embedded") || hay.includes("esp32") || hay.includes("raspberry")) {
    domains.push("iot");
  }
  if (hay.includes("web") || hay.includes("erp") || hay.includes("next.js") || hay.includes("react")) {
    domains.push("web");
  }
  if (domains.length === 0) domains.push("web");
  return domains;
}

/** Thẻ dự án: ảnh lồng nhau, tên, một câu tóm tắt trọn ý và đường dẫn. Cả thẻ bấm được. */
export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group relative flex h-full flex-col rounded-[24px] bg-surface p-2.5 shadow-soft transition-shadow duration-300 hover:shadow-lift">
      <ProjectCover project={project} />
      <div className="flex flex-1 flex-col px-3 pt-5 pb-3">
        <h3 className="font-display text-[21px] leading-tight font-medium tracking-[-0.035em] transition-colors group-hover:text-accent">
          <Link
            href={`/projects/${project.slug}`}
            className="after:absolute after:inset-0 after:rounded-[24px] focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-accent"
          >
            {project.title}
          </Link>
        </h3>
        <p className="mt-2 mb-5 text-base leading-normal text-pretty text-muted">{project.summary}</p>
        <span aria-hidden className="mt-auto inline-flex items-center gap-1.5 font-medium text-accent">
          Xem dự án
          <ArrowRight className="size-4 transition-transform motion-safe:group-hover:translate-x-1" />
        </span>
      </div>
    </article>
  );
}
