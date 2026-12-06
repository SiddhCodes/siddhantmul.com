import { Contact } from "@/components/Contact";
import { Dock } from "@/components/Dock";
import { FeaturedProject } from "@/components/FeaturedProject";
import { Footer } from "@/components/Footer";
import { Intro } from "@/components/Intro";
import { Milestones } from "@/components/Milestones";
import { ProjectList } from "@/components/ProjectList";
import { StackGrid } from "@/components/StackGrid";
import { TopBar } from "@/components/TopBar";
import { WritingList } from "@/components/WritingList";

export default function HomePage() {
  return (
    <>
      <div className="page-shell">
        <TopBar />
        <main id="main-content" className="sections-stack">
          <Intro />
          <FeaturedProject />
          <ProjectList />
          <Milestones />
          <StackGrid />
          <WritingList />
          <Contact />
        </main>
        <Footer />
      </div>
      <Dock />
    </>
  );
}
