import type { Metadata } from "next";
import { Quote } from "lucide-react";
import { Hero } from "@/components/home/hero";
import { WhyChoose } from "@/components/home/why-choose";
import { StudioIntro } from "@/components/home/studio-intro";
import { ServicesGrid } from "@/components/home/services-grid";
import { MarqueeBand } from "@/components/home/marquee-band";
import { WorkList } from "@/components/home/work-list";
import { Process } from "@/components/home/process";
import { ImageBand } from "@/components/home/image-band";
import { Reveal } from "@/components/motion/reveal";
import { PageTransition } from "@/components/motion/page-transition";
import { PostCard } from "@/components/site/post-card";
import { CtaSection } from "@/components/site/cta-section";
import { ButtonLink, SectionHeading } from "@/components/site/ui";
import { getPosts, getProjects, getServices, getSettings, getTestimonials } from "@/lib/queries";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Circle of Three Technologies | Nigerian Technology & Software Company",
    description:
      "Circle of Three Technologies (Co3) is a Nigerian technology company and software development studio. We build custom software, web platforms, mobile apps and AI solutions for businesses in Nigeria, Africa and worldwide.",
    path: "/",
  }),
  title: { absolute: "Circle of Three Technologies | Nigerian Technology & Software Company" },
};

const initials = (name: string) =>
  name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2);

export default async function HomePage() {
  const [services, projects, posts, settings, testimonials] = await Promise.all([getServices(), getProjects(), getPosts(), getSettings(), getTestimonials()]);
  const featured = projects.filter((p) => p.featured).slice(0, 5);
  const showcase = featured.length ? featured : projects.slice(0, 5);

  return (
    <PageTransition>
      <Hero />
      <WhyChoose />
      <StudioIntro stats={settings.stats} />
      <ServicesGrid services={services} />
      <MarqueeBand words={["Design", "Engineering", "Intelligence", ...services.map((s) => s.title)]} />
      <Process />

      {showcase.length > 0 && (
        <section className="section-y" aria-labelledby="work-heading">
          <div className="container-x">
            <div className="mb-12 flex flex-col justify-between gap-8 md:mb-16 md:flex-row md:items-end">
              <SectionHeading
                id="work-heading"
                label="Selected work"
                title={
                  <>
                    Products we&apos;ve shipped, <span className="text-highlight">live and in use</span>
                  </>
                }
              />
              <ButtonLink href="/portfolio" variant="ghost" className="shrink-0 self-start md:self-auto">
                View all projects
              </ButtonLink>
            </div>
            <WorkList projects={showcase} />
          </div>
        </section>
      )}

      <ImageBand />

      {testimonials.length > 0 && (
        <section className="section-y bg-indigo" aria-labelledby="testimonials-heading">
          <div className="container-x">
            <SectionHeading
              id="testimonials-heading"
              align="center"
              label="Testimonials"
              title={
                <>
                  What our <span className="text-highlight">clients say</span>
                </>
              }
            />
            <ul className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {testimonials.map((t, i) => (
                <li key={t.id}>
                  <Reveal delay={(i % 3) * 0.08} className="h-full">
                    <figure className="card-shadow relative flex h-full flex-col rounded-md bg-surface p-7 md:p-9">
                      <span className="icon-tile h-12 w-12">
                        <Quote className="h-5 w-5 fill-current" aria-hidden />
                      </span>
                      <blockquote className="mt-6 flex-1 text-[1.05rem] leading-relaxed">&ldquo;{t.quote}&rdquo;</blockquote>
                      <figcaption className="mt-8 flex items-center gap-3 border-t border-line pt-6 text-sm">
                        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-fg font-display font-semibold text-cyan">{initials(t.author)}</span>
                        <span>
                          <span className="block font-display text-base font-semibold">{t.author}</span>
                          <span className="text-muted">
                            {t.role}, {t.company}
                          </span>
                        </span>
                      </figcaption>
                    </figure>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {posts.length > 0 && (
        <section className="section-y" aria-labelledby="insights-heading">
          <div className="container-x">
            <div className="mb-12 flex flex-col justify-between gap-8 md:flex-row md:items-end">
              <SectionHeading
                id="insights-heading"
                label="Insights"
                title={
                  <>
                    Latest news <span className="text-highlight">&amp; updates</span>
                  </>
                }
              />
              <ButtonLink href="/blog" variant="ghost" className="shrink-0 self-start md:self-auto">
                Read the blog
              </ButtonLink>
            </div>
            <ul className="grid gap-6 md:grid-cols-3">
              {posts.slice(0, 3).map((post, i) => (
                <li key={post.slug}>
                  <Reveal delay={i * 0.08} className="h-full">
                    <PostCard post={post} />
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <CtaSection />
    </PageTransition>
  );
}
