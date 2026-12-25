"use client";

import * as React from "react";
import { ArrowUpRight, Braces, Code, Download } from "lucide-react";
import { ProjectImage } from "@/components/project-image";
import { projects } from "@/data/projects";
import { cn } from "@/lib/utils";
import type { Project } from "@/types";

/** Fine marks from one project to the next on the dial. */
const STEPS = 4;

/** The two ways on from a card: read about the project, or go straight to it. */
function CardActions({ project, onOpen }: { project: Project; onOpen: (project: Project) => void }) {
  const { liveUrl, githubUrl, liveLabel, title } = project;
  const apk = liveLabel?.startsWith("Download");
  // Without a live site, the code is the thing to see.
  const link = liveUrl
    ? { href: liveUrl, label: apk ? "Get APK" : "Visit", Icon: apk ? Download : ArrowUpRight }
    : githubUrl
      ? { href: githubUrl, label: "Code", Icon: Code }
      : null;

  return (
    <div className="flex gap-2 px-3.5 pb-3.5 font-mono">
      <button type="button" onClick={() => onOpen(project)} aria-label={`Details of ${title}`} className="btn btn-primary h-9 flex-1 text-xs">
        <Braces className="size-3.5" aria-hidden />
        Details
      </button>
      {link ? (
        <a href={link.href} target="_blank" rel="noopener noreferrer" aria-label={`${link.label}: ${title}`} className="btn h-9 flex-1 text-xs">
          {link.label}
          <link.Icon className="size-3.5" aria-hidden />
        </a>
      ) : null}
    </div>
  );
}

/** The phone's project list: one large card at a time, swiped sideways. */
export function ProjectDeck({ onOpen }: { onOpen: (project: Project) => void }) {
  const track = React.useRef<HTMLUListElement>(null);
  const [index, setIndex] = React.useState(0);

  /** The card nearest the middle of the screen is the one being looked at. */
  function onScroll() {
    const el = track.current;
    if (!el) return;
    const middle = el.scrollLeft + el.clientWidth / 2;
    const gaps = Array.from(el.children as HTMLCollectionOf<HTMLElement>, (card) =>
      Math.abs(card.offsetLeft + card.offsetWidth / 2 - middle)
    );
    setIndex(gaps.indexOf(Math.min(...gaps)));
  }

  /** Brings a card to the middle at once: an eased scroll would drag the knob back. */
  function jump(to: number) {
    const el = track.current;
    const card = el?.children[to] as HTMLElement | undefined;
    if (!el || !card) return;
    el.scrollTo({ left: card.offsetLeft + card.offsetWidth / 2 - el.clientWidth / 2 });
    setIndex(to);
    // A tick in the hand for each notch, where the phone allows it (not iOS).
    navigator.vibrate?.(8);
  }

  return (
    <div className="sm:hidden">
      <ul
        ref={track}
        onScroll={onScroll}
        className="relative -mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-[10%] pb-1 [scrollbar-width:none]"
      >
        {projects.map((project, i) => (
          <li key={project.id} className="flex w-full shrink-0 snap-center">
            <article
              className={cn(
                "flex w-full flex-col overflow-hidden rounded-2xl border bg-card transition duration-300 motion-reduce:transition-none",
                i !== index && "scale-95 opacity-50"
              )}
            >
              {/* Tapping the card itself opens it too; "Details" below is the same thing, spelled out. */}
              <button
                type="button"
                data-press="none"
                tabIndex={-1}
                aria-hidden
                onClick={() => onOpen(project)}
                className="flex w-full flex-1 cursor-pointer flex-col text-left"
              >
                <span className="flex w-full items-center justify-between gap-3 border-b px-4 py-2 font-mono text-[0.6875rem] text-muted-foreground">
                  <span className="truncate">GET /{project.id}</span>
                  <span className="shrink-0 text-ok">200</span>
                </span>
                {project.imageUrl ? (
                  <ProjectImage
                    src={project.imageUrl}
                    alt=""
                    width={1363}
                    height={852}
                    sizes="90vw"
                    className="aspect-[16/10] w-full border-b object-cover object-top"
                  />
                ) : (
                  <span className="flex aspect-[16/10] w-full items-center justify-center border-b bg-muted font-mono text-sm text-muted-foreground">
                    {"{ no preview }"}
                  </span>
                )}
                <span className="flex flex-col gap-2 p-3.5 pb-3">
                  <span className="text-lg font-medium">{project.title}</span>
                  <span className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">{project.description}</span>
                  <span className="truncate font-mono text-[0.6875rem] text-muted-foreground">
                    {project.technologies.slice(0, 4).join(" · ")}
                  </span>
                </span>
              </button>
              <CardActions project={project} onOpen={onOpen} />
            </article>
          </li>
        ))}
      </ul>

      <div className="mt-2 flex items-center gap-4 font-mono text-xs text-muted-foreground">
        {/* A tuner dial: the needle follows the swipe, and dragging along the ticks skips through. */}
        <div className="relative h-10 min-w-0 flex-1 has-focus-visible:outline-2 has-focus-visible:outline-ring">
          <span aria-hidden className="absolute inset-0 flex items-center justify-between">
            {Array.from({ length: (projects.length - 1) * STEPS + 1 }, (_, tick) => (
              <span key={tick} className={cn("w-px", tick % STEPS ? "h-1.5 bg-muted-foreground/35" : "h-3 bg-muted-foreground")} />
            ))}
          </span>
          <span
            aria-hidden
            className="absolute inset-y-1.5 -ml-px w-0.5 rounded-full bg-ok shadow-[0_0_8px_var(--ok)] transition-[left] duration-150 ease-out motion-reduce:transition-none"
            // the ticks are 1px wide, so the first and last sit half a pixel in from the ends
            style={{ left: `calc(0.5px + (100% - 1px) * ${index / (projects.length - 1)})` }}
          />
          <input
            type="range"
            min={0}
            max={projects.length - 1}
            value={index}
            onChange={(e) => jump(Number(e.target.value))}
            aria-label="Choose a project"
            aria-valuetext={projects[index].title}
            // unseen: it only takes the touch and the keys, the dial above is what shows
            className="absolute inset-0 size-full cursor-pointer opacity-0"
          />
        </div>
        <span className="shrink-0 tabular-nums">
          {index + 1} / {projects.length} · swipe
        </span>
      </div>
    </div>
  );
}
