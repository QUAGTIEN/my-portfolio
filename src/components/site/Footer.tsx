import Link from "next/link";
import { getSocialLinks } from "@/lib/data/links";
import { getProfile } from "@/lib/data/profile";
import { getProjects } from "@/lib/data/projects";
import { NAV_ITEMS } from "@/lib/nav";
import { SocialIcon } from "./SocialIcon";

function ColTitle({ children }: { children: React.ReactNode }) {
  return <h3 className="mb-3 text-[15px] font-semibold">{children}</h3>;
}

const linkClass = "flex items-center gap-2 py-1.5 text-[15.5px] text-white/70 transition-colors hover:text-white";

/** Khối liên hệ (#contact) và chân trang. */
export async function Footer() {
  const [profile, links, projects] = await Promise.all([getProfile(), getSocialLinks(), getProjects()]);
  const email = links.find((l) => l.platform === "email");

  return (
    <>
      <section id="contact" className="mx-auto w-full max-w-[1240px] scroll-mt-[68px] px-5 py-18 md:px-12 md:py-28">
        <div className="rounded-[32px] bg-surface px-5 py-14 text-center md:rounded-[64px] md:px-10 md:py-22">
          <h2 className="mx-auto max-w-[680px] font-display text-[38px] leading-[1.1] font-medium tracking-[-0.04em] text-balance md:text-[60px]">
            Có ý tưởng về một thiết bị thông minh?
          </h2>
          <p className="mx-auto mt-4 max-w-[480px] text-[17px] leading-relaxed text-balance text-muted md:text-[19px]">
            Tôi luôn sẵn lòng trao đổi về AI trên thiết bị nhúng, IoT và cơ hội làm việc.
          </p>
          {email ? (
            <>
              <a
                href={email.url}
                className="liquid liquid-orange liquid-press mt-8 inline-flex rounded-full px-8 py-4 text-[17px] font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-highlight"
              >
                Gửi email cho tôi
              </a>
              <p className="mt-4 text-[15px] break-words text-muted select-all">{email.url.replace(/^mailto:/, "")}</p>
            </>
          ) : null}
        </div>
      </section>

      <footer data-surface="dark" className="liquid liquid-panel mx-2 mb-2 rounded-[32px] md:mx-5 md:mb-5 md:rounded-[64px]">
        <div className="mx-auto max-w-[1240px] px-5 pt-16 pb-9 md:px-12 md:pt-18">
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-[1.6fr_1fr_1.3fr_1fr] lg:gap-10">
            <div className="col-span-2 lg:col-span-1">
              <p className="font-display text-[26px] font-medium tracking-[-0.03em]">{profile.full_name}</p>
              <p className="mt-1 text-[15.5px] text-white/70">{profile.role}</p>
            </div>

            <nav aria-label="Điều hướng chân trang">
              <ColTitle>Điều hướng</ColTitle>
              {NAV_ITEMS.map((n) => (
                <Link key={n.id} href={`/#${n.id}`} className={linkClass}>
                  {n.label}
                </Link>
              ))}
            </nav>

            <div className="order-last col-span-2 lg:order-none lg:col-span-1">
              <ColTitle>Dự án</ColTitle>
              {projects.slice(0, 6).map((p) => (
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
                  <SocialIcon platform={l.platform} className="size-4" />
                  {l.label}
                </a>
              ))}
              {profile.cv_url ? (
                <a href={profile.cv_url} target="_blank" rel="noreferrer" className={linkClass}>
                  Tải CV
                </a>
              ) : null}
            </div>
          </div>
          <p className="mt-12 border-t border-white/12 pt-6 text-sm text-white/60">© 2026 {profile.full_name}</p>
        </div>
      </footer>
    </>
  );
}
