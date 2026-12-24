"use client";

import * as React from "react";
import { AnimatePresence, motion } from "motion/react";
import { cn } from "@/lib/utils";

const BUG = "return user.getName();";
const FIX = 'return user == null ? "guest" : user.getName();';

/** When each beat of the story starts, in milliseconds. */
const AT = { error: 800, fix: 1350, build: 2150, test: 2350, deploy: 2550, live: 2850, user: 3150, end: 3900 };
const CHAR_MS = 14;

const typed = (line: string, since: number) => line.slice(0, Math.max(0, Math.floor(since / CHAR_MS)));

/** Holds its place from the start, so nothing shifts as the lines arrive. */
function Line({ show, className, children }: { show: boolean; className?: string; children: React.ReactNode }) {
  return <p className={cn("transition-opacity duration-150", !show && "opacity-0", className)}>{children}</p>;
}

/**
 * First-visit story: a bug, its fix, a deploy, and the visitor as the first user. Any click or key
 * skips it. Returning and reduced-motion visitors never see it (an inline script in <head> sets
 * data-intro="skip" before first paint), and without JS a CSS animation clears it.
 */
export function Intro() {
  const [time, setTime] = React.useState(0);
  const [done, setDone] = React.useState(false);

  const finish = React.useCallback(() => {
    try {
      localStorage.setItem("intro-seen", "1");
    } catch {
      // storage can be blocked; the intro then shows again next time
    }
    setDone(true);
  }, []);

  React.useEffect(() => {
    if (done) return;
    if (document.documentElement.dataset.intro === "skip") {
      setDone(true);
      return;
    }
    const start = performance.now();
    const timer = window.setInterval(() => {
      const elapsed = performance.now() - start;
      setTime(elapsed);
      if (elapsed >= AT.end) finish();
    }, 30);
    const onKey = (event: KeyboardEvent) => {
      event.preventDefault();
      finish();
    };
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [done, finish]);

  const failed = time >= AT.error;
  const fixing = time >= AT.fix;

  return (
    <AnimatePresence>
      {!done ? (
        <motion.div
          key="intro"
          onClick={finish}
          className="intro-overlay fixed inset-0 z-[100] flex cursor-pointer items-center justify-center bg-background px-5 font-mono text-xs leading-7 text-muted-foreground sm:text-sm sm:leading-8"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
        >
          <div aria-hidden className="w-full max-w-md">
            <p className="text-muted-foreground/70">{"// shipping a fix…"}</p>
            <p className={cn("whitespace-pre text-foreground", fixing && "text-muted-foreground line-through")}>
              {typed(BUG, time)}
              {!failed ? <span className="ml-0.5 inline-block h-3.5 w-1.5 bg-foreground align-middle" /> : null}
            </p>
            <Line show={failed} className="text-destructive">
              ✕ 500 NullPointerException
            </Line>
            <p className="min-h-[1lh] whitespace-pre-wrap text-foreground">{typed(FIX, time - AT.fix)}</p>

            <div className="mt-4 flex gap-5">
              {(["build", "test", "deploy"] as const).map((step) => (
                <Line key={step} show={time >= AT[step]}>
                  {step} <span className="text-ok">✓</span>
                </Line>
              ))}
            </div>
            <Line show={time >= AT.live} className="text-ok">
              ● live · 200 OK
            </Line>
            <Line show={time >= AT.user} className="text-foreground">
              1 user online: you
            </Line>
          </div>

          <button type="button" className="link absolute bottom-5 right-6 cursor-pointer text-xs">
            skip
          </button>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
