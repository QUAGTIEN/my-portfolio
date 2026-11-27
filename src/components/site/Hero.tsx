import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { CountUp } from "@/components/ui/CountUp";
import type { Profile } from "@/lib/types";
import { ProfileCard } from "./ProfileCard";

/** Tách "12ms" → ["12", "ms"] để phần đơn vị hiển thị nhỏ, màu nhấn. */
function splitStat(value: string) {
  const m = value.match(/^([\d.,]+)(.*)$/);
  return m ? [m[1], m[2]] : [value, ""];
}

const TRACES = [
  { d: "M640 70H500l-36 36H360", end: [360, 106] },
  { d: "M640 132H520l-28 28H410l-22 22", end: [388, 182] },
  { d: "M640 470H500l-36-36H380", end: [380, 434] },
  { d: "M640 530H450l-30 30H320", end: [320, 560] },
] as const;

/** Đường mạch ở nền hero, có "tín hiệu" chạy dọc dây (SVG animateMotion, không cần JS). */
function CircuitTraces() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 -z-10 hidden w-[52%] lg:block">
      <svg className="size-full" viewBox="0 0 640 600" fill="none" preserveAspectRatio="xMaxYMid slice">
        {TRACES.map(({ d, end }, i) => (
          <g key={d}>
            <path id={`trace-${i}`} d={d} className="stroke-line" strokeWidth="1.5" />
            <circle r="4" cx={end[0]} cy={end[1]} className="fill-bg stroke-line" strokeWidth="1.5" />
            <circle r="2.6" className="fill-highlight motion-reduce:hidden">
              <animateMotion dur={`${3.2 + i * 0.7}s`} begin={`${i * 1.1}s`} repeatCount="indefinite" keyPoints="0;1" keyTimes="0;1" calcMode="linear">
                <mpath href={`#trace-${i}`} />
              </animateMotion>
            </circle>
          </g>
        ))}
      </svg>
    </div>
  );
}

/** Một dòng chữ trồi lên từ dưới mặt nạ. */
function RiseLine({ children, delay, className }: { children: React.ReactNode; delay: number; className?: string }) {
  return (
    <span className="-mb-[0.14em] block overflow-hidden pb-[0.14em]">
      <span
        className={`block motion-safe:animate-[rise_0.7s_cubic-bezier(0.16,1,0.3,1)_both] ${className ?? ""}`}
        style={{ animationDelay: `${delay}ms` }}
      >
        {children}
      </span>
    </span>
  );
}

export function Hero({ profile }: { profile: Profile }) {
  return (
    <section id="about" className="relative scroll-mt-28 pt-10 pb-10 md:pt-16">
      <CircuitTraces />

      <div className="grid items-center gap-12 lg:grid-cols-[1.35fr_0.65fr] lg:gap-14">
        <div>
          <p className="motion-safe:animate-[fade-up_0.6s_cubic-bezier(0.16,1,0.3,1)_both] mb-5 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[13px] text-muted">
            <span className="size-2 bg-highlight" aria-hidden />
            Xin chào, tôi là
            <span className="font-semibold tracking-[0.1em] text-ink uppercase">{profile.full_name}</span>
          </p>

          <h1 className="font-display text-[clamp(52px,8vw,104px)] leading-[0.98] font-semibold tracking-[-0.04em]">
            <RiseLine delay={0}>
              {profile.full_name}
              <span className="text-highlight">.</span>
            </RiseLine>
            <RiseLine
              delay={70}
              className="mt-1 text-[clamp(32px,4.6vw,60px)] leading-[1.06] tracking-[-0.035em] text-ink/45"
            >
              {profile.role}.
            </RiseLine>
          </h1>

          <p
            className="motion-safe:animate-[fade-up_0.8s_cubic-bezier(0.16,1,0.3,1)_both] mt-7 max-w-[620px] text-lg leading-relaxed text-muted md:text-[19px]"
            style={{ animationDelay: "160ms" }}
          >
            {profile.intro}
          </p>

          <div
            className="motion-safe:animate-[fade-up_0.8s_cubic-bezier(0.16,1,0.3,1)_both] mt-8 flex flex-wrap gap-3"
            style={{ animationDelay: "240ms" }}
          >
            <ButtonLink href="/#projects" className="group shadow-[0_12px_24px_-12px_rgb(10_10_10/0.5)]">
              Xem dự án
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
            </ButtonLink>
            <ButtonLink href="/#contact" variant="light" className="border border-line">
              Liên hệ
            </ButtonLink>
          </div>
        </div>

        <ProfileCard profile={profile} />
      </div>

      {profile.hero_stats.length > 0 ? (
        <dl className="shadow-soft mt-12 grid grid-cols-2 overflow-hidden rounded-3xl border border-line bg-surface md:grid-cols-4">
          {profile.hero_stats.map((s, i) => {
            const [num, unit] = splitStat(s.value);
            return (
              <div
                key={s.label}
                className={`group flex flex-col border-line p-6 transition-colors hover:bg-bg/50 md:p-7 ${i % 2 === 1 ? "border-l" : ""} ${i >= 2 ? "border-t md:border-t-0" : ""} ${i === 2 ? "md:border-l" : ""}`}
              >
                <dt className="order-2 mt-2 text-sm text-muted">{s.label}</dt>
                <dd className="font-display text-[40px] leading-none font-semibold tracking-[-0.03em] md:text-[44px]">
                  <CountUp value={num} />
                  {unit ? <sup className="ml-0.5 text-[22px] font-semibold text-accent">{unit}</sup> : null}
                </dd>
                <span
                  aria-hidden
                  className="order-3 mt-4 h-[2px] w-6 bg-line transition-all duration-500 group-hover:w-full group-hover:bg-highlight"
                />
              </div>
            );
          })}
        </dl>
      ) : null}
    </section>
  );
}
