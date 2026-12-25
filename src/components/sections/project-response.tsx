import Image from "next/image";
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
  const size = wide ? "flex-auto whitespace-nowrap px-2 py-2.5" : "";

  return (
    <div className="flex gap-2">
      {liveUrl ? (
        <a href={liveUrl} {...external} className={`btn btn-primary ${size}`}>
          {project.liveLabel ?? "Live"} ↗
        </a>
      ) : null}
      {githubUrl ? (
        <a href={githubUrl} {...external} className={`btn ${size}`}>
          Code ↗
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
    <Image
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
