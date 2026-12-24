import { Section } from "@/components/layout/section";
import { education } from "@/data/education";
import { experience } from "@/data/experience";

export function Experience() {
  return (
    <Section id="experience" index="03" title="Experience">
      <ol className="space-y-10">
        {experience.map((job) => (
          <li key={job.id}>
            <p className="font-mono text-xs text-muted-foreground">
              {job.startDate} – {job.endDate}
            </p>
            <h3 className="mt-2 text-sm font-medium">{job.company}</h3>
            <p className="text-sm text-muted-foreground">{job.position}</p>
            <ul className="mt-3 list-disc space-y-1.5 pl-4 text-sm leading-relaxed text-muted-foreground marker:text-border">
              {job.description.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <p className="mt-3 font-mono text-xs leading-relaxed text-muted-foreground">
              {job.technologies.join(" · ")}
            </p>
          </li>
        ))}
      </ol>

      <div id="education" className="mt-12 scroll-mt-20">
        <h3 className="mb-6 text-sm font-medium text-muted-foreground">Education</h3>
        <ol className="space-y-8">
          {education.map((edu) => (
            <li key={edu.id}>
              <p className="font-mono text-xs text-muted-foreground">
                {edu.startDate} – {edu.endDate}
              </p>
              <h4 className="mt-2 text-sm font-medium">{edu.institution}</h4>
              <p className="text-sm text-muted-foreground">
                {edu.degree}, {edu.field}
              </p>
              {edu.description?.length ? (
                <ul className="mt-3 list-disc space-y-1.5 pl-4 text-sm leading-relaxed text-muted-foreground marker:text-border">
                  {edu.description.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              ) : null}
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
