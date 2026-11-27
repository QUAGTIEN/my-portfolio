import Link from "next/link";

/** Logo: ký hiệu mạch điện + tên. */
export function Logo({ name }: { name: string }) {
  return (
    <Link href="/" className="flex items-center gap-3 font-display text-lg font-semibold tracking-tight">
      <svg viewBox="0 0 40 40" className="size-8" fill="none" aria-hidden>
        <path d="M10 8v10a6 6 0 0 0 6 6h14M10 32v-8" className="stroke-ink" strokeWidth="3" strokeLinecap="round" />
        <circle cx="10" cy="8" r="4.5" className="fill-bg stroke-ink" strokeWidth="3" />
        <circle cx="10" cy="32" r="4.5" className="fill-bg stroke-ink" strokeWidth="3" />
        <circle cx="31" cy="24" r="5.5" className="fill-highlight" />
      </svg>
      {name}
    </Link>
  );
}
