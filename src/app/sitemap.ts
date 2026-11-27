import type { MetadataRoute } from "next";
import { getProjects } from "@/lib/data/projects";
import { SITE_URL } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const projects = await getProjects();
  const latest = projects.reduce(
    (max, p) => (p.updated_at > max ? p.updated_at : max),
    "1970-01-01T00:00:00.000Z",
  );

  return [
    { url: SITE_URL, lastModified: latest, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/projects`, lastModified: latest, changeFrequency: "monthly", priority: 0.8 },
    ...projects.map((p) => ({
      url: `${SITE_URL}/projects/${p.slug}`,
      lastModified: p.updated_at,
      changeFrequency: "yearly" as const,
      priority: 0.7,
    })),
  ];
}
