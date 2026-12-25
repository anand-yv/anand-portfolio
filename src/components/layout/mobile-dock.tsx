"use client";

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

/** The phone's menu: a floating bar at the foot of the screen, where a thumb already is. */
export function MobileDock({ active }: { active: string }) {
  const { openChat } = useChat();
  const reduced = useReducedMotion();
  const link = ({ id, label, Icon }: (typeof SECTIONS)[number]) => (
    <a
      key={id}
      href={`#${id}`}
      aria-current={active === id ? "location" : undefined}
      className={cn(item, active === id ? "text-foreground" : "text-muted-foreground")}
    >
      <Icon className="size-[1.125rem]" aria-hidden />
      {label}
      {active === id ? (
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
      <motion.nav layoutRoot aria-label="Main" className="flex h-14 min-w-0 flex-1 items-center rounded-full border bg-card/95 px-1 shadow-lg backdrop-blur">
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
