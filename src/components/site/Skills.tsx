import type { SkillGroupWithSkills } from "@/lib/types";
import { Reveal } from "@/components/ui/Reveal";
import { SkillsCarousel3D } from "./SkillsCarousel3D";

export function Skills({ groups }: { groups: SkillGroupWithSkills[] }) {
  return (
    <section id="skills" className="scroll-mt-28 py-16 md:py-22">
      <Reveal className="mb-8 flex flex-col gap-3 border-b border-line pb-6 md:flex-row md:items-end md:justify-between">
        <div className="flex items-baseline gap-4">
          <span className="inline-flex items-center gap-2 font-mono text-sm font-semibold tracking-[0.14em] text-accent">
            <span className="size-2.5 bg-highlight" aria-hidden />
            02
          </span>
          <h2 className="font-display text-5xl leading-none font-semibold tracking-[-0.035em] text-ink md:text-6xl">
            Kỹ năng
          </h2>
        </div>
        <p className="font-mono text-xs text-muted md:text-right">
          Kéo ngang hoặc bấm vào thẻ để xoay<span className="hidden md:inline"> · Rê chuột để tạm dừng</span>
        </p>
      </Reveal>
      <SkillsCarousel3D groups={groups} />
    </section>
  );
}
