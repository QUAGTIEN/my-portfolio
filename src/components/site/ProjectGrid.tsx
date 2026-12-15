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
  { id: "edge-ai", label: "Edge AI" },
  { id: "iot", label: "IoT" },
  { id: "web", label: "Web" },
];

/** Lưới dự án 3 cột, các thẻ bằng nhau, có bộ lọc Tất cả · Edge AI · IoT · Web. `heading` nằm cùng hàng với bộ lọc. */
export function ProjectGrid({
  items,
  heading,
  showAllLink = false,
}: {
  items: GridItem[];
  heading?: React.ReactNode;
  showAllLink?: boolean;
}) {
  const [filter, setFilter] = useState<"all" | ProjectDomain>("all");
  const visible = filter === "all" ? items : items.filter((it) => it.domains.includes(filter));

  return (
    <>
      <div className="mb-8 flex flex-col gap-5 md:mb-11 md:flex-row md:items-end md:justify-between">
        {heading}
        <div className="flex flex-wrap gap-x-7 gap-y-2" role="group" aria-label="Lọc dự án theo lĩnh vực">
          {FILTERS.map((f) => {
            const active = filter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                aria-pressed={active}
                className={cn(
                  "cursor-pointer border-b-[3px] py-1.5 text-base font-semibold transition-colors md:text-[17px]",
                  active ? "border-highlight text-ink" : "border-transparent text-muted hover:text-ink",
                )}
              >
                {f.label}
              </button>
            );
          })}
        </div>
      </div>

      {visible.length === 0 ? (
        <p className="py-10 text-center text-muted">Chưa có dự án nào trong nhóm này.</p>
      ) : (
        <div className="grid gap-5 md:auto-rows-fr md:grid-cols-2 lg:grid-cols-3">
          {visible.map((it) => (
            <div key={it.id} className="h-full">
              {it.card}
            </div>
          ))}
        </div>
      )}

      {showAllLink ? (
        <p className="mt-12">
          <Link href="/projects" className="font-semibold underline underline-offset-4 hover:text-accent">
            Xem tất cả dự án
          </Link>
        </p>
      ) : null}
    </>
  );
}
