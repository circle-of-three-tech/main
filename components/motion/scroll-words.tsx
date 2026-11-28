"use client";

import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { cn } from "@/lib/utils";

function Word({ word, progress, range, accent }: { word: string; progress: MotionValue<number>; range: [number, number]; accent?: boolean }) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  return (
    <motion.span style={{ opacity }} className={cn(accent && "text-highlight")}>
      {word}{" "}
    </motion.span>
  );
}

/**
 * Paragraph whose words light up one by one as it scrolls through the viewport.
 * Words wrapped in *asterisks* are set in the teal italic accent. The full text is in the HTML.
 */
export function ScrollWords({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const words = text.split(" ");
  return (
    <p ref={ref} className={className}>
      {words.map((raw, i) => {
        const accent = /^\*.*\*[.,]?$/.test(raw);
        const word = raw.replace(/\*/g, "");
        if (reduce) return <span key={i} className={cn(accent && "text-highlight")}>{word} </span>;
        const start = i / words.length;
        return <Word key={i} word={word} accent={accent} progress={scrollYProgress} range={[start, Math.min(1, start + 2 / words.length)]} />;
      })}
    </p>
  );
}
