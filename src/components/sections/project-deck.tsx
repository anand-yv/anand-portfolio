"use client";

import * as React from "react";
import Image from "next/image";
import { projects } from "@/data/projects";
import { cn } from "@/lib/utils";
import type { Project } from "@/types";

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

  return (
    <div className="sm:hidden">
      <ul
        ref={track}
        onScroll={onScroll}
        className="relative -mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-[7.5%] pb-1 [scrollbar-width:none]"
      >
        {projects.map((project, i) => (
          <li key={project.id} className="flex w-[92%] shrink-0 snap-center">
            <button
              type="button"
              onClick={() => onOpen(project)}
              className={cn(
                "flex w-full cursor-pointer flex-col overflow-hidden rounded-2xl border bg-card text-left transition duration-300 motion-reduce:transition-none",
                i !== index && "scale-95 opacity-50"
              )}
            >
              <span className="flex w-full items-center justify-between gap-3 border-b px-4 py-2 font-mono text-[0.6875rem] text-muted-foreground">
                <span className="truncate">GET /{project.id}</span>
                <span className="shrink-0 text-ok">200</span>
              </span>
              {project.imageUrl ? (
                <Image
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
              <span className="flex flex-1 flex-col gap-2 p-4">
                <span className="text-lg font-medium">{project.title}</span>
                <span className="text-sm leading-relaxed text-muted-foreground">{project.description}</span>
                <span className="font-mono text-[0.6875rem] text-muted-foreground">
                  {project.technologies.slice(0, 4).join(" · ")}
                </span>
                <span className="btn btn-primary mt-auto w-full py-2.5">Open →</span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <div className="mt-3 flex items-center justify-between font-mono text-xs text-muted-foreground">
        <span aria-hidden className="flex gap-1.5">
          {projects.map((project, i) => (
            <span
              key={project.id}
              className={cn("h-1.5 rounded-full transition-all", i === index ? "w-5 bg-foreground" : "w-1.5 bg-border")}
            />
          ))}
        </span>
        <span>
          {index + 1} / {projects.length} · swipe
        </span>
      </div>
    </div>
  );
}
