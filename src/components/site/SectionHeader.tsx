import { Reveal } from "@/components/ui/Reveal";

/** Đầu mỗi section: nhãn nhỏ màu nhấn, tiêu đề lớn, ghi chú bên phải, đường kẻ dưới. */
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
        <p className="mb-2.5 text-sm font-semibold text-accent">{label}</p>
        <h2 className="font-display text-4xl leading-[1.04] font-semibold tracking-[-0.03em] md:text-[54px]">
          {title}
        </h2>
      </div>
      {note ? <p className="text-sm text-muted md:text-right">{note}</p> : null}
    </Reveal>
  );
}
