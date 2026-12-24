import Image from "next/image";
import type { Project } from "@/types";

const external = { target: "_blank", rel: "noopener noreferrer" } as const;

/** The "response body" for one project: screenshot, write-up and links. */
export function ProjectResponse({ project }: { project: Project }) {
  const { title, imageUrl, liveUrl, githubUrl } = project;
  const liveLabel = project.liveLabel ?? "Live";

  // The size is only a placeholder ratio: once loaded, the screenshot keeps its own, uncropped.
  const screenshot = imageUrl ? (
    <Image
      src={imageUrl}
      alt={`Screenshot of ${title}`}
      width={1363}
      height={852}
      className="h-auto w-full rounded-md border"
    />
  ) : null;

  return (
    <article>
      <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-3">
        <h3 className="text-base font-medium">{title}</h3>
        {liveUrl || githubUrl ? (
          <div className="flex gap-2">
            {liveUrl ? (
              <a href={liveUrl} {...external} className="btn btn-primary">
                {liveLabel} ↗
              </a>
            ) : null}
            {githubUrl ? (
              <a href={githubUrl} {...external} className="btn">
                Code ↗
              </a>
            ) : null}
          </div>
        ) : null}
      </div>

      {screenshot ? (
        <div className="mt-4">
          {liveUrl ? (
            <a href={liveUrl} {...external} aria-label={`${title}: ${liveLabel}`} className="block">
              {screenshot}
            </a>
          ) : (
            screenshot
          )}
        </div>
      ) : null}

      <p className="mt-5 text-sm leading-relaxed">{project.description}</p>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{project.longDescription}</p>

      <ul className="mt-4 list-disc space-y-1.5 pl-4 text-sm leading-relaxed text-muted-foreground marker:text-border">
        {project.highlights.map((highlight) => (
          <li key={highlight}>{highlight}</li>
        ))}
      </ul>

      <p className="mt-5 font-mono text-xs leading-relaxed text-muted-foreground">{project.technologies.join(" · ")}</p>
    </article>
  );
}
