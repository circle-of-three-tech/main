import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { fallbackPhoto } from "@/lib/photos";

export type ProjectCardData = {
  slug: string;
  title: string;
  summary: string;
  category: string;
  coverImage: string | null;
  url: string | null;
  year: number;
  accent: string;
};

/** Screenshot in a dark device frame; `project.url` host is shown in a minimal address bar. */
export function BrowserFrame({ project, priority, sizes = "(min-width: 1024px) 50vw, 100vw" }: { project: ProjectCardData; priority?: boolean; sizes?: string }) {
  const host = project.url ? new URL(project.url).host : `${project.slug}.app`;
  return (
    <div className="rounded-[22px] border border-line bg-circuit p-1.5 md:rounded-[28px] md:p-2">
      <div className="overflow-hidden rounded-[17px] bg-ink md:rounded-[22px]">
        <div className="flex items-center gap-3 border-b border-line px-4 py-2.5">
          <span className="flex gap-1.5" aria-hidden>
            <span className="h-2 w-2 rounded-full bg-[#ff8f66]/70" />
            <span className="h-2 w-2 rounded-full bg-line-strong" />
            <span className="h-2 w-2 rounded-full bg-cyan/70" />
          </span>
          <span className="truncate font-mono text-[0.68rem] text-muted">{host}</span>
        </div>
        <div className="relative aspect-[16/10] overflow-hidden">
          {project.coverImage ? (
            <Image
              src={project.coverImage}
              alt={`${project.title}: ${project.summary}`}
              fill
              sizes={sizes}
              priority={priority}
              className="object-cover object-top transition-transform duration-[1.2s] ease-out group-hover:scale-[1.05]"
            />
          ) : (
            <>
              <Image src={fallbackPhoto(project.slug).src} alt="" fill sizes={sizes} placeholder="blur" className="object-cover" />
              <div className="scrim absolute inset-0 flex items-center justify-center">
                <span className="font-display text-3xl font-medium tracking-tight text-fg">{project.title}</span>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

/** Project tile: framed screenshot that lifts and tilts slightly on hover, with the meta and title below. */
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function ProjectCard({ project, index, className, priority }: { project: ProjectCardData; index?: number; className?: string; priority?: boolean }) {
  return (
    <Link href={`/portfolio/${project.slug}`} className={cn("group block", className)}>
      <ViewTransition name={`project-${project.slug}`} share="morph" default="none">
        <div className="transition-transform duration-700 ease-out [transform:perspective(1200px)] group-hover:[transform:perspective(1200px)_rotateX(3deg)_translateY(-6px)]">
          <BrowserFrame project={project} priority={priority} />
        </div>
      </ViewTransition>
      <div className="flex items-start justify-between gap-4 px-1 pt-6">
        <div>
          <p className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-muted">
            {project.category} · {project.year}
          </p>
          <h3 className="mt-2 font-display text-3xl font-medium tracking-[-0.04em]">{project.title}</h3>
          <p className="mt-2 line-clamp-2 leading-relaxed text-muted">{project.summary}</p>
        </div>
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-line-strong transition-[background-color,border-color,color] duration-500 group-hover:border-cyan group-hover:bg-cyan group-hover:text-accent-ink">
          <ArrowUpRight className="h-5 w-5 transition-transform duration-500 group-hover:rotate-45" aria-hidden />
        </span>
      </div>
    </Link>
  );
}
