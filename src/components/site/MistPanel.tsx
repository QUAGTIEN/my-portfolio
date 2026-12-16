import { cn } from "@/lib/utils";

/** Tấm nền xanh sương bo góc lớn, rộng gần hết màn hình; nội dung bên trong vẫn theo khung 1240px. */
export function MistPanel({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className="relative left-1/2 -ml-[50vw] w-screen px-2 md:px-5">
      <div
        className={cn(
          "rounded-[32px] bg-linear-to-b from-mist to-mist-soft py-16 md:rounded-[64px] md:pt-26 md:pb-28",
          className,
        )}
      >
        <div className="mx-auto max-w-[1240px] px-3 sm:px-5 md:px-12 xl:px-7">{children}</div>
      </div>
    </div>
  );
}
