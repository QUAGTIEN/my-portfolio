import Image from "next/image";
import { ArrowRight, Download, FileText, MapPin } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import type { Profile } from "@/lib/types";
import { Hero3DBoard } from "./Hero3DBoard";

const TRACES = [
  { d: "M640 70H500l-36 36H360", end: [360, 106] },
  { d: "M640 132H520l-28 28H410l-22 22", end: [388, 182] },
  { d: "M640 470H500l-36-36H380", end: [380, 434] },
  { d: "M640 530H450l-30 30H320", end: [320, 560] },
] as const;

/** Đường mạch ở nền hero, có "tín hiệu" chạy dọc dây (SVG animateMotion, không cần JS). */
function CircuitTraces() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 -z-10 hidden w-[55%] lg:block">
      <svg className="size-full" viewBox="0 0 640 600" fill="none" preserveAspectRatio="xMaxYMid slice">
        {TRACES.map(({ d, end }, i) => (
          <g key={d}>
            <path id={`trace-${i}`} d={d} className="stroke-line" strokeWidth="1.5" />
            <circle r="4" cx={end[0]} cy={end[1]} className="fill-bg stroke-line" strokeWidth="1.5" />
            <circle r="2.6" className="fill-highlight motion-reduce:hidden">
              <animateMotion
                dur={`${3.2 + i * 0.7}s`}
                begin={`${i * 1.1}s`}
                repeatCount="indefinite"
                keyPoints="0;1"
                keyTimes="0;1"
                calcMode="linear"
              >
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
    <section id="about" className="relative scroll-mt-28 pt-10 pb-10 md:pt-16 md:pb-14">
      <CircuitTraces />

      {/* Màn hình chính: chữ lớn + khối 3D VENTUNO Q lồng nhẹ phía sau/bên phải */}
      <div className="relative grid items-center gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-4">
        <div className="relative z-10">
          <h1 className="font-display text-[clamp(48px,7vw,94px)] leading-[0.98] font-semibold tracking-[-0.04em]">
            <RiseLine delay={0} className="sm:whitespace-nowrap">
              {profile.full_name}
              <span className="text-highlight">.</span>
            </RiseLine>
            <RiseLine
              delay={70}
              className="mt-1.5 text-[clamp(32px,4.8vw,64px)] leading-[1.04] tracking-[-0.035em] text-ink/45"
            >
              {profile.role}
              <span className="text-highlight">.</span>
            </RiseLine>
          </h1>

          <div
            className="motion-safe:animate-[fade-up_0.75s_cubic-bezier(0.16,1,0.3,1)_both] mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[12.5px] text-muted"
            style={{ animationDelay: "130ms" }}
          >
            {profile.open_to_work ? (
              <span className="inline-flex items-center gap-2 text-ink">
                <span className="size-2 rounded-full bg-online" aria-hidden />
                Open to work
              </span>
            ) : null}
            {profile.location ? (
              <span className="inline-flex items-center gap-1">
                <MapPin className="size-3.5 text-accent" aria-hidden />
                {profile.location}
              </span>
            ) : null}
            <span>EDGE AI · ESP32 · ROBOTICS</span>
          </div>

          <div
            className="motion-safe:animate-[fade-up_0.8s_cubic-bezier(0.16,1,0.3,1)_both] mt-7 flex flex-wrap gap-3"
            style={{ animationDelay: "200ms" }}
          >
            <ButtonLink href="/#projects" className="group shadow-[0_12px_24px_-12px_rgb(10_10_10/0.5)]">
              Xem dự án
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
            </ButtonLink>
            <ButtonLink href="/#contact" variant="light" className="border border-line">
              Liên hệ
            </ButtonLink>
            {profile.cv_url ? (
              <a
                href={profile.cv_url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-5 py-3 text-[15px] font-medium transition hover:border-highlight hover:text-accent"
              >
                <FileText className="size-4" aria-hidden /> Xem CV
              </a>
            ) : null}
          </div>
        </div>

        {/* Khối 3D VENTUNO Q đặt lệch nhẹ sang trái để lồng chiều sâu cùng lớp chữ */}
        <div className="relative z-0 lg:-ml-16">
          <Hero3DBoard />
        </div>
      </div>

      {/* Dải thông tin tổng quan gọn cho nhà tuyển dụng (ảnh chân dung + học vấn + số liệu nổi bật) */}
      <div className="shadow-soft mt-8 grid gap-6 rounded-[26px] border border-line bg-surface p-5 md:mt-10 md:p-7 lg:grid-cols-[1.15fr_1fr] lg:items-center">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
          {profile.avatar_url ? (
            <div className="relative size-20 shrink-0 overflow-hidden rounded-2xl border border-line bg-tint sm:size-24">
              <Image
                src={profile.avatar_url}
                alt={`Ảnh ${profile.full_name}`}
                fill
                priority
                sizes="96px"
                className="object-cover"
              />
            </div>
          ) : null}
          <div className="min-w-0 flex-1">
            <dl className="grid gap-2.5 sm:grid-cols-3 sm:gap-4">
              {profile.facts.map((f) => (
                <div key={f.label}>
                  <dt className="font-mono text-[10.5px] tracking-[0.1em] text-accent uppercase">{f.label}</dt>
                  <dd className="mt-0.5 text-[14px] leading-snug font-medium text-ink">{f.value}</dd>
                </div>
              ))}
            </dl>
            {profile.cv_url ? (
              <div className="mt-3 flex flex-wrap gap-2">
                <a
                  href={profile.cv_url}
                  download
                  className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-ink underline underline-offset-4 hover:text-accent"
                >
                  <Download className="size-3.5" aria-hidden /> Tải CV (PDF)
                </a>
              </div>
            ) : null}
          </div>
        </div>

        {profile.hero_stats.length > 0 ? (
          <dl className="grid grid-cols-2 gap-4 border-t border-line pt-5 sm:grid-cols-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
            {profile.hero_stats.slice(0, 4).map((s) => (
              <div key={s.label}>
                <dd className="font-display text-2xl font-semibold tracking-[-0.03em] text-accent-display md:text-3xl">
                  {s.value}
                </dd>
                <dt className="mt-0.5 text-[12.5px] leading-snug text-muted">{s.label}</dt>
              </div>
            ))}
          </dl>
        ) : null}
      </div>
    </section>
  );
}
