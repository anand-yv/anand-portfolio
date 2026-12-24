"use client";

import dynamic from "next/dynamic";
import { personalInfo } from "@/data/personal";
import { openFile, RESUME_FILE, SIDEBAR_QUERY } from "@/lib/editor-files";

/** Plain link to the PDF, shown until the dialog's code has loaded (and without JavaScript). */
function ResumeFallback() {
  return (
    <a href={personalInfo.resumeUrl} target="_blank" rel="noopener noreferrer" className="link">
      Resume
    </a>
  );
}

const ResumeDialog = dynamic(
  () => import("@/components/resume-dialog").then((m) => ({ default: m.ResumeDialog })),
  { ssr: false, loading: ResumeFallback }
);

export function ResumeLink() {
  return (
    <ResumeDialog>
      <button
        type="button"
        className="link cursor-pointer"
        // With the sidebar there, the resume opens in it and the dialog is not needed.
        onClick={(event) => {
          if (!window.matchMedia(SIDEBAR_QUERY).matches) return;
          event.preventDefault();
          openFile(RESUME_FILE);
        }}
      >
        Resume
      </button>
    </ResumeDialog>
  );
}
