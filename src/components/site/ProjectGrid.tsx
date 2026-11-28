"use client";

import Link from "next/link";
import { useState } from "react";
import { cn } from "@/lib/utils";
import type { ProjectDomain } from "./ProjectCard";

export type GridItem = {
  id: string;
  domains: ProjectDomain[];
  card: React.ReactNode;
};

const FILTERS: { id: "all" | ProjectDomain; label: string }[] = [
  { id: "all", label: "Tất cả" },
  { id: "it", label: "Dự án IT" },
  { id: "iot", label: "IoT" },
  { id: "edge-ai", label: "Edge AI" },
];

/**
 * Lưới dự án 3 cột bằng nhau (đồng đều, dễ quét mắt) kết hợp bộ lọc 4 nhóm chuẩn:
 * Tất cả · Dự án IT · IoT · Edge AI.
 */
export function ProjectGrid({
  items,
  totalCount,
  showAllLink = false,
}: {
  items: GridItem[];
  totalCount?: number;
  showAllLink?: boolean;
}) {
  const [filter, setFilter] = useState<"all" | ProjectDomain>("all");

  const visible = filter === "all" ? items : items.filter((it) => it.domains.includes(filter));
  const total = totalCount ?? items.length;

  return (
    <>
      <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
        <div
          className="inline-flex flex-wrap gap-1.5 rounded-2xl border border-steel-line bg-steel p-1.5 shadow-[inset_0_1px_2px_rgb(10_10_10/0.08)]"
          role="group"
          aria-label="Lọc dự án theo lĩnh vực"
        >
          {FILTERS.map((f) => {
            const active = filter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                aria-pressed={active}
                className={cn(
                  "rounded-xl px-4 py-2 font-mono text-xs font-medium tracking-[0.04em] transition-all",
                  active
                    ? "bg-ink text-white shadow-sm"
                    : "text-ink/70 hover:bg-surface/70 hover:text-ink",
                )}
              >
                {f.label}
              </button>
            );
          })}
        </div>

        <p className="font-mono text-xs text-muted">
          Đang hiển thị {visible.length} trên {total}
          {showAllLink ? (
            <>
              {" · "}
              <Link href="/projects" className="font-medium text-ink underline underline-offset-4">
                Xem tất cả
              </Link>
            </>
          ) : null}
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((it) => (
          <div key={it.id} className="h-full">
            {it.card}
          </div>
        ))}
      </div>

      {visible.length === 0 ? <p className="py-10 text-center text-muted">Chưa có dự án nào trong nhóm này.</p> : null}
    </>
  );
}
