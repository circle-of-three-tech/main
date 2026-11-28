"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const fmt = new Intl.DateTimeFormat("en-GB", { timeZone: "Africa/Lagos", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false });

/** Live local time in Lagos (WAT); renders a placeholder on the server so hydration never mismatches. */
export function LagosClock({ className }: { className?: string }) {
  const [now, setNow] = useState<string | null>(null);
  useEffect(() => {
    const tick = () => setNow(fmt.format(new Date()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);
  return (
    <p className={cn("font-mono text-[0.7rem] uppercase tracking-[0.14em] text-muted", className)}>
      <span className="block">Lagos, Nigeria</span>
      <span className="mt-1 flex items-center gap-2 text-fg">
        <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-cyan [animation:blink_2s_ease-in-out_infinite]" />
        <time suppressHydrationWarning className="tabular-nums">{now ?? "--:--:--"}</time> WAT
      </span>
    </p>
  );
}
