import { SectionWrapper } from "@/components/layout/section-wrapper";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeader } from "@/components/sections/section-header";
import { ProjectsView } from "@/components/sections/projects-view";
import { projects } from "@/data/projects";

export function Projects() {
  return (
    <SectionWrapper id="projects" width="wide">
      <Reveal>
        <SectionHeader
          index="03"
          label="projects"
          title="Things I've built"
          description="Swipe through the hand and flip a card for the details, or switch to See all to view every project at once."
        />
      </Reveal>
      <div className="mt-10">
        <ProjectsView projects={projects} />
      </div>
    </SectionWrapper>
  );
}
