import { ParallaxImage } from "@/components/motion/parallax";
import { MaskReveal } from "@/components/motion/mask-text";
import { Reveal } from "@/components/motion/reveal";
import { ButtonLink, SectionLabel } from "@/components/site/ui";
import type { Photo } from "@/lib/photos";

/** Tall photo band with scroll parallax, a dark fade, a yellow corner block and a short statement that rises in. */
export function ParallaxBand({
  image,
  eyebrow,
  title,
  body,
  cta,
}: {
  image: Photo;
  eyebrow: string;
  title: string;
  body: string;
  cta?: { href: string; label: string };
}) {
  return (
    <section aria-label={eyebrow}>
      <div className="on-photo relative isolate flex min-h-[520px] items-end overflow-hidden bg-band text-fg md:min-h-[640px]">
        <ParallaxImage src={image.src} alt={image.alt} speed={0.2} sizes="100vw" className="-z-20" imageClassName="saturate-[0.7]" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-tr from-black/90 via-black/60 to-black/20" />
        <div aria-hidden className="absolute right-0 top-0 hidden h-28 w-28 bg-cyan md:block" />
        <div className="container-x py-12 md:py-20">
          <div className="max-w-3xl">
            <Reveal blur={false}>
              <SectionLabel>{eyebrow}</SectionLabel>
            </Reveal>
            <MaskReveal lines={[title]} className="mt-6 font-display text-[clamp(2.25rem,5vw,4.4rem)] font-light leading-[1.04] tracking-[-0.03em]" />
            <Reveal delay={0.15}>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{body}</p>
              {cta && (
                <ButtonLink href={cta.href} variant="light" className="mt-9">
                  {cta.label}
                </ButtonLink>
              )}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
