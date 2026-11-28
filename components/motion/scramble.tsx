"use client";

import { useInView, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/<>[]{}#*+=";

/**
 * Short label that decodes from random glyphs into its real text when it enters the view, and again on hover.
 * Screen readers always get the real text via aria-label.
 */
export function Scramble({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-5% 0px" });
  const reduce = useReducedMotion();
  const [out, setOut] = useState(text);
  const timer = useRef<number | null>(null);

  const run = useCallback(() => {
    if (reduce) return;
    if (timer.current) window.clearInterval(timer.current);
    let i = 0;
    timer.current = window.setInterval(() => {
      setOut(
        text
          .split("")
          .map((c, idx) => (c === " " || idx < i ? c : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]))
          .join(""),
      );
      i += 0.5;
      if (i > text.length && timer.current) {
        window.clearInterval(timer.current);
        timer.current = null;
        setOut(text);
      }
    }, 28);
  }, [text, reduce]);

  useEffect(() => {
    if (inView) run();
  }, [inView, run]);
  useEffect(() => () => void (timer.current && window.clearInterval(timer.current)), []);

  return (
    <span ref={ref} aria-label={text} className={className} onPointerEnter={run}>
      <span aria-hidden>{out}</span>
    </span>
  );
}
