import { cacheLife, cacheTag } from "next/cache";
import { hasSupabaseEnv } from "@/lib/env";
import { createPublicClient } from "@/lib/supabase/public";
import type { SkillGroupWithSkills } from "@/lib/types";
import { SAMPLE_SKILL_GROUPS } from "./sample";

export async function getSkillGroups(): Promise<SkillGroupWithSkills[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("skills");

  if (!hasSupabaseEnv()) return SAMPLE_SKILL_GROUPS;

  const { data, error } = await createPublicClient()
    .from("skill_groups")
    .select("*, skills(*)")
    .order("sort_order")
    .order("sort_order", { referencedTable: "skills" });
  if (error) throw new Error(`Không đọc được kỹ năng: ${error.message}`);
  return data as SkillGroupWithSkills[];
}
