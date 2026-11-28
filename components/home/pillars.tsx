"use client";

import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";
import { Co3Mark } from "@/components/brand/co3-mark";
import { SectionHeading } from "@/components/site/ui";
import { cn } from "@/lib/utils";

const PILLARS = [
  {
    key: "Design",
    title: "Products people adopt",
    body: "Research, UX and interface design tested with real users before a line of production code is written.",
    points: ["Product strategy", "UX research & prototyping", "UI & design systems"],
    pos: { x: "50%", y: "34%" },
    hue: "rgb(255 143 102 / 0.5)",
  },
  {
    key: "Engineering",
    title: "Software built to last",
    body: "Web platforms, mobile apps, APIs and cloud infrastructure with automated testing and security from the first commit.",
    points: ["Web & mobile apps", "APIs & integrations", "Cloud & DevOps"],
    pos: { x: "35%", y: "62%" },
    hue: "rgb(44 201 178 / 0.45)",
  },
  {
    key: "Intelligence",
    title: "Systems that learn",
    body: "Applied AI, data and automation that turn manual processes into tools your team actually enjoys using.",
    points: ["AI & automation", "Data platforms", "Analytics & insight"],
    pos: { x: "65%", y: "62%" },
    hue: "rgb(60 95 134 / 0.45)",
  },
];

const INTERVAL = 4800;

/**
 * "Circle of three": three overlapping circles (Design, Engineering, Intelligence) that drift apart from the centre as
 * the section enters, with the mark where they meet. The active circle glows and its detail appears beside the diagram;
 * they rotate on their own while on screen, and hover, focus or click picks one. All copy is in the HTML.
 */
export function Pillars() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { amount: 0.35 });
  const seen = useInView(ref, { amount: 0.25, once: true });
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);
  const playing = inView && !held && !reduce;

  useEffect(() => {
    if (!playing) return;
    const id = window.setTimeout(() => !document.hidden && setActive((i) => (i + 1) % PILLARS.length), INTERVAL);
    return () => window.clearTimeout(id);
  }, [playing, active]);

  const p = PILLARS[active];

  return (
    <section ref={ref} id="approach" className="section-y relative overflow-hidden" aria-labelledby="pillars-heading">
      <div className="container-x">
        <SectionHeading
          id="pillars-heading"
          index="01"
          label="Why Co3"
          title={
            <>
              Three disciplines. <span className="text-highlight">One accountable team.</span>
            </>
          }
          lead="Design, engineering and intelligence work best together. We bring all three under one roof, so nothing gets lost between handovers."
        />

        <div
          className="mt-16 grid items-center gap-12 lg:mt-20 lg:grid-cols-12"
          onMouseLeave={() => setHeld(false)}
          onBlurCapture={(e) => !e.currentTarget.contains(e.relatedTarget as Node) && setHeld(false)}
        >
          {/* Venn diagram */}
          <div className="relative mx-auto aspect-square w-full max-w-[640px] lg:col-span-7" role="group" aria-label="Choose a discipline">
            <div aria-hidden className="absolute inset-[4%] rounded-full border border-dashed border-line [animation:spin_80s_linear_infinite]" />
            {PILLARS.map((pl, i) => {
              const on = i === active;
              return (
                <motion.button
                  key={pl.key}
                  type="button"
                  aria-pressed={on}
                  aria-label={`${pl.key}: ${pl.title}`}
                  onMouseEnter={() => {
                    setHeld(true);
                    setActive(i);
                  }}
                  onFocus={() => {
                    setHeld(true);
                    setActive(i);
                  }}
                  onClick={() => setActive(i)}
                  className="absolute aspect-square w-[54%] -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full mix-blend-multiply"
                  initial={reduce ? false : { left: "50%", top: "50%", scale: 0.6, opacity: 0 }}
                  animate={seen || reduce ? { left: pl.pos.x, top: pl.pos.y, scale: on ? 1.04 : 1, opacity: 1 } : undefined}
                  transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: seen ? 0 : i * 0.1 }}
                >
                  <span
                    className={cn("absolute inset-0 rounded-full border transition-[border-color,opacity] duration-700", on ? "border-fg/50" : "border-line-strong")}
                    style={{ background: `radial-gradient(circle at 50% 50%, ${pl.hue}, transparent 70%)`, opacity: on ? 1 : 0.35 }}
                  />
                  <span
                    className={cn(
                      "absolute font-mono text-[0.66rem] uppercase tracking-[0.18em] transition-colors duration-500 sm:text-xs",
                      on ? "text-fg" : "text-muted",
                      i === 0 && "left-1/2 top-[18%] -translate-x-1/2",
                      i === 1 && "bottom-[24%] left-[16%]",
                      i === 2 && "bottom-[24%] right-[16%]",
                    )}
                  >
                    {pl.key}
                  </span>
                </motion.button>
              );
            })}
            <div aria-hidden className="pointer-events-none absolute left-1/2 top-[53%] w-[11%] -translate-x-1/2 -translate-y-1/2">
              <Co3Mark label={false} className="w-full text-ink" />
            </div>
          </div>

          {/* Detail */}
          <div className="lg:col-span-5" aria-live="polite">
            <div className="mb-8 flex gap-2">
              {PILLARS.map((pl, i) => (
                <span key={pl.key} className="h-[3px] flex-1 overflow-hidden rounded-full bg-line-strong">
                  {i === active && (
                    <motion.span
                      key={`${active}-${playing}`}
                      className="block h-full origin-left bg-cyan"
                      initial={{ scaleX: playing ? 0 : 1 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: playing ? INTERVAL / 1000 : 0, ease: "linear" }}
                    />
                  )}
                  {i < active && <span className="block h-full bg-fg/40" />}
                </span>
              ))}
            </div>
            <div className="grid">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.div
                  key={p.key}
                  className="[grid-area:1/1]"
                  initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -16, filter: "blur(8px)" }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                >
                  <p className="font-mono text-xs uppercase tracking-[0.16em] text-cyan">
                    0{active + 1} · {p.key}
                  </p>
                  <h3 className="mt-4 font-display text-4xl font-medium tracking-[-0.04em] md:text-5xl">{p.title}</h3>
                  <p className="mt-5 text-lg leading-relaxed text-muted">{p.body}</p>
                  <ul className="mt-8 space-y-3">
                    {p.points.map((pt) => (
                      <li key={pt} className="flex items-center gap-3 border-b border-line pb-3">
                        <Check className="h-4 w-4 text-cyan" aria-hidden />
                        {pt}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>
            </div>
            {/* Every pillar's copy, for crawlers and screen readers */}
            <div className="sr-only">
              {PILLARS.map((pl) => (
                <p key={pl.key}>
                  {pl.key}: {pl.title}. {pl.body} {pl.points.join(", ")}.
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
