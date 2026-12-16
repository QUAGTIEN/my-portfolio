import { Hero } from "@/components/site/Hero";
import { HeroCurve } from "@/components/site/HeroCurve";
import { MistPanel } from "@/components/site/MistPanel";
import { PersonJsonLd } from "@/components/site/PersonJsonLd";
import { getProjectDomains, ProjectCard } from "@/components/site/ProjectCard";
import { ProjectGrid } from "@/components/site/ProjectGrid";
import { Skills } from "@/components/site/Skills";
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
      <HeroCurve />
      <Skills groups={groups} />

      <section id="projects" className="scroll-mt-[68px]">
        <MistPanel>
          <ProjectGrid
            heading={
              <h2 className="font-display text-[42px] leading-[1.08] font-medium tracking-[-0.04em] md:text-[60px]">Dự án</h2>
            }
            items={shown.map((p) => ({
              id: p.id,
              domains: getProjectDomains(p),
              card: <ProjectCard project={p} />,
            }))}
            showAllLink={projects.length > shown.length}
          />
        </MistPanel>
      </section>
    </>
  );
}
