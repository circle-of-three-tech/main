import type { Metadata } from "next";
import { Hero } from "@/components/home/hero";
import { Manifesto } from "@/components/home/manifesto";
import { Pillars } from "@/components/home/pillars";
import { ServicesGrid } from "@/components/home/services-grid";
import { StackedWork } from "@/components/home/stacked-work";
import { Stats } from "@/components/home/stats";
import { Process } from "@/components/home/process";
import { ImageBand } from "@/components/home/image-band";
import { Reveal } from "@/components/motion/reveal";
import { GlowCard } from "@/components/motion/glow-card";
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
  const featured = projects.filter((p) => p.featured).slice(0, 4);
  const showcase = featured.length ? featured : projects.slice(0, 4);

  return (
    <PageTransition>
      <Hero services={services} />
      <Manifesto />
      <Pillars />
      <ServicesGrid services={services} />

      <section className="section-y" aria-labelledby="work-heading">
        <div className="container-x">
          <div className="mb-16 flex flex-col justify-between gap-8 md:mb-24 md:flex-row md:items-end">
            <SectionHeading
              id="work-heading"
              index="03"
              label="Selected work"
              title={
                <>
                  Products we&apos;ve shipped. <span className="text-highlight">Live and in use today.</span>
                </>
              }
            />
            <ButtonLink href="/portfolio" variant="ghost" className="shrink-0 self-start md:self-auto">
              View all projects
            </ButtonLink>
          </div>
          <StackedWork projects={showcase} />
        </div>
      </section>

      <Stats stats={settings.stats} />
      <ImageBand />
      <Process />

      {testimonials.length > 0 && (
        <section className="section-y relative overflow-hidden" aria-labelledby="testimonials-heading">
          <div className="container-x">
            <h2 id="testimonials-heading" className="hud-label">
              <span className="text-cyan">06</span>What our clients say
            </h2>
            <Reveal>
              <figure className="mt-12 max-w-6xl">
                <blockquote className="font-display text-[clamp(2rem,4.6vw,4.25rem)] font-light leading-[1.1] tracking-[-0.035em]">
                  <span aria-hidden className="mr-2 text-cyan">&ldquo;</span>
                  {testimonials[0].quote}
                  <span aria-hidden className="ml-1 text-cyan">&rdquo;</span>
                </blockquote>
                <figcaption className="mt-12 flex items-center gap-4">
                  <span className="bg-orbit flex h-14 w-14 items-center justify-center rounded-full font-display text-base font-medium text-accent-ink">{initials(testimonials[0].author)}</span>
                  <span>
                    <span className="block font-display text-lg font-medium tracking-[-0.02em]">{testimonials[0].author}</span>
                    <span className="font-mono text-xs uppercase tracking-[0.12em] text-muted">
                      {testimonials[0].role}, {testimonials[0].company}
                    </span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
            {testimonials.length > 1 && (
              <div className="mt-20 grid gap-5 md:grid-cols-2">
                {testimonials.slice(1).map((t, i) => (
                  <Reveal key={t.id} delay={i * 0.08} className="h-full">
                    <GlowCard className="h-full">
                      <figure className="flex h-full flex-col p-8 md:p-10">
                        <blockquote className="flex-1 text-lg leading-relaxed">&ldquo;{t.quote}&rdquo;</blockquote>
                        <figcaption className="mt-8 flex items-center gap-3 text-sm">
                          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-circuit font-semibold text-cyan">{initials(t.author)}</span>
                          <span>
                            <span className="block font-semibold">{t.author}</span>
                            <span className="text-muted">
                              {t.role}, {t.company}
                            </span>
                          </span>
                        </figcaption>
                      </figure>
                    </GlowCard>
                  </Reveal>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {posts.length > 0 && (
        <section className="section-y" aria-labelledby="insights-heading">
          <div className="container-x">
            <div className="mb-14 flex flex-col justify-between gap-8 md:flex-row md:items-end">
              <SectionHeading id="insights-heading" index="07" label="Insights" title={<>Latest thinking <span className="text-highlight">from our team.</span></>} />
              <ButtonLink href="/blog" variant="ghost" className="shrink-0 self-start md:self-auto">
                Read the blog
              </ButtonLink>
            </div>
            <div className="grid gap-x-8 gap-y-14 md:grid-cols-3">
              {posts.slice(0, 3).map((post, i) => (
                <Reveal key={post.slug} delay={i * 0.08}>
                  <PostCard post={post} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaSection />
    </PageTransition>
  );
}
