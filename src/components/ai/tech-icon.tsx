import type { ComponentType } from "react";
import { Boxes, BrainCircuit, Code, Database, Waypoints } from "lucide-react";
import { FaAws, FaJava } from "react-icons/fa6";
import {
  SiAndroid, SiDocker, SiFfmpeg, SiGit, SiGithubactions, SiGithubpages, SiHtml5, SiJavascript, SiJsonwebtokens, SiLinux, SiMongodb,
  SiNextdotjs, SiPostgresql, SiPython, SiReact, SiSpring, SiSpringboot, SiSqlite, SiTailwindcss, SiTypescript, SiVite,
} from "react-icons/si";

type Icon = ComponentType<{ className?: string; color?: string; "aria-hidden"?: boolean }>;

// A colour is given only where the brand's own reads on both themes; the rest take the text colour.
const ICONS: Record<string, [Icon, string?]> = {
  Java: [FaJava, "#e76f00"],
  "Java 21": [FaJava, "#e76f00"],
  "Spring Boot": [SiSpringboot, "#6db33f"],
  "Spring Framework": [SiSpring, "#6db33f"],
  "REST API": [Waypoints],
  Microservices: [Boxes],
  "JWT Authentication": [SiJsonwebtokens],
  JWT: [SiJsonwebtokens],
  React: [SiReact, "#149eca"],
  "Next.js": [SiNextdotjs],
  TypeScript: [SiTypescript, "#3178c6"],
  JavaScript: [SiJavascript, "#d9b611"],
  "HTML/CSS": [SiHtml5, "#e34f26"],
  "Tailwind CSS": [SiTailwindcss, "#06b6d4"],
  PostgreSQL: [SiPostgresql, "#4f86b5"],
  MongoDB: [SiMongodb, "#47a248"],
  SQL: [Database],
  SQLite: [SiSqlite, "#3f8fc4"],
  Docker: [SiDocker, "#2496ed"],
  Git: [SiGit, "#f05032"],
  Linux: [SiLinux],
  "AWS Lambda": [FaAws, "#e8890c"],
  "AWS SQS": [FaAws, "#e8890c"],
  "AWS S3": [FaAws, "#e8890c"],
  Android: [SiAndroid, "#3ddc84"],
  Python: [SiPython, "#3776ab"],
  Vite: [SiVite, "#646cff"],
  FFmpeg: [SiFfmpeg, "#4c9f38"],
  "GitHub Pages": [SiGithubpages],
  "Machine Learning": [BrainCircuit],
  "ML Kit": [BrainCircuit],
  "GitHub Actions": [SiGithubactions, "#2088ff"],
};

/** A technology's name behind its mark. One without a mark of its own gets a plain code sign. */
export function TechChips({ items }: { items: string[] }) {
  return (
    <ul className="mt-1.5 flex flex-wrap gap-1">
      {items.map((item) => {
        const [Mark, color] = ICONS[item] ?? [Code];
        return (
          <li key={item} className="flex items-center gap-1 rounded border bg-card px-1.5 py-0.5 text-xs text-foreground">
            <Mark className="size-3 shrink-0" color={color} aria-hidden />
            {item}
          </li>
        );
      })}
    </ul>
  );
}
