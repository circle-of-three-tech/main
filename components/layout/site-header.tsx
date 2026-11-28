"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { useOnChange } from "@/lib/hooks";
import { LogoLink } from "@/components/brand/logo-link";
import { Magnetic } from "@/components/motion/magnetic";
import { LagosClock } from "@/components/site/lagos-clock";
import { buttonClass } from "@/components/site/ui";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

const ease = [0.16, 1, 0.3, 1] as const;

/**
 * Fixed top bar: logo, a glass nav pill whose highlight glides between links, and a magnetic "Start a project" button.
 * It tucks away while scrolling down and returns on scroll up. On small screens the menu opens as a full-screen circle
 * expanding from the menu button.
 */
export function SiteHeader() {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hover, setHover] = useState<string | null>(null);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 24);
    if (y < 240 || y < prev - 4) setHidden(false);
    else if (y > prev + 4 && !open) setHidden(true);
  });

  useOnChange(pathname, () => {
    setOpen(false);
    setHidden(false);
  });
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const current = site.nav.find((i) => isActive(i.href))?.href ?? null;
  const lit = hover ?? current;

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 [view-transition-name:site-chrome]">
      <motion.div
        className="container-x pointer-events-auto relative z-10 flex h-20 items-center justify-between gap-4 md:h-24"
        animate={{ y: hidden && !reduce ? "-110%" : "0%" }}
        transition={{ duration: 0.6, ease }}
      >
        <div className="flex items-center gap-1.5">
          <div className={cn("rounded-full py-1.5 pl-1.5 pr-1.5 transition-[background-color,box-shadow] duration-500 sm:pr-5", !open && "glass")}>
            <LogoLink compact />
          </div>
          <span aria-hidden className={cn("hidden h-5 w-2 rounded-full bg-[var(--glass)] transition-opacity duration-500 lg:block", scrolled && "opacity-0")} />
        </div>

        <nav aria-label="Primary" className="absolute left-1/2 hidden -translate-x-1/2 lg:block">
          <ul className="glass flex items-center gap-0.5 rounded-full p-1.5" onMouseLeave={() => setHover(null)}>
            {site.nav.map((item) => (
              <li key={item.href} className="relative">
                {lit === item.href && (
                  <motion.span
                    layoutId="nav-lit"
                    aria-hidden
                    className={cn("absolute inset-0 rounded-full", current === item.href && !hover ? "bg-fg/20" : "bg-fg/[0.07]")}
                    transition={{ type: "spring", stiffness: 420, damping: 36 }}
                  />
                )}
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  onMouseEnter={() => setHover(item.href)}
                  onFocus={() => setHover(item.href)}
                  onBlur={() => setHover(null)}
                  className={cn(
                    "relative z-10 block rounded-full px-4 py-2 text-[0.84rem] font-medium transition-colors duration-300",
                    lit === item.href ? "text-fg" : "text-fg/75 hover:text-fg",
                  )}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Magnetic className="hidden sm:inline-block">
            <Link href="/contact" className={cn(buttonClass("primary"), "py-3 pl-5 pr-2")}>
              Start a project
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-ink/15 transition-transform duration-500 group-hover:rotate-45">
                <ArrowUpRight className="h-4 w-4" aria-hidden />
              </span>
            </Link>
          </Magnetic>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="glass relative flex h-12 w-12 cursor-pointer items-center justify-center rounded-full text-fg lg:hidden"
          >
            <span aria-hidden className="relative block h-3 w-5">
              <span className={cn("absolute left-0 h-[1.5px] w-full rounded-full bg-current transition-transform duration-500 ease-out", open ? "top-1/2 rotate-45" : "top-0")} />
              <span className={cn("absolute left-0 h-[1.5px] w-full rounded-full bg-current transition-transform duration-500 ease-out", open ? "top-1/2 -rotate-45" : "top-full")} />
            </span>
          </button>
        </div>
      </motion.div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="pointer-events-auto fixed inset-0 flex flex-col overflow-y-auto bg-indigo pb-8 pt-28 lg:hidden"
            initial={reduce ? { opacity: 0 } : { clipPath: "circle(0% at calc(100% - 2.5rem) 3rem)" }}
            animate={reduce ? { opacity: 1 } : { clipPath: "circle(150% at calc(100% - 2.5rem) 3rem)" }}
            exit={reduce ? { opacity: 0 } : { clipPath: "circle(0% at calc(100% - 2.5rem) 3rem)" }}
            transition={{ duration: 0.8, ease: [0.85, 0, 0.15, 1] }}
          >
            <div aria-hidden className="pointer-events-none absolute -bottom-[30vw] -right-[30vw] h-[90vw] w-[90vw] rounded-full border border-line" />
            <div aria-hidden className="pointer-events-none absolute -bottom-[15vw] -right-[15vw] h-[60vw] w-[60vw] rounded-full border border-line" />
            <nav aria-label="Mobile" className="container-x flex-1">
              <ul>
                {[{ label: "Home", href: "/" }, ...site.nav, { label: "Contact", href: "/contact" }].map((item, i) => (
                  <li key={item.href} className="overflow-hidden border-b border-line">
                    <motion.div initial={{ y: "100%" }} animate={{ y: "0%" }} transition={{ duration: 0.7, ease, delay: 0.25 + i * 0.05 }}>
                      <Link
                        href={item.href}
                        aria-current={pathname === item.href ? "page" : undefined}
                        className={cn("flex items-baseline gap-4 py-4 font-display text-[2.5rem] font-medium leading-none tracking-[-0.04em]", pathname === item.href ? "text-cyan" : "text-fg")}
                      >
                        <span className="font-mono text-xs font-normal tracking-normal text-muted">{String(i + 1).padStart(2, "0")}</span>
                        {item.label}
                      </Link>
                    </motion.div>
                  </li>
                ))}
              </ul>
            </nav>
            <motion.div className="container-x mt-10 flex items-end justify-between gap-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>
              <LagosClock />
              <Link href="/contact" className={cn(buttonClass("primary"))}>
                Start a project
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
