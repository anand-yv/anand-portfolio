"use client";

import * as React from "react";
import Link from "next/link";
import { Download, ExternalLink, X } from "lucide-react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { personalInfo } from "@/data/personal";

interface ResumeDialogProps {
  children: React.ReactNode;
}

const PDF_LOAD_TIMEOUT_MS = 8000;
const RESUME_URL = personalInfo.resumeUrl ?? "/resume.pdf";

function Actions({ stacked = false }: { stacked?: boolean }) {
  return (
    <div className={stacked ? "flex flex-col gap-3" : "flex items-center gap-2.5"}>
      <Link href={RESUME_URL} download className={`btn btn-primary ${stacked ? "py-2.5" : ""}`}>
        <Download className="size-4" aria-hidden />
        {stacked ? "Download resume" : "Download"}
      </Link>
      <Link
        href={RESUME_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={`btn ${stacked ? "py-2.5" : ""}`}
      >
        <ExternalLink className="size-4" aria-hidden />
        {stacked ? "Open in new tab" : "Open"}
      </Link>
    </div>
  );
}

export function ResumeDialog({ children }: ResumeDialogProps) {
  const [pdfLoaded, setPdfLoaded] = React.useState(false);
  const [pdfError, setPdfError] = React.useState(false);
  const timeoutRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearTimeoutRef = React.useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  }, []);

  const handlePdfLoad = React.useCallback(() => {
    clearTimeoutRef();
    setPdfError(false);
    setPdfLoaded(true);
  }, [clearTimeoutRef]);

  const handlePdfError = React.useCallback(() => {
    clearTimeoutRef();
    setPdfError(true);
    setPdfLoaded(false);
  }, [clearTimeoutRef]);

  const handleOpenChange = React.useCallback(
    (open: boolean) => {
      if (open) {
        setPdfLoaded(false);
        setPdfError(false);
        timeoutRef.current = setTimeout(() => {
          timeoutRef.current = null;
          setPdfLoaded(true);
        }, PDF_LOAD_TIMEOUT_MS);
      } else {
        clearTimeoutRef();
        setPdfLoaded(false);
        setPdfError(false);
      }
    },
    [clearTimeoutRef]
  );

  React.useEffect(() => () => clearTimeoutRef(), [clearTimeoutRef]);

  return (
    <Dialog onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent
        showCloseButton={false}
        // sm:max-w-* is needed: DialogContent sets sm:max-w-lg, which beats a plain max-w-*.
        className="flex max-h-[90vh] max-w-[calc(100%-2rem)] flex-col gap-0 overflow-hidden rounded-lg p-0 sm:max-w-4xl"
      >
        {/* header */}
        <DialogHeader className="shrink-0 border-b px-5 py-3.5 sm:px-6">
          <div className="flex items-center justify-between gap-4">
            <div className="flex min-w-0 items-center gap-3 text-left">
              <div className="min-w-0">
                <DialogTitle className="text-base font-medium leading-none">Resume</DialogTitle>
                <DialogDescription className="mt-1.5 truncate font-mono text-xs">
                  {personalInfo.name} · {personalInfo.title}
                </DialogDescription>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <div className="hidden md:block">
                <Actions />
              </div>
              <DialogClose asChild>
                <button
                  type="button"
                  aria-label="Close"
                  className="btn size-8 p-0"
                >
                  <X className="size-4" />
                </button>
              </DialogClose>
            </div>
          </div>
        </DialogHeader>

        {/* body */}
        <div className="scroll-contain min-h-0 flex-1 overflow-y-auto overflow-x-hidden bg-card px-4 py-6 md:px-8">
          <div className="relative mx-auto w-full max-w-3xl">
            <div className="relative aspect-[8.5/11] w-full overflow-hidden rounded-md border bg-white dark:bg-[oklch(0.94_0.008_95)]">
              {/* loading: placeholder lines */}
              {!pdfLoaded && !pdfError && (
                <div className="absolute inset-0 z-10 flex flex-col gap-3 bg-card p-6 sm:p-8" aria-hidden>
                  <div className="h-6 w-2/3 animate-pulse rounded bg-foreground/15" />
                  <div className="h-3 w-1/4 animate-pulse rounded bg-foreground/10" />
                  <div className="flex flex-1 flex-col gap-2.5 pt-4">
                    {[0.95, 0.88, 0.7, 0.92, 0.65, 0.8, 0.75, 0.9, 0.6, 0.85].map((w, i) => (
                      <div
                        key={i}
                        className="h-3 animate-pulse rounded bg-foreground/10"
                        style={{ width: `${w * 100}%`, animationDelay: `${i * 80}ms` }}
                      />
                    ))}
                  </div>
                  <p className="text-center font-mono text-xs text-muted-foreground">loading resume…</p>
                </div>
              )}

              {/* error */}
              {pdfError && (
                <div
                  className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-4 bg-card p-8 text-center"
                  role="alert"
                >
                  <div className="space-y-1">
                    <p className="text-base font-medium text-foreground">Resume couldn&apos;t be loaded</p>
                    <p className="mx-auto max-w-sm text-sm text-muted-foreground">
                      The preview may be unavailable because of your connection or browser. You can still open or
                      download it.
                    </p>
                  </div>
                  <Actions />
                </div>
              )}

              <object
                data={`${RESUME_URL}#toolbar=0&navpanes=0`}
                type="application/pdf"
                className="size-full"
                style={pdfLoaded && !pdfError ? undefined : { visibility: "hidden" }}
                onLoad={() => {
                  timeoutRef.current = setTimeout(handlePdfLoad, 100);
                }}
                onError={handlePdfError}
              >
                <div className="flex h-full flex-col items-center justify-center gap-3 p-6 text-center">
                  <p className="text-sm text-neutral-600">Preview not available on this device</p>
                  <Link
                    href={RESUME_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link text-sm text-neutral-900"
                  >
                    Open the resume
                  </Link>
                </div>
              </object>
            </div>
          </div>

          {/* mobile actions below the sheet */}
          <div className="mx-auto mt-6 max-w-3xl md:hidden">
            <Actions stacked />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
