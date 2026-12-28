"use client";

import * as React from "react";
import { ChevronsDownUp, ChevronsUpDown } from "lucide-react";
import { Tooltip } from "@/components/ui/tooltip";
import { personalInfo } from "@/data/personal";
import { projects } from "@/data/projects";
import { openFile, RESUME_FILE, SIDEBAR_QUERY } from "@/lib/editor-files";
import { cn } from "@/lib/utils";

// The focus box sits inside the row: a folder clips anything drawn outside it.
const row =
  "flex w-full items-center gap-1.5 border-l-2 py-1 pr-2 text-left transition-colors focus-visible:bg-muted focus-visible:text-foreground focus-visible:outline-1 focus-visible:-outline-offset-1";
const idle = "border-transparent text-muted-foreground hover:bg-muted hover:text-foreground";
const current = "border-foreground bg-muted text-foreground";
const tool =
  "flex size-6 cursor-pointer items-center justify-center rounded text-muted-foreground transition-colors hover:bg-muted hover:text-foreground";

/** A folder's contents, sliding open and shut. Always there, and `inert` keeps folded items out of reach. */
function Folder({ open, children }: { open: boolean; children: React.ReactNode }) {
  return (
    <div
      inert={!open}
      className={cn(
        "grid transition-[grid-template-rows,opacity] duration-500 ease-in-out motion-reduce:transition-none",
        open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
      )}
    >
      <div className="min-h-0 overflow-hidden">{children}</div>
    </div>
  );
}

function Chevron({ open }: { open: boolean }) {
  return <span className={cn("inline-block transition-transform duration-300 motion-reduce:transition-none", open && "rotate-90")}>▸</span>;
}

/**
 * The wide-screen menu, drawn as an editor's file explorer: the sections are the files, the current
 * one is highlighted, and Projects is a folder that unfolds to list them.
 */
