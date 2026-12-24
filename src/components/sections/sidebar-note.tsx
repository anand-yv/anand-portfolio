"use client";

import { useChat } from "@/lib/chat-context";

/** What the right sidebar says while nothing is open in it. */
export function SidebarNote() {
  const { openChat } = useChat();

  return (
    <div className="flex min-h-full flex-col justify-center text-sm leading-relaxed text-muted-foreground">
      <p className="text-foreground">A full-stack portfolio, laid out like an API.</p>
      <p className="mt-2">Send a request and the response shows up here.</p>
      <ul className="mt-5 list-disc space-y-1.5 pl-4 marker:text-border">
        <li>Pick a project to see its screenshot, details and links.</li>
        <li>Ask the assistant about skills, experience or how to get in touch.</li>
      </ul>
      <button type="button" onClick={openChat} className="btn mt-6 self-start text-foreground">
        Ask the assistant
      </button>
    </div>
  );
}
