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
    <section id="skills" className="scroll-mt-24 py-16 md:py-20">
      <SectionHeader
        label="02 · Kỹ năng"
        title="Từ con chip đến đám mây"
        note={`${groups.length} nhóm kỹ năng chính`}
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {groups.map((g, i) => {
          const Icon = ICONS[g.icon ?? ""] ?? Code;
          const featured = i === 1;
          return (
            <Reveal key={g.id} delay={i * 80} className="h-full">
              <article className="h-full rounded-[22px] bg-surface p-6 transition motion-safe:hover:-translate-y-1">
                <div
                  className={cn(
                    "mb-10 grid size-12 place-items-center rounded-xl",
                    featured ? "bg-highlight text-on-highlight" : "bg-bg text-accent",
                  )}
                >
                  <Icon className="size-6" strokeWidth={1.8} aria-hidden />
                </div>
                <h3 className="mb-1.5 font-display text-2xl font-semibold tracking-[-0.02em]">{g.name}</h3>
                <p className="mb-5 text-sm text-muted">{g.description}</p>
                <ul className="flex flex-wrap gap-1.5">
                  {g.skills.map((s) => (
                    <li key={s.id} className="rounded-lg bg-bg px-2.5 py-1 text-xs font-medium">
                      {s.name}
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
