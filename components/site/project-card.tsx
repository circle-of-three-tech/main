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
    <div className="card-shadow overflow-hidden rounded-md border border-line bg-surface">
      <div className="overflow-hidden">
        <div className="flex items-center gap-3 border-b border-line bg-indigo px-4 py-2.5">
          <span className="flex gap-1.5" aria-hidden>
            <span className="h-2 w-2 rounded-full bg-fg/80" />
            <span className="h-2 w-2 rounded-full bg-fg/25" />
            <span className="h-2 w-2 rounded-full bg-cyan" />
          </span>
          <span className="truncate text-[0.72rem] font-medium text-muted">{host}</span>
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
        <div className="transition-transform duration-700 ease-out [transform:perspective(1200px)] group-hover:[transform:perspective(1200px)_translateY(-6px)]">
          <BrowserFrame project={project} priority={priority} />
        </div>
      </ViewTransition>
      <div className="flex items-start justify-between gap-4 px-1 pt-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.1em] text-signal">
            {project.category} · {project.year}
          </p>
          <h3 className="mt-2 font-display text-[1.75rem] font-semibold leading-tight">{project.title}</h3>
          <p className="mt-2 line-clamp-2 leading-relaxed text-muted">{project.summary}</p>
        </div>
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-cyan text-accent-ink transition-colors duration-500 group-hover:bg-fg group-hover:text-ink">
          <ArrowUpRight className="h-5 w-5 transition-transform duration-500 group-hover:rotate-45" aria-hidden />
        </span>
      </div>
    </Link>
  );
}
