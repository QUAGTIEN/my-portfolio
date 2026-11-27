import { cacheLife, cacheTag } from "next/cache";
import { hasSupabaseEnv } from "@/lib/env";
import { createPublicClient } from "@/lib/supabase/public";
import type { Profile } from "@/lib/types";
import { SAMPLE_PROFILE } from "./sample";

export async function getProfile(): Promise<Profile> {
  "use cache";
  cacheLife("hours");
  cacheTag("profile");

  if (!hasSupabaseEnv()) return SAMPLE_PROFILE;

  const { data, error } = await createPublicClient()
    .from("profile")
    .select("*")
    .eq("id", 1)
    .single();
  if (error) throw new Error(`Không đọc được profile: ${error.message}`);
  return data as Profile;
}
