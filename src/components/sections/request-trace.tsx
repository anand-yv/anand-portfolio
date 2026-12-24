"use client";

import * as React from "react";
import { motion } from "motion/react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { cn } from "@/lib/utils";

const HOPS = ["client", "api", "service", "db"];
/** Seconds for the request to reach the db, and for the response to come back. */
const OUT = 0.45;
const BACK = 0.3;

/** Whether the response to `request` has arrived. A new `request` string starts over. */
export function useArrival(request: string) {
  const reduced = useReducedMotion();
  const [arrived, setArrived] = React.useState<string | null>(null);

  React.useEffect(() => {
    const timer = window.setTimeout(() => setArrived(request), reduced ? 0 : (OUT + BACK) * 1000);
    return () => window.clearTimeout(timer);
  }, [request, reduced]);

  return arrived === request;
}

/**
 * One line showing a request's trip: the path fills towards the db, then turns green from the db
 * back to the client. Give it a `key` per request so it replays.
 */
export function RequestTrace({ done, instant = false, className }: { done: boolean; instant?: boolean; className?: string }) {
  // `instant` draws the finished trip, for a response that is already there.
  const reduced = useReducedMotion() || instant;
  const links = HOPS.length - 1;

  return (
    <div className={cn("flex items-center gap-1.5 font-mono text-[0.6875rem] leading-4 text-muted-foreground", className)}>
      {HOPS.map((hop, i) => (
        <React.Fragment key={hop}>
          {i > 0 ? (
            <span aria-hidden className="relative h-px min-w-3 flex-1 bg-border">
              <motion.span
                className="absolute inset-0 origin-left bg-foreground"
                initial={{ scaleX: reduced ? 1 : 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: ((i - 1) * OUT) / links, duration: OUT / links, ease: "linear" }}
              />
              <motion.span
                className="absolute inset-0 origin-right bg-ok"
                initial={{ scaleX: reduced ? 1 : 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: OUT + ((links - i) * BACK) / links, duration: BACK / links, ease: "linear" }}
              />
            </span>
          ) : null}
          <motion.span
            aria-hidden
            initial={{ opacity: reduced ? 1 : 0.4 }}
            animate={{ opacity: 1 }}
            transition={{ delay: (i * OUT) / links, duration: 0.15 }}
          >
            {hop}
          </motion.span>
        </React.Fragment>
      ))}
      <span aria-hidden className={cn("ml-2 w-11 text-right", done && "text-ok")}>
        {done ? "200 OK" : "···"}
      </span>
      <span role="status" className="sr-only">
        {done ? "200 OK" : ""}
      </span>
    </div>
  );
}
