import type { ProjectStatus } from "@/lib/types";

export const PROJECT_STATUS_LABEL: Record<ProjectStatus, string> = {
  building: "Đang xây dựng",
  testing: "Thử nghiệm",
  live: "Đang chạy",
  done: "Hoàn thành",
};
