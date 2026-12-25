"use client";

import * as React from "react";
import { motion } from "motion/react";
import { Briefcase, FolderGit2, Layers, Mail, User } from "lucide-react";
import { AskIcon } from "@/components/ai/ask-icon";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { useChat } from "@/lib/chat-context";
import { cn } from "@/lib/utils";

const SECTIONS = [
  { id: "about", label: "About", Icon: User },
  { id: "projects", label: "Projects", Icon: FolderGit2 },
  { id: "experience", label: "Career", Icon: Briefcase },
  { id: "skills", label: "Skills", Icon: Layers },
  { id: "contact", label: "Contact", Icon: Mail },
] as const;

const item = "relative flex h-12 flex-auto flex-col items-center justify-center gap-1 rounded-full font-mono text-[0.625rem] transition-colors";

/** How far a finger travels before a tap counts as a slide. */
const SLIDE_FROM = 8;

/** Sliding along the bar goes to each section as the finger passes over it. A tap is left to the link. */
function useSlide() {
  const [over, setOver] = React.useState<string | null>(null);
  const start = React.useRef<number | null>(null);
  const slid = React.useRef(false);
  const last = React.useRef<string | null>(null);

  function goTo(bar: HTMLElement, x: number) {
    const links = Array.from(bar.querySelectorAll("a"));
    // Past either end still means the first or the last one.
    const link = links.find((a) => x < a.getBoundingClientRect().right) ?? links[links.length - 1];
    const id = link.hash.slice(1);
    if (id === last.current) return;
    last.current = id;
    setOver(id);
    // At once: an eased scroll would fall behind the finger.
    document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
    // A tick in the hand for each section, where the phone allows it (not iOS).
    navigator.vibrate?.(8);
  }

  function end() {
    start.current = null;
    last.current = null;
    setOver(null);
  }

  return {
    over,
    handlers: {
      onPointerDown(e: React.PointerEvent<HTMLElement>) {
        if (!e.isPrimary || e.button !== 0) return;
        start.current = e.clientX;
        slid.current = false;
      },
      onPointerMove(e: React.PointerEvent<HTMLElement>) {
        if (start.current === null || !e.isPrimary) return;
        if (!slid.current) {
          if (Math.abs(e.clientX - start.current) < SLIDE_FROM) return;
          slid.current = true;
          e.currentTarget.setPointerCapture(e.pointerId);
        }
        goTo(e.currentTarget, e.clientX);
      },
      onPointerUp: end,
      onPointerCancel: end,
      // The end of a slide must not also count as a tap on where it began.
      onClickCapture(e: React.MouseEvent) {
        if (slid.current && e.detail !== 0) e.preventDefault();
      },
    },
  };
}

/** The phone's menu: a floating bar at the foot of the screen, where a thumb already is. */
export function MobileDock({ active }: { active: string }) {
  const { openChat } = useChat();
  const reduced = useReducedMotion();
  const slide = useSlide();
  // While a finger is sliding, the marker stays under it rather than waiting on the scroll.
  const current = slide.over ?? active;
  const link = ({ id, label, Icon }: (typeof SECTIONS)[number]) => (
    <a
      key={id}
      href={`#${id}`}
      draggable={false}
      aria-current={current === id ? "location" : undefined}
      className={cn(item, current === id ? "text-foreground" : "text-muted-foreground")}
    >
      {/* Under a sliding finger the item rises a touch, staying inside the bar. */}
      <motion.span
        initial={false}
        animate={slide.over === id ? { y: -3, scale: 1.08 } : { y: 0, scale: 1 }}
        transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 500, damping: 32 }}
        className="pointer-events-none flex flex-col items-center gap-1"
      >
        <Icon className="size-[1.125rem]" aria-hidden />
        {label}
      </motion.span>
      {current === id ? (
        // One line shared by all the items, so it slides from the old one to the new.
        <motion.span
          aria-hidden
          layoutId="dock-marker"
          transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 500, damping: 38 }}
          className="absolute bottom-0.5 h-0.5 w-5 rounded-full bg-ok shadow-[0_0_6px_var(--ok)]"
        />
      ) : null}
    </a>
  );

  return (
    <div className="fixed inset-x-2 bottom-[calc(0.5rem+env(safe-area-inset-bottom))] z-40 mx-auto flex max-w-[24rem] items-center gap-2 sm:hidden">
      <motion.nav
        layoutRoot
        aria-label="Main"
        {...slide.handlers}
        // touch-none: a drag that starts on the bar is ours, not a page scroll
        className="flex h-14 min-w-0 flex-1 touch-none select-none items-center rounded-full border bg-card/95 px-1 shadow-lg backdrop-blur [-webkit-touch-callout:none]"
      >
        {SECTIONS.map(link)}
      </motion.nav>
      {/* Apart from the bar: it opens the assistant, it is not one more place on the page. */}
      <button
        type="button"
        onClick={openChat}
        aria-label="Ask AI"
        className="flex size-14 shrink-0 cursor-pointer items-center justify-center rounded-full bg-foreground text-background shadow-lg"
      >
        <AskIcon className="size-6" />
      </button>
    </div>
  );
}
