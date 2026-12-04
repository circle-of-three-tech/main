import { VelocityMarquee } from "@/components/motion/velocity-marquee";

const STAR = "M12 0c.6 6.4 5.6 11.4 12 12-6.4.6-11.4 5.6-12 12-.6-6.4-5.6-11.4-12-12C6.4 11.4 11.4 6.4 12 0Z";

/** Yellow band of words that drifts sideways and speeds up with scroll velocity. */
export function MarqueeBand({ words }: { words: string[] }) {
  return (
    <div className="on-signal overflow-hidden bg-cyan py-5 md:py-7" aria-label={words.join(", ")} role="img">
      <VelocityMarquee baseVelocity={-1.6}>
        {words.map((w) => (
          <span key={w} className="flex items-center">
            <span className="whitespace-nowrap px-6 font-display text-[clamp(1.5rem,3vw,2.5rem)] font-semibold leading-none tracking-[-0.01em] md:px-10">{w}</span>
            <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0 md:h-8 md:w-8" aria-hidden>
              <path d={STAR} fill="currentColor" />
            </svg>
          </span>
        ))}
      </VelocityMarquee>
    </div>
  );
}
