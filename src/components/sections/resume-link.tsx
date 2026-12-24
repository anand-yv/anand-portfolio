"use client";

import dynamic from "next/dynamic";
import { personalInfo } from "@/data/personal";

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
      <button type="button" className="link cursor-pointer">
        Resume
      </button>
    </ResumeDialog>
  );
}
