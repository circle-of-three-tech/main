"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** White card that lifts on hover while a yellow rule draws across its top edge. */
export function GlowCard({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "group card-shadow relative isolate overflow-hidden rounded-md bg-surface transition-transform duration-500 ease-out hover:-translate-y-1",
        className,
      )}
    >
      <span aria-hidden className="absolute inset-x-0 top-0 z-10 h-[3px] origin-left scale-x-0 bg-cyan transition-transform duration-500 ease-out group-hover:scale-x-100" />
      <div className="relative h-full">{children}</div>
    </div>
  );
}
