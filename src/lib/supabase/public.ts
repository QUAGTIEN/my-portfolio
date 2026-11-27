import "server-only";
import { createClient } from "@supabase/supabase-js";
import { getSupabaseEnv } from "@/lib/env";

/**
 * Client không dùng cookie, chỉ đọc dữ liệu công khai.
 * An toàn để gọi bên trong hàm có `'use cache'` (không đụng cookies()/headers()).
 */
export function createPublicClient() {
  const { url, key } = getSupabaseEnv();
  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
