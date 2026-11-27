import { Hero } from "@/components/site/Hero";
import { PersonJsonLd } from "@/components/site/PersonJsonLd";
import { ProjectCard } from "@/components/site/ProjectCard";
import { ProjectGrid } from "@/components/site/ProjectGrid";
import { SectionHeader } from "@/components/site/SectionHeader";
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

      <section id="projects" className="scroll-mt-28 py-16 md:py-20">
        <SectionHeader
          label="03 · Dự án"
          title="Dự án đã thiết kế & triển khai"
          note="Bấm vào thẻ để xem chi tiết, ảnh thực tế hoặc trải nghiệm web trực tiếp"
        />
        <ProjectGrid
          items={shown.map((p) => ({ id: p.id, tags: p.tags, card: <ProjectCard project={p} /> }))}
          totalCount={projects.length}
          showAllLink={projects.length > shown.length}
        />
      </section>
    </>
  );
}
