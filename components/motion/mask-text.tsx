"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Heading whose lines slide up from behind their own clip as it scrolls into view.
 * Pass `lines` (each a node) for explicit line breaks. For above-the-fold headings use the CSS `.mask-line` class instead.
 */
export function MaskReveal({
  lines,
  as: Tag = "h2",
  className,
  id,
  delay = 0,
}: {
  lines: ReactNode[];
  as?: ElementType;
  className?: string;
  id?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <Tag id={id} className={className}>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-clip pb-[0.08em] -mb-[0.08em]">
          <motion.span
            className="block"
            initial={reduce ? false : { y: "110%", rotate: 2 }}
            whileInView={{ y: "0%", rotate: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: delay + i * 0.09 }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

/** Above-the-fold masked lines driven by CSS (runs at first paint, no hydration needed). */
export function MaskLines({ lines, delay = 0, step = 0.1, className }: { lines: ReactNode[]; delay?: number; step?: number; className?: string }) {
  return (
    <>
      {lines.map((line, i) => (
        <span key={i} className={cn("mask-line", className)}>
          <span style={{ animationDelay: `${delay + i * step}s` }}>{line}</span>
        </span>
      ))}
    </>
  );
}
