import { Section } from "@/components/layout/section";
import { ResumeLink } from "@/components/sections/resume-link";
import { aboutNarrative } from "@/data/about";
import { experience } from "@/data/experience";
import { personalInfo } from "@/data/personal";

export function Intro() {
  const current = experience.find((job) => job.endDate === "Present");
  const { email, github, linkedin, resumeUrl, availability } = personalInfo;

  return (
    <Section id="about" index="01">
      <h1 className="text-xl font-medium tracking-tight text-balance">
        Hi, I&apos;m {personalInfo.name}.
      </h1>

      <div className="mt-4 space-y-3 text-sm leading-relaxed text-muted-foreground">
        {aboutNarrative.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        {current ? (
          <p>
            Currently <span className="text-foreground">{current.position}</span> at{" "}
            <span className="text-foreground">{current.company}</span>.
          </p>
        ) : null}
      </div>

      {availability ? (
        <p className="mt-6 flex items-center gap-2 text-sm">
          {availability.open ? <span aria-hidden className="size-2 shrink-0 bg-ok" /> : null}
          {availability.text}
        </p>
      ) : null}

      <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
        <li>
          <a href={`mailto:${email}`} className="link">
            Email
          </a>
        </li>
        {github ? (
          <li>
            <a href={github} target="_blank" rel="noopener noreferrer" className="link">
              GitHub
            </a>
          </li>
        ) : null}
        {linkedin ? (
          <li>
            <a href={linkedin} target="_blank" rel="noopener noreferrer" className="link">
              LinkedIn
            </a>
          </li>
        ) : null}
        {resumeUrl ? (
          <li>
            <ResumeLink />
          </li>
        ) : null}
      </ul>
    </Section>
  );
}
