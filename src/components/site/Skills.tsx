import type { SkillGroupWithSkills } from "@/lib/types";
import { SectionHeader } from "./SectionHeader";
import { SkillsCarousel3D } from "./SkillsCarousel3D";

export function Skills({ groups }: { groups: SkillGroupWithSkills[] }) {
  return (
    <section id="skills" className="scroll-mt-28 py-16 md:py-20">
      <SectionHeader
        label="02 · Kỹ năng"
        title="Từ con chip đến đám mây"
        note="Kéo ngang hoặc bấm vào màn hình để xoay 3D · Rê chuột để tạm dừng"
      />
      <SkillsCarousel3D groups={groups} />
    </section>
  );
}
