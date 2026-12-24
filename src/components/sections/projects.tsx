"use client";

import * as React from "react";
import Image from "next/image";
import { Section } from "@/components/layout/section";
import { ProjectResponse } from "@/components/sections/project-response";
import { ProjectSheet } from "@/components/sections/project-sheet";
import { RequestTrace, useArrival } from "@/components/sections/request-trace";
import { SidebarConsole } from "@/components/sections/sidebar-console";
import { projects } from "@/data/projects";
import { useChat } from "@/lib/chat-context";
import { cn } from "@/lib/utils";
import type { Project } from "@/types";

/** From this width there is room for the preview to live in a sidebar (Tailwind's `xl`). */
const SIDEBAR_QUERY = "(min-width: 1280px)";
export function Projects() {
  const { closeChat } = useChat();
  // Nothing is open until a project is clicked. `peek` is the one under the pointer.
  const [shown, setShown] = React.useState<Project | null>(null);
  const [peek, setPeek] = React.useState<Project | null>(null);
  const sidebarRef = React.useRef<HTMLElement>(null);
  // Counts the clicks, so picking the same project again sends a new request.
  const [seq, setSeq] = React.useState(0);
  const request = `${shown?.id}:${seq}`;
  const done = useArrival(request);
  // Below the sidebar breakpoint the preview opens as a panel over the page.
  const [open, setOpen] = React.useState(false);

  // Widening the window brings the sidebar in, so the panel has nothing left to do.
  React.useEffect(() => {
    const query = window.matchMedia(SIDEBAR_QUERY);
    const onChange = () => query.matches && setOpen(false);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  function show(project: Project) {
    setShown(project);
    setSeq((n) => n + 1);
    setPeek(null);
    // The assistant covers the sidebar, so it makes way for the project.
    closeChat();
    sidebarRef.current?.scrollTo({ top: 0 });
    if (!window.matchMedia(SIDEBAR_QUERY).matches) setOpen(true);
  }

  // Keyed so that each project fades in and starts with "More" closed.
  const preview = shown ? (
    <div key={shown.id} className="animate-in fade-in slide-in-from-right-8 duration-300 motion-reduce:animate-none">
      <div aria-busy={!done} className={cn("transition-opacity duration-200", !done && "opacity-40")}>
        <ProjectResponse project={shown} />
      </div>
    </div>
  ) : null;

  return (
    <Section id="projects" index="02" title="Projects">
      <ul className="divide-y border-y">
        {projects.map((project) => {
          const selected = project.id === shown?.id;
          return (
            <li key={project.id}>
              <button
                type="button"
                aria-pressed={selected}
                onClick={() => show(project)}
                onMouseEnter={() => setPeek(project)}
                onMouseLeave={() => setPeek(null)}
                onFocus={(e) => e.currentTarget.matches(":focus-visible") && setPeek(project)}
                onBlur={() => setPeek(null)}
                className={cn(
                  "group relative flex w-full cursor-pointer items-center gap-3 px-3 py-2.5 text-left transition-colors hover:bg-muted",
                  selected && "bg-muted before:absolute before:inset-y-0 before:left-0 before:w-0.5 before:bg-foreground"
                )}
              >
                <span className="font-mono text-xs text-muted-foreground">GET</span>
                <span className="flex min-w-0 flex-1 flex-col-reverse gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-3">
                  <span className="truncate font-mono text-xs">/{project.id}</span>
                  <span className={cn("truncate text-sm text-muted-foreground", selected && "font-medium text-foreground")}>
                    {project.title}
                  </span>
                </span>
                {project.imageUrl ? (
                  <Image
                    src={project.imageUrl}
                    alt=""
                    width={1363}
                    height={852}
                    sizes="56px"
                    className="h-9 w-14 shrink-0 rounded-sm border object-cover object-top sm:hidden"
                  />
                ) : null}
                <span
                  aria-hidden
                  className="shrink-0 font-mono text-xs text-muted-foreground group-hover:text-foreground"
                >
                  →
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      {/* The right sidebar: a live console until a project is clicked. The assistant opens over it. */}
      <aside
        ref={sidebarRef}
        aria-label="Project and page details"
        className="scroll-contain [scrollbar-width:none] fixed inset-y-0 right-0 z-30 hidden w-[26rem] overflow-y-auto border-l bg-background px-8 pb-28 pt-8 xl:block 2xl:w-[36rem] 2xl:px-12"
      >
        {shown ? (
          <>
            <button
              type="button"
              onClick={() => setShown(null)}
              className="link mb-4 cursor-pointer font-mono text-xs text-muted-foreground"
            >
              ← close
            </button>
            <RequestTrace key={request} done={done} className="mb-5" />
            {preview}
          </>
        ) : (
          <SidebarConsole peek={peek} onOpen={show} />
        )}
      </aside>

      <ProjectSheet project={shown} request={request} done={done} open={open} onClose={() => setOpen(false)} />
    </Section>
  );
}
