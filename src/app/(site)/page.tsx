import { Hero } from "@/components/site/Hero";
import { PersonJsonLd } from "@/components/site/PersonJsonLd";
import { getProjectDomains, ProjectCard } from "@/components/site/ProjectCard";
import { ProjectGrid } from "@/components/site/ProjectGrid";
import { Skills } from "@/components/site/Skills";
import { Reveal } from "@/components/ui/Reveal";
import { getSocialLinks } from "@/lib/data/links";
import { getProfile } from "@/lib/data/profile";
import { getProjects } from "@/lib/data/projects";
import { getSkillGroups } from "@/lib/data/skills";

const HOME_PROJECT_LIMIT = 6;

export default async function HomePage() {
  const [profile, groups, projects, links] = await Promise.all([
    getProfile(),
    getSkillGroups(),
    getProjects(),
    getSocialLinks(),
  ]);

  const shown = projects.slice(0, HOME_PROJECT_LIMIT);

  return (
    <>
      <PersonJsonLd profile={profile} links={links} />
      <Hero profile={profile} />
      <Skills groups={groups} />

      <section id="projects" className="scroll-mt-28 py-16 md:py-22">
        <Reveal className="mb-8 flex flex-col gap-3 border-b border-line pb-6 md:flex-row md:items-end md:justify-between">
          <div className="flex items-baseline gap-4">
            <span className="inline-flex items-center gap-2 font-mono text-sm font-semibold tracking-[0.14em] text-accent">
              <span className="size-2.5 bg-highlight" aria-hidden />
              03
            </span>
            <h2 className="font-display text-5xl leading-none font-semibold tracking-[-0.035em] text-ink md:text-6xl">
              Dự án
            </h2>
          </div>
          <p className="font-mono text-xs text-muted md:text-right">
            Bấm vào thẻ để xem chi tiết, ảnh thực tế hoặc trải nghiệm web trực tiếp
          </p>
        </Reveal>

        <ProjectGrid
          items={shown.map((p, i) => ({
            id: p.id,
            domains: getProjectDomains(p),
            card: <ProjectCard project={p} index={i} />,
            ring: {
              id: p.id,
              slug: p.slug,
              title: p.title,
              summary: p.summary,
              category: p.category,
              cover_url: p.cover_url,
              demo_url: p.demo_url,
              metric: p.metrics[0],
            },
          }))}
          totalCount={projects.length}
          showAllLink={projects.length > shown.length}
        />
      </section>
    </>
  );
}
