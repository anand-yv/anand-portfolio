export interface PersonalInfo {
  name: string;
  title: string;
  location: string;
  email: string;
  github?: string;
  linkedin?: string;
  bio: string;
  resumeUrl?: string;
  /** Shown in the hero pill and used by the chat assistant. */
  availability?: { open: boolean; text: string };
}

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  technologies: string[];
  category: "backend" | "fullstack" | "frontend" | "mobile" | "other";
  githubUrl?: string;
  liveUrl?: string;
  /** Text for the live link when it is not a website, e.g. "Download APK". Defaults to "Live". */
  liveLabel?: string;
  imageUrl?: string;
  /** Built-in placeholder artwork (follows the palette) used when there is no imageUrl. */
  art?: "flight" | "video" | "trend";
  /** Colored-pencil accent 1-4 (yellow, coral, mint, sky) for the card shadow and tape. */
  accent?: 1 | 2 | 3 | 4;
  highlights: string[];
}

export interface Experience {
  id: string;
  company: string;
  position: string;
  location: string;
  startDate: string;
  endDate: string | "Present";
  description: string[];
  technologies: string[];
}

export interface Skill {
  name: string;
  category: "backend" | "frontend" | "database" | "tools" | "other";
}

export interface SkillLayerConfig {
  id: string;
  title: string;
  category: Skill["category"];
  emphasized?: boolean;
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  field: string;
  location: string;
  startDate: string;
  endDate: string;
  description?: string[];
}

