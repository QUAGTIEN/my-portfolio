import Image from "next/image";
import type { Project } from "@/lib/types";
import { cn } from "@/lib/utils";
import { DeviceScreen } from "./DeviceScreen";

function seedOf(slug: string) {
  return [...slug].reduce((n, c) => n + c.charCodeAt(0), 0) % 17;
}

/**
 * Ảnh minh hoạ dự án: dùng ảnh bìa nếu có, nếu không thì vẽ màn hình dashboard từ dữ liệu dự án.
 * `variant="featured"` vẽ hai màn hình chồng nhau cho thẻ nổi bật.
 */
export function ProjectMedia({
  project,
  variant = "card",
  className,
}: {
  project: Project;
  variant?: "card" | "featured";
  className?: string;
}) {
  if (project.cover_url) {
    return (
      <div className={cn("relative overflow-hidden bg-tint", className)}>
        <Image
          src={project.cover_url}
          alt={project.title}
          fill
          sizes={variant === "featured" ? "(min-width: 1024px) 680px, 100vw" : "(min-width: 1024px) 400px, 100vw"}
          className="object-cover"
        />
      </div>
    );
  }

  const seed = seedOf(project.slug);
  const rows = project.specs.slice(1).map((s) => ({ label: s.label, value: s.value }));

  if (variant === "featured") {
    return (
      <div className={cn("relative overflow-hidden bg-tint", className)}>
        <DeviceScreen
          title={`${project.title} · Dashboard`}
          stats={project.metrics}
          rows={rows}
          seed={seed}
          className="absolute top-[18%] -left-[6%] w-[62%]"
        />
        <DeviceScreen
          title={`${project.category} · Live`}
          stats={[...project.metrics].reverse()}
          rows={[{ label: "Trạng thái", value: "OK" }, ...rows]}
          seed={seed + 3}
          className="absolute top-[30%] left-[44%] w-[62%]"
        />
      </div>
    );
  }

  return (
    <div className={cn("relative overflow-hidden bg-tint", className)}>
      <DeviceScreen
        title={project.title}
        stats={project.metrics}
        rows={rows}
        seed={seed}
        className="absolute top-[14%] left-[10%] w-[80%] transition duration-500 group-hover:-translate-y-1.5"
      />
    </div>
  );
}
