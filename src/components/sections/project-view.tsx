"use client";

import * as React from "react";
import { GalleryHorizontal, List } from "lucide-react";
import { cn } from "@/lib/utils";

export type ProjectView = "cards" | "list";

const KEY = "project-view";
const CHANGED = "project-view-change";
/** Holds the choice for this visit when storage is blocked. */
let chosen: ProjectView | null = null;

function read(): ProjectView {
  if (chosen) return chosen;
  try {
    return localStorage.getItem(KEY) === "list" ? "list" : "cards";
  } catch {
    return "cards";
  }
}

function subscribe(onChange: () => void) {
  window.addEventListener(CHANGED, onChange);
  return () => window.removeEventListener(CHANGED, onChange);
}

/** The phone visitor's choice of project layout, remembered between visits. */
export function useProjectView() {
  const view = React.useSyncExternalStore(subscribe, read, (): ProjectView => "cards");
  const setView = React.useCallback((next: ProjectView) => {
    chosen = next;
    try {
      localStorage.setItem(KEY, next);
    } catch {
      // storage can be blocked; the choice then lasts until reload
    }
    window.dispatchEvent(new Event(CHANGED));
  }, []);
  return [view, setView] as const;
}

const OPTIONS = [
  { id: "cards", label: "Card view", Icon: GalleryHorizontal },
  { id: "list", label: "List view", Icon: List },
] as const;

export function ProjectViewToggle({ view, onChange }: { view: ProjectView; onChange: (view: ProjectView) => void }) {
  return (
    <div role="group" aria-label="Project layout" className="flex gap-0.5 rounded-lg border p-0.5 sm:hidden">
      {OPTIONS.map(({ id, label, Icon }) => (
        <button
          key={id}
          type="button"
          aria-label={label}
          aria-pressed={view === id}
          onClick={() => onChange(id)}
          className={cn(
            "flex h-8 w-10 cursor-pointer items-center justify-center rounded-md transition-colors",
            view === id ? "bg-muted text-foreground" : "text-muted-foreground"
          )}
        >
          <Icon className="size-4" aria-hidden />
        </button>
      ))}
    </div>
  );
}
