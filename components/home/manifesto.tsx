import { ScrollWords } from "@/components/motion/scroll-words";
import { VelocityMarquee } from "@/components/motion/velocity-marquee";
import { SectionLabel } from "@/components/site/ui";

const WORDS = ["Design", "Engineering", "Intelligence"];

/** Statement paragraph whose words light up as it scrolls past, then a scroll-reactive band of the three disciplines. */
export function Manifesto() {
  return (
    <section id="manifesto" aria-label="About Circle of Three" className="pt-28 md:pt-40">
      <div className="container-x grid gap-10 lg:grid-cols-12">
        <SectionLabel index="00" className="lg:col-span-3 lg:pt-4">
          Who we are
        </SectionLabel>
        <ScrollWords
          className="font-display text-[clamp(1.9rem,4.4vw,4rem)] font-medium leading-[1.08] tracking-[-0.035em] lg:col-span-9"
          text="We are a design, engineering and intelligence studio in Lagos. We turn ambitious ideas into *software* people rely on every day, for founders, enterprises and non-profits across Africa and *beyond.*"
        />
      </div>
      <VelocityMarquee className="mt-24 border-y border-line py-6 md:mt-36 md:py-8">
        {WORDS.map((w) => (
          <span key={w} className="flex items-center">
            <span className="px-8 font-display text-[clamp(3.5rem,9vw,8.5rem)] font-normal leading-none tracking-[-0.05em] text-outline md:px-12">{w}</span>
            <svg viewBox="0 0 24 24" className="h-10 w-10 text-cyan md:h-14 md:w-14" aria-hidden>
              <path d="M12 0c.6 6.4 5.6 11.4 12 12-6.4.6-11.4 5.6-12 12-.6-6.4-5.6-11.4-12-12C6.4 11.4 11.4 6.4 12 0Z" fill="currentColor" />
            </svg>
          </span>
        ))}
      </VelocityMarquee>
    </section>
  );
}
