"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { cn } from "@/lib/utils";

export type GridItem = { id: string; tags: string[]; card: React.ReactNode };

/**
 * Lưới dự án có bộ lọc theo tag. Thẻ dự án được render ở server và truyền vào qua `card`.
 * `maxFilters`: số tag phổ biến nhất hiển thị thành nút lọc.
 */
export function ProjectGrid({
  items,
  maxFilters = 5,
  totalCount,
  showAllLink = false,
}: {
  items: GridItem[];
  maxFilters?: number;
  totalCount?: number;
  showAllLink?: boolean;
}) {
  const [filter, setFilter] = useState<string | null>(null);

  const filters = useMemo(() => {
    const count = new Map<string, number>();
    items.forEach((it) => it.tags.forEach((t) => count.set(t, (count.get(t) ?? 0) + 1)));
    return [...count.entries()]
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .slice(0, maxFilters)
      .map(([tag]) => tag);
  }, [items, maxFilters]);

  const visible = filter ? items.filter((it) => it.tags.includes(filter)) : items;
  const total = totalCount ?? items.length;

  return (
    <>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Lọc dự án">
          {[null, ...filters].map((tag) => (
            <button
              key={tag ?? "all"}
              type="button"
              onClick={() => setFilter(tag)}
              aria-pressed={filter === tag}
              className={cn(
                "rounded-xl px-4 py-2 text-sm font-medium transition-colors",
                filter === tag ? "bg-ink text-white" : "bg-surface text-muted hover:text-ink",
              )}
            >
              {tag ?? "Tất cả"}
            </button>
          ))}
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
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((it) => (
          <div key={it.id}>{it.card}</div>
        ))}
      </div>
      {visible.length === 0 ? <p className="py-10 text-center text-muted">Chưa có dự án nào với tag này.</p> : null}
    </>
  );
}
