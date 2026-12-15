import Image from "next/image";
import type { Project } from "@/lib/types";
import { cn } from "@/lib/utils";
import { ProjectMedia } from "./ProjectMedia";

type Shot = {
  /** Tên file trong public/images/projects, không có đuôi. */
  name: string;
  alt: string;
  /** Vị trí, bề ngang và tỉ lệ khung của ảnh trong khung bìa. */
  className: string;
  /** Phần ảnh được giữ lại khi cắt. */
  imageClassName?: string;
};

const BACK = "top-[7%] left-[6%] w-[80%] aspect-[16/9]";
const FRONT = "right-[6%] bottom-[7%] w-[58%] aspect-[16/10]";

/** Ảnh lồng nhau của từng dự án, xếp từ sau ra trước. */
const COVERS: Record<string, Shot[]> = {
  "fall-detection-system": [
    { name: "fall-detection", alt: "Màn hình phát hiện người ngã và hộp báo động ESP32", className: BACK },
    { name: "fall-dashboard", alt: "Giao diện dashboard giám sát té ngã", className: "bottom-[7%] left-[16%] w-[58%] aspect-[16/10]", imageClassName: "object-top" },
    { name: "fall-mobile", alt: "Giao diện cảnh báo té ngã trên điện thoại", className: "right-[6%] bottom-[12%] w-[25%] aspect-[380/780]", imageClassName: "object-top" },
  ],
  "pneumonia-detection-esp32": [
    { name: "pneumonia-esp32", alt: "Mạch ESP32 và điện thoại hiển thị kết quả X-quang", className: BACK },
    { name: "pneumonia-xray", alt: "Ảnh X-quang phổi bình thường và viêm phổi", className: "right-[6%] bottom-[7%] w-[58%] aspect-[3/2]", imageClassName: "object-left" },
  ],
  "fpv-line-following-robot": [
    { name: "fpv-robot-cover", alt: "Xe robot FPV với ESP32-CAM và cảm biến dò vạch", className: "top-[7%] left-[6%] w-[72%] h-[86%]", imageClassName: "object-[50%_45%]" },
    { name: "fpv-robot-ui", alt: "Màn hình điều khiển xe trên điện thoại", className: "right-[6%] bottom-[12%] w-[31%] aspect-[477/858]", imageClassName: "object-top" },
  ],
  "sunflower-erp": [
    { name: "sunflower-erp-dashboard", alt: "Trang tổng quan của Sunflower ERP", className: BACK, imageClassName: "object-left-top" },
    { name: "sunflower-erp-map", alt: "Bản đồ khách hàng theo tỉnh thành", className: FRONT, imageClassName: "object-[70%_50%]" },
  ],
  "sunflower-corporate-website": [
    { name: "sunflower-web-home", alt: "Trang chủ website Sunflower", className: BACK, imageClassName: "object-[20%_50%]" },
    { name: "sunflower-web-products", alt: "Trang sản phẩm của website Sunflower", className: FRONT },
  ],
  "robot-phan-loai-rac": [
    { name: "trash-robot", alt: "Robot sáu bánh có pin mặt trời, băng chuyền và chổi quét", className: BACK },
    { name: "trash-robot-3d", alt: "Mô hình 3D của robot", className: "right-[6%] bottom-[7%] w-[50%] aspect-[4/3]" },
  ],
};

/** Ảnh bìa của thẻ dự án: khung cùng kích thước, ảnh xếp chồng lên nhau. Dự án mới dùng `cover_url`. */
export function ProjectCover({ project }: { project: Project }) {
  const shots = COVERS[project.slug];
  if (!shots) return <ProjectMedia project={project} className="aspect-[4/3] rounded-[18px]" />;
  return (
    <div className="relative aspect-[4/3] overflow-hidden rounded-[18px] bg-steel-line">
      {shots.map((shot) => (
        <div
          key={shot.name}
          className={cn(
            "absolute overflow-hidden rounded-[10px] bg-surface shadow-[0_14px_30px_-12px_rgb(10_10_10/0.5)] ring-[3px] ring-surface",
            shot.className,
          )}
        >
          <Image
            src={`/images/projects/${shot.name}.webp`}
            alt={shot.alt}
            fill
            sizes="(min-width: 1024px) 300px, (min-width: 768px) 40vw, 80vw"
            className={cn("object-cover", shot.imageClassName)}
          />
        </div>
      ))}
    </div>
  );
}
