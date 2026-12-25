"use client";

import * as React from "react";
import * as Primitive from "@radix-ui/react-tooltip";

export const TooltipProvider = ({ children }: { children: React.ReactNode }) => (
  <Primitive.Provider delayDuration={80} skipDelayDuration={300}>
    {children}
  </Primitive.Provider>
);

/** A small label for a control, in place of the browser's slow `title`. The child must take a ref. */
export function Tooltip({
  label,
  side = "bottom",
  children,
}: {
  label: string;
  side?: Primitive.TooltipContentProps["side"];
  children: React.ReactNode;
}) {
  return (
    <Primitive.Root>
      <Primitive.Trigger asChild>{children}</Primitive.Trigger>
      <Primitive.Portal>
        <Primitive.Content
          side={side}
          sideOffset={6}
          collisionPadding={8}
          className="z-[70] rounded-md border bg-foreground px-2 py-1 font-mono text-[0.6875rem] leading-4 text-background shadow-sm animate-in fade-in zoom-in-95 duration-100 motion-reduce:animate-none"
        >
          {label}
        </Primitive.Content>
      </Primitive.Portal>
    </Primitive.Root>
  );
}
