import Image from "next/image";
import { ArrowUpRight, ChevronDown, ChevronRight, Code, FileText, Mail } from "lucide-react";
import { FaLinkedin } from "react-icons/fa6";
import { SiGithub, SiGooglecalendar } from "react-icons/si";
import { TechChips } from "@/components/ai/tech-icon";
import { education } from "@/data/education";
import { experience } from "@/data/experience";
import { personalInfo } from "@/data/personal";
import { projects } from "@/data/projects";
import { groupSkillsByCategory, skillLayers, skills } from "@/data/skills";
import type { Project } from "@/types";

/** The rich parts of an answer. The model only names a card; what is in it always comes from the site's data. */

const card = "w-full max-w-[92%] rounded-md border p-3";
const label = "font-mono text-xs text-muted-foreground";
export function SkillsCard() {
  const grouped = groupSkillsByCategory(skills);
  return (
    <div className={`${card} space-y-3`}>
      {skillLayers.map((layer) => (
        <div key={layer.id}>
          <p className={label}>{layer.title}</p>
          <TechChips items={(grouped.get(layer.category) ?? []).map((skill) => skill.name)} />
        </div>
      ))}
    </div>
  );
}

export function ExperienceCard() {
  return (
    <>
      {experience.map((job) => (
        <details key={job.id} className={`${card} group`}>
          <summary className="flex cursor-pointer list-none items-start justify-between gap-2 [&::-webkit-details-marker]:hidden">
            <span>
              <span className="block text-sm font-medium text-foreground">{job.position}</span>
              <span className="block text-xs text-muted-foreground">{job.company}</span>
              <span className={`block ${label}`}>
                {job.startDate} to {job.endDate}
              </span>
            </span>
            <ChevronDown className="size-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180" aria-hidden />
          </summary>
          <ul className="mt-2 list-disc space-y-1 pl-4 text-xs leading-relaxed text-muted-foreground">
            {job.description.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
          <TechChips items={job.technologies} />
        </details>
      ))}
    </>
  );
}

export function EducationCard() {
  return (
    <>
      {education.map((school) => (
        <div key={school.id} className={card}>
          <p className="text-sm font-medium text-foreground">{school.institution}</p>
          <p className="text-xs text-muted-foreground">
            {school.degree}, {school.field}
          </p>
          <p className={label}>
            {school.startDate} to {school.endDate}
          </p>
        </div>
      ))}
    </>
  );
}

const button = "btn gap-1 px-2.5 py-1 text-xs text-foreground";

export function EmailButton() {
  return (
    <a href={`mailto:${personalInfo.email}`} className={button}>
      <Mail className="size-3.5" aria-hidden /> Email Anand
    </a>
  );
}

export function ResumeButton() {
  if (!personalInfo.resumeUrl) return null;
  return (
    <a href={personalInfo.resumeUrl} target="_blank" rel="noopener noreferrer" className={button}>
      <FileText className="size-3.5" aria-hidden /> Resume
    </a>
  );
}

export function ContactCard() {
  const links = [
    { name: "LinkedIn", href: personalInfo.linkedin, Mark: FaLinkedin, color: "#0a66c2" },
    { name: "GitHub", href: personalInfo.github, Mark: SiGithub, color: undefined },
  ];
  return (
    <div className="w-full max-w-[92%] space-y-1.5">
      {personalInfo.bookingUrl ? (
        <a href={personalInfo.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn w-full justify-between gap-2 px-3 py-2 text-xs text-foreground">
          <span className="flex items-center gap-2">
            <SiGooglecalendar className="size-4" color="#4285f4" aria-hidden /> Schedule a call
          </span>
          <ChevronRight className="size-3.5 text-muted-foreground" aria-hidden />
        </a>
      ) : null}
      <div className="flex flex-wrap gap-1.5">
        {links.map(({ name, href, Mark, color }) =>
          href ? (
            <a key={name} href={href} target="_blank" rel="noopener noreferrer" className={button}>
              <Mark className="size-3.5" color={color} aria-hidden /> {name}
            </a>
          ) : null
        )}
        <EmailButton />
        <ResumeButton />
      </div>
    </div>
  );
}

/** One line a project until it is opened, so all of them fit in the chat. */
function ProjectRow({ project }: { project: Project }) {
  const links = [
    { name: "Code", href: project.githubUrl, Mark: SiGithub },
    { name: project.liveLabel ?? "Live", href: project.liveUrl, Mark: ArrowUpRight },
  ];
  return (
    <details name="chat-project" className="group">
      <summary className="flex cursor-pointer list-none items-center gap-2.5 px-2.5 py-2 hover:bg-muted [&::-webkit-details-marker]:hidden">
        {project.imageUrl ? (
          <Image src={project.imageUrl} alt="" width={40} height={26} className="h-[26px] w-10 shrink-0 rounded-sm border object-cover object-top" />
        ) : (
          <span className="flex h-[26px] w-10 shrink-0 items-center justify-center rounded-sm border bg-card">
            <Code className="size-3.5 text-muted-foreground" aria-hidden />
          </span>
        )}
        <span className="min-w-0 flex-1 truncate text-sm text-foreground">{project.title}</span>
        <ChevronDown className="size-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180" aria-hidden />
      </summary>
      <div className="space-y-2 px-2.5 pb-2.5">
        <p className="text-xs leading-relaxed text-muted-foreground">{project.description}</p>
        <TechChips items={project.technologies} />
        <div className="flex gap-1.5">
          {links.map(({ name, href, Mark }) =>
            href ? (
              <a key={name} href={href} target="_blank" rel="noopener noreferrer" className={button}>
                <Mark className="size-3.5" aria-hidden /> {name}
              </a>
            ) : null
          )}
        </div>
      </div>
    </details>
  );
}

export function ProjectList({ items }: { items: Project[] }) {
  return (
    <div className="w-full max-w-[92%] divide-y overflow-hidden rounded-md border">
      {items.map((project) => (
        <ProjectRow key={project.id} project={project} />
      ))}
    </div>
  );
}

export function ProjectsCard() {
  return <ProjectList items={projects} />;
}
