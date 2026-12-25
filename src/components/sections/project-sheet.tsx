"use client";

import * as React from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { AnimatePresence, motion, useDragControls } from "motion/react";
import { ChevronDown, X } from "lucide-react";
import { ProjectLinks, ProjectResponse } from "@/components/sections/project-response";
import { RequestTrace } from "@/components/sections/request-trace";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { cn } from "@/lib/utils";
import type { Project } from "@/types";

const EASE = [0.32, 0.72, 0, 1] as const;

/**
 * A project over the page, for screens without the sidebar: a bottom sheet on phones (close it from
 * the foot, or swipe the top of it down), a right-hand drawer from `sm` up. The links stay at the foot, in reach.
 */
export function ProjectSheet({
  project,
  request,
  done,
  cached,
  open,
  onClose,
}: {
  project: Project | null;
  /** Changes with every click; `done` says whether its response has arrived. */
  request: string;
  done: boolean;
  cached: boolean;
  open: boolean;
  onClose: () => void;
}) {
  const reduced = useReducedMotion();
  const drag = useDragControls();
  // Only read once the sheet is opening, which happens in the browser.
  const phone = typeof window !== "undefined" && window.matchMedia("(max-width: 639px)").matches;
  const away = reduced ? { opacity: 0 } : phone ? { y: "100%" } : { x: "100%" };

  return (
    <Dialog.Root open={open} onOpenChange={(next) => !next && onClose()}>
      <AnimatePresence>
        {open && project ? (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild forceMount>
              <motion.div
                className="fixed inset-0 z-50 bg-black/55"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
              />
            </Dialog.Overlay>
            <Dialog.Content asChild forceMount aria-describedby={undefined}>
              <motion.div
                className="fixed inset-x-0 bottom-0 z-50 flex max-h-[90dvh] flex-col overflow-hidden rounded-t-2xl border-t bg-background outline-none sm:inset-y-0 sm:left-auto sm:max-h-none sm:w-[28rem] sm:rounded-none sm:border-l sm:border-t-0"
                initial={away}
                animate={{ opacity: 1, x: 0, y: 0, transition: { duration: 0.38, ease: EASE } }}
                exit={{ ...away, transition: { duration: 0.24, ease: EASE } }}
                drag={phone ? "y" : false}
                dragControls={drag}
                // Only the top bar starts a swipe, so the text below still scrolls.
                dragListener={false}
                dragConstraints={{ top: 0, bottom: 0 }}
                dragElastic={{ top: 0, bottom: 0.8 }}
                onDragEnd={(_, info) => {
                  if (info.offset.y > 100 || info.velocity.y > 500) onClose();
                }}
              >
                <div onPointerDown={(e) => phone && drag.start(e)} className="shrink-0 touch-none border-b px-5 pb-3 pt-2 sm:pt-4">
                  <span aria-hidden className="mx-auto mb-2 block h-1 w-9 rounded-full bg-border sm:hidden" />
                  <div className="flex items-center justify-between gap-4">
                    <Dialog.Title className="min-w-0 truncate text-base font-medium">{project.title}</Dialog.Title>
                    <Dialog.Close
                      aria-label="Close"
                      onPointerDown={(e) => e.stopPropagation()}
                      className="btn size-9 shrink-0 rounded-full p-0"
                    >
                      <X className="size-4" aria-hidden />
                    </Dialog.Close>
                  </div>
                  <RequestTrace key={request} done={done} cached={cached} className="mt-2" />
                </div>

                <div className="scroll-contain min-h-0 flex-1 overflow-y-auto px-5 py-5">
                  <div aria-busy={!done} className={cn("transition-opacity duration-200", !done && "opacity-40")}>
                    <ProjectResponse project={project} bare />
                  </div>
                </div>

                {/* On phones the foot also closes the sheet: the ✕ at the top is out of a thumb's reach. */}
                <div
                  className={cn(
                    "flex shrink-0 gap-2 border-t px-5 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-3",
                    !project.liveUrl && !project.githubUrl && "sm:hidden"
                  )}
                >
                  <div className="min-w-0 flex-1">
                    <ProjectLinks project={project} wide />
                  </div>
                  {/* An arrow pointing the way the sheet leaves. */}
                  <Dialog.Close aria-label="Close" className="btn ml-auto w-14 shrink-0 py-2.5 sm:hidden">
                    <ChevronDown className="size-5" aria-hidden />
                  </Dialog.Close>
                </div>
              </motion.div>
            </Dialog.Content>
          </Dialog.Portal>
        ) : null}
      </AnimatePresence>
    </Dialog.Root>
  );
}
