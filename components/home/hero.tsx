"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Fragment, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ButtonLink } from "@/components/site/ui";
import { photo, type Photo } from "@/lib/photos";
import { cn } from "@/lib/utils";

/** A headline is a list of runs: `light` lead-in words, `bold` words, and one `accent` word in signal yellow. */
type Run = { t: string; w: "light" | "bold" | "accent"; br?: boolean };
type Slide = { eyebrow: string; title: Run[]; body: string; image: Photo };

const SLIDES: Slide[] = [
  {
    eyebrow: "Software development company in Lagos",
    title: [
      { t: "Software", w: "light" },
      { t: "engineered", w: "accent", br: true },
      { t: "for the", w: "light" },
      { t: "world.", w: "bold" },
    ],
    body: "Circle of Three Technologies designs and builds custom software, web platforms, mobile apps and AI systems for organisations across Africa and beyond.",
    image: photo("team"),
  },
  {
    eyebrow: "Cloud, data and AI",
    title: [
      { t: "Systems that", w: "light" },
      { t: "learn", w: "accent", br: true },
      { t: "and", w: "light" },
      { t: "scale.", w: "bold" },
    ],
    body: "Applied AI, automation and resilient cloud infrastructure that turn manual processes into tools your team enjoys using.",
    image: photo("datacenter"),
  },
  {
    eyebrow: "Design-led engineering",
    title: [
      { t: "Products", w: "light" },
      { t: "people", w: "accent", br: true },
      { t: "actually", w: "light" },
      { t: "adopt.", w: "bold" },
    ],
    body: "Research, prototypes and interfaces tested with real users before a line of production code is written.",
    image: photo("workspace"),
  },
];

const INTERVAL = 7000;
const ease = [0.16, 1, 0.3, 1] as const;

function Headline({ runs }: { runs: Run[] }) {
  return (
    <>
      {runs.map((r, i) => (
        <Fragment key={i}>
          <span className={cn(r.w === "light" && "font-light", r.w === "bold" && "font-semibold", r.w === "accent" && "font-semibold text-signal")}>{r.t}</span>
          {r.br ? <br /> : i < runs.length - 1 && " "}
        </Fragment>
      ))}
    </>
  );
}

/**
 * Home hero: a full-width photo slider under the header. Each slide has a small eyebrow led by a yellow rule, a
 * two-weight headline with one word in yellow, a short paragraph and two buttons. Slides cross-fade with a slow zoom,
 * advance on their own (paused on hover, focus or reduced motion) and can be stepped with the arrows or the dots.
 * The active slide's headline is the page's h1 (the first is server-rendered).
 */
export function Hero() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);
  const go = (d: number) => setActive((i) => (i + d + SLIDES.length) % SLIDES.length);

  useEffect(() => {
    if (reduce || held) return;
    const id = window.setTimeout(() => !document.hidden && setActive((i) => (i + 1) % SLIDES.length), INTERVAL);
    return () => window.clearTimeout(id);
  }, [active, held, reduce]);

  const s = SLIDES[active];

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Introduction"
      className="on-photo relative isolate flex min-h-[640px] items-center overflow-hidden bg-band pb-24 pt-[calc(var(--header-h)+3rem)] md:h-[min(100svh,880px)] md:pb-28"
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      onFocusCapture={() => setHeld(true)}
      onBlurCapture={(e) => !e.currentTarget.contains(e.relatedTarget as Node) && setHeld(false)}
    >
      {SLIDES.map((sl, i) => (
        <div key={i} aria-hidden className={cn("absolute inset-0 -z-20 transition-opacity duration-[1.2s] ease-out", i === active ? "opacity-100" : "opacity-0")}>
          <Image
            src={sl.image.src}
            alt=""
            fill
            priority={i === 0}
            placeholder="blur"
            sizes="100vw"
            className={cn("object-cover", i === active && !reduce && "ken-burns-slow")}
          />
        </div>
      ))}
      <div aria-hidden className="absolute inset-0 -z-10 bg-black/60" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-r from-black/70 via-black/20 to-transparent" />

      <div className="container-x">
        <div className="max-w-3xl lg:ml-[12%]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active}
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: -16 }}
              transition={{ duration: 0.7, ease }}
              role="group"
              aria-roledescription="slide"
              aria-label={`${active + 1} of ${SLIDES.length}`}
            >
              <p className="hud-label hero-fade text-white">{s.eyebrow}</p>
              <h1
                id="hero-heading"
                className="mt-6 font-display text-[clamp(2.9rem,7.4vw,6.4rem)] leading-[1] tracking-[-0.03em]"
              >
                <Headline runs={s.title} />
              </h1>
              <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted">{s.body}</p>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <ButtonLink href="/contact" variant="accent">
                  Start a project
                </ButtonLink>
                <ButtonLink href="/portfolio" variant="light" arrow={false}>
                  View our work
                </ButtonLink>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Arrows */}
      {[
        { d: -1, label: "Previous slide", Icon: ChevronLeft, side: "left-3 md:left-6" },
        { d: 1, label: "Next slide", Icon: ChevronRight, side: "right-3 md:right-6" },
      ].map(({ d, label, Icon, side }) => (
        <button
          key={label}
          type="button"
          onClick={() => go(d)}
          aria-label={label}
          className={cn(
            "absolute top-1/2 hidden h-12 w-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/40 text-white transition-colors duration-300 hover:border-cyan hover:bg-cyan hover:text-[#111] md:flex",
            side,
          )}
        >
          <Icon className="h-5 w-5" aria-hidden />
        </button>
      ))}

      {/* Dots and counter */}
      <div className="container-x absolute inset-x-0 bottom-8 flex items-center justify-between gap-6">
        <div className="flex items-center gap-2.5">
          {SLIDES.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Go to slide ${i + 1}`}
              aria-current={i === active}
              className="group flex h-6 cursor-pointer items-center"
            >
              <span className={cn("block h-[3px] rounded-full transition-[width,background-color] duration-500", i === active ? "w-10 bg-cyan" : "w-5 bg-white/40 group-hover:bg-white")} />
            </button>
          ))}
        </div>
        <p className="font-display text-sm tabular-nums text-muted">
          <span className="text-lg font-semibold text-white">{String(active + 1).padStart(2, "0")}</span> / {String(SLIDES.length).padStart(2, "0")}
        </p>
      </div>
    </section>
  );
}
