import Image from "next/image";
import { ArrowRight, Download, FileText, MapPin } from "lucide-react";
import type { Profile } from "@/lib/types";
import { Hero3DBoard } from "./Hero3DBoard";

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
    <section
      id="about"
      data-surface="dark"
      className="relative left-1/2 -mt-[68px] -ml-[50vw] flex min-h-[100svh] w-screen flex-col justify-between overflow-hidden bg-screen text-white"
    >
      {/* Lớp ảnh nền vi mạch AI phủ toàn màn hình (sáng rõ ở nửa phải, tối mượt ở nửa trái) */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <Image
          src="/images/hero-ai-chip.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="scale-[1.03] object-cover object-center opacity-80 blur-[2px]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(95deg,rgb(10_13_18/0.9)_0%,rgb(10_13_18/0.74)_42%,rgb(10_13_18/0.30)_76%,rgb(10_13_18/0.52)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(10_13_18/0.55)_0%,transparent_24%,transparent_72%,rgb(10_13_18/0.82)_100%)]" />
      </div>

      {/* Nội dung chính căn giữa theo lưới 1240px */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1240px] flex-1 flex-col justify-center px-5 pt-28 pb-8 md:px-12 md:pt-32">
        <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-4">
          <div className="relative z-10">
            <div className="motion-safe:animate-[fade-up_0.65s_cubic-bezier(0.16,1,0.3,1)_both] inline-flex items-center gap-2 rounded-full border border-highlight/45 bg-highlight/15 px-3.5 py-1.5 font-mono text-[11px] font-medium tracking-[0.12em] text-white/95 uppercase backdrop-blur-sm">
              <span className="size-1.5 rounded-full bg-highlight" aria-hidden />
              AI · Embedded · Robotics
            </div>

            <h1 className="mt-5 font-display text-[clamp(48px,7.2vw,96px)] leading-[0.98] font-semibold tracking-[-0.04em] text-white">
              <RiseLine delay={0} className="sm:whitespace-nowrap">
                {profile.full_name}
                <span className="text-highlight">.</span>
              </RiseLine>
              <RiseLine
                delay={70}
                className="mt-1.5 text-[clamp(28px,4.4vw,56px)] leading-[1.06] tracking-[-0.035em] text-white/70"
              >
                {profile.role}
                <span className="text-highlight">.</span>
              </RiseLine>
            </h1>

            <div
              className="motion-safe:animate-[fade-up_0.75s_cubic-bezier(0.16,1,0.3,1)_both] mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[12.5px] text-white/75"
              style={{ animationDelay: "130ms" }}
            >
              {profile.open_to_work ? (
                <span className="inline-flex items-center gap-2 text-white">
                  <span className="size-2 rounded-full bg-online" aria-hidden />
                  Open to work
                </span>
              ) : null}
              {profile.location ? (
                <span className="inline-flex items-center gap-1">
                  <MapPin className="size-3.5 text-highlight" aria-hidden />
                  {profile.location}
                </span>
              ) : null}
              <span>EDGE AI · ESP32 · COMPUTER VISION</span>
            </div>

            <div
              className="motion-safe:animate-[fade-up_0.8s_cubic-bezier(0.16,1,0.3,1)_both] mt-8 flex flex-wrap gap-3"
              style={{ animationDelay: "200ms" }}
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-full bg-highlight px-6 py-3.5 text-[15px] font-semibold text-on-highlight shadow-[0_14px_28px_-10px_rgb(255_95_0/0.6)] transition hover:brightness-110"
              >
                Xem dự án
                <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3.5 text-[15px] font-semibold text-white backdrop-blur-sm transition hover:border-white/50 hover:bg-white/15"
              >
                Liên hệ
              </a>
              {profile.cv_url ? (
                <a
                  href={profile.cv_url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-3.5 text-[15px] font-medium text-white/90 backdrop-blur-sm transition hover:border-highlight hover:text-white"
                >
                  <FileText className="size-4" aria-hidden /> Xem CV
                </a>
              ) : null}
            </div>
          </div>

          {/* Khối 3D VENTUNO Q nổi ở tiền cảnh bên phải */}
          <div className="relative z-10 lg:-ml-8">
            <div className="pointer-events-none absolute top-0 right-0 z-20 hidden rounded-2xl border border-white/15 bg-screen/75 px-3.5 py-2 font-mono text-[10.5px] backdrop-blur-md sm:block">
              <span className="block text-white/50">HARDWARE · 3D</span>
              <span className="mt-0.5 flex items-center gap-1.5 font-semibold text-white">
                VENTUNO Q · 40 TOPS <span className="text-online">OK</span>
              </span>
            </div>
            <Hero3DBoard />
          </div>
        </div>
      </div>

      {/* Thanh thông tin cá nhân kính tối/trắng gọn gàng neo sát đáy màn hình Hero */}
      <div className="relative z-10 mx-auto w-full max-w-[1240px] px-5 pb-7 md:px-12 md:pb-10">
        <div className="flex flex-col gap-5 rounded-[24px] border border-white/15 bg-surface/95 p-5 text-ink shadow-[0_24px_60px_-20px_rgb(0_0_0/0.55)] backdrop-blur-md sm:flex-row sm:items-center md:px-8 md:py-5">
          {profile.avatar_url ? (
            <div className="relative size-16 shrink-0 overflow-hidden rounded-2xl border border-line bg-tint sm:size-18">
              <Image
                src={profile.avatar_url}
                alt={`Ảnh ${profile.full_name}`}
                fill
                priority
                sizes="72px"
                className="object-cover"
              />
            </div>
          ) : null}

          <dl className="grid min-w-0 flex-1 gap-4 sm:grid-cols-3 sm:gap-8">
            {profile.facts.map((f) => (
              <div key={f.label} className="min-w-0">
                <dt className="font-mono text-[11px] font-medium tracking-[0.12em] text-accent uppercase">{f.label}</dt>
                <dd className="mt-1 text-[15px] leading-snug font-medium text-ink">{f.value}</dd>
              </div>
            ))}
          </dl>

          {profile.cv_url ? (
            <a
              href={profile.cv_url}
              download
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-line px-4 py-2.5 font-mono text-xs font-medium text-ink transition hover:border-highlight hover:text-accent"
            >
              <Download className="size-3.5" aria-hidden /> Tải CV
            </a>
          ) : null}
        </div>
      </div>
    </section>
  );
}
