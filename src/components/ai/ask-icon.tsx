import { cn } from "@/lib/utils";

/** The assistant's mark: the favicon's editor prompt, spoken. Sized like the lucide icons beside it. */
export function AskIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={cn("shrink-0", className)}
    >
      <path d="M5 3h14a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H9l-6 4V5a2 2 0 0 1 2-2Z" />
      <path d="m7.5 7.5 3 3-3 3" />
      <path d="M13 13.5h3.5" className="stroke-ok" />
    </svg>
  );
}
