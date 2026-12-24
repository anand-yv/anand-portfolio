import { personalInfo } from "@/data/personal";

export function Footer() {
  return (
    <footer className="flex items-center justify-between gap-4 border-t py-8 text-xs text-muted-foreground">
      <p>
        © {new Date().getFullYear()} {personalInfo.name}
      </p>
      <a href="#about" className="transition-colors hover:text-foreground">
        Back to top ↑
      </a>
    </footer>
  );
}
