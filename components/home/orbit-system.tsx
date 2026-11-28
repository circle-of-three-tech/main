"use client";

import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { useEffect, useRef } from "react";
import { Co3Mark } from "@/components/brand/co3-mark";
import { cn } from "@/lib/utils";

/** Three tilted orbits, one per discipline, drawn as hairlines like a technical drawing, each carrying a node. */
const RINGS = [
  { inset: "0%", tilt: "rotateX(74deg) rotateY(0deg)", spin: 22, reverse: false, ring: "border-fg/25", node: "bg-cyan" },
  { inset: "9%", tilt: "rotateX(74deg) rotateY(-58deg)", spin: 30, reverse: true, ring: "border-dashed border-fg/20", node: "bg-fg/70" },
  { inset: "18%", tilt: "rotateX(74deg) rotateY(58deg)", spin: 38, reverse: false, ring: "border-fg/15", node: "bg-fg/40" },
];

/**
 * Decorative 3D orbit system behind the home headline: the Co3 mark assembles in the centre while three rings spin in
 * their own tilted planes. The whole system leans towards the pointer and drifts back and out of focus as the page
 * scrolls. CSS-only spin; pointer and scroll are motion values (no React re-renders).
 */
export function OrbitSystem({ className, markClassName }: { className?: string; markClassName?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rotY = useSpring(useTransform(px, [-1, 1], [-14, 14]), { stiffness: 60, damping: 18 });
  const rotX = useSpring(useTransform(py, [-1, 1], [10, -10]), { stiffness: 60, damping: 18 });
  const { scrollY } = useScroll();
  const scale = useTransform(scrollY, [0, 900], [1, 1.5]);
  const opacity = useTransform(scrollY, [0, 700], [1, 0]);
  const blur = useTransform(scrollY, [0, 700], ["blur(0px)", "blur(8px)"]);

  useEffect(() => {
    if (reduce) return;
    const move = (e: PointerEvent) => {
      px.set((e.clientX / innerWidth) * 2 - 1);
      py.set((e.clientY / innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [reduce, px, py]);

  return (
    <motion.div
      ref={ref}
      aria-hidden
      className={cn("pointer-events-none aspect-square [perspective:1400px]", className)}
      style={reduce ? undefined : { scale, opacity, filter: blur }}
    >
      {/* Drafting guides: crosshair and a measured outer circle */}
      <div className="absolute inset-[-4%] rounded-full border border-fg/10" />
      <div className="absolute inset-x-[-6%] top-1/2 h-px bg-fg/10" />
      <div className="absolute inset-y-[-6%] left-1/2 w-px bg-fg/10" />

      <motion.div className="relative h-full w-full [transform-style:preserve-3d]" style={reduce ? undefined : { rotateX: rotX, rotateY: rotY }}>
        {RINGS.map((r, i) => (
          <div key={i} className="absolute [transform-style:preserve-3d]" style={{ inset: r.inset, transform: r.tilt }}>
            <div className={cn("absolute inset-0 rounded-full border", r.ring)} />
            <div
              className="absolute inset-0 rounded-full"
              style={{ animation: `${r.reverse ? "orbit-counter" : "orbit-spin"} ${r.spin}s linear infinite` }}
            >
              <span className={cn("absolute left-1/2 top-0 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full shadow-[0_0_0_4px_var(--ink)]", r.node)} />
              <span className="absolute bottom-0 left-1/2 h-1.5 w-1.5 -translate-x-1/2 translate-y-1/2 rounded-full bg-fg/40" />
            </div>
          </div>
        ))}

        {/* The mark, upright in the centre */}
        <div className={cn("absolute inset-[38%] flex items-center justify-center", markClassName)}>
          <span className="absolute inset-0 rounded-full border border-fg/15 [animation:pulse-ring_4s_ease-out_infinite]" />
          <span className="absolute inset-0 rounded-full border border-fg/15 [animation:pulse-ring_4s_ease-out_2s_infinite]" />
          <Co3Mark assemble label={false} className="h-full w-full text-ink drop-shadow-[0_20px_30px_rgb(0_0_0/0.15)]" />
        </div>
      </motion.div>
    </motion.div>
  );
}
