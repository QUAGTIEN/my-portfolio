import Image from "next/image";
import { Download, FileText, MapPin } from "lucide-react";
import type { Profile } from "@/lib/types";

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(-2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

/** Thẻ hồ sơ ở hero: ảnh tròn viền cam, tên, địa điểm, nhãn và nút CV. */
export function ProfileCard({ profile }: { profile: Profile }) {
  return (
    <div className="relative mx-auto flex w-full max-w-[360px] flex-col items-center text-center">
      {/* Ảnh + vòng quỹ đạo */}
      <div className="relative grid size-[248px] place-items-center sm:size-[280px]">
        <svg
          viewBox="0 0 100 100"
          className="absolute inset-0 size-full motion-safe:animate-[spin_40s_linear_infinite]"
          aria-hidden
        >
          <circle cx="50" cy="50" r="48.5" fill="none" className="stroke-line" strokeWidth="0.6" strokeDasharray="1.2 2.4" />
          <circle cx="50" cy="1.5" r="1.6" className="fill-highlight" />
          <circle cx="98.5" cy="50" r="1" className="fill-ink" />
        </svg>
        <div className="relative size-[200px] rounded-full bg-highlight p-[5px] shadow-[0_24px_50px_-18px_color-mix(in_srgb,var(--color-highlight)_55%,transparent)] sm:size-[228px]">
          <div className="relative size-full overflow-hidden rounded-full border-[5px] border-surface bg-tint">
            {profile.avatar_url ? (
              <Image
                src={profile.avatar_url}
                alt={`Ảnh ${profile.full_name}`}
                fill
                priority
                sizes="228px"
                className="object-cover"
              />
            ) : (
              <div className="grid size-full place-items-center font-display text-6xl font-semibold tracking-tight text-ink/80">
                {initials(profile.full_name)}
              </div>
            )}
          </div>
          {profile.open_to_work ? (
            <span
              className="absolute right-[14px] bottom-[14px] grid size-7 place-items-center rounded-full border-4 border-surface bg-online"
              title="Sẵn sàng nhận việc"
              aria-label="Sẵn sàng nhận việc"
            >
              <span className="size-1.5 rounded-full bg-surface motion-safe:animate-pulse" />
            </span>
          ) : null}
        </div>
      </div>

      <p className="mt-5 font-mono text-[15px] font-semibold">
        {profile.full_name} <span className="text-highlight">•</span>{" "}
        <span className="font-normal text-muted">{profile.role}</span>
      </p>
      {profile.location ? (
        <p className="mt-1.5 flex items-center gap-1.5 font-mono text-[13px] text-muted">
          <MapPin className="size-4 text-accent" aria-hidden />
          {profile.location}, Việt Nam
        </p>
      ) : null}

      {profile.facts.length > 0 ? (
        <ul className="mt-4 flex flex-wrap justify-center gap-1.5">
          {profile.facts.map((f) => (
            <li
              key={f.label}
              title={f.label}
              className="rounded-md border border-line bg-surface px-2.5 py-1 font-mono text-[11.5px] text-ink/80"
            >
              {f.value}
            </li>
          ))}
        </ul>
      ) : null}

      {profile.cv_url ? (
        <div className="mt-5 flex items-center gap-3">
          <a
            href={profile.cv_url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-ink bg-ink px-4 py-2.5 text-sm font-semibold text-white transition hover:-translate-y-0.5"
          >
            <FileText className="size-4" aria-hidden /> Xem CV ↗
          </a>
          <a
            href={profile.cv_url}
            download
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted transition hover:text-ink"
          >
            <Download className="size-4" aria-hidden /> Tải PDF
          </a>
        </div>
      ) : null}
    </div>
  );
}
