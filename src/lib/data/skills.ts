import { cacheLife, cacheTag } from "next/cache";
import type { SkillGroupWithSkills } from "@/lib/types";
import { SAMPLE_SKILL_GROUPS } from "./sample";

export async function getSkillGroups(): Promise<SkillGroupWithSkills[]> {
  "use cache";
  cacheLife("max");
  cacheTag("skills");
  // Giai đoạn 2: đọc `skill_groups` kèm `skills`, sắp theo sort_order.
  return SAMPLE_SKILL_GROUPS;
}
