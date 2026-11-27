import { Reveal } from "@/components/ui/Reveal";

/** Đầu mỗi section: nhãn monospace có ô vuông cam, tiêu đề lớn, ghi chú bên phải, đường kẻ dưới. */
export function SectionHeader({
  label,
  title,
  note,
}: {
  label: string;
  title: React.ReactNode;
  note?: React.ReactNode;
}) {
  return (
    <Reveal className="mb-8 flex flex-col gap-4 border-b border-line pb-7 md:flex-row md:items-end md:justify-between">
      <div>
        <p className="mb-3 flex items-center gap-2.5 font-mono text-[12px] font-medium tracking-[0.16em] text-accent uppercase">
          <span className="size-2 bg-highlight" aria-hidden />
          {label}
        </p>
        <h2 className="max-w-[820px] font-display text-4xl leading-[1.04] font-semibold tracking-[-0.03em] md:text-[54px]">
          {title}
        </h2>
      </div>
      {note ? <p className="font-mono text-xs text-muted md:text-right">{note}</p> : null}
    </Reveal>
  );
}
