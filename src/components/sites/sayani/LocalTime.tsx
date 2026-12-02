"use client";

import { useEffect, useState } from "react";

const format = (seconds: boolean) =>
  new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    second: seconds ? "2-digit" : undefined,
    hour12: false,
  });

export function LocalTime({ seconds = false }: { seconds?: boolean }) {
  const [time, setTime] = useState("");

  useEffect(() => {
    const fmt = format(seconds);
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [seconds]);

  return (
    <span suppressHydrationWarning style={{ fontVariantNumeric: "tabular-nums" }}>
      {time || (seconds ? "00:00:00" : "00:00")}
    </span>
  );
}
