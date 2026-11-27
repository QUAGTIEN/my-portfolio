import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { getSocialLinks } from "@/lib/data/links";
import { getProfile } from "@/lib/data/profile";
import { getProjects } from "@/lib/data/projects";
import { NAV_ITEMS } from "@/lib/nav";
import { FooterClock } from "./FooterClock";
import { SocialIcon } from "./SocialIcon";

function ColTitle({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="mb-4 flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.16em] text-white/55 uppercase">
      <span className="size-[7px] bg-highlight" aria-hidden />
      {children}
    </h3>
  );
}

const linkClass =
  "group flex items-center gap-2 py-1.5 text-[15px] text-white/80 transition-colors hover:text-white before:h-[1.5px] before:w-0 before:bg-highlight before:transition-[width] before:duration-300 hover:before:w-3.5";

/** Chân trang kiêm phần liên hệ (#contact). Nền tối, có đường mạch trang trí. */
export async function Footer() {
  const [profile, links, projects] = await Promise.all([getProfile(), getSocialLinks(), getProjects()]);
  const email = links.find((l) => l.platform === "email");

  return (
    <footer id="contact" data-surface="dark" className="relative mt-10 scroll-mt-20 overflow-hidden bg-ink text-white">
      {/* Đường mạch trang trí */}
      <svg aria-hidden className="pointer-events-none absolute inset-0 size-full" viewBox="0 0 1440 520" preserveAspectRatio="none" fill="none">
        <g className="stroke-white/[0.07]" strokeWidth="1.5">
          <path d="M1440 36H1180l-30 30H980" />
          <path d="M0 395H120l30 30H470" />
        </g>
        <circle cx="980" cy="66" r="3.5" className="fill-highlight" />
        <circle cx="470" cy="425" r="3.5" className="fill-white/20" />
      </svg>

      <div className="relative mx-auto max-w-[1240px] px-5 md:px-12">
        <div className="grid gap-12 pt-20 pb-14 md:grid-cols-2 lg:grid-cols-[1.3fr_0.7fr_0.8fr_0.7fr] lg:gap-10">
          <div>
            <h2 className="font-display text-[clamp(38px,4.4vw,56px)] leading-[1.02] font-semibold tracking-[-0.035em]">
              Có ý tưởng về một <span className="text-highlight">thiết bị thông minh?</span>
            </h2>
            <p className="mt-4 mb-7 max-w-[400px] leading-relaxed text-white/60">
              Tôi luôn sẵn lòng trao đổi về AI trên thiết bị nhúng, IoT và cơ hội làm việc.
            </p>
            {email ? (
              <a
                href={email.url}
                className="group inline-flex items-center gap-2.5 rounded-xl border border-white/15 px-4 py-3 font-mono text-[13.5px] transition-colors hover:border-highlight hover:text-highlight"
              >
                <SocialIcon platform="email" className="size-4" />
                {email.url.replace(/^mailto:/, "")}
                <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
              </a>
            ) : null}
          </div>

          <nav aria-label="Điều hướng chân trang">
            <ColTitle>Điều hướng</ColTitle>
            {NAV_ITEMS.map((n) => (
              <Link key={n.id} href={`/#${n.id}`} className={linkClass}>
                {n.label}
              </Link>
            ))}
          </nav>

          <div>
            <ColTitle>Dự án</ColTitle>
            {projects.slice(0, 5).map((p) => (
              <Link key={p.id} href={`/projects/${p.slug}`} className={linkClass}>
                {p.title}
              </Link>
            ))}
          </div>

          <div>
            <ColTitle>Kết nối</ColTitle>
            {links.map((l) => (
              <a
                key={l.id}
                href={l.url}
                {...(l.url.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                className={linkClass}
              >
                <SocialIcon platform={l.platform} className="size-4 text-white/60 transition-colors group-hover:text-highlight" />
                {l.label}
              </a>
            ))}
            {profile.cv_url ? (
              <a href={profile.cv_url} target="_blank" rel="noreferrer" className={linkClass}>
                Tải CV ↗
              </a>
            ) : null}
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/10 py-6 font-mono text-[12px] text-white/50 md:flex-row md:items-center md:justify-between">
          <span>© 2026 {profile.full_name}</span>
          <span className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <FooterClock />
            <span>Next.js · Supabase · Vercel</span>
          </span>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 self-start rounded-lg border border-white/15 px-3 py-2 text-white/80 transition-colors hover:border-highlight hover:text-highlight md:self-auto"
          >
            <ArrowUp className="size-3.5" aria-hidden /> Lên đầu trang
          </a>
        </div>

        <p
          aria-hidden
          className="-mx-1.5 -mb-[0.16em] font-display text-[clamp(64px,13vw,186px)] leading-[0.8] font-bold tracking-[-0.05em] whitespace-nowrap text-transparent select-none [-webkit-text-stroke:1px_color-mix(in_srgb,white_16%,transparent)]"
        >
          {profile.full_name.toUpperCase()}
        </p>
      </div>
    </footer>
  );
}
