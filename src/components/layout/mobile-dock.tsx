"use client";

import { Briefcase, FolderGit2, Layers, Mail, User } from "lucide-react";
import { AskIcon } from "@/components/ai/ask-icon";
import { useChat } from "@/lib/chat-context";
import { cn } from "@/lib/utils";

const LEFT = [
  { id: "about", label: "About", Icon: User },
  { id: "projects", label: "Projects", Icon: FolderGit2 },
  { id: "experience", label: "Career", Icon: Briefcase },
] as const;
const RIGHT = [
  { id: "skills", label: "Skills", Icon: Layers },
  { id: "contact", label: "Contact", Icon: Mail },
] as const;

const item = "flex flex-auto flex-col items-center gap-1 rounded-xl py-2 font-mono text-[0.625rem] transition-colors";

/** The phone's menu: a floating bar at the foot of the screen, where a thumb already is. */
export function MobileDock({ active }: { active: string }) {
  const { openChat } = useChat();
  const link = ({ id, label, Icon }: (typeof LEFT | typeof RIGHT)[number]) => (
    <a
      key={id}
      href={`#${id}`}
      aria-current={active === id ? "location" : undefined}
      className={cn(item, active === id ? "bg-muted text-foreground" : "text-muted-foreground")}
    >
      <Icon className="size-[1.125rem]" aria-hidden />
      {label}
    </a>
  );

  return (
    <nav
      aria-label="Main"
      className="fixed inset-x-2 mx-auto max-w-[22rem] bottom-[calc(0.5rem+env(safe-area-inset-bottom))] z-40 flex items-center gap-0.5 rounded-2xl border bg-background/90 p-1 shadow-lg backdrop-blur sm:hidden"
    >
      {LEFT.map(link)}
      <button type="button" onClick={openChat} className={cn(item, "cursor-pointer text-muted-foreground")}>
        <AskIcon className="size-[1.125rem]" />
        Ask AI
      </button>
      {RIGHT.map(link)}
    </nav>
  );
}
