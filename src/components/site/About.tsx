import Image from "next/image";
import ReactMarkdown from "react-markdown";
import { Reveal } from "@/components/ui/Reveal";
import type { Profile } from "@/lib/types";
import { SectionHeader } from "./SectionHeader";

function Portrait({ profile }: { profile: Profile }) {
  return (
    <div className="relative min-h-[380px] overflow-hidden rounded-[26px] bg-tint">
      {profile.avatar_url ? (
        <Image
          src={profile.avatar_url}
          alt={profile.full_name}
          fill
          sizes="(min-width: 1024px) 440px, 100vw"
          className="object-cover"
        />
      ) : (
        <svg viewBox="0 0 400 420" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full" aria-hidden>
          <circle cx="200" cy="170" r="70" className="fill-surface" />
          <path d="M70 420c0-80 60-140 130-140s130 60 130 140z" className="fill-surface" />
          <circle cx="320" cy="80" r="26" className="fill-highlight" />
          <path d="M40 60h60v40" className="stroke-highlight" strokeWidth="3" fill="none" />
          <circle cx="100" cy="100" r="6" className="fill-highlight" />
        </svg>
      )}
      <div className="absolute bottom-5 left-5 rounded-xl bg-surface px-4 py-2.5 text-[13px]">
        <div className="font-display text-base font-semibold">{profile.full_name}</div>
        <div className="text-muted">
          {profile.role}
          {profile.location ? ` · ${profile.location}` : ""}
        </div>
      </div>
    </div>
  );
}

export function About({ profile }: { profile: Profile }) {
  return (
    <section id="about" className="scroll-mt-24 py-16 md:py-20">
      <SectionHeader
        label="01 · About me"
        title={
          <>
            Người đứng giữa
            <br />
            phần cứng và AI
          </>
        }
        note={profile.location ? `Đang sống tại ${profile.location}` : undefined}
      />
      <Reveal className="grid gap-5 lg:grid-cols-[0.8fr_1.2fr]">
        <Portrait profile={profile} />
        <div className="rounded-[26px] bg-surface p-7 md:p-10">
          <div className="[&>p]:mb-4 [&>p]:leading-relaxed [&>p]:text-muted [&>p:first-child]:mb-6 [&>p:first-child]:font-display [&>p:first-child]:text-2xl [&>p:first-child]:leading-tight [&>p:first-child]:font-medium [&>p:first-child]:tracking-[-0.02em] [&>p:first-child]:text-ink md:[&>p:first-child]:text-[30px] [&_strong]:font-medium [&_strong]:text-accent-display">
            <ReactMarkdown>{profile.bio}</ReactMarkdown>
          </div>
          {profile.facts.length > 0 ? (
            <dl className="mt-7 grid gap-3 sm:grid-cols-3">
              {profile.facts.map((f) => (
                <div key={f.label} className="rounded-2xl bg-bg p-4">
                  <dt className="text-xs text-muted">{f.label}</dt>
                  <dd className="font-display text-[17px] font-semibold">{f.value}</dd>
                </div>
              ))}
            </dl>
          ) : null}
        </div>
      </Reveal>
    </section>
  );
}
