import Link from "next/link";
import { getSocialLinks } from "@/lib/data/links";
import { getProfile } from "@/lib/data/profile";
import type { SocialLink } from "@/lib/types";
import { HeaderShell } from "./HeaderShell";
import { NavPills } from "./NavPills";
import { SocialIcon } from "./SocialIcon";

function SocialButtons({ links }: { links: SocialLink[] }) {
  return (
    <ul className="flex items-center gap-1">
      {links.map((l) => (
        <li key={l.id}>
          <a
            href={l.url}
            {...(l.url.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
            aria-label={l.label}
            title={l.label}
            className="grid size-9 place-items-center rounded-lg text-muted transition-colors hover:bg-surface hover:text-ink group-data-[tone=dark]/hdr:text-white/75 group-data-[tone=dark]/hdr:hover:bg-white/10 group-data-[tone=dark]/hdr:hover:text-white"
          >
            <SocialIcon platform={l.platform} className="size-[17px]" />
          </a>
        </li>
      ))}
    </ul>
  );
}

function Brand({ name, role }: { name: string; role: string }) {
  return (
    <Link href="/" className="group flex items-center gap-3" aria-label={`${name}, trang chủ`}>
      <span className="grid size-9 place-items-center rounded-[10px] bg-ink transition-transform duration-300 group-hover:-rotate-6 group-data-[tone=dark]/hdr:bg-white/10 group-data-[tone=dark]/hdr:ring-1 group-data-[tone=dark]/hdr:ring-white/15">
        <svg viewBox="0 0 40 40" className="size-6" fill="none" aria-hidden>
          <path d="M11 8v10a6 6 0 0 0 6 6h12M11 32v-8" className="stroke-white" strokeWidth="3" strokeLinecap="round" />
          <circle cx="11" cy="8" r="4" className="fill-ink stroke-white" strokeWidth="3" />
          <circle cx="11" cy="32" r="4" className="fill-ink stroke-white" strokeWidth="3" />
          <circle cx="30" cy="24" r="5" className="fill-highlight" />
        </svg>
      </span>
      <span className="leading-tight">
        <span className="block font-display text-[15px] font-semibold tracking-tight group-data-[tone=dark]/hdr:text-white">
          {name}
        </span>
        <span className="block font-mono text-[11px] text-muted group-data-[tone=dark]/hdr:text-white/60">{role}</span>
      </span>
    </Link>
  );
}

/** Nút liên hệ có đèn LED xanh (sẵn sàng nhận việc). */
function ContactButton({ available }: { available: boolean }) {
  return (
    <Link
      href="/#contact"
      className="group inline-flex items-center gap-2.5 rounded-xl bg-ink px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-ink/85 group-data-[tone=dark]/hdr:bg-highlight group-data-[tone=dark]/hdr:hover:brightness-110"
      title={available ? "Sẵn sàng nhận việc" : undefined}
    >
      <span className="relative inline-flex size-2" aria-hidden>
        {available ? (
          <span className="absolute inset-0 rounded-full bg-online opacity-70 motion-safe:animate-ping" />
        ) : null}
        <span className={available ? "relative size-2 rounded-full bg-online" : "relative size-2 rounded-full bg-white/40"} />
      </span>
      Liên hệ
    </Link>
  );
}

export async function Header() {
  const [profile, links] = await Promise.all([getProfile(), getSocialLinks()]);
  const cta = <ContactButton available={profile.open_to_work} />;

  return (
    <HeaderShell>
      <Brand name={profile.full_name} role={profile.role} />
      <NavPills
        extra={
          <div className="flex items-center justify-between gap-3">
            <SocialButtons links={links} />
            {cta}
          </div>
        }
      />
      <div className="hidden items-center gap-3 md:flex">
        <div className="hidden lg:block">
          <SocialButtons links={links} />
        </div>
        {cta}
      </div>
    </HeaderShell>
  );
}
