import Link from "next/link";
import { Fragment, type ComponentProps, type ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { RiseText } from "@/components/motion/rise-text";
import type { Photo } from "@/lib/photos";
import { ExpandFrame } from "@/components/motion/expand-frame";
import { MaskReveal } from "@/components/motion/mask-text";
import { Reveal } from "@/components/motion/reveal";
import { Scramble } from "@/components/motion/scramble";

/** Small monospaced eyebrow above a heading; `index` (e.g. "01") is shown before the label. */
export function SectionLabel({ index, children, className }: { index?: string; children: ReactNode; className?: string }) {
  return (
    <p className={cn("hud-label", className)}>
      {index && <span className="text-cyan">{index}</span>}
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
      <MaskReveal id={id} lines={[<Fragment key="title">{title}</Fragment>]} className="mt-5 font-display text-[clamp(2.25rem,5vw,4.25rem)] font-normal leading-[0.98] tracking-[-0.045em]" />
      {lead && (
        <Reveal delay={0.15}>
          <p className={cn("mt-6 max-w-xl text-lg leading-relaxed text-muted", align === "center" && "mx-auto")}>{lead}</p>
        </Reveal>
      )}
    </div>
  );
}

type ButtonVariant = "primary" | "accent" | "ghost" | "light";
type ButtonLinkProps = ComponentProps<typeof Link> & { variant?: ButtonVariant; cursor?: string; arrow?: boolean };

export const buttonClass = (variant: ButtonVariant = "primary") =>
  cn(
    "group relative inline-flex items-center justify-center gap-2.5 rounded-full px-6 py-3.5 text-sm font-semibold tracking-[-0.005em] transition-[background-color,border-color,box-shadow,color] duration-300 ease-out",
    variant === "primary" && "btn-shine bg-fg text-ink hover:shadow-[0_14px_30px_-14px_var(--shadow)]",
    variant === "accent" && "btn-shine bg-cyan text-accent-ink hover:bg-cyan-strong hover:shadow-[0_14px_30px_-12px_var(--glow)]",
    variant === "ghost" && "border border-line-strong bg-transparent text-fg hover:border-fg hover:bg-fg hover:text-ink",
    variant === "light" && "bg-fg text-ink hover:bg-white",
  );

/** Pill link; the arrow sits in a small disc that rotates to point forward on hover. */
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function ButtonLink({ variant = "primary", className, children, cursor, arrow = true, ...props }: ButtonLinkProps) {
  return (
    <Link {...props} className={cn(buttonClass(variant), arrow && "pr-2", className)}>
      <span>{children}</span>
      {arrow && (
        <span
          className={cn(
            "flex h-8 w-8 items-center justify-center rounded-full transition-transform duration-500 ease-out group-hover:rotate-45",
            variant === "ghost" ? "bg-fg/10 group-hover:bg-ink/15" : "bg-ink/15",
          )}
        >
          <ArrowUpRight className="h-4 w-4" aria-hidden />
        </span>
      )}
    </Link>
  );
}

/**
 * Shared hero for inner pages: monospaced label, a large masked-rise title, the intro beside it, then `image` in a frame
 * that opens out towards full-bleed on scroll.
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
  return (
    <section className={cn("relative overflow-hidden pt-36 md:pt-48", image ? "pb-6" : "pb-16 md:pb-24")}>
      <div aria-hidden className="pointer-events-none absolute -right-[20vw] -top-[30vw] -z-10 h-[70vw] w-[70vw] rounded-full border border-line" />
      <div aria-hidden className="pointer-events-none absolute -right-[10vw] -top-[20vw] -z-10 h-[50vw] w-[50vw] rounded-full border border-line" />
      <div className="container-x">
        <p className="hud-label hero-fade">{label}</p>
        <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-end">
          <RiseText
            text={title}
            highlight={highlight}
            className="font-display text-[clamp(2.75rem,7.4vw,7rem)] font-light leading-[0.95] tracking-[-0.05em] lg:col-span-8"
            delay={0.1}
          />
          {(intro || children) && (
            <div className="lg:col-span-4 lg:pb-3">
              {intro && (
                <p className="hero-fade text-lg leading-relaxed text-muted" style={{ animationDelay: "0.45s" }}>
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
      {image && (
        <div className="hero-fade mt-14 px-2 md:mt-20 md:px-4" style={{ animationDelay: "0.3s" }}>
          <ExpandFrame src={image.src} alt={image.alt} priority sizes="100vw" className="aspect-[16/11] sm:aspect-[16/8] lg:aspect-[21/9]" />
        </div>
      )}
    </section>
  );
}
