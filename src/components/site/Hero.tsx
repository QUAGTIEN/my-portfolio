import { ButtonLink } from "@/components/ui/Button";
import { Emphasis } from "@/components/ui/Emphasis";
import { LiveDot } from "@/components/ui/StatusPill";
import type { Profile } from "@/lib/types";

/** Tách "12ms" → ["12", "ms"] để phần đơn vị hiển thị nhỏ, màu nhấn. */
function splitStat(value: string) {
  const m = value.match(/^([\d.,]+)(.*)$/);
  return m ? [m[1], m[2]] : [value, ""];
}

export function Hero({ profile }: { profile: Profile }) {
  return (
    <section className="pt-10 pb-12 md:pt-16">
      <p className="mb-8 text-[13px] text-muted">
        <span className="font-medium text-ink underline underline-offset-4">Trang chủ</span>
        <span className="mx-2">/</span>Portfolio
      </p>

      <p className="mb-3 flex items-center gap-2.5 text-sm font-semibold text-accent">
        <LiveDot />
        {[profile.role, profile.location, profile.open_to_work ? "Sẵn sàng nhận việc" : null]
          .filter(Boolean)
          .join(" · ")}
      </p>

      <div className="grid items-end gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16">
        <h1 className="font-display text-[clamp(42px,6.2vw,84px)] leading-[1.02] font-semibold tracking-[-0.035em]">
          <Emphasis text={profile.headline} />
        </h1>
        <div>
          <p className="mb-6 text-lg leading-relaxed text-muted md:text-[19px]">{profile.intro}</p>
          <div className="flex flex-wrap gap-2.5">
            <ButtonLink href="/#projects">Xem dự án →</ButtonLink>
            {profile.cv_url ? (
              <ButtonLink href={profile.cv_url} variant="light">
                Tải CV
              </ButtonLink>
            ) : (
              <ButtonLink href="/#contact" variant="light">
                Liên hệ
              </ButtonLink>
            )}
          </div>
        </div>
      </div>

      {profile.hero_stats.length > 0 ? (
        <dl className="mt-14 grid grid-cols-2 gap-y-6 border-t border-line pt-6 md:grid-cols-4">
          {profile.hero_stats.map((s) => {
            const [num, unit] = splitStat(s.value);
            return (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-display text-[44px] leading-none font-semibold tracking-[-0.03em]">
                  {num}
                  {unit ? <sup className="ml-0.5 text-[22px] font-semibold text-accent-display">{unit}</sup> : null}
                </dd>
                <dd aria-hidden className="mt-2 text-sm text-muted">
                  {s.label}
                </dd>
              </div>
            );
          })}
        </dl>
      ) : null}
    </section>
  );
}
