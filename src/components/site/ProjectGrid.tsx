"use client";

import Link from "next/link";
import { useState } from "react";
import { cn } from "@/lib/utils";
import type { ProjectDomain } from "./ProjectCard";

export type GridItem = {
  id: string;
  domains: ProjectDomain[];
  card: React.ReactNode;
  wideCard?: React.ReactNode;
};

const FILTERS: { id: "all" | ProjectDomain; label: string }[] = [
  { id: "all", label: "Tất cả" },
  { id: "it", label: "Dự án IT" },
  { id: "iot", label: "IoT" },
  { id: "edge-ai", label: "Edge AI" },
];

/**
 * Lưới dự án Bento bất đối xứng kết hợp bộ lọc 4 nhóm chuẩn:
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
  const useBento = filter === "all" && visible.length >= 4;

  // Nhịp Bento 12 cột: hàng 1 (7+5), hàng 2 (5+7), hàng 3 (6+6) — không thừa ô trống
  const spanClass = (i: number) => {
    if (!useBento) return "lg:col-span-6";
    const pattern = [
      "lg:col-span-7",
      "lg:col-span-5",
      "lg:col-span-5",
      "lg:col-span-7",
      "lg:col-span-6",
      "lg:col-span-6",
    ];
    return pattern[i % pattern.length];
  };

  const isWideSlot = (i: number) => useBento && (i % 6 === 0 || i % 6 === 3);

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

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-12">
        {visible.map((it, i) => {
          const wide = isWideSlot(i);
          return (
            <div key={it.id} className={spanClass(i)}>
              {wide && it.wideCard ? it.wideCard : it.card}
            </div>
          );
        })}
      </div>

      {visible.length === 0 ? <p className="py-10 text-center text-muted">Chưa có dự án nào trong nhóm này.</p> : null}
    </>
  );
}
