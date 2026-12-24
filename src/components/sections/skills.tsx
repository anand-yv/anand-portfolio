import { Section } from "@/components/layout/section";
import { groupSkillsByCategory, skillLayers, skills } from "@/data/skills";

export function Skills() {
  const grouped = groupSkillsByCategory(skills);

  return (
    <Section id="skills" index="04" title="Skills">
      <dl className="space-y-4 text-sm">
        {skillLayers.map((layer) => (
          <div key={layer.id} className="grid gap-1 sm:grid-cols-[7rem_1fr] sm:gap-4">
            <dt className="text-muted-foreground">{layer.title}</dt>
            <dd className="leading-relaxed">
              {(grouped.get(layer.category) ?? []).map((skill) => skill.name).join(", ")}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
