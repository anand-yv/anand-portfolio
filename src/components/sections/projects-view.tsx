"use client";

import * as React from "react";
import { ProjectsFan } from "@/components/sections/projects-fan";
import { ProjectsGrid } from "@/components/sections/projects-grid";
import { cn } from "@/lib/utils";
import type { Project } from "@/types";

type Mode = "fan" | "grid";

/** Lets the visitor choose between the card fan (showpiece) and a grid of every project (quick scan). */
export function ProjectsView({ projects }: { projects: Project[] }) {
  const [mode, setMode] = React.useState<Mode>("fan");

  return (
    <div>
      <div className="mb-8 flex justify-center">
        <div role="group" aria-label="Choose how to browse projects" className="inline-flex gap-2">
          {(
            [
              ["fan", "Card fan"],
              ["grid", "See all"],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              aria-pressed={mode === key}
              onClick={() => setMode(key)}
              className={cn(
                "sketch-chip px-4 py-1 font-hand text-xl leading-tight transition-colors",
                mode === key ? "bg-brand text-foreground" : "bg-card text-muted-foreground hover:text-foreground"
              )}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      {mode === "fan" ? <ProjectsFan projects={projects} /> : <ProjectsGrid projects={projects} />}
    </div>
  );
}
