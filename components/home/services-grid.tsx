import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ButtonLink, SectionHeading } from "@/components/site/ui";
import { ServiceIcon } from "@/components/site/service-icon";
import { Reveal } from "@/components/motion/reveal";
import { photo } from "@/lib/photos";
import { cn } from "@/lib/utils";

type Service = { slug: string; title: string; tagline: string; icon: string; summary: string };

/** White service tile: yellow icon tile, title, tagline and a "Learn more" link; flips to black on hover. */
function ServiceCard({ s, i, className }: { s: Service; i: number; className?: string }) {
  return (
    <Link
      href={`/services/${s.slug}`}
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-md border border-line bg-surface p-7 transition-[background-color,border-color,color] duration-500 ease-out hover:border-[#111] hover:bg-[#111] md:p-8",
        className,
      )}
    >
      <span aria-hidden className="absolute right-6 top-5 font-display text-5xl font-semibold text-fg/[0.06] transition-colors duration-500 group-hover:text-white/10">
        {String(i + 1).padStart(2, "0")}
      </span>
      <span className="icon-tile">
        <ServiceIcon name={s.icon} className="h-6 w-6" />
      </span>
      <h3 className="mt-6 font-display text-[1.35rem] font-semibold leading-tight transition-colors duration-500 group-hover:text-white">{s.title}</h3>
      <p className="mt-3 flex-1 leading-relaxed text-muted transition-colors duration-500 group-hover:text-white/70">{s.tagline}</p>
      <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold transition-colors duration-500 group-hover:text-cyan">
        Learn more
        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
      </span>
    </Link>
  );
}

/**
 * Services. On the home page (`heading`), a black band with a centred heading and a white panel holding a photo tile
 * and the service cards. On /services (`heading={false}`), a plain grid of the same cards.
 */
export function ServicesGrid({ services, heading = true }: { services: Service[]; index?: string; heading?: boolean }) {
  if (!heading) {
    return (
      <section className="section-y" aria-labelledby="services-heading">
        <div className="container-x">
          <SectionHeading id="services-heading" align="center" label="What we do" title={<>Services we <span className="text-highlight">provide</span></>} />
          <ul className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <li key={s.slug}>
                <Reveal delay={(i % 3) * 0.08} className="h-full">
                  <ServiceCard s={s} i={i} className="card-shadow border-transparent" />
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>
    );
  }

  const img = photo("codeDesk");
  return (
    <section className="on-dark section-y bg-band" aria-labelledby="services-heading">
      <div className="container-x">
        <div className="flex flex-col items-center text-center">
          <SectionHeading
            id="services-heading"
            align="center"
            label="What we do"
            title={
              <>
                End-to-end software, <span className="text-highlight">from sketch to scale</span>
              </>
            }
            lead="Strategy, design, engineering and operations delivered by one senior team."
          />
        </div>

        <div className="on-light mt-14 grid gap-3 rounded-md bg-ink p-3 md:grid-cols-2 lg:grid-cols-4 md:p-4">
          <Reveal className="md:col-span-2 lg:col-span-1 lg:row-span-2">
            <div className="on-photo relative flex h-full min-h-[320px] flex-col justify-end overflow-hidden rounded-md bg-band p-7">
              <Image src={img.src} alt={img.alt} fill placeholder="blur" sizes="(min-width: 1024px) 25vw, 100vw" className="-z-0 object-cover" />
              <div aria-hidden className="absolute inset-0 bg-linear-to-t from-black/90 via-black/40 to-transparent" />
              <div className="relative">
                <p className="font-display text-2xl font-semibold leading-tight">
                  Not sure where to start?
                </p>
                <p className="mt-2 text-sm text-muted">A free 30-minute discovery call scopes the right solution.</p>
                <ButtonLink href="/services" variant="accent" className="mt-6">
                  All services
                </ButtonLink>
              </div>
            </div>
          </Reveal>
          {services.map((s, i) => (
            <Reveal key={s.slug} delay={(i % 3) * 0.06} className="h-full">
              <ServiceCard s={s} i={i} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
