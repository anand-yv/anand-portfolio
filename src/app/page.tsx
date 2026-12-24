import { Intro } from "@/components/sections/intro-section";
import { Projects } from "@/components/sections/projects";
import { Experience } from "@/components/sections/experience";
import { Skills } from "@/components/sections/skills";
import { Contact } from "@/components/sections/contact";
import { Footer } from "@/components/layout/footer";

export default function Home() {
  return (
    // From `xl` the menu sits on the left and a sidebar on the right.
    <div className="xl:pl-44 xl:pr-[26rem] 2xl:pr-[36rem]">
      <div className="mx-auto w-full max-w-2xl px-5 sm:px-12">
        <Intro />
        <Projects />
        <Experience />
        <Skills />
        <Contact />
        <Footer />
      </div>
    </div>
  );
}
