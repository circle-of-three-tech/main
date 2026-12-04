import Image from "next/image";
import { BrainCircuit, Code2, PenTool, Users } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/site/ui";
import { photo } from "@/lib/photos";

const REASONS = [
  { Icon: PenTool, title: "Products people adopt", body: "Research, UX and interface design tested with real users before production code is written." },
  { Icon: Code2, title: "Software built to last", body: "Web, mobile, APIs and cloud with automated tests and security from the first commit." },
  { Icon: BrainCircuit, title: "Systems that learn", body: "Applied AI, data and automation that turn manual work into tools your team enjoys." },
  { Icon: Users, title: "One accountable team", body: "Design, engineering and intelligence under one roof, so nothing is lost between handovers." },
];

/** "Why Co3": heading, short pitch and a photo on the left; four reason cards with yellow icon tiles on the right. */
export function WhyChoose() {
  const img = photo("collab");
  return (
    <section className="section-y bg-indigo" aria-labelledby="why-heading">
      <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <SectionHeading
            id="why-heading"
            label="Why Co3"
            title={
              <>
                Why teams <span className="text-highlight">choose us</span>
              </>
            }
            lead="Three disciplines, design, engineering and intelligence, work best together. We bring all three to every engagement."
          />
          <Reveal delay={0.1}>
            <div className="relative mt-10 aspect-[16/10] overflow-hidden rounded-md">
              <Image src={img.src} alt={img.alt} fill placeholder="blur" sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
              <span aria-hidden className="absolute bottom-0 left-0 h-2 w-1/3 bg-cyan" />
            </div>
          </Reveal>
        </div>

        <ul className="grid content-center gap-5 sm:grid-cols-2 lg:col-span-7">
          {REASONS.map(({ Icon, title, body }, i) => (
            <li key={title} className={i % 2 === 1 ? "sm:translate-y-10" : undefined}>
              <Reveal delay={i * 0.08} className="h-full">
                <div className="group card-shadow relative h-full overflow-hidden rounded-md bg-surface p-7 transition-transform duration-500 ease-out hover:-translate-y-1.5 md:p-8">
                  <span aria-hidden className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-cyan transition-transform duration-500 ease-out group-hover:scale-x-100" />
                  <span className="icon-tile transition-colors duration-300 group-hover:bg-fg group-hover:text-cyan">
                    <Icon className="h-6 w-6" aria-hidden />
                  </span>
                  <h3 className="mt-6 font-display text-xl font-semibold">{title}</h3>
                  <p className="mt-2.5 leading-relaxed text-muted">{body}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
