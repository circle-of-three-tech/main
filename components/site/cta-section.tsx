import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Magnetic } from "@/components/motion/magnetic";
import { MaskReveal } from "@/components/motion/mask-text";
import { Reveal } from "@/components/motion/reveal";
import { ButtonLink, SectionLabel } from "@/components/site/ui";

/**
 * Closing call to action: a huge headline beside a large magnetic teal disc ("Start a project") ringed by slowly
 * counter-rotating orbits. The last sentence of `title` is set in the teal italic accent.
 */
export function CtaSection({
  title = "Have a project in mind? Let's talk.",
  body = "Tell us what you're building. A senior member of our team will reply within one business day with clear next steps.",
}: {
  title?: string;
  body?: string;
}) {
  const parts = title.match(/^(.*?[.?!])\s+(.+)$/);
  const lines = parts ? [parts[1], <span key="h" className="text-highlight">{parts[2]}</span>] : [title];

  return (
    <section className="section-y relative overflow-hidden" aria-label="Start a project">
      <div className="container-x grid items-center gap-16 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Reveal blur={false}>
            <SectionLabel>Start a project</SectionLabel>
          </Reveal>
          <MaskReveal lines={lines} className="mt-6 font-display text-[clamp(2.75rem,7vw,6.5rem)] font-normal leading-[0.94] tracking-[-0.055em]" />
          <Reveal delay={0.15}>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted">{body}</p>
            <ButtonLink href="/portfolio" variant="ghost" className="mt-9">
              See our work
            </ButtonLink>
          </Reveal>
        </div>
        <div className="relative mx-auto flex aspect-square w-full max-w-[460px] items-center justify-center lg:col-span-5">
          <span aria-hidden className="absolute inset-0 rounded-full border border-dashed border-line-strong [animation:spin_40s_linear_infinite]" />
          <span aria-hidden className="absolute inset-[12%] rounded-full border border-line [animation:orbit-counter_28s_linear_infinite]">
            <span className="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ff8f66] shadow-[0_0_0_4px_var(--ink)]" />
          </span>
          <span aria-hidden className="absolute inset-[24%] rounded-full border border-cyan/25 [animation:spin_20s_linear_infinite]">
            <span className="absolute bottom-0 left-1/2 h-2 w-2 -translate-x-1/2 translate-y-1/2 rounded-full bg-cyan shadow-[0_0_0_4px_var(--ink)]" />
          </span>
          <Magnetic strength={0.4}>
            <Link
              href="/contact"
              className="group relative flex h-44 w-44 flex-col items-center justify-center gap-2 rounded-full bg-cyan text-center font-display text-lg font-medium leading-tight tracking-[-0.02em] text-accent-ink shadow-[0_30px_60px_-30px_var(--glow)] transition-transform duration-500 ease-out hover:scale-105 md:h-56 md:w-56 md:text-xl"
            >
              <ArrowUpRight className="h-7 w-7 transition-transform duration-500 group-hover:rotate-45" aria-hidden />
              Start a<br />
              project
            </Link>
          </Magnetic>
        </div>
      </div>
    </section>
  );
}
