import type { Metadata } from "next";
import Link from "next/link";
import { MistPanel } from "@/components/site/MistPanel";
import { getProjectDomains, ProjectCard } from "@/components/site/ProjectCard";
import { ProjectGrid } from "@/components/site/ProjectGrid";
import { getProjects } from "@/lib/data/projects";

const DESCRIPTION =
  "Các dự án AI / Embedded: Edge AI trên ESP32, computer vision, hệ thống nhúng và web app thực tế.";

export const metadata: Metadata = {
  title: "Dự án",
  description: DESCRIPTION,
  alternates: { canonical: "/projects" },
  openGraph: { url: "/projects", title: "Dự án · Quang Tiến", description: DESCRIPTION },
  twitter: { title: "Dự án · Quang Tiến", description: DESCRIPTION },
};

export default async function ProjectsPage() {
  const projects = await getProjects();
  return (
    <section className="pt-10 md:pt-14">
      <p className="text-center text-sm text-muted">
        <Link href="/" className="font-medium text-ink underline underline-offset-4">
          Trang chủ
        </Link>
        <span className="mx-2">/</span>Dự án
      </p>
      <h1 className="mx-auto mt-8 max-w-[900px] text-center font-display text-[clamp(38px,5.4vw,68px)] leading-[1.08] font-medium tracking-[-0.04em] text-balance">
        Dự án tôi đã thiết kế, build và triển khai
      </h1>
      <p className="mx-auto mt-5 mb-12 max-w-[620px] text-center text-[17px] leading-relaxed text-balance text-muted md:mb-16 md:text-[19px]">
        AI chạy trên vi điều khiển, computer vision và các web app thực tế. Bấm vào từng dự án để xem cách hoạt động,
        công nghệ và kết quả đo được.
      </p>
      <MistPanel className="md:pt-16">
        <ProjectGrid
          items={projects.map((p) => ({
            id: p.id,
            domains: getProjectDomains(p),
            card: <ProjectCard project={p} />,
          }))}
        />
      </MistPanel>
    </section>
  );
}
