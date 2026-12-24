import { Download, ExternalLink } from "lucide-react";
import { personalInfo } from "@/data/personal";

/** The resume as a file in the sidebar's editor, with ways to take it elsewhere. */
export function ResumeFile() {
  const url = personalInfo.resumeUrl ?? "/resume.pdf";

  return (
    <div role="tabpanel" className="flex min-h-0 flex-1 flex-col">
      <div className="flex shrink-0 justify-end gap-2 border-b px-4 py-2">
        <a href={url} target="_blank" rel="noopener noreferrer" className="btn text-xs">
          <ExternalLink className="size-3.5" aria-hidden /> Open in new tab
        </a>
        <a href={url} download className="btn text-xs">
          <Download className="size-3.5" aria-hidden /> Download
        </a>
      </div>
      <object data={`${url}#toolbar=0&navpanes=0&view=FitH`} type="application/pdf" aria-label="Resume" className="min-h-0 w-full flex-1">
        <p className="p-8 text-sm text-muted-foreground">
          This browser can&apos;t show the PDF here. Use &quot;Open in new tab&quot; above.
        </p>
      </object>
    </div>
  );
}
