import { Fragment, type ReactNode } from "react";
import Sidebar from "@/components/Sidebar";
import ScrollProgress from "@/components/ScrollProgress";
import Home from "@/components/Home";
import Projects from "@/components/Projects";
import Research from "@/components/Research";
import Notes from "@/components/Notes";
import Skills from "@/components/Skills";
import Education from "@/components/Education";
import Timeline from "@/components/Timeline";
import Certifications from "@/components/Certifications";
import Languages from "@/components/Languages";
import Contact from "@/components/Contact";
import { navSections, type SectionId } from "@/lib/data";

/** Which component renders each section. Order and visibility come from `navSections`. */
const sectionComponents: Record<SectionId, () => ReactNode> = {
  home: () => <Home />,
  experience: () => <Timeline id="experience" />,
  projects: () => <Projects />,
  skills: () => <Skills />,
  education: () => <Education />,
  certifications: () => <Certifications />,
  activities: () => <Timeline id="activities" />,
  research: () => <Research />,
  notes: () => <Notes />,
  languages: () => <Languages />,
  contact: () => <Contact />,
};

export default function Page() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <ScrollProgress />
      <Sidebar />
      <main className="main-content" id="main" tabIndex={-1}>
        {navSections.map(({ id }) => (
          <Fragment key={id}>{sectionComponents[id]()}</Fragment>
        ))}
      </main>
    </>
  );
}
