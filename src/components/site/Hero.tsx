import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import type { Profile } from "@/lib/types";
import { ProfileCard } from "./ProfileCard";

/** Tách "12ms" → ["12", "ms"] để phần đơn vị hiển thị nhỏ, màu nhấn. */
function splitStat(value: string) {
  const m = value.match(/^([\d.,]+)(.*)$/);
  return m ? [m[1], m[2]] : [value, ""];
}

/** Hoạ tiết nền: đường mạch điện và vài ký tự nhị phân mờ. */
function HeroDecor() {
  const bits = [
    { t: "0 1", x: "62%", y: "6%" },
    { t: "1", x: "71%", y: "16%" },
    { t: "0 0", x: "88%", y: "4%" },
    { t: "1 0", x: "94%", y: "22%" },
    { t: "0", x: "56%", y: "28%" },
    { t: "1 1", x: "84%", y: "78%" },
  ];
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 hidden overflow-hidden lg:block">
      <svg className="absolute top-0 right-0 h-full w-1/2" viewBox="0 0 600 600" fill="none" preserveAspectRatio="xMaxYMid slice">
        <g className="stroke-line" strokeWidth="1.5">
          <path d="M600 90H470l-40 40H330" />
          <path d="M600 150H500l-30 30H400l-20 20" />
          <path d="M600 470H480l-40-40H360" />
          <path d="M600 520H430l-30 30H300" />
        </g>
        <g className="fill-line">
          <circle cx="330" cy="130" r="4" />
          <circle cx="380" cy="200" r="4" />
          <circle cx="360" cy="430" r="4" />
          <circle cx="300" cy="550" r="4" />
        </g>
        <circle cx="330" cy="130" r="4" className="fill-highlight" />
      </svg>
      {bits.map((b) => (
        <span key={b.x + b.y} className="absolute font-mono text-xs text-ink/15" style={{ left: b.x, top: b.y }}>
          {b.t}
        </span>
      ))}
    </div>
  );
}

export function Hero({ profile }: { profile: Profile }) {
  return (
    <section className="relative pt-12 pb-10 md:pt-20">
      <HeroDecor />

      <div className="grid items-center gap-12 lg:grid-cols-[1.3fr_0.7fr] lg:gap-10">
        <div>
          <p className="mb-5 flex items-center gap-2 font-mono text-[13px] tracking-[0.08em] text-muted">
            Xin chào, tôi là{" "}
            <span className="font-semibold tracking-[0.12em] text-ink uppercase">{profile.full_name}</span>
            <span className="size-2 rounded-full bg-highlight" aria-hidden />
          </p>
          <h1 className="font-display text-[clamp(52px,8vw,104px)] leading-[0.98] font-semibold tracking-[-0.04em]">
            {profile.full_name}
            <span className="text-highlight">.</span>
            <span className="mt-2 block text-[clamp(34px,4.8vw,62px)] leading-[1.05] tracking-[-0.035em] text-ink/45">
              {profile.role}.
            </span>
          </h1>
          <p className="mt-7 max-w-[600px] text-lg leading-relaxed text-muted md:text-[19px]">{profile.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/#projects" className="shadow-[0_12px_24px_-12px_rgb(10_10_10/0.5)]">
              Xem dự án <ArrowRight className="size-4" aria-hidden />
            </ButtonLink>
            <ButtonLink href="/#skills" variant="light" className="border border-line">
              Kỹ năng
            </ButtonLink>
            <ButtonLink href="/#contact" variant="light" className="border border-line">
              Liên hệ
            </ButtonLink>
          </div>
        </div>

        <ProfileCard profile={profile} />
      </div>

      {profile.hero_stats.length > 0 ? (
        <dl className="shadow-soft mt-14 grid grid-cols-2 overflow-hidden rounded-3xl border border-line bg-surface md:grid-cols-4">
          {profile.hero_stats.map((s, i) => {
            const [num, unit] = splitStat(s.value);
            return (
              <div
                key={s.label}
                className={`flex flex-col p-6 md:p-7 ${i % 2 === 1 ? "border-l" : ""} ${i >= 2 ? "border-t md:border-t-0" : ""} ${i === 2 ? "md:border-l" : ""} border-line`}
              >
                <dt className="order-2 mt-2 text-sm text-muted">{s.label}</dt>
                <dd className="font-display text-[40px] leading-none font-semibold tracking-[-0.03em] md:text-[44px]">
                  {num}
                  {unit ? <sup className="ml-0.5 text-[22px] font-semibold text-accent-display">{unit}</sup> : null}
                </dd>
              </div>
            );
          })}
        </dl>
      ) : null}
    </section>
  );
}
