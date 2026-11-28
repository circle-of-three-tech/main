import { ParallaxImage } from "@/components/motion/parallax";
import { MaskReveal } from "@/components/motion/mask-text";
import { Reveal } from "@/components/motion/reveal";
import { ButtonLink, SectionLabel } from "@/components/site/ui";
import type { Photo } from "@/lib/photos";

/** Tall photo band with scroll parallax, a teal-tinted fade and a short statement that rises in. */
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
    <section className="px-2 py-6 md:px-4 md:py-10" aria-label={eyebrow}>
      <div className="on-photo relative isolate flex min-h-[560px] items-end overflow-hidden rounded-[28px] bg-band text-fg md:min-h-[720px] md:rounded-[44px]">
        <ParallaxImage src={image.src} alt={image.alt} speed={0.2} sizes="100vw" className="-z-20" imageClassName="saturate-[0.7]" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-tr from-black/90 via-black/50 to-[rgb(13_143_130/0.15)]" />
        <div className="container-x py-12 md:py-20">
          <div className="max-w-3xl">
            <Reveal blur={false}>
              <SectionLabel>{eyebrow}</SectionLabel>
            </Reveal>
            <MaskReveal lines={[title]} className="mt-6 font-display text-[clamp(2.25rem,5.4vw,5rem)] font-normal leading-[0.98] tracking-[-0.05em]" />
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
