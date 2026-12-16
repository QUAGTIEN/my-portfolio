import { BrainCircuit, Cloud, Cpu, ScanEye, Wrench, type LucideIcon } from "lucide-react";
import type { SkillGroupWithSkills } from "@/lib/types";
import { Reveal } from "@/components/ui/Reveal";

/** Biểu tượng theo tên nhóm; nhóm mới chưa có biểu tượng dùng `Wrench`. */
const GROUP_ICON: Record<string, LucideIcon> = {
  Embedded: Cpu,
  "Edge AI": BrainCircuit,
  "Computer Vision": ScanEye,
  "Web & Cloud": Cloud,
};

/** Kỹ năng: một tấm trắng, mỗi nhóm một cột. Trên desktop các hàng kỹ năng thẳng nhau giữa các cột (subgrid). */
export function Skills({ groups }: { groups: SkillGroupWithSkills[] }) {
  const rows = Math.max(1, ...groups.map((g) => g.skills.length));
  return (
    <section id="skills" className="scroll-mt-24 pt-2 pb-18 md:pt-5 md:pb-30">
      <Reveal className="text-center">
        <h2 className="font-display text-[42px] leading-[1.08] font-medium tracking-[-0.04em] md:text-[60px]">Kỹ năng</h2>
        <p className="mx-auto mt-4 max-w-[560px] text-[17px] leading-relaxed text-balance text-muted md:text-[19px]">
          Bốn mảng mình dùng để đưa một ý tưởng thành thiết bị chạy thật.
        </p>
      </Reveal>

      <Reveal className="mt-9 md:mt-14">
        <div
          className="grid gap-y-10 rounded-[32px] bg-surface px-6 py-8 sm:grid-cols-2 sm:gap-x-8 md:rounded-[64px] md:px-12 md:py-14 lg:grid-cols-4 lg:gap-0"
          style={{ "--rows": rows } as React.CSSProperties}
        >
          {groups.map((group) => {
            const Icon = GROUP_ICON[group.name] ?? Wrench;
            return (
              <div
                key={group.id}
                className="min-w-0 border-line lg:grid lg:grid-rows-subgrid lg:border-l lg:px-6 lg:[grid-row:span_calc(var(--rows)+1)] lg:first:border-l-0 lg:first:pl-2 lg:last:pr-0"
              >
                <div className="pb-5 lg:pb-7">
                  <span className="grid size-[46px] place-items-center rounded-xl bg-graphite text-white">
                    <Icon className="size-[22px]" strokeWidth={1.7} aria-hidden />
                  </span>
                  <h3 className="mt-5 font-display text-2xl leading-tight font-medium tracking-[-0.03em]">{group.name}</h3>
                  <p className="mt-2 text-base leading-normal text-pretty text-muted">{group.description}</p>
                </div>
                <ul className="grid gap-5 lg:grid-rows-subgrid lg:gap-0 lg:[grid-row:span_var(--rows)]">
                  {group.skills.map((skill) => (
                    <li key={skill.id} className="lg:pb-5">
                      <p className="text-[16.5px] leading-snug font-semibold tracking-[-0.01em]">{skill.name}</p>
                      <p className="mt-0.5 text-[15px] leading-snug text-balance text-muted">{skill.detail}</p>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </Reveal>
    </section>
  );
}
