import Image from "next/image";
import { ProjectArt } from "@/components/ui/project-art";
import { TechChip } from "@/components/ui/tech-chip";
import { CardLink } from "@/components/sections/projects-fan";
import type { Project } from "@/types";

/**
 * Every project at once, with the details already showing. This is the quick-scan view for a visitor
 * who does not want to drag a ruler or flip cards: image, what it is, the main highlights, and links.
 */
export function ProjectsGrid({ projects }: { projects: Project[] }) {
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {projects.map((project) => (
        <li key={project.id} className="sketch-box sketch-box--pop flex flex-col p-3">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-xl font-bold leading-tight tracking-tight text-foreground">{project.title}</h3>
            <span className="sketch-chip shrink-0 bg-card px-2 py-0.5 font-hand text-lg capitalize leading-tight text-link">
              {project.category}
            </span>
          </div>

          <div
            className="relative mt-3 aspect-[16/10] w-full overflow-hidden border-2 border-ink/80 [border-radius:6px_3px_7px_3px/3px_7px_3px_6px]"
            style={{ background: "var(--pop)" }}
          >
            {project.imageUrl ? (
              <Image
                src={project.imageUrl}
                alt={`${project.title} screenshot`}
                fill
                sizes="(min-width: 1024px) 380px, (min-width: 640px) 45vw, 90vw"
                className="object-cover"
              />
            ) : project.art ? (
              <ProjectArt kind={project.art} />
            ) : (
              <div className="flex size-full items-center justify-center font-hand text-xl text-ink/70">
                screenshot coming soon
              </div>
            )}
          </div>

          <p className="mt-3 text-sm leading-snug text-muted-foreground">{project.description}</p>

          {project.highlights.length > 0 ? (
            <ul className="mt-3 space-y-1 text-xs leading-relaxed text-muted-foreground">
              {project.highlights.slice(0, 3).map((h) => (
                <li key={h} className="flex gap-1.5">
                  <span className="font-hand text-base leading-none text-link" aria-hidden>
                    ✓
                  </span>
                  {h}
                </li>
              ))}
            </ul>
          ) : null}

          <div className="mt-3 flex flex-wrap gap-1.5" aria-label="Technologies">
            {project.technologies.map((tech) => (
              <TechChip key={tech} tech={tech} showIcon={false} />
            ))}
          </div>

          <div className="mt-auto flex items-center gap-4 pb-1 pt-4">
            {project.githubUrl ? <CardLink href={project.githubUrl}>Code</CardLink> : null}
            {project.liveUrl ? <CardLink href={project.liveUrl}>{project.liveLabel ?? "Live"}</CardLink> : null}
          </div>
        </li>
      ))}
    </ul>
  );
}
