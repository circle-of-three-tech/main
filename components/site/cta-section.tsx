import { MaskReveal } from "@/components/motion/mask-text";
import { Reveal } from "@/components/motion/reveal";
import { ButtonLink, SectionLabel } from "@/components/site/ui";

/**
 * Closing call to action: a yellow band with a large black headline, a short promise and two buttons, and a black
 * corner block. The last sentence of `title` is set bold.
 */
export function CtaSection({
  title = "Have a project in mind? Let's talk.",
  body = "Tell us what you're building. A senior member of our team will reply within one business day with clear next steps.",
}: {
  title?: string;
  body?: string;
}) {
  const parts = title.match(/^(.*?[.?!])\s+(.+)$/);
  const lines = parts ? [parts[1], <span key="h" className="font-semibold">{parts[2]}</span>] : [title];

  return (
    <section className="on-signal relative isolate overflow-hidden bg-cyan" aria-label="Start a project">
      <div aria-hidden className="absolute bottom-0 right-0 -z-10 hidden h-20 w-20 bg-[#111] md:block" />
      <div className="container-x grid items-center gap-10 py-20 md:py-24 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <Reveal blur={false}>
            <SectionLabel className="[&::before]:bg-[#111]">Start a project</SectionLabel>
          </Reveal>
          <MaskReveal lines={lines} className="mt-5 font-display text-[clamp(2.4rem,5.4vw,4.6rem)] font-light leading-[1.02] tracking-[-0.03em]" />
        </div>
        <Reveal delay={0.15} className="lg:col-span-4">
          <p className="text-lg leading-relaxed text-muted">{body}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/contact" className="hover:bg-white hover:text-[#111]">
              Start a project
            </ButtonLink>
            <ButtonLink href="/portfolio" variant="ghost" arrow={false}>
              See our work
            </ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
