import { ButtonLink } from "@/components/ui/Button";
import { LiveDot, StatusPill } from "@/components/ui/StatusPill";
import { Reveal } from "@/components/ui/Reveal";
import { PROJECT_STATUS_LABEL } from "@/lib/labels";
import type { Project } from "@/lib/types";
import { ProjectMedia } from "./ProjectMedia";

export function FeaturedProject({ project }: { project: Project }) {
  const metric = project.metrics[0];
  return (
    <section className="py-6">
      <p className="mb-3 flex items-center gap-2.5 font-mono text-[12px] font-medium tracking-[0.16em] text-accent uppercase">
        <span className="size-2 bg-highlight" aria-hidden />
        Dự án nổi bật
      </p>
      <Reveal>
        <article className="shadow-lift group grid overflow-hidden rounded-[30px] border border-line bg-surface lg:grid-cols-[1.15fr_0.85fr]">
          <div className="relative">
            <ProjectMedia project={project} variant="featured" className="h-[340px] lg:h-full lg:min-h-[540px]" />
            {metric ? (
              <div className="absolute bottom-[7%] left-[7%] flex items-center gap-3 rounded-2xl bg-surface px-4 py-3 shadow-[0_14px_30px_-10px_rgb(0_0_0/0.18)]">
                <LiveDot />
                <div className="text-[13px] leading-tight">
                  <div className="text-muted">{project.category}</div>
                  <span className="font-display text-[22px] font-semibold">{metric.value}</span>{" "}
                  <span className="text-muted">{metric.label}</span>
                </div>
              </div>
            ) : null}
          </div>

          <div className="flex flex-col p-7 md:p-10">
            <StatusPill>{PROJECT_STATUS_LABEL[project.status]}</StatusPill>
            <h2 className="mt-6 mb-4 font-display text-4xl leading-[1.02] font-semibold tracking-[-0.03em] md:text-[50px]">
              {project.title}
            </h2>
            <p className="text-[17px] leading-relaxed text-muted">{project.summary}</p>

            <dl className="my-7 border-t border-line">
              {project.specs.map((s) => (
                <div key={s.label} className="grid grid-cols-[110px_1fr] gap-3 border-b border-line py-3 text-[15px]">
                  <dt className="self-center text-[13px] font-medium text-accent">{s.label}</dt>
                  <dd className="font-medium">{s.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-auto flex flex-wrap gap-2.5">
              <ButtonLink href={`/projects/${project.slug}`}>Đọc case study →</ButtonLink>
              {project.repo_url ? (
                <ButtonLink href={project.repo_url} variant="muted">
                  GitHub
                </ButtonLink>
              ) : null}
            </div>
          </div>
        </article>
      </Reveal>
    </section>
  );
}
