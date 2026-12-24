"use client";

import * as React from "react";
import { X } from "lucide-react";
import { useActiveSection } from "@/components/layout/navbar";
import { cn } from "@/lib/utils";

export type FileTab = { id: string; label: string; title: string };

const tab = "relative flex shrink-0 items-center border-r border-t-2";
const on = "border-t-foreground bg-background text-foreground";
const off = "border-t-transparent text-muted-foreground hover:text-foreground";

/**
 * The sidebar's row of editor tabs: the file for the section being read, which stays put, then one
 * tab per opened file. A tab closes with its ✕ or a middle click.
 */
export function SidebarTabs({
  open,
  activeId,
  onSelect,
  onClose,
}: {
  open: FileTab[];
  /** The file being shown, or null for the section file. */
  activeId: string | null;
  onSelect: (id: string | null) => void;
  onClose: (id: string) => void;
}) {
  const section = useActiveSection();
  const barRef = React.useRef<HTMLDivElement>(null);

  // Keep the chosen tab in sight when the row is longer than the sidebar.
  React.useEffect(() => {
    const bar = barRef.current;
    const chosen = bar?.querySelector<HTMLElement>("[aria-selected=true]")?.parentElement;
    if (!bar || !chosen) return;
    const left = chosen.offsetLeft;
    const right = left + chosen.offsetWidth;
    if (left < bar.scrollLeft) bar.scrollLeft = left;
    else if (right > bar.scrollLeft + bar.clientWidth) bar.scrollLeft = right - bar.clientWidth;
  }, [activeId, open.length]);

  // An ordinary mouse wheel moves the row sideways, as in an editor.
  React.useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;
    const onWheel = (event: WheelEvent) => {
      if (bar.scrollWidth <= bar.clientWidth) return;
      event.preventDefault();
      bar.scrollLeft += event.deltaY || event.deltaX;
    };
    bar.addEventListener("wheel", onWheel, { passive: false });
    return () => bar.removeEventListener("wheel", onWheel);
  }, []);

  return (
    <div
      ref={barRef}
      role="tablist"
      data-lenis-prevent
      className="relative flex shrink-0 overflow-x-auto border-b bg-card font-mono text-xs [scrollbar-width:none]"
    >
      <div className={cn(tab, activeId === null ? on : off)}>
        <button type="button" role="tab" aria-selected={activeId === null} onClick={() => onSelect(null)} className="cursor-pointer px-4 py-2">
          {section}.json
        </button>
      </div>
      {open.map((file) => (
        <div
          key={file.id}
          className={cn(tab, "animate-in fade-in motion-reduce:animate-none", activeId === file.id ? on : off)}
          onMouseDown={(e) => e.button === 1 && e.preventDefault()}
          onAuxClick={(e) => e.button === 1 && onClose(file.id)}
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeId === file.id}
            title={file.title}
            onClick={() => onSelect(file.id)}
            className="max-w-40 cursor-pointer truncate py-2 pl-3 pr-1"
          >
            {file.label}
          </button>
          <button
            type="button"
            aria-label={`Close ${file.title}`}
            onClick={() => onClose(file.id)}
            className="mr-1.5 flex size-5 cursor-pointer items-center justify-center rounded text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <X className="size-3" aria-hidden />
          </button>
        </div>
      ))}
    </div>
  );
}
