"use client";

import { useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Dark card with a teal spotlight that follows the pointer across its surface and edge. */
export function GlowCard({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div
      ref={ref}
      onPointerMove={(e) => {
        const el = ref.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        el.style.setProperty("--mx", `${e.clientX - r.left}px`);
        el.style.setProperty("--my", `${e.clientY - r.top}px`);
      }}
      className={cn(
        "group relative isolate overflow-hidden rounded-[28px] border border-line bg-surface transition-[border-color,transform] duration-500 ease-out hover:-translate-y-1 hover:border-cyan/30",
        className,
      )}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: "radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), rgb(62 224 197 / 0.12), transparent 60%)" }}
      />
      <div className="relative h-full">{children}</div>
    </div>
  );
}
