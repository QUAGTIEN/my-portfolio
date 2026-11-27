import Image from "next/image";
import { Download, FileText, MapPin } from "lucide-react";
import { Tilt } from "@/components/ui/Tilt";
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

/** Thẻ hồ sơ ở hero: ảnh (nghiêng theo chuột), tên, địa điểm, thông tin học vấn và nút CV. */
export function ProfileCard({ profile }: { profile: Profile }) {
  return (
    <div className="motion-safe:animate-[fade-up_0.7s_0.2s_cubic-bezier(0.16,1,0.3,1)_both] relative mx-auto w-full max-w-[380px]">
      <Tilt max={7}>
        <div className="shadow-lift rounded-[28px] border border-line bg-surface p-5">
          {/* Ảnh */}
          <div className="relative aspect-[4/4.2] overflow-hidden rounded-[20px] bg-tint">
            {profile.avatar_url ? (
              <Image
                src={profile.avatar_url}
                alt={`Ảnh ${profile.full_name}`}
                fill
                priority
                sizes="340px"
                className="object-cover"
              />
            ) : (
              <div className="grid size-full place-items-center">
                <span className="font-display text-7xl font-semibold tracking-tight text-ink/70">
                  {initials(profile.full_name)}
                </span>
                <span className="absolute bottom-3 left-3 rounded-md bg-surface/90 px-2 py-1 font-mono text-[10.5px] text-muted">
                  ảnh chân dung
                </span>
              </div>
            )}
            {profile.open_to_work ? (
              <span className="absolute top-3 right-3 flex items-center gap-1.5 rounded-full bg-surface/95 px-2.5 py-1 font-mono text-[11px] font-medium text-ink shadow-sm">
                <span className="size-1.5 rounded-full bg-online" aria-hidden />
                Open to work
              </span>
            ) : null}
          </div>

          {/* Tên + địa điểm */}
          <div className="mt-4 flex items-start justify-between gap-3 px-1">
            <div>
              <p className="font-display text-xl font-semibold tracking-tight">{profile.full_name}</p>
              <p className="font-mono text-[12px] text-muted">{profile.role}</p>
            </div>
            {profile.location ? (
              <p className="flex shrink-0 items-center gap-1 pt-1 font-mono text-[12px] text-muted">
                <MapPin className="size-3.5 text-accent" aria-hidden />
                {profile.location}
              </p>
            ) : null}
          </div>

          {/* Thông tin */}
          {profile.facts.length > 0 ? (
            <dl className="mt-4 divide-y divide-line border-t border-line">
              {profile.facts.map((f) => (
                <div key={f.label} className="flex items-baseline justify-between gap-4 px-1 py-2.5">
                  <dt className="shrink-0 font-mono text-[11px] tracking-[0.08em] text-muted uppercase">{f.label}</dt>
                  <dd className="text-right text-[13.5px] font-medium">{f.value}</dd>
                </div>
              ))}
            </dl>
          ) : null}

          {profile.cv_url ? (
            <div className="mt-4 grid grid-cols-2 gap-2">
              <a
                href={profile.cv_url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-ink px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-ink/85"
              >
                <FileText className="size-4" aria-hidden /> Xem CV
              </a>
              <a
                href={profile.cv_url}
                download
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-line px-4 py-2.5 text-sm font-semibold transition hover:bg-bg"
              >
                <Download className="size-4" aria-hidden /> Tải PDF
              </a>
            </div>
          ) : null}
        </div>
      </Tilt>
    </div>
  );
}
