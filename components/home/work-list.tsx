"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { BrowserFrame, type ProjectCardData } from "@/components/site/project-card";
import { cn } from "@/lib/utils";

/**
 * Selected work as a table: category, project and year per row, with a yellow rule that slides in on the hovered row.
 * On large screens a sticky framed screenshot beside the list follows the hovered (or focused) project; on small
 * screens each row carries its own screenshot.
 */
export function WorkList({ projects }: { projects: ProjectCardData[] }) {
  const [active, setActive] = useState(0);
  const current = projects[active];

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
      <ul className="border-t border-line lg:col-span-7">
        {projects.map((p, i) => (
          <li key={p.slug} className="border-b border-line">
            <Link
              href={`/portfolio/${p.slug}`}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              className="group relative grid gap-3 py-6 pl-5 pr-2 transition-colors duration-300 hover:bg-indigo sm:grid-cols-12 sm:items-center sm:gap-4 md:py-7"
            >
              <span
                aria-hidden
                className={cn("absolute inset-y-0 left-0 w-1 origin-top bg-cyan transition-transform duration-500 ease-out", i === active ? "scale-y-100" : "scale-y-0")}
              />
              <div className="lg:hidden sm:col-span-12">
                <BrowserFrame project={p} sizes="100vw" />
              </div>
              <span className="text-xs font-semibold uppercase tracking-[0.1em] text-muted sm:col-span-3">{p.category}</span>
              <span className="sm:col-span-7">
                <span className="block font-display text-2xl font-semibold leading-tight md:text-[1.7rem]">{p.title}</span>
                <span className="mt-1 line-clamp-1 block text-sm text-muted">{p.summary}</span>
              </span>
              <span className="flex items-center justify-between gap-3 sm:col-span-2 sm:justify-end">
                <span className="text-sm font-semibold tabular-nums text-muted">{p.year}</span>
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-line-strong transition-colors duration-300 group-hover:border-cyan group-hover:bg-cyan group-hover:text-accent-ink">
                  <ArrowRight className="h-4 w-4 -rotate-45 transition-transform duration-300 group-hover:rotate-0" aria-hidden />
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <div className="hidden lg:col-span-5 lg:block">
        <div className="sticky top-[calc(var(--header-h)+2rem)]">
          <div className="relative">
            <span aria-hidden className="absolute -right-4 -top-4 h-1/2 w-1/2 rounded-md bg-cyan" />
            <div className="relative grid">
              <AnimatePresence mode="popLayout" initial={false}>
                {current && (
                  <motion.div
                    key={current.slug}
                    className="[grid-area:1/1]"
                    initial={{ opacity: 0, y: 16, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.98 }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <BrowserFrame project={current} sizes="40vw" />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
          {current && (
            <p className="mt-6 text-sm text-muted">
              <span className="font-semibold text-fg">{current.title}</span> · {current.category}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
