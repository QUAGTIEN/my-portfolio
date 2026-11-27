import { cacheLife, cacheTag } from "next/cache";
import type { Project } from "@/lib/types";
import { SAMPLE_PROJECTS } from "./sample";

/** Tất cả dự án đã công khai, sắp theo sort_order. */
export async function getProjects(): Promise<Project[]> {
  "use cache";
  cacheLife("max");
  cacheTag("projects");
  // Giai đoạn 2: select * from projects where published order by sort_order.
  return SAMPLE_PROJECTS.filter((p) => p.published).sort(
    (a, b) => a.sort_order - b.sort_order,
  );
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  "use cache";
  cacheLife("max");
  cacheTag("projects", `project:${slug}`);
  return SAMPLE_PROJECTS.find((p) => p.published && p.slug === slug) ?? null;
}
