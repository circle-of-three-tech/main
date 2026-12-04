"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { useEffect, useState } from "react";
import { ArrowRight, Clock, Mail, MapPin, MessageCircle, X } from "lucide-react";
import { useOnChange } from "@/lib/hooks";
import { LogoLink } from "@/components/brand/logo-link";
import { LagosClock } from "@/components/site/lagos-clock";
import { buttonClass } from "@/components/site/ui";
import { site } from "@/lib/site";
import { cn, whatsappUrl } from "@/lib/utils";

const ease = [0.16, 1, 0.3, 1] as const;

export type HeaderContact = { email: string; phone: string; address: string; country: string };

/** Four-dot grid glyph for the menu tile. */
function GridGlyph({ open }: { open: boolean }) {
  if (open) return <X className="h-5 w-5" aria-hidden />;
  return (
    <span aria-hidden className="grid grid-cols-3 gap-[3px]">
      {Array.from({ length: 9 }, (_, i) => (
        <span key={i} className="h-[4px] w-[4px] rounded-[1px] bg-current" />
      ))}
    </span>
  );
}

/**
 * Fixed header in two tiers: a slim black utility bar (address, email, hours) on large screens, then a white bar with
 * the logo, the primary nav (yellow underline on the active link), a WhatsApp number, a "Start a project" button and a
 * yellow menu tile. The bar tucks away while scrolling down and returns on scroll up. The tile opens a side panel with
 * the full navigation and contact details.
 */
