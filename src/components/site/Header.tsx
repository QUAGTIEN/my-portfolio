import { Download } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { getSocialLinks } from "@/lib/data/links";
import { getProfile } from "@/lib/data/profile";
import type { SocialLink } from "@/lib/types";
import { HeaderShell } from "./HeaderShell";
import { Logo } from "./Logo";
import { NavPills } from "./NavPills";
import { SocialIcon } from "./SocialIcon";

function SocialButtons({ links }: { links: SocialLink[] }) {
  return (
    <ul className="flex items-center gap-1.5">
      {links.map((l) => (
        <li key={l.id}>
          <a
            href={l.url}
            {...(l.url.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
            aria-label={l.label}
            title={l.label}
            className="grid size-10 place-items-center rounded-xl border border-line bg-surface text-ink transition hover:-translate-y-0.5 hover:border-highlight hover:bg-highlight hover:text-on-highlight"
          >
            <SocialIcon platform={l.platform} />
          </a>
        </li>
      ))}
    </ul>
  );
}

export async function Header() {
  const [profile, links] = await Promise.all([getProfile(), getSocialLinks()]);
  const cta = profile.cv_url ? (
    <ButtonLink href={profile.cv_url} className="px-4 py-2.5 text-sm">
      <Download className="size-4" aria-hidden /> CV
    </ButtonLink>
  ) : (
    <ButtonLink href="/#contact" className="px-4 py-2.5 text-sm">
      Liên hệ
    </ButtonLink>
  );

  return (
    <HeaderShell>
      <Logo name={profile.full_name} />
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
        <span className="hidden h-6 w-px bg-line lg:block" aria-hidden />
        {cta}
      </div>
    </HeaderShell>
  );
}
