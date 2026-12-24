"use client";

import * as React from "react";
import { motion } from "motion/react";
import { X } from "lucide-react";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Section } from "@/components/layout/section";
import { ProjectResponse } from "@/components/sections/project-response";
import { SidebarNote } from "@/components/sections/sidebar-note";
import { projects } from "@/data/projects";
import { useChat } from "@/lib/chat-context";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { cn } from "@/lib/utils";
import type { Project } from "@/types";

/** Time the dot takes from the client to the db and back. */
const REQUEST_MS = 700;
const HOPS = ["client", "api", "service", "db"];
/** From this width there is room for the response to live in a sidebar (Tailwind's `xl`). */
const SIDEBAR_QUERY = "(min-width: 1280px)";

export function Projects() {
  const reduced = useReducedMotion();
  const { closeChat } = useChat();
  // `seq` counts picks. Nothing is picked (`id` is null) until the visitor sends a request.
  const [request, setRequest] = React.useState<{ id: string | null; seq: number }>({ id: null, seq: 0 });
  const [response, setResponse] = React.useState(request);
  const sidebarRef = React.useRef<HTMLElement>(null);
  // Below the sidebar breakpoint the response opens as a panel over the page.
  const [open, setOpen] = React.useState(false);

  const pending = request.seq !== response.seq;
  const shown = projects.find((project) => project.id === response.id);

  // A new pick (or unmounting) clears the timer, which cancels the request in flight.
  React.useEffect(() => {
    if (!pending) return;
    const timer = window.setTimeout(() => setResponse(request), reduced ? 0 : REQUEST_MS);
    return () => window.clearTimeout(timer);
  }, [request, pending, reduced]);

  // Widening the window brings the sidebar in, so the panel has nothing left to do.
  React.useEffect(() => {
    const query = window.matchMedia(SIDEBAR_QUERY);
    const onChange = () => query.matches && setOpen(false);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  function send(project: Project) {
    const next = { id: project.id, seq: request.seq + 1 };
    setRequest(next);
    if (reduced) setResponse(next);
    // Fetch the screenshot while the request travels, so it arrives with the response.
    else if (project.imageUrl) new window.Image().src = project.imageUrl;

    // The assistant covers the sidebar, so it makes way for the project.
    closeChat();
    sidebarRef.current?.scrollTo({ top: 0 });
    if (!window.matchMedia(SIDEBAR_QUERY).matches) setOpen(true);
  }

  /** Empties the sidebar again, which brings the note back. */
  function clear() {
    const next = { id: null, seq: request.seq + 1 };
    setRequest(next);
    setResponse(next);
    sidebarRef.current?.scrollTo({ top: 0 });
  }

  const view = (
    <div>
      <div aria-hidden className="font-mono text-xs text-muted-foreground">
        <div className="flex justify-between">
          {HOPS.map((hop) => (
            <span key={hop}>{hop}</span>
          ))}
        </div>
        <div className="relative mx-1 mt-1.5 h-1.5">
          <span className="absolute inset-x-0 top-1/2 h-px bg-border" />
          {pending && !reduced ? (
            <motion.span
              key={request.seq}
              className="absolute top-0 size-1.5 -translate-x-1/2 rounded-full bg-foreground"
              initial={{ left: "0%" }}
              animate={{ left: ["0%", "100%", "0%"] }}
              transition={{ duration: REQUEST_MS / 1000, ease: "easeInOut" }}
            />
          ) : (
            <span className="absolute left-0 top-0 size-1.5 -translate-x-1/2 rounded-full bg-foreground" />
          )}
        </div>
      </div>

      <p aria-hidden className={cn("mt-4 font-mono text-xs", pending ? "text-muted-foreground" : "text-ok")}>
        {pending ? "pending…" : "200 OK"}
      </p>
      <p role="status" className="sr-only">
        {!pending && shown ? `200 OK. ${shown.title} loaded.` : ""}
      </p>

      {/* The previous response stays, dimmed, until the next one arrives, so the page does not collapse. */}
      {shown ? (
        <div aria-busy={pending} className={cn("mt-4 transition-opacity", pending && "opacity-40")}>
          <div key={shown.id} className="animate-in fade-in duration-200 motion-reduce:animate-none">
            <ProjectResponse project={shown} />
          </div>
        </div>
      ) : null}
    </div>
  );

  return (
    <Section id="projects" index="02" title="Projects">
      <ul className="divide-y border-y">
        {projects.map((project) => {
          const selected = project.id === request.id;
          return (
            <li key={project.id}>
              <button
                type="button"
                aria-pressed={selected}
                onClick={() => send(project)}
                className={cn(
                  "group relative flex w-full cursor-pointer items-center gap-3 px-3 py-2.5 text-left transition-colors hover:bg-muted",
                  selected && "bg-muted before:absolute before:inset-y-0 before:left-0 before:w-0.5 before:bg-foreground"
                )}
              >
                <span className="font-mono text-xs text-muted-foreground">GET</span>
                <span className="flex min-w-0 flex-1 flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-3">
                  <span className="truncate font-mono text-xs">/{project.id}</span>
                  <span className={cn("truncate text-sm text-muted-foreground", selected && "font-medium text-foreground")}>
                    {project.title}
                  </span>
                </span>
                <span
                  aria-hidden
                  className={cn(
                    "w-14 shrink-0 text-right font-mono text-xs text-muted-foreground group-hover:text-foreground",
                    selected && "text-foreground"
                  )}
                >
                  {!selected ? "Send →" : pending ? "Sending" : "Sent"}
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      {/* The right sidebar: a note until a project is picked. The assistant opens over it. */}
      <aside
        ref={sidebarRef}
        aria-label="Selected project"
        className="scroll-contain [scrollbar-width:none] fixed inset-y-0 right-0 z-30 hidden w-[26rem] overflow-y-auto border-l bg-background px-8 pb-24 pt-8 xl:block 2xl:w-[36rem] 2xl:px-12"
      >
        {request.id ? (
          <div className="animate-in fade-in duration-200 motion-reduce:animate-none">
            <button type="button" onClick={clear} className="link mb-5 cursor-pointer font-mono text-xs text-muted-foreground">
              ← close
            </button>
            {view}
          </div>
        ) : (
          <SidebarNote />
        )}
      </aside>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent
          showCloseButton={false}
          // A bottom sheet on phones, a right-hand drawer from `sm` up.
          className="bottom-0 left-0 top-auto flex h-[88dvh] max-w-full translate-x-0 translate-y-0 flex-col gap-0 rounded-t-lg border-x-0 border-b-0 p-0 data-[state=closed]:zoom-out-100 data-[state=open]:zoom-in-100 data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom sm:left-auto sm:right-0 sm:top-0 sm:h-dvh sm:max-w-lg sm:rounded-none sm:border-l sm:border-t-0 sm:data-[state=closed]:slide-out-to-bottom-0 sm:data-[state=open]:slide-in-from-bottom-0 sm:data-[state=closed]:slide-out-to-right sm:data-[state=open]:slide-in-from-right"
        >
          <div className="flex shrink-0 items-center justify-between gap-4 border-b px-5 py-2.5">
            <DialogTitle className="truncate font-mono text-xs font-normal">GET /{request.id}</DialogTitle>
            <DialogDescription className="sr-only">Project details</DialogDescription>
            <DialogClose aria-label="Close" className="btn size-8 shrink-0 p-0">
              <X className="size-4" aria-hidden />
            </DialogClose>
          </div>
          <div className="scroll-contain min-h-0 flex-1 overflow-y-auto px-5 pb-10 pt-6">{view}</div>
        </DialogContent>
      </Dialog>
    </Section>
  );
}
