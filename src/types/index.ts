export interface PersonalInfo {
  name: string;
  title: string;
  location: string;
  email: string;
  github?: string;
  linkedin?: string;
  bio: string;
  resumeUrl?: string;
  /** A booking page (Google appointment schedule, Cal.com) for the "Schedule a call" button. */
  bookingUrl?: string;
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

