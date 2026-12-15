"use client";

import dynamic from "next/dynamic";

const RoboticWireframeCore = dynamic(
  () => import("./RoboticWireframeCore").then((m) => m.RoboticWireframeCore),
  {
    ssr: false,
    loading: () => (
      <div
        aria-hidden
        className="grid h-[370px] w-full place-items-center sm:h-[450px] lg:h-[520px]"
      >
        <div className="size-56 animate-pulse rounded-full border border-white/15 bg-white/[0.03]" />
      </div>
    ),
  },
);

export function RoboticWireframeHero() {
  return <RoboticWireframeCore />;
}
