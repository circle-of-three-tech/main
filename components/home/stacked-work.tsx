"use client";

import Link from "next/link";
import { ViewTransition, useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { BrowserFrame, type ProjectCardData } from "@/components/site/project-card";

function Card({ project, i, total, progress }: { project: ProjectCardData; i: number; total: number; progress: MotionValue<number> }) {
  const reduce = useReducedMotion();
  // Each card shrinks and dims a little as the cards after it slide over.
  const start = i / total;
  const scale = useTransform(progress, [start, 1], [1, 1 - (total - 1 - i) * 0.05]);
  const dim = useTransform(progress, [start, Math.min(1, start + 1 / total)], [0, i === total - 1 ? 0 : 0.55]);

  return (
    <li className="sticky" style={{ top: `calc(6.5rem + ${i * 1.75}rem)` }}>
      <motion.div style={reduce ? undefined : { scale }} className="origin-top">
        <Link
          href={`/portfolio/${project.slug}`}
         
          className="group relative grid overflow-hidden rounded-[28px] border border-line bg-surface p-4 shadow-[0_-30px_60px_-40px_rgb(0_0_0/0.25)] md:rounded-[40px] md:p-6 lg:grid-cols-12 lg:gap-10"
        >
          <div className="flex flex-col justify-between p-3 md:p-4 lg:col-span-5">
            <div>
              <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.16em] text-muted">
                <span className="text-cyan">{String(i + 1).padStart(2, "0")}</span>
                {project.category} · {project.year}
              </p>
              <h3 className="mt-5 font-display text-[clamp(2.25rem,4.6vw,4.5rem)] font-normal leading-[0.95] tracking-[-0.05em]">{project.title}</h3>
              <p className="mt-5 max-w-md leading-relaxed text-muted md:text-lg">{project.summary}</p>
            </div>
            <span className="mt-8 inline-flex items-center gap-3 text-sm font-semibold">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-cyan text-accent-ink transition-transform duration-500 group-hover:rotate-45">
                <ArrowUpRight className="h-5 w-5" aria-hidden />
              </span>
              <span className="link-draw">View case study</span>
            </span>
          </div>
          <div className="mt-6 lg:col-span-7 lg:mt-0">
            <ViewTransition name={`project-${project.slug}`} share="morph" default="none">
              <div>
                <BrowserFrame project={project} />
              </div>
            </ViewTransition>
          </div>
          <motion.div aria-hidden className="pointer-events-none absolute inset-0 bg-ink" style={{ opacity: reduce ? 0 : dim }} />
        </Link>
      </motion.div>
    </li>
  );
}

/** Selected projects as full-width cards that pin and stack on top of one another while scrolling. */
export function StackedWork({ projects }: { projects: ProjectCardData[] }) {
  const ref = useRef<HTMLUListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  return (
    <ul ref={ref} className="relative space-y-[18vh] pb-[6vh]">
      {projects.map((p, i) => (
        <Card key={p.slug} project={p} i={i} total={projects.length} progress={scrollYProgress} />
      ))}
    </ul>
  );
}
