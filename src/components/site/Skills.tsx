import { BrainCircuit, Cloud, Code, Cpu, ScanEye, Wifi, type LucideIcon } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import type { SkillGroupWithSkills } from "@/lib/types";
import { cn } from "@/lib/utils";
import { SectionHeader } from "./SectionHeader";

/** Tên icon lưu trong DB (`skill_groups.icon`) → component lucide. */
const ICONS: Record<string, LucideIcon> = {
  cpu: Cpu,
  brain: BrainCircuit,
  wifi: Wifi,
  cloud: Cloud,
  code: Code,
  eye: ScanEye,
};

export function Skills({ groups }: { groups: SkillGroupWithSkills[] }) {
  return (
    <section id="skills" className="scroll-mt-28 py-16 md:py-20">
      <SectionHeader
        label="02 · Kỹ năng"
        title="Từ con chip đến đám mây"
        note="Mỗi kỹ năng kèm việc tôi đã làm với nó"
      />
      <div className="grid gap-5 lg:grid-cols-2">
        {groups.map((g, gi) => {
          const Icon = ICONS[g.icon ?? ""] ?? Code;
          return (
            <Reveal key={g.id} delay={gi * 70} className="h-full">
              <article className="shadow-soft group h-full rounded-[26px] border border-line bg-surface p-6 transition duration-300 hover:-translate-y-1 hover:shadow-lift md:p-7">
                <header className="mb-4 flex items-start gap-4">
                  <span
                    className={cn(
                      "grid size-12 shrink-0 place-items-center rounded-2xl transition-colors",
                      "bg-ink text-white group-hover:bg-highlight group-hover:text-on-highlight",
                    )}
                  >
                    <Icon className="size-6" strokeWidth={1.8} aria-hidden />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] tracking-[0.14em] text-accent uppercase">
                      {String(gi + 1).padStart(2, "0")} / {String(groups.length).padStart(2, "0")}
                    </p>
                    <h3 className="font-display text-2xl leading-tight font-semibold tracking-[-0.02em]">{g.name}</h3>
                    <p className="mt-1 text-sm text-muted">{g.description}</p>
                  </div>
                </header>

                <ul className="divide-y divide-line border-t border-line">
                  {g.skills.map((s) => (
                    <li
                      key={s.id}
                      className="group/row grid gap-x-5 gap-y-0.5 py-3.5 sm:grid-cols-[minmax(0,190px)_1fr]"
                    >
                      <span className="flex items-start gap-2.5 text-[15px] font-semibold transition-transform duration-300 group-hover/row:translate-x-1">
                        <span
                          className="mt-[7px] size-1.5 shrink-0 rotate-45 bg-highlight transition-transform duration-300 group-hover/row:scale-150 group-hover/row:rotate-[135deg]"
                          aria-hidden
                        />
                        {s.name}
                      </span>
                      {s.detail ? (
                        <span className="pl-4 text-[14px] leading-relaxed text-muted transition-colors duration-300 group-hover/row:text-ink sm:pl-0">
                          {s.detail}
                        </span>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
