"use client";

import dynamic from "next/dynamic";

const VentunoQScene = dynamic(
  () => import("./VentunoQScene").then((m) => m.VentunoQScene),
  {
    ssr: false,
    loading: () => (
      <div
        aria-hidden
        className="grid h-[340px] w-full place-items-center sm:h-[420px] lg:h-[520px]"
      >
        <div className="h-44 w-72 animate-pulse rounded-3xl border border-line bg-surface/60" />
      </div>
    ),
  },
);

export function Hero3DBoard() {
  return <VentunoQScene />;
}
