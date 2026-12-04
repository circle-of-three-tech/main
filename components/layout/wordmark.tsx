"use client";

import { motion, useReducedMotion } from "motion/react";

/** Oversized "Circle of Three" wordmark whose letters rise in sequence as the footer comes into view. */
export function Wordmark() {
  const reduce = useReducedMotion();
  const letters = "Circle of Three".split("");
  return (
    <p aria-hidden className="flex select-none justify-center overflow-hidden whitespace-nowrap font-display text-[clamp(3.25rem,13vw,13rem)] font-bold leading-[0.85] tracking-[-0.04em]">
      {letters.map((l, i) => (
        <motion.span
          key={i}
          className="inline-block pb-[0.12em] text-white/[0.07]"
          initial={reduce ? false : { y: "100%", opacity: 0 }}
          whileInView={{ y: "0%", opacity: 1 }}
          viewport={{ once: true, margin: "0px 0px -5% 0px" }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: i * 0.035 }}
        >
          {l === " " ? " " : l}
        </motion.span>
      ))}
    </p>
  );
}
