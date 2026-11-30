"use client";

import { useEffect, useState } from "react";

// Current time in Chennai. Renders nothing on the server so there is no hydration mismatch.
export default function Clock({ seconds = false }) {
  const [t, setT] = useState(null);

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      ...(seconds ? { second: "2-digit" } : {}),
      hour12: false,
    });
    const tick = () => setT(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, seconds ? 1000 : 15000);
    return () => clearInterval(id);
  }, [seconds]);

  return (
    <time className="clock" suppressHydrationWarning>
      {t ?? "--:--"} IST
    </time>
  );
}
