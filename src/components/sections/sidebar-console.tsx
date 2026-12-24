"use client";

import * as React from "react";
import Image from "next/image";
import { useActiveSection } from "@/components/layout/navbar";
import { education } from "@/data/education";
import { experience } from "@/data/experience";
import { personalInfo } from "@/data/personal";
import { projects } from "@/data/projects";
import { groupSkillsByCategory, skillLayers, skills } from "@/data/skills";
import type { Project } from "@/types";

/** One line of the response body: an optional key and what follows it. */
type Line = { key?: string; value: React.ReactNode; indent?: number };

const text = (value: string) => <span className="text-foreground">&quot;{value}&quot;</span>;

const out = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="link text-foreground">
    &quot;{label}&quot;
  </a>
);

function body(section: string, onOpen: (project: Project) => void): Line[] {
  const job = experience[0];
  switch (section) {
    case "projects":
      return [
        { key: "count", value: <span className="text-foreground">{projects.length}</span> },
        { key: "open", value: "[" },
        ...projects.map((project) => ({
          indent: 1,
          value: (
            <button type="button" onClick={() => onOpen(project)} className="link cursor-pointer text-foreground">
              &quot;{project.id}&quot;
            </button>
          ),
        })),
        { value: "]" },
      ];
    case "experience":
      return [
        { key: "role", value: text(job.position) },
        { key: "company", value: text(job.company) },
        { key: "since", value: text(job.startDate) },
        { key: "education", value: text(education[0].institution) },
      ];
    case "skills": {
      const grouped = groupSkillsByCategory(skills);
      return skillLayers.map((layer) => ({
        key: layer.id,
        value: text((grouped.get(layer.category) ?? []).slice(0, 3).map((skill) => skill.name).join(", ")),
      }));
    }
    case "contact":
      return [
        { key: "email", value: <a href={`mailto:${personalInfo.email}`} className="link break-all text-foreground">&quot;{personalInfo.email}&quot;</a> },
        ...(personalInfo.github ? [{ key: "github", value: out(personalInfo.github, "anand-yv") }] : []),
        ...(personalInfo.linkedin ? [{ key: "linkedin", value: out(personalInfo.linkedin, "anandyv") }] : []),
        { key: "replies", value: text("say hello") },
      ];
    default:
      return [
        { key: "name", value: text(personalInfo.name) },
        { key: "role", value: text(job.position) },
        { key: "location", value: text(personalInfo.location.split(",")[0]) },
        { key: "openToWork", value: <span className="text-ok">{String(personalInfo.availability?.open ?? false)}</span> },
      ];
  }
}

/**
 * The idle sidebar: the portfolio answering as an API, one response for whichever section is being
 * read. Pointing at a project in the list turns it into a peek at that project.
 */
export function SidebarConsole({ peek, onOpen }: { peek: Project | null; onOpen: (project: Project) => void }) {
  const section = useActiveSection();

  return (
    <div className="flex min-h-full flex-col justify-center font-mono text-xs leading-7 text-muted-foreground">
      {peek ? (
        <div key={peek.id} className="animate-in fade-in duration-200 motion-reduce:animate-none">
          <p>HEAD /projects/{peek.id}</p>
          {peek.imageUrl ? (
            <Image src={peek.imageUrl} alt="" width={1363} height={852} className="mt-3 h-auto w-full rounded-md border opacity-60" />
          ) : null}
          <p className="mt-3 text-foreground">{peek.title}</p>
          <p>{peek.technologies.slice(0, 4).join(" · ")}</p>
          <p className="mt-4">click to open ↵</p>
        </div>
      ) : (
        // Keyed by section, so the lines arrive one after another each time it changes.
        <div key={section}>
          <p>
            GET /{section} <span className="ml-2 text-ok">200 OK</span>
          </p>
          <div className="mt-3">
            {[{ value: "{" }, ...body(section, onOpen).map((line) => ({ ...line, indent: (line.indent ?? 0) + 1 })), { value: "}" }].map(
              (line: Line, i) => (
                <p
                  key={i}
                  className="animate-in fade-in slide-in-from-left-2 duration-300 fill-mode-both motion-reduce:animate-none"
                  style={{ animationDelay: `${i * 60}ms`, paddingLeft: `${(line.indent ?? 0) * 1.25}rem` }}
                >
                  {line.key ? <span>&quot;{line.key}&quot;: </span> : null}
                  {line.value}
                </p>
              )
            )}
          </div>
          <p className="mt-6">
            <span aria-hidden className="mr-2 inline-block h-3 w-1.5 animate-pulse bg-foreground align-middle motion-reduce:animate-none" />
            click a project to open it
          </p>
        </div>
      )}
    </div>
  );
}
