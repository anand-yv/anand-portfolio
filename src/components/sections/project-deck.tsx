"use client";

import * as React from "react";
import { ProjectImage } from "@/components/project-image";
import { projects } from "@/data/projects";
import { cn } from "@/lib/utils";
import type { Project } from "@/types";

/** Fine marks from one project to the next on the dial. */
const STEPS = 4;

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
            <button
              type="button"
              data-press="none"
              onClick={() => onOpen(project)}
              className={cn(
                "group flex w-full cursor-pointer flex-col overflow-hidden rounded-2xl border bg-card text-left transition duration-300 motion-reduce:transition-none",
                i !== index && "scale-95 opacity-50"
              )}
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
                <span aria-hidden className="flex aspect-[16/10] w-full items-center justify-center border-b bg-muted font-mono text-sm text-muted-foreground">
                  {"{ no preview }"}
                </span>
              )}
              <span className="flex flex-1 flex-col gap-2 p-3.5">
                <span className="text-lg font-medium">{project.title}</span>
                <span className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">{project.description}</span>
                <span className="truncate font-mono text-[0.6875rem] text-muted-foreground">
                  {project.technologies.slice(0, 4).join(" · ")}
                </span>
                <span className="btn btn-primary mt-auto w-full py-2 group-active:opacity-80">Open →</span>
              </span>
            </button>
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
