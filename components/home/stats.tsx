import { Counter } from "@/components/motion/counter";
import { Reveal } from "@/components/motion/reveal";
import type { Stat } from "@/lib/queries";

/** Key numbers in a row of large gradient counters separated by hairlines. */
export function Stats({ stats }: { stats: Stat[] }) {
  if (!stats.length) return null;
  return (
    <section className="container-x py-20 md:py-28" aria-label="Co3 in numbers">
      <dl className="grid grid-cols-2 border-y border-line lg:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.08} className="flex flex-col-reverse justify-end border-line px-2 py-10 odd:border-r md:px-8 md:py-14 lg:border-r lg:last:border-r-0">
            <dt className="mt-4 font-mono text-xs uppercase tracking-[0.14em] text-muted">{s.label}</dt>
            <dd className="text-orbit font-display text-[clamp(3.5rem,7vw,6.5rem)] font-normal leading-none tracking-[-0.06em]">
              <Counter value={s.value} suffix={s.suffix} />
            </dd>
          </Reveal>
        ))}
      </dl>
    </section>
  );
}
