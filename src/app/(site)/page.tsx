import Link from "next/link";
import { About } from "@/components/site/About";
import { Contact } from "@/components/site/Contact";
import { FeaturedProject } from "@/components/site/FeaturedProject";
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

  const featured = projects.find((p) => p.featured) ?? projects[0];
  const others = projects.filter((p) => p.id !== featured?.id);
  const shown = others.slice(0, HOME_PROJECT_LIMIT);

  return (
    <>
      <PersonJsonLd profile={profile} links={links} />
      <Hero profile={profile} />
      {featured ? <FeaturedProject project={featured} /> : null}
      <About profile={profile} />
      <Skills groups={groups} />

      <section id="projects" className="scroll-mt-28 py-16 md:py-20">
        <SectionHeader
          label="03 · Dự án"
          title="Mọi thứ khác, mới nhất trước"
          note={
            <>
              Đang hiển thị {shown.length} trên {others.length}
              {others.length > shown.length ? (
                <>
                  {" · "}
                  <Link href="/projects" className="font-medium text-ink underline underline-offset-4">
                    Xem tất cả
                  </Link>
                </>
              ) : null}
            </>
          }
        />
        <ProjectGrid
          items={shown.map((p) => ({ id: p.id, tags: p.tags, card: <ProjectCard project={p} /> }))}
        />
      </section>

      <Contact links={links} />
    </>
  );
}
