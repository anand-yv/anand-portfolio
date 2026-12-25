"use client";

import * as React from "react";
import { ListX, X } from "lucide-react";
import { useActiveSection } from "@/components/layout/navbar";
import { Tooltip } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

export type FileTab = { id: string; label: string; title: string };

const tab = "relative flex shrink-0 items-center border-r border-t-2";
const on = "border-t-foreground bg-background text-foreground";
const off = "border-t-transparent text-muted-foreground hover:text-foreground";

/**
 * The sidebar's row of editor tabs: the file for the section being read, which stays put, then one
 * tab per opened file. A tab closes with its ✕ or a middle click; the button at the end closes all.
 */
export function SidebarTabs({
  open,
  activeId,
  onSelect,
  onClose,
  onCloseAll,
}: {
  open: FileTab[];
  /** The file being shown, or null for the section file. */
  activeId: string | null;
  onSelect: (id: string | null) => void;
  onClose: (id: string) => void;
  onCloseAll: () => void;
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
    <div className="flex shrink-0 border-b bg-card font-mono text-xs">
      <div
        ref={barRef}
        role="tablist"
        data-lenis-prevent
        className="relative flex min-w-0 flex-1 overflow-x-auto [scrollbar-width:none]"
      >
        <div className={cn(tab, activeId === null ? on : off)}>
          <button type="button" data-press="none"
 role="tab" aria-selected={activeId === null} onClick={() => onSelect(null)} className="cursor-pointer px-4 py-2">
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
            <Tooltip label={file.title}>
              <button
                type="button"
                data-press="none"
                role="tab"
                aria-selected={activeId === file.id}
                onClick={() => onSelect(file.id)}
                className="max-w-40 cursor-pointer truncate py-2 pl-3 pr-1"
              >
                {file.label}
              </button>
            </Tooltip>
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
      {/* Outside the scrolling row, so it stays in reach however many tabs there are. */}
      {open.length ? (
        <Tooltip label="Close all tabs">
          <button
            type="button"
            data-press="on"
          aria-label="Close all tabs"
            onClick={onCloseAll}
            className="flex w-9 shrink-0 cursor-pointer items-center justify-center border-l text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <ListX className="size-3.5" aria-hidden />
          </button>
        </Tooltip>
      ) : null}
    </div>
  );
}
