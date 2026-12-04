"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { SectionHeading } from "@/components/site/ui";
import { photo } from "@/lib/photos";

const STEPS = [
  { title: "Discover", body: "A focused sprint to map goals, users, data and constraints, ending in a clear scope and estimate.", time: "1–2 weeks" },
  { title: "Design", body: "Prototypes tested with real users, then a design system engineers can build from.", time: "2–4 weeks" },
  { title: "Build", body: "Two-week iterations with live demos, automated tests and continuous deployment.", time: "Iterative" },
  { title: "Launch", body: "Performance, security and SEO hardening, analytics and a rehearsed go-live.", time: "1–2 weeks" },
  { title: "Evolve", body: "Monitoring, support and a roadmap. We stay accountable for what we ship.", time: "Ongoing" },
];

const ease = [0.16, 1, 0.3, 1] as const;

/**
 * "How we work": a white card with a photo (offset on a yellow block) beside the five delivery steps. Each step has a
 * yellow bar showing how far through the engagement it lands; the bars fill as the card scrolls into view.
 */
export function Process() {
  const reduce = useReducedMotion();
  const img = photo("design");
  return (
    <section className="section-y bg-indigo" aria-labelledby="process-heading">
      <div className="container-x">
        <div className="card-shadow grid gap-10 rounded-md bg-surface p-5 md:p-8 lg:grid-cols-12 lg:gap-14 lg:p-12">
          <div className="relative lg:col-span-5">
            <span aria-hidden className="absolute -bottom-3 -left-3 h-2/3 w-2/3 rounded-md bg-cyan md:-bottom-5 md:-left-5" />
            <div className="relative aspect-[4/3] h-full overflow-hidden rounded-md lg:aspect-auto lg:min-h-[520px]">
              <Image src={img.src} alt={img.alt} fill placeholder="blur" sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
            </div>
          </div>

          <div className="lg:col-span-7">
            <SectionHeading
              id="process-heading"
              label="How we work"
              title={
                <>
                  A transparent process, <span className="text-highlight">value from week one</span>
                </>
              }
              lead="Every engagement follows the same clear rhythm, so you always know what is happening, what is next and what it costs."
            />
            <ol className="mt-10 space-y-6">
              {STEPS.map((s, i) => {
                const pct = Math.round(((i + 1) / STEPS.length) * 100);
                return (
                  <li key={s.title}>
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="flex items-baseline gap-3 font-display text-lg font-semibold">
                        <span className="text-sm font-bold text-signal">{String(i + 1).padStart(2, "0")}</span>
                        {s.title}
                        <span className="text-sm font-normal text-muted">· {s.time}</span>
                      </h3>
                      <span className="text-sm font-semibold tabular-nums text-muted">{pct}%</span>
                    </div>
                    <p className="mt-1 text-[0.95rem] leading-relaxed text-muted">{s.body}</p>
                    <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-fg/10" aria-hidden>
                      <motion.div
                        className="h-full origin-left rounded-full bg-cyan"
                        style={{ width: `${pct}%` }}
                        initial={reduce ? false : { scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                        transition={{ duration: 1.2, ease, delay: i * 0.12 }}
                      />
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
