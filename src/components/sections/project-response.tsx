import { ProjectImage } from "@/components/project-image";
import { ArrowUpRight, Code, Download } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Project } from "@/types";

const external = { target: "_blank", rel: "noopener noreferrer" } as const;

/** How many highlights show before "More". */
const SHOWN = 3;

function Points({ items }: { items: string[] }) {
  if (!items.length) return null;
  return (
    <ul className="mt-2 list-disc space-y-1.5 pl-4 text-sm leading-relaxed text-muted-foreground marker:text-border">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

/** The project's Live and Code buttons. `wide` shares the full width between them. */
export function ProjectLinks({ project, wide = false }: { project: Project; wide?: boolean }) {
  const { liveUrl, githubUrl } = project;
  if (!liveUrl && !githubUrl) return null;
  const size = cn("btn group h-8 px-3 font-mono text-xs", wide && "h-10 flex-auto whitespace-nowrap px-2");
  // A website opens; anything else is something to download.
  const Go = project.liveLabel?.startsWith("Download") ? Download : ArrowUpRight;

  return (
    <div className="flex gap-2">
      {liveUrl ? (
        <a href={liveUrl} {...external} className={cn(size, "btn-primary")}>
          {project.liveLabel ?? "Live"}
          <Go className="size-3.5 transition-transform group-hover:-translate-y-px motion-reduce:transition-none" aria-hidden />
        </a>
      ) : null}
      {githubUrl ? (
        <a href={githubUrl} {...external} className={cn(size, "text-muted-foreground hover:text-foreground")}>
          <Code className="size-3.5" aria-hidden />
          Code
        </a>
      ) : null}
    </div>
  );
}

/** The "response body" for one project: screenshot and a short write-up, under its links unless `bare`. */
export function ProjectResponse({ project, bare = false }: { project: Project; bare?: boolean }) {
  const { title, imageUrl, liveUrl } = project;
  const liveLabel = project.liveLabel ?? "Live";

  // The size is only a placeholder ratio: once loaded, the screenshot keeps its own, uncropped.
  const screenshot = imageUrl ? (
    <ProjectImage
      src={imageUrl}
      alt={`Screenshot of ${title}`}
      width={1363}
      height={852}
      className="h-auto w-full rounded-md border bg-muted"
    />
  ) : null;

  return (
    <article>
      {bare ? null : (
        <div className="mb-4 flex flex-wrap items-center justify-between gap-x-5 gap-y-3">
          <h3 className="text-base font-medium">{title}</h3>
          <ProjectLinks project={project} />
        </div>
      )}

      {screenshot ? (
        <div>
          {liveUrl ? (
            <a href={liveUrl} {...external} aria-label={`${title}: ${liveLabel}`} className="block">
              {screenshot}
            </a>
          ) : (
            screenshot
          )}
        </div>
      ) : null}

      <p className="mt-4 text-sm leading-relaxed">{project.description}</p>

      <h4 className="mt-5 text-sm font-medium text-muted-foreground">What I built</h4>
      <Points items={project.highlights.slice(0, SHOWN)} />

      <p className="mt-4 font-mono text-xs leading-relaxed text-muted-foreground">{project.technologies.join(" · ")}</p>

      <details className="mt-4">
        <summary className="link w-fit cursor-pointer list-none text-sm [&::-webkit-details-marker]:hidden">More</summary>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{project.longDescription}</p>
        <Points items={project.highlights.slice(SHOWN)} />
      </details>
    </article>
  );
}
