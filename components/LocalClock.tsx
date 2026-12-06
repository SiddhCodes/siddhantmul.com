"use client";

import { useEffect, useState } from "react";
import { Clock3 } from "lucide-react";
import { SITE_META } from "@/lib/content";

const formatter = new Intl.DateTimeFormat("en-IN", {
  timeZone: SITE_META.timeZone,
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: false,
});

export function LocalClock() {
  const [time, setTime] = useState<string>("--:--:--");

  useEffect(() => {
    const update = () => {
      setTime(formatter.format(new Date()));
    };
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="meta-text clock-wrap" aria-label="Local time in Nagpur">
      <Clock3 size={15} strokeWidth={1.6} aria-hidden="true" />
      <span>
        {time} {SITE_META.timeZoneOffsetLabel}
      </span>
    </div>
  );
}
