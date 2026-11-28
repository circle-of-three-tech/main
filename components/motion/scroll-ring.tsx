"use client";

import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { ArrowUp } from "lucide-react";

/** Circular reading-progress ring in the corner that doubles as a back-to-top button once the page is scrolled. */
export function ScrollRing() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const opacity = useTransform(scrollYProgress, [0, 0.04], [0, 1]);
  const scale = useTransform(scrollYProgress, [0, 0.04], [0.6, 1]);

  return (
    <motion.button
      type="button"
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      style={{ opacity, scale }}
      className="group fixed bottom-5 right-5 z-40 flex h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-ink/70 text-fg backdrop-blur-md [view-transition-name:site-progress] md:bottom-8 md:right-8"
    >
      <svg viewBox="0 0 48 48" className="absolute inset-0 -rotate-90" aria-hidden>
        <circle cx="24" cy="24" r="22" fill="none" stroke="var(--line-strong)" strokeWidth="1.5" />
        <motion.circle cx="24" cy="24" r="22" fill="none" stroke="var(--cyan)" strokeWidth="2" strokeLinecap="round" style={{ pathLength: progress }} />
      </svg>
      <ArrowUp className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5" aria-hidden />
    </motion.button>
  );
}
