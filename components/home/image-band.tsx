import Image from "next/image";
import { Check, Globe2, MapPin, Clock } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { LagosClock } from "@/components/site/lagos-clock";
import { photo } from "@/lib/photos";
import { cn } from "@/lib/utils";

const POINTS = [
  { Icon: MapPin, title: "Senior team in Nigeria", body: "Engineers and designers who own the work end to end." },
  { Icon: Clock, title: "Overlaps Europe's day", body: "Lagos time (WAT) covers the full European working day." },
  { Icon: Globe2, title: "Built for African realities", body: "Networks, payments, devices and regulation, without compromise." },
];

/**
 * "Built in Lagos": a wide photo of the city with a strip of numbered cards along its lower edge (the middle one in
 * yellow) and a black panel with the live Lagos clock.
 */
export function ImageBand() {
  const city = photo("lagos");
  return (
    <section aria-labelledby="base-heading" className="on-photo relative isolate overflow-hidden bg-band">
      <Image src={city.src} alt={city.alt} fill placeholder="blur" sizes="100vw" className="-z-20 object-cover" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-t from-black/90 via-black/55 to-black/30" />

      <div className="container-x pb-0 pt-24 md:pt-36">
        <div className="max-w-3xl">
          <p className="hud-label">Our base</p>
          <h2 id="base-heading" className="mt-5 font-display text-[clamp(2.4rem,6vw,5rem)] font-light leading-[1.02] tracking-[-0.03em]">
            Built in Lagos. <span className="text-highlight">Delivered worldwide.</span>
          </h2>
        </div>

        <ul className="mt-14 grid md:mt-20 md:grid-cols-2 lg:grid-cols-4">
          {POINTS.map(({ Icon, title, body }, i) => (
            <li key={title}>
              <Reveal delay={i * 0.08} blur={false} className="h-full">
                <div className={cn("h-full p-7 md:p-8", i === 1 ? "on-signal bg-cyan" : "bg-black/55 backdrop-blur-md")}>
                  <div className="flex items-center justify-between">
                    <span className="font-display text-sm font-bold">{String(i + 1).padStart(2, "0")}</span>
                    <Icon className={cn("h-5 w-5", i === 1 ? "text-fg" : "text-signal")} aria-hidden />
                  </div>
                  <h3 className="mt-6 font-display text-xl font-semibold">{title}</h3>
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{body}</p>
                </div>
              </Reveal>
            </li>
          ))}
          <li>
            <Reveal delay={0.24} blur={false} className="h-full">
              <div className="flex h-full flex-col justify-between gap-6 bg-band p-7 md:p-8">
                <p className="flex items-start gap-2.5 font-display text-xl font-semibold leading-snug">
                  <Check className="mt-1 h-5 w-5 shrink-0 text-signal" aria-hidden />
                  Working with teams at home and around the world
                </p>
                <LagosClock />
              </div>
            </Reveal>
          </li>
        </ul>
      </div>
    </section>
  );
}
