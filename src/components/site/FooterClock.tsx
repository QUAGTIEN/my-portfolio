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

/** Giờ địa phương TP.HCM, cập nhật mỗi 30 giây. */
export function FooterClock() {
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
    <span className="flex items-center gap-2 text-white/80">
      <span className="size-1.5 rounded-full bg-online" aria-hidden />
      <span className="tabular-nums">{time ?? "--:--"}</span> · TP.HCM (GMT+7)
    </span>
  );
}
