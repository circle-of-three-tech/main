import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ButtonLink } from "@/components/site/ui";
import { MaskLines } from "@/components/motion/mask-text";
import { Magnetic } from "@/components/motion/magnetic";
import { heroArt } from "@/lib/photos";
import { cn } from "@/lib/utils";
import { OrbitSystem } from "./orbit-system";

type Service = { slug: string; title: string; tagline: string; icon: string };

const fade = (s: number) => ({ animationDelay: `${s}s` });

/** Card tones, in order: brushed steel, mist, graphite. Photos are toned into the first two. */
const TONES = [
  { fill: "tone-steel", img: "mix-blend-luminosity opacity-70" },
  { fill: "tone-mist", img: "mix-blend-luminosity opacity-60 grayscale" },
  { fill: "tone-graphite", img: "opacity-70 saturate-[0.3]" },
];

/**
 * Home hero, after an industrial product page: a centred, oversized light headline that fades to silver over a faint
 * line-drawn orbit "blueprint", then three tall tonal cards (one per lead service) rising from the bottom edge.
 * All motion is CSS from first paint; the copy is in the HTML.
 */
export function Hero({ services }: { services: Service[] }) {
  const lead = services.slice(0, 3);
  return (
    <section aria-labelledby="hero-heading" className="relative isolate overflow-hidden pt-32 md:pt-40">
      <div aria-hidden className="blueprint absolute left-1/2 top-[4rem] -z-10 w-[min(120vw,1100px)] -translate-x-1/2 md:top-[2rem]">
        <OrbitSystem className="w-full" markClassName="opacity-25 grayscale" />
      </div>

      <div className="container-x flex flex-col items-center text-center">
        <p className="hud-label hero-fade">Software company · Lagos, Nigeria</p>
        <h1
          id="hero-heading"
          className="mt-8 font-display text-[clamp(3.2rem,10.4vw,10rem)] font-light leading-[0.9] tracking-[-0.055em]"
          aria-label="Nigerian software, engineered for the world."
        >
          <MaskLines
            delay={0.15}
            step={0.12}
            className="!-mb-[0.2em] !pb-[0.2em]"
            lines={[
              <span key="a" className="silver-a">
                Nigerian software,
              </span>,
              <span key="b" className="silver-b">
                engineered for
              </span>,
              <span key="c" className="silver-c">
                the world.
              </span>,
            ]}
          />
        </h1>
        <p className="hero-fade mt-10 max-w-xl text-lg leading-relaxed text-muted md:text-xl" style={fade(0.6)}>
          Circle of Three Technologies designs and builds custom software, web platforms, mobile apps and AI systems for organisations in Nigeria, across
          Africa and beyond.
        </p>
        <div className="hero-fade mt-9 flex flex-wrap items-center justify-center gap-3" style={fade(0.75)}>
          <Magnetic>
            <ButtonLink href="/contact">Start a project</ButtonLink>
          </Magnetic>
          <ButtonLink href="/portfolio" variant="ghost" arrow={false}>
            View our work
          </ButtonLink>
        </div>
      </div>

      {lead.length > 0 && (
        <ul className="container-x mt-20 grid gap-2 md:mt-28 md:grid-cols-3 md:gap-2.5">
          {lead.map((s, i) => {
            const art = heroArt(s.slug);
            const tone = TONES[i % TONES.length];
            return (
              <li key={s.slug} className="rise-in" style={fade(0.9 + i * 0.12)}>
                <Link
                  href={`/services/${s.slug}`}
                  className={cn(
                    "on-dark group relative isolate flex h-[440px] flex-col overflow-hidden rounded-[28px] p-7 text-fg md:h-[560px] md:rounded-b-none md:rounded-t-[40px] md:p-8",
                    tone.fill,
                  )}
                >
                  <div className="relative z-10 max-w-[19rem]">
                    <h2 className="font-display text-[1.7rem] font-normal leading-tight tracking-[-0.03em]">{s.title}</h2>
                    <p className="mt-3 text-[0.95rem] leading-snug text-muted">{s.tagline}</p>
                  </div>
                  <span className="relative z-10 mt-auto flex h-11 w-11 items-center justify-center self-end rounded-full bg-black/35 backdrop-blur-md transition-[transform,background-color] duration-500 group-hover:rotate-45 group-hover:bg-black/60">
                    <ArrowUpRight className="h-5 w-5" aria-hidden />
                  </span>
                  <Image
                    src={art.src}
                    alt=""
                    fill
                    priority={i === 0}
                    placeholder="blur"
                    sizes="(min-width: 768px) 33vw, 92vw"
                    className={cn(
                      "-z-10 object-cover [mask-image:linear-gradient(180deg,transparent_28%,black_70%)] transition-transform duration-[1.4s] ease-out group-hover:scale-105",
                      tone.img,
                    )}
                  />
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
