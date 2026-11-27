import { ArrowUpRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import type { SocialLink } from "@/lib/types";
import { SocialIcon } from "./SocialIcon";

/** "https://github.com/username" → "github.com/username" */
function prettyUrl(url: string) {
  return url.replace(/^mailto:/, "").replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
}

export function Contact({ links }: { links: SocialLink[] }) {
  const email = links.find((l) => l.platform === "email");
  return (
    <section id="contact" className="scroll-mt-28 py-16 md:py-20">
      <Reveal>
        <div className="shadow-lift relative grid gap-10 overflow-hidden rounded-[34px] bg-ink p-8 text-white md:p-16 lg:grid-cols-[1.2fr_0.8fr]">
          <span
            aria-hidden
            className="pointer-events-none absolute -top-32 -right-32 size-[360px] rounded-full border-[60px] border-highlight/20"
          />
          <div className="relative">
            <p className="mb-3 flex items-center gap-2.5 font-mono text-[12px] font-medium tracking-[0.16em] text-highlight uppercase">
              <span className="size-2 bg-highlight" aria-hidden />
              04 · Liên hệ
            </p>
            <h2 className="font-display text-[clamp(40px,5.4vw,72px)] leading-[1.02] font-semibold tracking-[-0.035em]">
              Cùng xây một thiết bị <span className="text-highlight">thông minh hơn.</span>
            </h2>
            <p className="mt-5 mb-8 max-w-md text-[17px] leading-relaxed text-white/60">
              Tôi đang tìm cơ hội về AI / Embedded. Nhắn tôi qua bất kỳ kênh nào bên cạnh.
            </p>
            {email ? (
              <ButtonLink href={email.url} variant="highlight">
                Gửi email →
              </ButtonLink>
            ) : null}
          </div>

          <ul className="relative flex flex-col gap-2.5 self-end">
            {links.map((l) => (
              <li key={l.id}>
                <a
                  href={l.url}
                  {...(l.url.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                  className="group flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.06] px-5 py-4 font-medium transition-colors hover:border-highlight hover:bg-highlight hover:text-on-highlight"
                >
                  <span className="flex items-center gap-3">
                    <SocialIcon platform={l.platform} className="size-[18px] shrink-0" />
                    {l.label}
                  </span>
                  <span className="flex min-w-0 items-center gap-1.5 font-mono text-xs text-white/50 group-hover:text-on-highlight">
                    <span className="truncate">{prettyUrl(l.url)}</span>
                    <ArrowUpRight className="size-3.5 shrink-0" aria-hidden />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}
