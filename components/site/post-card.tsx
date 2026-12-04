import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import { ArrowRight } from "lucide-react";
import { formatDate } from "@/lib/utils";
import { cn } from "@/lib/utils";
import { fallbackPhoto } from "@/lib/photos";

export type PostCardData = {
  slug: string;
  title: string;
  excerpt: string;
  coverImage: string | null;
  category: string;
  readingTime: number;
  publishedAt: Date | null;
};

/** Post cover image, falling back to a stable stock photo picked from the slug. */
export function PostCover({ post, className, sizes = "(min-width: 1024px) 33vw, 100vw" }: { post: Pick<PostCardData, "slug" | "title" | "coverImage" | "category">; className?: string; sizes?: string }) {
  if (post.coverImage) {
    return <Image src={post.coverImage} alt={post.title} fill sizes={sizes} className={cn("object-cover", className)} />;
  }
  const fallback = fallbackPhoto(post.slug);
  return <Image src={fallback.src} alt={fallback.alt} fill sizes={sizes} placeholder="blur" className={cn("object-cover", className)} />;
}

/** Short day/month badge for the cover ("12 Oct"). */
function DateBadge({ date }: { date: Date | null }) {
  if (!date) return null;
  const day = date.toLocaleDateString("en-GB", { day: "2-digit", timeZone: "Africa/Lagos" });
  const month = date.toLocaleDateString("en-GB", { month: "short", timeZone: "Africa/Lagos" });
  return (
    <span aria-hidden className="absolute bottom-0 left-6 flex flex-col items-center rounded-t-md bg-cyan px-3 pb-1.5 pt-2 font-display leading-none text-accent-ink">
      <span className="text-xl font-bold">{day}</span>
      <span className="mt-0.5 text-[0.7rem] font-semibold uppercase tracking-[0.08em]">{month}</span>
    </span>
  );
}

/** News card: cover with a yellow date tab, then category, title, excerpt and "Read more" on a white card. */
export function PostCard({ post, large }: { post: PostCardData; large?: boolean }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className={cn("group card-shadow block h-full overflow-hidden rounded-md bg-surface transition-transform duration-500 ease-out hover:-translate-y-1.5", large && "grid lg:grid-cols-2")}
    >
      <ViewTransition name={`post-${post.slug}`} share="morph" default="none">
        <div className={cn("relative overflow-hidden bg-indigo", large ? "aspect-[16/10] lg:aspect-auto lg:min-h-[360px]" : "aspect-[16/10]")}>
          <PostCover post={post} className="transition-transform duration-[1.2s] ease-out group-hover:scale-[1.06]" />
          <DateBadge date={post.publishedAt} />
        </div>
      </ViewTransition>
      <div className={cn("flex flex-col p-6 md:p-7", large && "justify-center lg:p-12")}>
        <div className="flex flex-wrap items-center gap-x-2 text-xs font-semibold uppercase tracking-[0.08em] text-muted">
          <span className="text-signal">{post.category}</span>
          <span aria-hidden>·</span>
          <time dateTime={post.publishedAt?.toISOString()}>{formatDate(post.publishedAt)}</time>
          <span aria-hidden>·</span>
          <span>{post.readingTime} min read</span>
        </div>
        <h3 className={cn("mt-3 font-display font-semibold leading-snug transition-colors duration-300", large ? "text-3xl md:text-4xl" : "text-xl")}>
          <span className="bg-[linear-gradient(var(--cyan),var(--cyan))] bg-[length:0%_35%] bg-left-bottom bg-no-repeat transition-[background-size] duration-500 group-hover:bg-[length:100%_35%]">{post.title}</span>
        </h3>
        <p className={cn("mt-2.5 leading-relaxed text-muted", large ? "line-clamp-3 text-lg" : "line-clamp-2")}>{post.excerpt}</p>
        <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold">
          Read more
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
        </span>
      </div>
    </Link>
  );
}
