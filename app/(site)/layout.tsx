import { Suspense } from "react";
import { PageTracker } from "@/components/analytics/page-tracker";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { IrisTracker } from "@/components/motion/iris";
import { ScrollRing } from "@/components/motion/scroll-ring";
import { JsonLd } from "@/components/seo/json-ld";
import { getSettings } from "@/lib/queries";
import { organizationJsonLd } from "@/lib/seo";

export default async function SiteLayout({ children }: LayoutProps<"/">) {
  const settings = await getSettings();
  return (
    <>
      <JsonLd data={organizationJsonLd(settings)} />
      <a href="#main" className="sr-only z-[100] rounded-md bg-cyan px-4 py-2 text-accent-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main" className="relative">
        {children}
      </main>
      <SiteFooter />
      <ScrollRing />
      <IrisTracker />
      <div aria-hidden className="orbit-grain" />
      <Suspense fallback={null}>
        <PageTracker />
      </Suspense>
    </>
  );
}
