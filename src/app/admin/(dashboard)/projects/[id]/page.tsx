import { Suspense } from "react";
import { connection } from "next/server";
import { Placeholder } from "@/components/ui/Placeholder";

/** Trang admin luôn render theo request (sẽ kiểm tra đăng nhập ở Giai đoạn 5). */
async function RequestTimeMarker() {
  await connection();
  return null;
}

export default function AdminEditProjectPage() {
  return (
    <>
      <Suspense>
        <RequestTimeMarker />
      </Suspense>
      <Placeholder
        route="/admin/projects/[id]"
        title="Sửa dự án"
        phase="Giai đoạn 5 · Admin"
        description="Ảnh bìa, markdown, thông số, số liệu, tag, nổi bật, công khai."
      />
    </>
  );
}
