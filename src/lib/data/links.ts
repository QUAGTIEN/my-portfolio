import { cacheLife, cacheTag } from "next/cache";
import type { SocialLink } from "@/lib/types";
import { SAMPLE_LINKS } from "./sample";

export async function getSocialLinks(): Promise<SocialLink[]> {
  "use cache";
  cacheLife("max");
  cacheTag("links");
  // Giai đoạn 2: đọc bảng `social_links`, sắp theo sort_order.
  return SAMPLE_LINKS;
}
