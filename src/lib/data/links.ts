import { cacheLife, cacheTag } from "next/cache";
import { hasSupabaseEnv } from "@/lib/env";
import { createPublicClient } from "@/lib/supabase/public";
import type { SocialLink } from "@/lib/types";
import { SAMPLE_LINKS } from "./sample";

export async function getSocialLinks(): Promise<SocialLink[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("links");

  if (!hasSupabaseEnv()) return SAMPLE_LINKS;

  const { data, error } = await createPublicClient()
    .from("social_links")
    .select("*")
    .order("sort_order");
  if (error) throw new Error(`Không đọc được liên kết: ${error.message}`);
  return data as SocialLink[];
}
