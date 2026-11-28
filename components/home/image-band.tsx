"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Check } from "lucide-react";
import { LagosClock } from "@/components/site/lagos-clock";
import { SectionLabel } from "@/components/site/ui";
import { photo } from "@/lib/photos";

const POINTS = [
  "Senior engineers and designers based in Nigeria",
  "Lagos time (WAT) overlaps the full European working day",
  "Built for African realities: networks, payments, devices and regulation",
];

/**
 * "Built in Lagos": the section pins while an aerial photo of Lagos opens from a small circle to fill the screen
 * (the circle of the logo), the headline scaling down over it, then the supporting points.
 */
export function ImageBand() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const city = photo("lagos");
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const radius = useTransform(scrollYProgress, [0, 0.7], [14, 75]);
  const clipPath = useTransform(radius, (r) => `circle(${r}% at 50% 50%)`);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.3, 1]);
  const titleScale = useTransform(scrollYProgress, [0, 0.6], [1, 0.82]);
  const ringOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);
  const pointsOpacity = useTransform(scrollYProgress, [0.55, 0.8], [0, 1]);
  const pointsY = useTransform(scrollYProgress, [0.55, 0.8], [40, 0]);

  return (
    <section ref={ref} aria-labelledby="base-heading" className="relative h-[260vh]">
      <div className="on-dark sticky top-0 h-screen overflow-hidden bg-band">
        <motion.div className="on-photo absolute inset-0" style={{ clipPath: reduce ? "none" : clipPath }}>
          <motion.div className="absolute inset-0" style={{ scale: reduce ? 1 : imgScale }}>
            <Image src={city.src} alt={city.alt} fill placeholder="blur" sizes="100vw" className="object-cover" />
          </motion.div>
          <div aria-hidden className="absolute inset-0 bg-black/55" />
        </motion.div>
        <motion.div aria-hidden style={{ opacity: reduce ? 0 : ringOpacity }} className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[34vmax] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan/40 [animation:spin_30s_linear_infinite] [border-style:dashed]" />

        <div className="on-photo relative flex h-full flex-col items-center justify-center px-4 text-center">
          <SectionLabel index="04">Our base</SectionLabel>
          <motion.h2
            id="base-heading"
            style={{ scale: reduce ? 1 : titleScale }}
            className="mt-6 font-display text-[clamp(3rem,10vw,10rem)] font-normal leading-[0.88] tracking-[-0.06em]"
          >
            Built in Lagos.
            <span className="text-highlight block">Delivered worldwide.</span>
          </motion.h2>
          <motion.div style={reduce ? undefined : { opacity: pointsOpacity, y: pointsY }} className="mt-12 flex flex-col items-center gap-8">
            <ul className="flex max-w-4xl flex-wrap justify-center gap-3">
              {POINTS.map((p) => (
                <li key={p} className="glass-dark flex items-center gap-2.5 rounded-full px-4 py-2.5 text-sm">
                  <Check className="h-4 w-4 shrink-0 text-cyan" aria-hidden />
                  {p}
                </li>
              ))}
            </ul>
            <LagosClock className="text-center [&>span]:justify-center" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
