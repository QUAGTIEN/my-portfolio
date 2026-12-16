import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ProjectFlow } from "@/components/site/ProjectFlow";
import { ProjectGallery } from "@/components/site/ProjectGallery";
import { ProjectMedia } from "@/components/site/ProjectMedia";
import { ButtonLink } from "@/components/ui/Button";
import { Markdown } from "@/components/ui/Markdown";
import { StatusPill } from "@/components/ui/StatusPill";
import { getProjectBySlug, getProjects } from "@/lib/data/projects";
import { PROJECT_STATUS_LABEL } from "@/lib/labels";

// Cache Components: phải trả về ít nhất 1 param. Dự án mới thêm sau build vẫn render được (ISR).
export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.length > 0 ? projects.map((p) => ({ slug: p.slug })) : [{ slug: "__placeholder__" }];
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return { title: "Không tìm thấy dự án", robots: { index: false } };
  const url = `/projects/${project.slug}`;
  return {
    title: project.title,
    description: project.summary,
    keywords: project.tags,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: `${project.title} · Quang Tiến`,
      description: project.summary,
      tags: project.tags,
    },
    twitter: { title: `${project.title} · Quang Tiến`, description: project.summary },
  };
}

async function ProjectDetail({ params }: Pick<PageProps<"/projects/[slug]">, "params">) {
  const { slug } = await params;
  const [project, all] = await Promise.all([getProjectBySlug(slug), getProjects()]);
  if (!project) notFound();

  const index = all.findIndex((p) => p.id === project.id);
  const next = all.length > 1 ? all[(index + 1) % all.length] : null;

  return (
    <article className="pt-10 md:pt-16">
      <p className="mb-8 text-[13px] text-muted">
        <Link href="/" className="font-medium text-ink underline underline-offset-4">
          Trang chủ
        </Link>
        <span className="mx-2">/</span>
        <Link href="/projects" className="font-medium text-ink underline underline-offset-4">
          Dự án
        </Link>
        <span className="mx-2">/</span>
        {project.title}
      </p>

      <header className="grid items-end gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <div className="mb-5 flex flex-wrap items-center gap-3">
            <StatusPill>{PROJECT_STATUS_LABEL[project.status]}</StatusPill>
            <span className="text-sm font-medium text-muted uppercase">{project.category}</span>
          </div>
          <h1 className="font-display text-[clamp(44px,6.5vw,84px)] leading-[1.04] font-medium tracking-[-0.04em]">
            {project.title}
          </h1>
        </div>
        <div>
          <p className="mb-6 text-lg leading-relaxed text-muted">{project.summary}</p>
          <div className="flex flex-wrap gap-2.5">
            {project.repo_url ? <ButtonLink href={project.repo_url} variant="highlight">GitHub ↗</ButtonLink> : null}
            {project.demo_url ? (
              <ButtonLink href={project.demo_url} variant="light">
                Xem demo ↗
              </ButtonLink>
            ) : null}
          </div>
        </div>
      </header>

      <ProjectMedia
        project={project}
        variant="featured"
        interactive
        className={
          !project.cover_url && project.demo_url
            ? "mt-12 h-[480px] rounded-[30px] md:h-[640px]"
            : "mt-12 h-[300px] rounded-[30px] md:h-[520px]"
        }
      />

      {project.gallery && project.gallery.length > 0 ? (
        <ProjectGallery images={project.gallery} title={project.title} />
      ) : null}

      {project.metrics.length > 0 ? (
        <dl className="shadow-soft mt-5 grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-3">
          {project.metrics.map((m) => (
            <div key={m.label} className="flex flex-col bg-surface p-6">
              <dt className="order-2 mt-1 text-sm text-muted">{m.label}</dt>
              <dd className="font-display text-4xl font-medium tracking-[-0.03em] text-accent-display">{m.value}</dd>
            </div>
          ))}
        </dl>
      ) : null}

      {project.flow.length > 0 ? (
        <div className="mt-5">
          <ProjectFlow steps={project.flow} />
        </div>
      ) : null}

      <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_340px]">
        <div className="shadow-soft rounded-[26px] border border-line bg-surface p-7 md:p-12">
          <Markdown>{project.content}</Markdown>
        </div>
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="shadow-soft rounded-[26px] border border-line bg-surface p-6">
            <h2 className="mb-2 font-display text-lg font-semibold">Thông số</h2>
            <dl className="border-t border-line">
              {project.specs.map((s) => (
                <div key={s.label} className="border-b border-line py-3">
                  <dt className="text-[13px] font-medium text-accent">{s.label}</dt>
                  <dd className="font-medium">{s.value}</dd>
                </div>
              ))}
            </dl>
            {project.tags.length > 0 ? (
              <ul className="mt-5 flex flex-wrap gap-1.5">
                {project.tags.map((t) => (
                  <li key={t} className="rounded-lg bg-tint px-2.5 py-1 text-xs font-medium">
                    {t}
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </aside>
      </div>

      <nav className="mt-14 flex flex-col gap-4 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
        <Link href="/projects" className="inline-flex items-center gap-2 font-medium text-muted hover:text-ink">
          <ArrowLeft className="size-4" aria-hidden /> Tất cả dự án
        </Link>
        {next && next.id !== project.id ? (
          <Link href={`/projects/${next.slug}`} className="group text-right">
            <span className="block text-sm text-muted">Dự án tiếp theo</span>
            <span className="inline-flex items-center gap-2 font-display text-2xl font-semibold tracking-tight group-hover:text-accent">
              {next.title} <ArrowRight className="size-5" aria-hidden />
            </span>
          </Link>
        ) : null}
      </nav>
    </article>
  );
}

function DetailFallback() {
  return (
    <div className="animate-pulse pt-16 pb-16" aria-busy="true" aria-label="Đang tải dự án">
      <div className="mb-6 h-8 w-40 rounded-lg bg-line" />
      <div className="mb-4 h-20 w-3/4 rounded-2xl bg-line" />
      <div className="mt-12 h-[420px] rounded-[30px] bg-line" />
    </div>
  );
}

export default function ProjectPage(props: PageProps<"/projects/[slug]">) {
  return (
    <Suspense fallback={<DetailFallback />}>
      <ProjectDetail params={props.params} />
    </Suspense>
  );
}
