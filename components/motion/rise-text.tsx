import { Fragment, type ElementType, type ReactNode } from "react";
import { cn } from "@/lib/utils";

const clean = (w: string) => w.replace(/[.,!?:;]/g, "");

/** Renders text with the listed words in the teal italic accent (`text-highlight`). */
export function HighlightText({ text, highlight = [] }: { text: string; highlight?: string[] }) {
  if (!highlight.length) return <>{text}</>;
  const marks = new Set(highlight.map(clean));
  const words = text.split(" ");
  return (
    <>
      {words.map((word, i) => (
        <Fragment key={`${word}-${i}`}>
          {marks.has(clean(word)) ? <span className="text-highlight">{word}</span> : word}
          {i < words.length - 1 && " "}
        </Fragment>
      ))}
    </>
  );
}

/**
 * Above-the-fold heading: each word rises from behind its own mask, staggered, in pure CSS from first paint (fast LCP,
 * text in the HTML). Highlighted words use the teal italic accent.
 */
export function RiseText({
  text,
  as: Tag = "h1",
  className,
  highlight = [],
  delay = 0,
  stagger = 0.045,
}: {
  text: string;
  as?: ElementType;
  className?: string;
  highlight?: string[];
  delay?: number;
  stagger?: number;
}) {
  const marks = new Set(highlight.map(clean));
  const words = text.split(" ");
  return (
    <Tag className={cn("[text-wrap:balance]", className)} aria-label={text}>
      {words.map((word, i) => (
        <Fragment key={`${word}-${i}`}>
          <span aria-hidden className="mask-line inline-block! align-top">
            <span className={cn(marks.has(clean(word)) && "text-highlight")} style={{ animationDelay: `${delay + i * stagger}s` }}>
              {word}
            </span>
          </span>
          {i < words.length - 1 && " "}
        </Fragment>
      ))}
    </Tag>
  );
}

/** CSS fade-up for above-the-fold blocks. */
export function RiseIn({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <div className={cn("rise-in", className)} style={{ animationDelay: `${delay}s` }}>
      {children}
    </div>
  );
}
