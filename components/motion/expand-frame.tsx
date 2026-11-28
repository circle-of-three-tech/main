"use client";

import Image, { type StaticImageData } from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { cn } from "@/lib/utils";

/**
 * Wide photo that starts as an inset, rounded window and opens out towards full-bleed as it scrolls up the page,
 * while the photo inside drifts and settles from a slight zoom.
 */
export function ExpandFrame({
  src,
  alt,
  priority,
  className,
  sizes = "100vw",
  children,
}: {
  src: StaticImageData | string;
  alt: string;
  priority?: boolean;
  className?: string;
  sizes?: string;
  children?: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.15"] });
  const inset = useTransform(scrollYProgress, [0, 1], [7, 0]);
  const radius = useTransform(scrollYProgress, [0, 1], [48, 20]);
  const clipPath = useTransform([inset, radius] as const, ([i, r]) => `inset(0% ${i}% round ${r}px)`);
  const scale = useTransform(scrollYProgress, [0, 1], [1.18, 1]);

  return (
    <div ref={ref} className={cn("relative", className)}>
      <motion.div className="on-photo relative h-full w-full overflow-hidden bg-indigo" style={{ clipPath: reduce ? "inset(0% 0% round 20px)" : clipPath }}>
        <motion.div className="absolute inset-0" style={{ scale: reduce ? 1 : scale }}>
          <Image src={src} alt={alt} fill priority={priority} sizes={sizes} placeholder={typeof src === "string" ? "empty" : "blur"} className="object-cover" />
        </motion.div>
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/50 via-transparent to-black/10" />
        {children}
      </motion.div>
    </div>
  );
}
