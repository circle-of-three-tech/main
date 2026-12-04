import Image from "next/image";
import Link from "next/link";
import { Fragment, type ComponentProps, type ReactNode } from "react";
import { ArrowRight, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { RiseText } from "@/components/motion/rise-text";
import { photo, type Photo } from "@/lib/photos";
import { MaskReveal } from "@/components/motion/mask-text";
import { Reveal } from "@/components/motion/reveal";
import { Scramble } from "@/components/motion/scramble";

/** Small monospaced eyebrow above a heading; `index` (e.g. "01") is shown before the label. */
export function SectionLabel({ index, children, className }: { index?: string; children: ReactNode; className?: string }) {
  return (
    <p className={cn("hud-label", className)}>
      {index && <span className="text-signal">{index}</span>}
      {typeof children === "string" ? <Scramble text={children} /> : children}
    </p>
  );
}

/** Standard section heading block: eyebrow, masked-rise title and optional lead paragraph. */
export function SectionHeading({
  label,
  index,
  title,
  lead,
  id,
  align = "left",
  className,
}: {
  label?: string;
  index?: string;
  title: ReactNode;
  lead?: ReactNode;
  id?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      {label && (
        <Reveal blur={false}>
          <SectionLabel index={index} className={cn(align === "center" && "justify-center")}>
            {label}
          </SectionLabel>
        </Reveal>
      )}
      <MaskReveal id={id} lines={[<Fragment key="title">{title}</Fragment>]} className="mt-4 font-display text-[clamp(2rem,4.2vw,3.4rem)] font-normal leading-[1.08] tracking-[-0.02em]" />
      {lead && (
        <Reveal delay={0.15}>
          <p className={cn("mt-5 max-w-xl text-[1.05rem] leading-relaxed text-muted", align === "center" && "mx-auto")}>{lead}</p>
        </Reveal>
      )}
    </div>
  );
}

type ButtonVariant = "primary" | "accent" | "ghost" | "light";
type ButtonLinkProps = ComponentProps<typeof Link> & { variant?: ButtonVariant; cursor?: string; arrow?: boolean };

/**
 * Squared buttons: `primary` black (turns yellow on hover), `accent` yellow (turns black), `ghost` hairline outline,
 * `light` white for dark photos.
 */
export const buttonClass = (variant: ButtonVariant = "primary") =>
  cn(
    "group relative inline-flex items-center justify-center gap-2.5 rounded-md px-6 py-3.5 text-sm font-semibold tracking-[0.005em] transition-[background-color,border-color,box-shadow,color] duration-300 ease-out",
    variant === "primary" && "btn-shine bg-fg text-ink hover:bg-cyan hover:text-accent-ink",
    variant === "accent" && "btn-shine bg-cyan text-accent-ink hover:bg-fg hover:text-ink",
    variant === "ghost" && "border border-line-strong bg-transparent text-fg hover:border-fg hover:bg-fg hover:text-ink",
    variant === "light" && "border border-white/70 bg-transparent text-white hover:border-white hover:bg-white hover:text-[#111]",
  );

/** Button link; the arrow nudges forward on hover. */
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function ButtonLink({ variant = "primary", className, children, cursor, arrow = true, ...props }: ButtonLinkProps) {
  return (
    <Link {...props} className={cn(buttonClass(variant), className)}>
      <span>{children}</span>
      {arrow && <ArrowRight className="h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-1" aria-hidden />}
    </Link>
  );
}

/**
 * Shared hero for inner pages: a dark photo banner under the header with the label, a bold title, the intro and a
 * breadcrumb trail, and a yellow corner block.
 */
export function PageHero({
  label,
  title,
  intro,
  highlight,
  image,
  children,
}: {
  label: string;
  title: string;
  intro?: string;
  highlight?: string[];
  image?: Photo;
  children?: ReactNode;
}) {
  const bg = image ?? photo("workspace");
  return (
    <section className="on-photo relative isolate overflow-hidden bg-band pb-16 pt-[calc(var(--header-h)+4rem)] md:pb-24 md:pt-[calc(var(--header-h)+6rem)]">
      <Image src={bg.src} alt="" fill priority placeholder="blur" sizes="100vw" className="ken-burns-slow -z-20 object-cover" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-r from-black/90 via-black/70 to-black/40" />
      <div aria-hidden className="absolute bottom-0 right-0 -z-10 hidden h-24 w-24 bg-cyan md:block lg:h-32 lg:w-32" />
      <div className="container-x">
        <nav aria-label="Breadcrumb" className="hero-fade">
          <ol className="flex items-center gap-2 text-sm text-muted">
            <li>
              <Link href="/" className="transition-colors hover:text-signal">
                Home
              </Link>
            </li>
            <li aria-hidden>
              <ChevronRight className="h-3.5 w-3.5" />
            </li>
            <li aria-current="page" className="font-semibold text-signal">
              {label}
            </li>
          </ol>
        </nav>
        <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-end">
          <RiseText
            text={title}
            highlight={highlight}
            className="font-display text-[clamp(2.5rem,6vw,5.25rem)] font-light leading-[1.02] tracking-[-0.03em] lg:col-span-8"
            delay={0.1}
          />
          {(intro || children) && (
            <div className="lg:col-span-4 lg:pb-2">
              {intro && (
                <p className="hero-fade border-l-[3px] border-cyan pl-5 text-lg leading-relaxed text-muted" style={{ animationDelay: "0.45s" }}>
                  {intro}
                </p>
              )}
              {children && (
                <div className="hero-fade" style={{ animationDelay: "0.6s" }}>
                  {children}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
