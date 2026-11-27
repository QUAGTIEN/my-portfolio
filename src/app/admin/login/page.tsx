import type { Metadata } from "next";
import { Placeholder } from "@/components/ui/Placeholder";

export const metadata: Metadata = { title: "Đăng nhập", robots: { index: false } };

export default function LoginPage() {
  return (
    <Placeholder
      route="/admin/login"
      title="Đăng nhập admin"
      phase="Giai đoạn 3 · Xác thực"
      description="Form email + mật khẩu dùng Supabase Auth."
    />
  );
}
