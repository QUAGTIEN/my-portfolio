import { Hero } from "@/components/site/Hero";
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
      <Skills groups={groups} />

      <section id="projects" className="scroll-mt-28 py-16 md:py-22">
        <ProjectGrid
          heading={
            <h2 className="font-display text-5xl leading-none font-bold tracking-[-0.045em] md:text-7xl">Dự án</h2>
          }
          items={shown.map((p) => ({
            id: p.id,
            domains: getProjectDomains(p),
            card: <ProjectCard project={p} />,
          }))}
          showAllLink={projects.length > shown.length}
        />
      </section>
    </>
  );
}
