import type { Skill, SkillGroupWithSkills } from "@/lib/types";
import { Reveal } from "@/components/ui/Reveal";

/** Danh sách kỹ năng dạng bảng: mỗi nhóm một hàng, tên nhóm bên trái, kỹ năng chia 2 cột bên phải. */
export function Skills({ groups }: { groups: SkillGroupWithSkills[] }) {
  return (
    <section id="skills" className="scroll-mt-28 py-16 md:py-22">
      <Reveal className="mb-8 flex flex-col gap-4 md:mb-11 md:flex-row md:items-end md:justify-between">
        <h2 className="font-display text-5xl leading-none font-bold tracking-[-0.045em] md:text-7xl">Kỹ năng</h2>
        <p className="max-w-[380px] text-lg leading-normal text-balance text-muted">
          Bốn mảng mình dùng để đưa một ý tưởng thành thiết bị chạy thật.
        </p>
      </Reveal>

      <div className="border-t-2 border-ink">
        {groups.map((group) => (
          <SkillRow key={group.id} group={group} />
        ))}
      </div>
    </section>
  );
}

function SkillRow({ group }: { group: SkillGroupWithSkills }) {
  const half = Math.ceil(group.skills.length / 2);
  return (
    <Reveal className="grid gap-x-12 gap-y-5 border-b border-line py-8 last:border-b-0 md:grid-cols-2 md:py-10 lg:grid-cols-[1.1fr_1fr_1fr]">
      <div className="md:col-span-2 lg:col-span-1">
        <h3 className="font-display text-[29px] leading-tight font-bold tracking-[-0.03em] md:text-[34px]">
          {group.name}
        </h3>
        <p className="mt-2 max-w-[320px] text-[17px] leading-normal text-balance text-muted">{group.description}</p>
      </div>
      <SkillList skills={group.skills.slice(0, half)} />
      <SkillList skills={group.skills.slice(half)} />
    </Reveal>
  );
}

function SkillList({ skills }: { skills: Skill[] }) {
  return (
    <ul className="grid content-start gap-5 md:gap-6">
      {skills.map((skill) => (
        <li key={skill.id}>
          <p className="text-[19px] leading-snug font-bold tracking-[-0.01em]">{skill.name}</p>
          <p className="mt-0.5 text-base leading-snug text-muted">{skill.detail}</p>
        </li>
      ))}
    </ul>
  );
}
