import type { Stat } from "@/lib/types";
import { cn } from "@/lib/utils";

type Row = { label: string; value: string };

/** Đường sparkline xác định theo seed (luôn giống nhau giữa server và client). */
function sparkPath(seed: number, points = 24) {
  let v = 50;
  let d = "";
  for (let i = 0; i < points; i++) {
    v += Math.sin(i * 0.7 + seed) * 8 + Math.cos(i * 1.3 + seed * 2) * 5;
    const x = ((i / (points - 1)) * 200).toFixed(1);
    const y = Math.min(58, Math.max(2, 60 - v * 0.6)).toFixed(1);
    d += `${i ? "L" : "M"}${x} ${y}`;
  }
  return d;
}

/**
 * Màn hình dashboard thu nhỏ, dùng làm ảnh minh hoạ khi dự án chưa có ảnh bìa.
 */
export function DeviceScreen({
  title,
  stats,
  rows,
  seed = 1,
  className,
}: {
  title: string;
  stats: Stat[];
  rows: Row[];
  seed?: number;
  className?: string;
}) {
  return (
    <div
      aria-hidden
      className={cn(
        "overflow-hidden rounded-[10px] bg-screen text-white shadow-[0_24px_50px_-12px_rgb(0_0_0/0.35)]",
        className,
      )}
    >
      <div className="h-1.5 bg-highlight" />
      <div className="flex items-center justify-between px-3 py-2 text-[9px] text-white/55">
        <span className="truncate">{title}</span>
        <span className="h-2.5 w-14 rounded bg-white/10" />
      </div>
      <div className="grid grid-cols-3 gap-1.5 px-3">
        {stats.slice(0, 3).map((s) => (
          <div key={s.label} className="min-w-0 rounded-md bg-white/[0.06] px-2 py-1.5">
            <div className="truncate text-[7px] text-white/50">{s.label}</div>
            <div className="truncate text-[12px] font-semibold">{s.value}</div>
          </div>
        ))}
      </div>
      <svg viewBox="0 0 200 60" preserveAspectRatio="none" className="block h-14 w-full px-3 pt-2">
        <path d={sparkPath(seed)} className="stroke-highlight" strokeWidth="1.6" fill="none" vectorEffect="non-scaling-stroke" />
      </svg>
      <div className="px-3 pt-1 pb-3">
        {rows.slice(0, 3).map((r, i) => (
          <div key={r.label} className="flex justify-between gap-2 border-t border-white/[0.07] py-1 text-[7.5px] text-white/55">
            <span className="truncate">{r.label}</span>
            {i === 0 ? (
              <span className="shrink-0 rounded-sm bg-highlight/20 px-1.5 text-highlight">{r.value}</span>
            ) : (
              <span className="truncate">{r.value}</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
