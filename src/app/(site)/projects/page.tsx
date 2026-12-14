import type { Metadata } from "next";
import Link from "next/link";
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
    <section className="pt-10 pb-16 md:pt-16">
      <p className="mb-8 text-[13px] text-muted">
        <Link href="/" className="font-medium text-ink underline underline-offset-4">
          Trang chủ
        </Link>
        <span className="mx-2">/</span>Dự án
      </p>
      <p className="mb-3 text-sm font-semibold text-accent">{projects.length} dự án</p>
      <div className="mb-12 grid items-end gap-8 border-b border-line pb-10 lg:grid-cols-[1.2fr_0.8fr]">
        <h1 className="font-display text-[clamp(44px,6.5vw,84px)] leading-[1.02] font-semibold tracking-[-0.035em]">
          Dự án tôi đã thiết kế, build và <span className="text-accent-display">triển khai</span>
        </h1>
        <p className="text-lg leading-relaxed text-muted">
          AI chạy trên vi điều khiển, computer vision và các web app thực tế. Mỗi thẻ ghi rõ dự án là
          gì, dùng công nghệ nào và kết quả đo được.
        </p>
      </div>
      <ProjectGrid
        items={projects.map((p, i) => ({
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
      />
    </section>
  );
}
