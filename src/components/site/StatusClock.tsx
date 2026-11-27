"use client";

import { useEffect, useState } from "react";

function timeInHcm() {
  return new Intl.DateTimeFormat("vi-VN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "Asia/Ho_Chi_Minh",
  }).format(new Date());
}

/** "● Sẵn sàng nhận việc · 21:34 TP.HCM": giờ địa phương giúp người xem biết múi giờ của bạn. */
export function StatusClock({ available }: { available: boolean }) {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const tick = () => setTime(timeInHcm());
    const first = setTimeout(tick, 0);
    const id = setInterval(tick, 30_000);
    return () => {
      clearTimeout(first);
      clearInterval(id);
    };
  }, []);

  return (
    <p className="flex items-center gap-2 font-mono text-[12px] text-muted">
      <span className="relative inline-flex size-2" aria-hidden>
        {available ? (
          <span className="absolute inset-0 rounded-full bg-online opacity-60 motion-safe:animate-ping" />
        ) : null}
        <span className={available ? "relative size-2 rounded-full bg-online" : "relative size-2 rounded-full bg-line"} />
      </span>
      <span className="text-ink">{available ? "Sẵn sàng nhận việc" : "Đang bận"}</span>
      <span aria-hidden>·</span>
      <span className="tabular-nums" suppressHydrationWarning>
        {time ?? "--:--"}
      </span>
      <span>TP.HCM</span>
    </p>
  );
}
