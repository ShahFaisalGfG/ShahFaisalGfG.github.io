import Header from "@/components/Header";
import Hero from "@/components/Hero";
import WorkProjects from "@/components/WorkProjects";
import OpenSource from "@/components/OpenSource";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <WorkProjects />
        <OpenSource />
        <Experience />
        <Skills />
        <Contact />
      </main>
    </>
  );
}
