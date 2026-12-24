import type { Skill, SkillLayerConfig } from "@/types";

export const skills: Skill[] = [
  { name: "Java", category: "backend" },
  { name: "Spring Boot", category: "backend" },
  { name: "Spring Framework", category: "backend" },
  { name: "REST API", category: "backend" },
  { name: "Microservices", category: "backend" },
  { name: "JWT Authentication", category: "backend" },
  { name: "React", category: "frontend" },
  { name: "TypeScript", category: "frontend" },
  { name: "JavaScript", category: "frontend" },
  { name: "HTML/CSS", category: "frontend" },
  { name: "Tailwind CSS", category: "frontend" },
  { name: "PostgreSQL", category: "database" },
  { name: "MongoDB", category: "database" },
  { name: "SQL", category: "database" },
  { name: "Docker", category: "tools" },
  { name: "Git", category: "tools" },
  { name: "Linux", category: "tools" },
];

export const skillLayers: SkillLayerConfig[] = [
  {
    id: "frontend",
    title: "Frontend",
    category: "frontend",
  },
  {
    id: "backend",
    title: "Backend",
    category: "backend",
    emphasized: true,
  },
  {
    id: "data",
    title: "Data",
    category: "database",
  },
  {
    id: "tooling",
    title: "Tooling",
    category: "tools",
  },
];

export function groupSkillsByCategory(
  items: Skill[]
): Map<Skill["category"], Skill[]> {
  const map = new Map<Skill["category"], Skill[]>();
  for (const skill of items) {
    const list = map.get(skill.category) ?? [];
    list.push(skill);
    map.set(skill.category, list);
  }
  return map;
}
