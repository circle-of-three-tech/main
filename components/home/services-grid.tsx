"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { ButtonLink, SectionHeading } from "@/components/site/ui";
import { ServiceIcon } from "@/components/site/service-icon";
import { Reveal } from "@/components/motion/reveal";
import { servicePhoto } from "@/lib/photos";
import { useMediaQuery } from "@/lib/hooks";
import { cn } from "@/lib/utils";

type Service = { slug: string; title: string; tagline: string; icon: string; summary: string };

/** Card tones cycle steel → mist → graphite; photos are toned into the fill rather than darkened under black. */
const TONES = [
  { fill: "tone-steel", img: "mix-blend-luminosity opacity-55 group-hover:opacity-80" },
  { fill: "tone-mist", img: "mix-blend-luminosity grayscale opacity-50 group-hover:opacity-75" },
  { fill: "tone-graphite", img: "opacity-45 group-hover:opacity-70" },
];

function ServiceCard({ s, i, className }: { s: Service; i: number; className?: string }) {
  const p = servicePhoto(s.slug);
  const tone = TONES[i % TONES.length];
  return (
    <Link
      href={`/services/${s.slug}`}
     
      className={cn(
        "on-dark group relative isolate flex flex-col justify-between overflow-hidden rounded-[28px] p-6 text-fg md:rounded-[36px] md:p-8",
        tone.fill,
        className,
      )}
    >
      <Image
        src={p.src}
        alt=""
        fill
        placeholder="blur"
        sizes="(min-width: 1024px) 40vw, 85vw"
        className={cn(
          "-z-20 scale-105 object-cover [mask-image:linear-gradient(180deg,transparent_35%,black_80%)] transition-[transform,opacity] duration-[1.2s] ease-out group-hover:scale-100",
          tone.img,
        )}
      />
      <div>
        <span className="font-mono text-xs tracking-[0.16em] text-muted">{String(i + 1).padStart(2, "0")}</span>
        <h3 className="mt-4 font-display text-[clamp(1.9rem,2.8vw,2.6rem)] font-normal leading-[1] tracking-[-0.035em]">{s.title}</h3>
        <p className="mt-4 max-w-sm leading-relaxed text-muted">{s.tagline}</p>
      </div>
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-2 rounded-full bg-black/60 py-2.5 pl-4 pr-3 text-sm font-semibold backdrop-blur-md">
          Explore service
          <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:rotate-45" aria-hidden />
        </span>
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-black/60 backdrop-blur-md transition-colors duration-500 group-hover:bg-white group-hover:text-ink">
          <ServiceIcon name={s.icon} className="h-5 w-5" />
        </span>
      </div>
    </Link>
  );
}

/**
 * Services as a reel. On large screens the section pins while vertical scroll drives the cards sideways, with a
 * progress line underneath; on smaller screens (or reduced motion) it is a swipeable snap row.
 * With `heading={false}` (the /services page) it is a plain grid.
 */
export function ServicesGrid({ services, heading = true }: { services: Service[]; index?: string; heading?: boolean }) {
  const wide = useMediaQuery("(min-width: 1024px)");
  const reduce = useReducedMotion();
  const pinned = heading && wide && !reduce;

  if (!heading) {
    return (
      <section className="pt-14 md:pt-20" aria-labelledby="services-heading">
        <h2 id="services-heading" className="sr-only">
          Our services
        </h2>
        <ul className="container-x grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <li key={s.slug}>
              <Reveal delay={(i % 3) * 0.08} className="h-full">
                <ServiceCard s={s} i={i} className="h-[440px] md:h-[520px]" />
              </Reveal>
            </li>
          ))}
        </ul>
      </section>
    );
  }

  return pinned ? <PinnedReel services={services} /> : <SwipeReel services={services} />;
}

function Intro() {
  return (
    <div className="flex h-full flex-col justify-between">
      <SectionHeading
        id="services-heading"
        index="02"
        label="What we do"
        title={
          <>
            End-to-end software, <span className="text-highlight">from first sketch to scale.</span>
          </>
        }
        lead="Strategy, design, engineering and operations delivered by one senior team."
      />
      <ButtonLink href="/services" variant="ghost" className="mt-10 self-start">
        All services
      </ButtonLink>
    </div>
  );
}

function PinnedReel({ services }: { services: Service[] }) {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const [distance, setDistance] = useState(0);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const measure = () => setDistance(Math.max(0, el.scrollWidth - window.innerWidth));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.4 });
  const x = useTransform(smooth, [0, 1], [0, -distance]);

  return (
    <section ref={section} aria-labelledby="services-heading" className="relative" style={{ height: `calc(100vh + ${distance}px)` }}>
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        <motion.ul ref={track} className="flex w-max items-stretch gap-6 pl-[max(3.5rem,calc((100vw-1440px)/2+3.5rem))] pr-[10vw]" style={{ x }}>
          <li className="w-[34vw] max-w-[520px] shrink-0 py-4 pr-8">
            <Intro />
          </li>
          {services.map((s, i) => (
            <li key={s.slug} className="shrink-0">
              <ServiceCard s={s} i={i} className="h-[min(68vh,620px)] w-[min(34vw,500px)]" />
            </li>
          ))}
        </motion.ul>
        <div className="container-x mt-10 flex items-center gap-6">
          <span className="font-mono text-xs tracking-[0.16em] text-muted">Scroll</span>
          <span className="relative h-px flex-1 bg-line-strong">
            <motion.span className="absolute inset-y-0 left-0 w-full origin-left bg-cyan" style={{ scaleX: smooth }} />
          </span>
          <span className="font-mono text-xs tracking-[0.16em] text-muted">{String(services.length).padStart(2, "0")}</span>
        </div>
      </div>
    </section>
  );
}

function SwipeReel({ services }: { services: Service[] }) {
  return (
    <section aria-labelledby="services-heading" className="section-y">
      <div className="container-x">
        <Intro />
      </div>
      <ul className="mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 [scrollbar-width:none] md:px-10">
        {services.map((s, i) => (
          <li key={s.slug} className="shrink-0 snap-start">
            <ServiceCard s={s} i={i} className="h-[460px] w-[82vw] max-w-[420px]" />
          </li>
        ))}
      </ul>
    </section>
  );
}
