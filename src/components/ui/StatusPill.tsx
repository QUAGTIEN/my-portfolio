import { cn } from "@/lib/utils";

/** Nhãn trạng thái nền highlight, có chấm tròn phía trước. */
export function StatusPill({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 self-start rounded-lg bg-highlight px-3 py-1.5 text-[13px] font-medium text-on-highlight",
        className,
      )}
    >
      <span className="size-1.5 rounded-full bg-current" aria-hidden />
      {children}
    </span>
  );
}

/** Chấm nhấp nháy báo "đang hoạt động". */
export function LiveDot({ className }: { className?: string }) {
  return (
    <span className={cn("relative inline-flex size-2", className)} aria-hidden>
      <span className="absolute inset-0 rounded-full bg-highlight opacity-60 motion-safe:animate-ping" />
      <span className="relative size-2 rounded-full bg-highlight" />
    </span>
  );
}
