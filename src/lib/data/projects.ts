import { cacheLife, cacheTag } from "next/cache";
import { hasSupabaseEnv } from "@/lib/env";
import { createPublicClient } from "@/lib/supabase/public";
import type { Project } from "@/lib/types";
import { SAMPLE_PROJECTS } from "./sample";

/** Tất cả dự án đã công khai, sắp theo sort_order. */
export async function getProjects(): Promise<Project[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("projects");

  if (!hasSupabaseEnv()) {
    return SAMPLE_PROJECTS.filter((p) => p.published).sort((a, b) => a.sort_order - b.sort_order);
  }

  const { data, error } = await createPublicClient()
    .from("projects")
    .select("*")
    .eq("published", true)
    .order("sort_order");
  if (error) throw new Error(`Không đọc được dự án: ${error.message}`);
  return data as Project[];
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  "use cache";
  cacheLife("hours");
  cacheTag("projects", `project:${slug}`);

  if (!hasSupabaseEnv()) {
    return SAMPLE_PROJECTS.find((p) => p.published && p.slug === slug) ?? null;
  }

  const { data, error } = await createPublicClient()
    .from("projects")
    .select("*")
    .eq("slug", slug)
    .eq("published", true)
    .maybeSingle();
  if (error) throw new Error(`Không đọc được dự án "${slug}": ${error.message}`);
  return (data as Project | null) ?? null;
}
