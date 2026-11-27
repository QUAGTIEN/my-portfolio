import ReactMarkdown from "react-markdown";
import { Emphasis } from "@/components/ui/Emphasis";
import { Reveal } from "@/components/ui/Reveal";
import type { Profile } from "@/lib/types";
import { SectionHeader } from "./SectionHeader";

export function About({ profile }: { profile: Profile }) {
  return (
    <section id="about" className="scroll-mt-28 py-16 md:py-20">
      <SectionHeader
        label="01 · About me"
        title={<Emphasis text={profile.headline} />}
        note={profile.location ? `Đang sống tại ${profile.location}` : undefined}
      />
      <Reveal className="shadow-soft grid overflow-hidden rounded-[28px] border border-line bg-surface lg:grid-cols-[1.35fr_0.65fr]">
        <div className="p-7 md:p-10">
          <div className="[&>p]:mb-4 [&>p]:leading-relaxed [&>p]:text-muted [&>p:first-child]:mb-6 [&>p:first-child]:font-display [&>p:first-child]:text-2xl [&>p:first-child]:leading-tight [&>p:first-child]:font-medium [&>p:first-child]:tracking-[-0.02em] [&>p:first-child]:text-ink md:[&>p:first-child]:text-[30px] [&_strong]:font-medium [&_strong]:text-accent-display">
            <ReactMarkdown>{profile.bio}</ReactMarkdown>
          </div>
        </div>
        {profile.facts.length > 0 ? (
          <dl className="flex flex-col justify-center gap-px border-t border-line bg-line lg:border-t-0 lg:border-l">
            {profile.facts.map((f, i) => (
              <div key={f.label} className="flex flex-1 flex-col justify-center bg-bg/60 px-7 py-6">
                <dt className="font-mono text-[11px] tracking-[0.14em] text-muted uppercase">
                  <span className="text-accent">0{i + 1}</span> · {f.label}
                </dt>
                <dd className="mt-1 font-display text-lg leading-snug font-semibold">{f.value}</dd>
              </div>
            ))}
          </dl>
        ) : null}
      </Reveal>
    </section>
  );
}
