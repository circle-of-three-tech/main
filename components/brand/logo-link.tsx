import Link from "next/link";
import { cn } from "@/lib/utils";
import { Co3Mark } from "./co3-mark";

/** Logo lockup. `compact` hides the wordmark below the `sm` breakpoint. The ring spins slowly on hover. */
export function LogoLink({ compact, className }: { compact?: boolean; className?: string }) {
  return (
    <Link href="/" className={cn("group flex items-center gap-3", className)} aria-label="Circle of Three Technologies home">
      <span className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-surface text-fg">
        <span aria-hidden className="absolute inset-0 rounded-full border border-dashed border-cyan/40 transition-transform duration-[1.6s] ease-out group-hover:rotate-180" />
        <Co3Mark label={false} className="h-7 w-7" />
      </span>
      <span className={cn("leading-none", compact && "hidden sm:block")}>
        <span className="block font-display text-[0.98rem] font-semibold tracking-[-0.03em] text-fg">Circle of Three</span>
        <span className="mt-1 block font-mono text-[0.56rem] font-medium uppercase tracking-[0.26em] text-muted">Technologies</span>
      </span>
    </Link>
  );
}
