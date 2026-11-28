import { whatsappUrl } from "@/lib/utils";
import Link from "next/link";
import { cacheLife } from "next/cache";
import { ArrowUpRight } from "lucide-react";
import { GithubIcon, InstagramIcon, LinkedinIcon, XIcon } from "@/components/site/social-icons";
import { getServices, getSettings } from "@/lib/queries";
import { site } from "@/lib/site";
import { LogoLink } from "@/components/brand/logo-link";
import { LagosClock } from "@/components/site/lagos-clock";
import { Wordmark } from "./wordmark";

async function year() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

const colTitle = "font-mono text-[0.68rem] font-medium uppercase tracking-[0.16em] text-muted";

export async function SiteFooter() {
  const [settings, services, currentYear] = await Promise.all([getSettings(), getServices(), year()]);
  const socials = [
    { href: settings.linkedin, label: "LinkedIn", Icon: LinkedinIcon },
    { href: settings.twitter, label: "X / Twitter", Icon: XIcon },
    { href: settings.github, label: "GitHub", Icon: GithubIcon },
    { href: settings.instagram, label: "Instagram", Icon: InstagramIcon },
  ].filter((s) => s.href);

  return (
    <footer className="on-dark tone-graphite relative z-10 mx-1.5 overflow-hidden rounded-t-[32px] text-fg md:mx-2.5 md:rounded-t-[48px]">
      <div aria-hidden className="pointer-events-none absolute -bottom-[40vw] left-1/2 h-[80vw] w-[120vw] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(62_224_197/0.14),transparent)]" />
      <div className="container-x relative grid gap-12 pb-14 pt-20 md:grid-cols-12 md:pt-28">
        <div className="md:col-span-5">
          <LogoLink />
          <p className="mt-7 max-w-sm text-[0.95rem] leading-relaxed text-muted">
            {settings.tagline} A software and technology company based in Nigeria, building for clients at home and around the world.
          </p>
          <a href={`mailto:${settings.email}`} className="group mt-8 inline-flex items-center gap-3 max-w-full font-display text-xl font-medium tracking-[-0.03em] lg:text-2xl [overflow-wrap:anywhere]">
            <span className="link-draw">{settings.email}</span>
            <ArrowUpRight className="h-6 w-6 shrink-0 text-cyan transition-transform duration-500 group-hover:rotate-45" aria-hidden />
          </a>
          {socials.length > 0 && (
            <ul className="mt-8 flex gap-2.5">
              {socials.map(({ href, label, Icon }) => (
                <li key={label}>
                  <a
                    href={href!}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-line-strong text-muted transition-[color,background-color,border-color] duration-300 hover:border-cyan hover:bg-cyan hover:text-accent-ink"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <nav aria-label="Services" className="md:col-span-3">
          <p className={colTitle}>Services</p>
          <ul className="mt-6 space-y-3 text-[0.95rem]">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="link-draw text-muted transition-colors hover:text-fg">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Company" className="md:col-span-2">
          <p className={colTitle}>Company</p>
          <ul className="mt-6 space-y-3 text-[0.95rem]">
            {[...site.nav, { label: "Contact", href: "/contact" }].map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="link-draw text-muted transition-colors hover:text-fg">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <address className="not-italic md:col-span-2">
          <p className={colTitle}>Studio</p>
          <ul className="mt-6 space-y-4 text-[0.95rem] text-muted">
            <li>
              {settings.address}, {settings.country}
            </li>
            <li>
              <a href={whatsappUrl(settings.phone)} target="_blank" rel="noopener" className="transition-colors hover:text-fg">
                <span className="font-medium text-fg">{settings.phone}</span>
                <span className="block text-xs">WhatsApp messages only</span>
              </a>
            </li>
            <li>
              <LagosClock />
            </li>
          </ul>
        </address>
      </div>

      <div className="relative px-2">
        <Wordmark />
      </div>

      <div className="container-x relative">
        <div className="flex flex-col items-start justify-between gap-3 border-t border-line py-7 font-mono text-[0.68rem] uppercase tracking-[0.12em] text-muted md:flex-row md:items-center">
          <p>
            © {currentYear} {site.name}
          </p>
          <div className="flex items-center gap-6">
            <p>Lagos · Working with teams worldwide</p>
            {/* /dashboard sends signed-out visitors to the login page; crawlers are kept out by robots.ts. */}
            <Link href="/dashboard" rel="nofollow" prefetch={false} className="link-draw transition-colors hover:text-fg">
              Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
