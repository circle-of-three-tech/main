import { ViewTransition, type ReactNode } from "react";

/** Wrap each page's content: navigations open the new page as a circle from the clicked point (see IrisTracker). */
export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter="iris" exit="iris" default="none">
      <div>{children}</div>
    </ViewTransition>
  );
}
