"use client";

import * as React from "react";
import { ProjectImage } from "@/components/project-image";
import { Section } from "@/components/layout/section";
import { ProjectDeck } from "@/components/sections/project-deck";
import { ProjectResponse } from "@/components/sections/project-response";
import { ProjectViewToggle, useProjectView } from "@/components/sections/project-view";
import { ProjectSheet } from "@/components/sections/project-sheet";
import { RequestTrace, useArrival } from "@/components/sections/request-trace";
import { SidebarConsole } from "@/components/sections/sidebar-console";
import { SidebarTabs } from "@/components/sections/sidebar-tabs";
import { ResumeFile } from "@/components/sections/resume-file";
import { projects } from "@/data/projects";
import { useChat } from "@/lib/chat-context";
import { OPEN_FILE, RESUME_FILE, SIDEBAR_QUERY } from "@/lib/editor-files";
import { cn } from "@/lib/utils";
import type { Project } from "@/types";

const fileTab = (id: string) => ({ id, label: id, title: projects.find((project) => project.id === id)?.title ?? id });
export function Projects() {
  const { closeChat } = useChat();
  const [view, setView] = useProjectView();
  // Nothing is open until something is clicked. `tabs` are the files with a tab in the sidebar, in
  // the order they were opened, and `activeId` the one in view. `peek` is the row under the pointer.
  const [tabs, setTabs] = React.useState<string[]>([]);
  const [activeId, setActiveId] = React.useState<string | null>(null);
  const shown = projects.find((project) => project.id === activeId) ?? null;
  const [peek, setPeek] = React.useState<Project | null>(null);
  const sidebarRef = React.useRef<HTMLDivElement>(null);
  // The first click on a project sends a request. `fresh` is false when nothing was sent: the
  // response was already cached, or a tab was switched.
  const [sent, setSent] = React.useState({ request: "", fresh: false });
  const arrived = useArrival(sent.request);
  const done = !sent.fresh || arrived;
  // Open tabs whose response has arrived once. Closing a tab drops its entry.
  const [cache, setCache] = React.useState<ReadonlySet<string>>(new Set());
  const cached = !!shown && !sent.fresh && cache.has(shown.id);
  // Below the sidebar breakpoint the preview opens as a panel over the page.
  const [open, setOpen] = React.useState(false);

  // Widening the window brings the sidebar in, so the panel has nothing left to do.
  React.useEffect(() => {
    const query = window.matchMedia(SIDEBAR_QUERY);
    const onChange = () => query.matches && setOpen(false);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  /** Caches the project in view, if its response got here, before moving away from it. */
  function remember() {
    if (shown && done) setCache((last) => new Set(last).add(shown.id));
  }

  /** Gives a file a tab (if it has none yet) and brings it into view. */
  function openTab(id: string) {
    remember();
    setActiveId(id);
    setTabs((open) => (open.includes(id) ? open : [...open, id]));
    // The assistant covers the sidebar, so it makes way.
    closeChat();
    sidebarRef.current?.scrollTo({ top: 0 });
  }

  function show(project: Project) {
    const hit = cache.has(project.id) || (project.id === activeId && done);
    openTab(project.id);
    setPeek(null);
    setSent((last) =>
      hit
        ? { ...last, fresh: false }
        : { request: `${project.id}:${Number(last.request.split(":")[1] ?? 0) + 1}`, fresh: true }
    );
    if (!window.matchMedia(SIDEBAR_QUERY).matches) setOpen(true);
  }

  function select(id: string | null) {
    remember();
    setActiveId(id);
    setSent((last) => ({ ...last, fresh: false }));
    sidebarRef.current?.scrollTo({ top: 0 });
  }

  /** Closing the tab in view moves to its neighbour, or back to the section file. */
  function close(id: string) {
    const index = tabs.indexOf(id);
    const left = tabs.filter((other) => other !== id);
    setTabs(left);
    if (activeId === id) select(left[index] ?? left[index - 1] ?? null);
    // After select(), which caches the tab being left.
    setCache((last) => new Set([...last].filter((other) => other !== id)));
  }

  function closeAll() {
    setTabs([]);
    select(null);
    setCache(new Set());
  }

  // Files picked elsewhere (the explorer, the Resume link) open the same way.
  const openRef = React.useRef<(id: string) => void>(() => {});
  React.useEffect(() => {
    openRef.current = (id) => {
      const project = projects.find((p) => p.id === id);
      if (project) show(project);
      else if (id === RESUME_FILE) openTab(id);
    };
  });
  React.useEffect(() => {
    const onOpen = (event: Event) => openRef.current((event as CustomEvent<string>).detail);
    window.addEventListener(OPEN_FILE, onOpen);
    return () => window.removeEventListener(OPEN_FILE, onOpen);
  }, []);

  // Keyed so that each project starts with "More" closed. Only a fresh response slides in.
  const preview = shown ? (
    <div key={shown.id} className={cn(!cached && "animate-in fade-in slide-in-from-right-8 duration-200 motion-reduce:animate-none")}>
      <div aria-busy={!done} className={cn("transition-opacity duration-200", !done && "opacity-40")}>
        <ProjectResponse project={shown} />
      </div>
    </div>
  ) : null;

  return (
    <Section id="projects" index="02" title="Projects" action={<ProjectViewToggle view={view} onChange={setView} />}>
      {view === "cards" ? <ProjectDeck onOpen={show} /> : null}

      <ul className={cn("divide-y border-y", view === "cards" && "max-sm:hidden")}>
        {projects.map((project) => {
          const selected = project.id === shown?.id;
          return (
            <li key={project.id}>
              <button
                type="button"
                data-press="none"
                aria-pressed={selected}
                onClick={() => show(project)}
                onMouseEnter={() => setPeek(project)}
                onMouseLeave={() => setPeek(null)}
                onFocus={(e) => e.currentTarget.matches(":focus-visible") && setPeek(project)}
                onBlur={() => setPeek(null)}
                className={cn(
                  "group relative flex w-full cursor-pointer items-center gap-3 px-3 py-2.5 text-left transition-colors hover:bg-muted active:bg-muted",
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
                  <ProjectImage
                    compact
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
        aria-label="Project and page details"
        className="fixed inset-y-0 right-0 z-30 hidden w-[26rem] flex-col border-l bg-background pb-[4.5rem] xl:flex 2xl:w-[36rem]"
      >
        <SidebarTabs open={tabs.map(fileTab)} activeId={activeId} onSelect={select} onClose={close} onCloseAll={closeAll} />
        {activeId === RESUME_FILE ? (
          <ResumeFile />
        ) : shown ? (
          <div
            ref={sidebarRef}
            role="tabpanel"
            className="scroll-contain min-h-0 flex-1 overflow-y-auto px-8 py-6 [scrollbar-width:none] 2xl:px-12"
          >
            <RequestTrace key={sent.request + shown.id} done={done} cached={cached} className="mb-5" />
            {preview}
          </div>
        ) : (
          <SidebarConsole peek={peek} onOpen={show} />
        )}
      </aside>

      <ProjectSheet project={shown} request={sent.request} done={done} cached={cached} open={open} onClose={() => setOpen(false)} />
    </Section>
  );
}
