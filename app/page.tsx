import Hero from "@/components/main/Hero";
import Press from "@/components/main/Press";
import About from "@/components/main/About";
import Havvok from "@/components/main/Havvok";
import Experience from "@/components/main/ Experience";
import Projects from "@/components/main/Projects";
import Skills from "@/components/main/Skills";
import Education from "@/components/main/Education";
import Contact from "@/components/main/contact";
import Footer from "@/components/main/Footer";

export default function Home() {
  return (
    <main className="h-full w-full">
      <div className="flex flex-col gap-6 md:gap-10">
        <Hero />
        <Press />
        <About />
        <Havvok />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Contact />
        <Footer />
      </div>
    </main>
  );
}