export function SiteHeader({ contact }: { contact: HeaderContact }) {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 40);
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
  const wa = whatsappUrl(contact.phone);

  return (
    <header className="fixed inset-x-0 top-0 z-50 [view-transition-name:site-chrome]">
      <motion.div animate={{ y: hidden && !reduce ? "-100%" : "0%" }} transition={{ duration: 0.5, ease }}>
        {/* Utility bar */}
        <div className={cn("on-dark hidden overflow-hidden bg-band text-[0.8rem] transition-[height] duration-500 lg:block", scrolled ? "h-0" : "h-9")}>
          <div className="container-x flex h-9 items-center justify-between gap-6 text-muted">
            <p className="flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5 text-cyan" aria-hidden />
              {contact.address}, {contact.country}
            </p>
            <div className="flex items-center gap-6">
              <a href={`mailto:${contact.email}`} className="flex items-center gap-2 transition-colors hover:text-cyan">
                <Mail className="h-3.5 w-3.5 text-cyan" aria-hidden />
                {contact.email}
              </a>
              <p className="flex items-center gap-2">
                <Clock className="h-3.5 w-3.5 text-cyan" aria-hidden />
                Mon–Fri · 9:00–18:00 WAT
              </p>
            </div>
          </div>
        </div>

        {/* Main bar */}
        <div className={cn("border-b border-line bg-ink transition-shadow duration-500", scrolled && "shadow-[0_10px_30px_-20px_rgb(0_0_0/0.35)]")}>
          <div className="container-x flex h-20 items-center justify-between gap-6">
            <LogoLink compact />

            <nav aria-label="Primary" className="hidden lg:block">
              <ul className="flex items-center gap-1">
                {site.nav.map((item) => {
                  const active = isActive(item.href);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "group relative block px-3.5 py-2 text-[0.92rem] font-medium transition-colors duration-300 xl:px-4",
                          active ? "text-fg" : "text-fg/70 hover:text-fg",
                        )}
                      >
                        {item.label}
                        <span
                          aria-hidden
                          className={cn(
                            "absolute inset-x-3.5 -bottom-0.5 h-[3px] origin-left rounded-full bg-cyan transition-transform duration-500 ease-out xl:inset-x-4",
                            active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                          )}
                        />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="flex items-stretch gap-3">
              <a href={wa} target="_blank" rel="noopener" className="group hidden items-center gap-3 pr-2 xl:flex">
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-line-strong transition-colors duration-300 group-hover:border-cyan group-hover:bg-cyan">
                  <MessageCircle className="h-5 w-5" aria-hidden />
                </span>
                <span className="leading-tight">
                  <span className="block text-xs text-muted">WhatsApp us</span>
                  <span className="block text-sm font-bold">{contact.phone}</span>
                </span>
              </a>
              <Link href="/contact" className={cn(buttonClass("primary"), "hidden sm:inline-flex")}>
                Start a project
              </Link>
              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
                aria-controls="site-menu"
                aria-label={open ? "Close menu" : "Open menu"}
                className="flex w-12 cursor-pointer items-center justify-center rounded-md bg-cyan text-accent-ink transition-colors duration-300 hover:bg-fg hover:text-ink"
              >
                <GridGlyph open={open} />
              </button>
            </div>
          </div>
        </div>
      </motion.div>

      <AnimatePresence>
        {open && (
          <>
            <motion.button
              type="button"
              aria-label="Close menu"
              tabIndex={-1}
              onClick={() => setOpen(false)}
              className="fixed inset-0 cursor-default bg-black/50 backdrop-blur-[2px]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            />
            <motion.div
              id="site-menu"
              role="dialog"
              aria-modal="true"
              aria-label="Site menu"
              className="on-dark fixed inset-y-0 right-0 flex w-full max-w-md flex-col overflow-y-auto bg-band px-7 pb-8 pt-6 md:px-10"
              initial={reduce ? { opacity: 0 } : { x: "100%" }}
              animate={reduce ? { opacity: 1 } : { x: "0%" }}
              exit={reduce ? { opacity: 0 } : { x: "100%" }}
              transition={{ duration: 0.6, ease }}
            >
              <div className="flex items-center justify-between">
                <LogoLink />
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                  className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-md bg-cyan text-accent-ink transition-colors hover:bg-white"
                >
                  <X className="h-5 w-5" aria-hidden />
                </button>
              </div>

              <nav aria-label="Site" className="mt-12">
                <ul>
                  {[{ label: "Home", href: "/" }, ...site.nav, { label: "Contact", href: "/contact" }].map((item, i) => {
                    const active = item.href === "/" ? pathname === "/" : isActive(item.href);
                    return (
                      <li key={item.href} className="overflow-hidden border-b border-line">
                        <motion.div initial={{ y: "100%" }} animate={{ y: "0%" }} transition={{ duration: 0.6, ease, delay: 0.15 + i * 0.04 }}>
                          <Link
                            href={item.href}
                            aria-current={active ? "page" : undefined}
                            className={cn(
                              "group flex items-center justify-between py-4 font-display text-[1.75rem] font-medium leading-none tracking-[-0.01em] transition-colors",
                              active ? "text-cyan" : "text-fg hover:text-cyan",
                            )}
                          >
                            {item.label}
                            <ArrowRight className="h-5 w-5 -translate-x-2 opacity-0 transition-[transform,opacity] duration-300 group-hover:translate-x-0 group-hover:opacity-100" aria-hidden />
                          </Link>
                        </motion.div>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              <motion.div className="mt-auto space-y-5 pt-12" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.45 }}>
                <p className="hud-label">Get in touch</p>
                <a href={`mailto:${contact.email}`} className="flex items-center gap-3 text-muted transition-colors hover:text-fg [overflow-wrap:anywhere]">
                  <Mail className="h-4 w-4 shrink-0 text-cyan" aria-hidden />
                  {contact.email}
                </a>
                <a href={wa} target="_blank" rel="noopener" className="flex items-center gap-3 text-muted transition-colors hover:text-fg">
                  <MessageCircle className="h-4 w-4 shrink-0 text-cyan" aria-hidden />
                  {contact.phone} (WhatsApp)
                </a>
                <p className="flex items-center gap-3 text-muted">
                  <MapPin className="h-4 w-4 shrink-0 text-cyan" aria-hidden />
                  {contact.address}, {contact.country}
                </p>
                <div className="flex items-end justify-between gap-4 pt-4">
                  <LagosClock />
                  <Link href="/contact" className={buttonClass("accent")}>
                    Start a project
                  </Link>
                </div>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
