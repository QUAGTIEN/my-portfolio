import { cacheLife, cacheTag } from "next/cache";
import type { Profile } from "@/lib/types";
import { SAMPLE_PROFILE } from "./sample";

export async function getProfile(): Promise<Profile> {
  "use cache";
  cacheLife("max");
  cacheTag("profile");
  // Giai đoạn 2: đọc bảng `profile` qua createPublicClient().
  return SAMPLE_PROFILE;
}
