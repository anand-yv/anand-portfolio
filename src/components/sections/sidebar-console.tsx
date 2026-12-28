"use client";

import * as React from "react";
import { ProjectImage } from "@/components/project-image";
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

const TITLES: Record<string, string> = {
  about: "About",
  projects: "Projects",
  experience: "Experience",
  skills: "Skills",
  contact: "Contact",
};

/** A comment in the editor: where the sidebar says in plain words what it is showing. */
const comment = (words: string) => <span className="italic text-muted-foreground/80">{`// ${words}`}</span>;

/** The one comment that asks for something, so it is coloured to be seen among the rest. */
const hint = (words: string) => <span className="font-medium text-ok">{`// ${words}`}</span>;

/** Numbered lines and a status bar, so the sidebar reads as an editor under its tabs. */
function Editor({ file, lines, status }: { file: string; lines: Line[]; status: string }) {
  return (
    <>
      {/* Keyed by file, so the lines arrive one after another each time it changes. */}
      <div key={file} className="scroll-contain min-h-0 flex-1 overflow-y-auto py-4 leading-7 [scrollbar-width:none]">
        {lines.map((line, i) => (
          <div
            key={i}
            className="animate-in fade-in flex pr-6 duration-300 fill-mode-both motion-reduce:animate-none"
            style={{ animationDelay: `${i * 40}ms` }}
          >
            <span aria-hidden className="w-11 shrink-0 select-none pr-4 text-right text-muted-foreground/50">
              {i + 1}
            </span>
            <p className="min-w-0 break-words" style={{ paddingLeft: `${(line.indent ?? 0) * 1.25}rem` }}>
              {line.key ? <span>&quot;{line.key}&quot;: </span> : null}
              {line.value}
            </p>
          </div>
        ))}
      </div>

      <div className="flex shrink-0 justify-between gap-4 border-t bg-card px-4 py-1.5 text-[0.6875rem]">
        <p>
          <span aria-hidden className="mr-2 inline-block size-1.5 rounded-full bg-ok align-middle" />
          {status}
        </p>
        <p aria-hidden>JSON</p>
      </div>
    </>
  );
}

/**
 * The idle sidebar: a small editor showing the section being read as a JSON file. Pointing at a
 * project in the list turns it into a peek at that project.
 */
export function SidebarConsole({ peek, onOpen }: { peek: Project | null; onOpen: (project: Project) => void }) {
  const section = useActiveSection();

  return (
    <div role="tabpanel" className="flex min-h-0 flex-1 flex-col font-mono text-xs text-muted-foreground">
      {peek ? (
        <>
          <div key={peek.id} className="animate-in fade-in min-h-0 flex-1 overflow-hidden p-8 leading-7 duration-200 motion-reduce:animate-none">
            {peek.imageUrl ? (
              <ProjectImage src={peek.imageUrl} alt="" width={1363} height={852} className="h-auto w-full rounded-md border opacity-60" />
            ) : null}
            <p className="mt-3 text-foreground">{peek.title}</p>
            <p className="mt-1 mb-3 font-sans text-sm leading-6">{peek.description}</p>
            <p>{peek.technologies.slice(0, 4).join(" · ")}</p>
            <p className="mt-4">{hint("click to open")}</p>
          </div>
        </>
      ) : (
        <Editor
          file={`${section}.json`}
          status="follows your scroll"
          lines={[
            { value: comment(`You're reading ${TITLES[section] ?? section}.`) },
            { value: comment("Here it is as data.") },
            { value: "{" },
            ...body(section, onOpen).map((line) => ({ ...line, indent: (line.indent ?? 0) + 1 })),
            { value: "}" },
            { value: hint("Click a project to open it.") },
          ]}
        />
      )}
    </div>
  );
}
