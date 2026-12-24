import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * A numbered block of the page. All sections share one left edge; on wide screens the number hangs
 * in the margin to the left of it.
 */
export function Section({
  id,
  index,
  title,
  className,
  children,
}: {
  id: string;
  index: string;
  /** Small heading above the content. Leave out for the intro. */
  title?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={cn("relative scroll-mt-20 py-8 sm:py-12", className)}>
      <span
        aria-hidden
        className={cn(
          "font-mono text-xs leading-5 text-muted-foreground sm:absolute sm:-left-10 sm:top-[3.2rem]",
          title ? "float-left mr-3 sm:float-none sm:mr-0" : "hidden sm:block"
        )}
      >
        {index}
      </span>
      {title ? <h2 className="mb-6 text-sm font-medium text-muted-foreground">{title}</h2> : null}
      {children}
    </section>
  );
}
