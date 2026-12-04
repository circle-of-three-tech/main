import { ParallaxImage } from "@/components/motion/parallax";
import { Reveal } from "@/components/motion/reveal";
import { ButtonLink, SectionHeading } from "@/components/site/ui";
import { photo } from "@/lib/photos";
import type { Stat } from "@/lib/queries";
import { Stats } from "./stats";

/** Centred studio introduction over a wide photo, with the key numbers on a yellow panel overlapping its lower edge. */
export function StudioIntro({ stats }: { stats: Stat[] }) {
  const img = photo("office");
  return (
    <section className="section-y" aria-labelledby="studio-heading">
      <div className="container-x">
        <SectionHeading
          id="studio-heading"
          align="center"
          label="Who we are"
          title={
            <>
              A software studio <span className="text-highlight">built in Lagos</span>
            </>
          }
          lead="We are a design, engineering and intelligence studio. We turn ambitious ideas into software people rely on every day, for founders, enterprises and non-profits across Africa and beyond."
        />
        <Reveal delay={0.2} className="mt-8 flex justify-center">
          <ButtonLink href="/about" variant="ghost">
            About the studio
          </ButtonLink>
        </Reveal>

        <div className="relative mt-14 md:mt-16">
          <div className="relative aspect-[16/11] overflow-hidden rounded-md sm:aspect-[16/8] lg:aspect-[21/9]">
            <ParallaxImage src={img.src} alt={img.alt} speed={0.15} sizes="(min-width: 1320px) 1220px, 100vw" />
          </div>
          {stats.length > 0 && (
            <div className="relative -mt-12 px-4 md:-mt-20 md:px-12 lg:px-20">
              <Stats stats={stats} bare className="card-shadow" />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
