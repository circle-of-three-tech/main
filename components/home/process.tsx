"use client";

import { motion, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { SectionHeading } from "@/components/site/ui";

const STEPS = [
  { title: "Discover", body: "A focused sprint to map goals, users, data and constraints. You leave with a clear scope, architecture and estimate.", time: "1–2 weeks" },
  { title: "Design", body: "Prototypes tested with real users, then a design system engineers can build from without guesswork.", time: "2–4 weeks" },
  { title: "Build", body: "Two-week iterations with live demos, automated tests and continuous deployment.", time: "Iterative" },
  { title: "Launch", body: "Performance, security and SEO hardening, analytics and a rehearsed go-live.", time: "1–2 weeks" },
  { title: "Evolve", body: "Monitoring, support and a roadmap. We stay accountable for what we ship.", time: "Ongoing" },
];

function Step({ s, i, progress, still }: { s: (typeof STEPS)[number]; i: number; progress: MotionValue<number>; still: boolean }) {
  const at = i / (STEPS.length - 1);
  const lit = useTransform(progress, [Math.max(0, at - 0.12), at], [0.25, 1]);
  const dot = useTransform(progress, [Math.max(0, at - 0.06), at], [0, 1]);
  return (
    <motion.li style={still ? undefined : { opacity: lit }} className="relative grid gap-3 pb-16 pl-12 last:pb-0 md:grid-cols-12 md:gap-8 md:pl-20">
      <span className="absolute left-0 top-1 flex h-[1.4rem] w-[1.4rem] -translate-x-[calc(50%-0.5px)] items-center justify-center rounded-full border border-line-strong bg-ink md:h-8 md:w-8">
        <motion.span style={still ? undefined : { scale: dot }} className="h-2.5 w-2.5 rounded-full bg-cyan shadow-[0_0_16px_var(--glow)] md:h-3 md:w-3" />
      </span>
      <p className="font-mono text-xs tracking-[0.16em] text-cyan md:col-span-2 md:pt-3">{String(i + 1).padStart(2, "0")}</p>
      <h3 className="font-display text-[clamp(2.25rem,5vw,4.5rem)] font-normal leading-none tracking-[-0.05em] md:col-span-5">{s.title}</h3>
      <div className="md:col-span-5 md:pt-2">
        <p className="text-lg leading-relaxed text-muted">{s.body}</p>
        <p className="mt-3 font-mono text-xs uppercase tracking-[0.14em] text-muted">{s.time}</p>
      </div>
    </motion.li>
  );
}

/** Process timeline: a teal line draws down the steps as you scroll and each step lights up when the line reaches it. */
export function Process() {
  const ref = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.7", "end 0.6"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section className="section-y" aria-labelledby="process-heading">
      <div className="container-x">
        <SectionHeading
          id="process-heading"
          index="05"
          label="How we work"
          title={
            <>
              A transparent process. <span className="text-highlight">Value from week one.</span>
            </>
          }
          lead="Every engagement follows the same clear rhythm, so you always know what is happening, what is next and what it costs."
        />
        <ol ref={ref} className="relative mt-20 md:mt-28">
          <span aria-hidden className="absolute bottom-0 left-0 top-1 w-px bg-line-strong" />
          <motion.span aria-hidden style={{ scaleY: reduce ? 1 : progress }} className="absolute bottom-0 left-0 top-1 w-px origin-top bg-cyan shadow-[0_0_12px_var(--glow)]" />
          {STEPS.map((s, i) => (
            <Step key={s.title} s={s} i={i} progress={progress} still={Boolean(reduce)} />
          ))}
        </ol>
      </div>
    </section>
  );
}
