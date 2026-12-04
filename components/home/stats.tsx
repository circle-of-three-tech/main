import { Counter } from "@/components/motion/counter";
import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";
import type { Stat } from "@/lib/queries";

/** Key numbers on a yellow panel, divided by hairlines. `bare` drops the section wrapper so it can sit on a photo. */
export function Stats({ stats, bare, className }: { stats: Stat[]; bare?: boolean; className?: string }) {
  if (!stats.length) return null;
  const panel = (
    <dl className={cn("on-signal grid grid-cols-2 overflow-hidden rounded-md bg-cyan lg:grid-cols-4", className)}>
      {stats.map((s, i) => (
        <Reveal
          key={s.label}
          delay={i * 0.08}
          blur={false}
          className="flex flex-col-reverse justify-end border-line px-6 py-8 [&:nth-child(-n+2)]:border-b odd:border-r md:px-9 md:py-10 lg:border-r lg:[&:nth-child(-n+2)]:border-b-0 lg:last:border-r-0"
        >
          <dt className="mt-2 text-sm font-semibold uppercase tracking-[0.08em] text-muted">{s.label}</dt>
          <dd className="font-display text-[clamp(2.6rem,4.6vw,4rem)] font-semibold leading-none tracking-[-0.03em]">
            <Counter value={s.value} suffix={s.suffix} />
          </dd>
        </Reveal>
      ))}
    </dl>
  );
  if (bare) return panel;
  return (
    <section className="container-x py-16 md:py-20" aria-label="Co3 in numbers">
      {panel}
    </section>
  );
}