export function Explorer({ links, active }: { links: readonly { id: string; label: string }[]; active: string }) {
  const [rootOpen, setRootOpen] = React.useState(true);
  // Like an editor's folder: once open it stays open until it is clicked shut.
  const [unfolded, setUnfolded] = React.useState(false);
  // It also opens by itself the first time the section is reached, and never again after that.
  const [revealed, setRevealed] = React.useState(false);
  if (active === "projects" && !revealed) {
    setRevealed(true);
    setUnfolded(true);
  }

  const setAll = (open: boolean) => {
    setRootOpen(true);
    setRevealed(true);
    setUnfolded(open);
  };

  // Arrow keys work as they do in an editor's tree. Tab still steps through the rows as before.
  const onTreeKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    // The rows on screen: those in a folded folder are inert.
    const rows = Array.from(event.currentTarget.querySelectorAll<HTMLElement>("a, button")).filter(
      (el) => !el.closest("[inert]")
    );
    const item = event.target as HTMLElement;
    const index = rows.indexOf(item);
    if (index === -1) return;
    const folder = item.dataset.folder;
    const open = item.getAttribute("aria-expanded") === "true";
    const setOpen = (next: boolean) => {
      if (folder === "root") return setRootOpen(next);
      setRevealed(true);
      setUnfolded(next);
    };

    switch (event.key) {
      case "ArrowDown":
        rows[index + 1]?.focus();
        break;
      case "ArrowUp":
        rows[index - 1]?.focus();
        break;
      case "Home":
        rows[0].focus();
        break;
      case "End":
        rows[rows.length - 1].focus();
        break;
      case "ArrowRight":
        if (folder && !open) setOpen(true);
        else if (folder) rows[index + 1]?.focus();
        break;
      case "ArrowLeft":
        if (folder && open) setOpen(false);
        // Otherwise up to the folder this row sits in.
        else if (item.dataset.parent) event.currentTarget.querySelector<HTMLElement>(`[data-folder="${item.dataset.parent}"]`)?.focus();
        break;
      default:
        return;
    }
    // The key moved around the tree, so the page stays where it is.
    event.preventDefault();
  };

  // Following a #section link drops focus to the page. Take it back, so the arrows stay in the tree.
  const keepFocus = (event: React.MouseEvent<HTMLAnchorElement>) => {
    const link = event.currentTarget;
    setTimeout(() => link.focus({ preventScroll: true }));
  };

  return (
    <div className="font-mono text-xs">
      <div className="flex items-center justify-between pl-3">
        <p aria-hidden className="text-[0.625rem] tracking-widest text-muted-foreground">
          EXPLORER
        </p>
        <div className="flex">
          <Tooltip label="Expand all">
            <button
              type="button"
              data-press="on"
              aria-label="Expand all folders"
              onClick={() => setAll(true)}
              className={tool}
            >
              <ChevronsUpDown className="size-3.5" aria-hidden />
            </button>
          </Tooltip>
          {/* As in VS Code, the top folder stays open and everything inside it folds. */}
          <Tooltip label="Collapse all">
            <button
              type="button"
              data-press="on"
              aria-label="Collapse all folders"
              onClick={() => setAll(false)}
              className={tool}
            >
              <ChevronsDownUp className="size-3.5" aria-hidden />
            </button>
          </Tooltip>
        </div>
      </div>
      <div onKeyDown={onTreeKeyDown}>
        <button
          type="button"
          data-press="none"
          data-folder="root"
          aria-expanded={rootOpen}
          onClick={() => setRootOpen((open) => !open)}
          className="mt-3 flex w-full cursor-pointer items-center gap-1.5 py-1 pl-3 text-left text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-1 focus-visible:-outline-offset-1"
        >
          <span aria-hidden className="w-2.5">
            <Chevron open={rootOpen} />
          </span>
          portfolio
        </button>
        <Folder open={rootOpen}>
          <ul>
            {links.map(({ id, label }) => {
              const folder = id === "projects";
              return (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    data-folder={folder ? id : undefined}
                    data-parent="root"
                    aria-current={active === id ? "location" : undefined}
                    aria-expanded={folder ? unfolded : undefined}
                    onClick={(event) => {
                      keepFocus(event);
                      if (!folder) return;
                      // A second click, while already there, folds it; the page stays put.
                      const fold = unfolded && active === id;
                      if (fold) event.preventDefault();
                      setRevealed(true);
                      setUnfolded(!fold);
                    }}
                    className={cn(row, "pl-4", active === id ? current : idle)}
                  >
                    <span aria-hidden className="w-2.5 text-muted-foreground">
                      {folder ? <Chevron open={unfolded} /> : null}
                    </span>
                    {label}
                  </a>
                  {folder ? (
                    <Folder open={unfolded}>
                      <ul className="ml-[1.45rem] border-l">
                        {projects.map((project) => (
                          <li key={project.id}>
                            <Tooltip label={project.title} side="right">
                              <button
                                type="button"
                                data-press="none"
                                data-parent="projects"
                                onClick={() => openFile(project.id)}
                                className={cn(row, idle, "cursor-pointer pl-2 text-[0.6875rem]")}
                              >
                                <span className="truncate">{project.title}</span>
                              </button>
                            </Tooltip>
                          </li>
                        ))}
                      </ul>
                    </Folder>
                  ) : null}
                </li>
              );
            })}
            {personalInfo.resumeUrl ? (
              <li>
                <a
                  href={personalInfo.resumeUrl}
                  data-parent="root"
                  target="_blank"
                  rel="noopener noreferrer"
                  // With the sidebar there it opens as a file in it; otherwise in a new tab.
                  onClick={(event) => {
                    if (event.metaKey || event.ctrlKey || event.shiftKey || !window.matchMedia(SIDEBAR_QUERY).matches) return;
                    event.preventDefault();
                    openFile(RESUME_FILE);
                  }}
                  className={cn(row, idle, "pl-4")}
                >
                  <span aria-hidden className="w-2.5" />
                  {RESUME_FILE}
                </a>
              </li>
            ) : null}
          </ul>
        </Folder>
      </div>
    </div>
  );
}
