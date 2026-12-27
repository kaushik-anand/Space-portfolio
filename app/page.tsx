import Experience from "@/components/main/ Experience";
import Certificates from "@/components/main/Certificates";
import Encryption from "@/components/main/Encryption";
import Footer from "@/components/main/Footer";
import Hero from "@/components/main/Hero";
import Projects from "@/components/main/Projects";
import Skills from "@/components/main/Skills";
import Contact from "@/components/main/contact";

export default function Home() {
  return (
    <main className="h-full w-full">
      <div className="flex flex-col gap-10 md:gap-16">
        <Hero />
        <Skills />
        <Experience />
        <Certificates />
        <Projects />
        <Contact />
        <Encryption />
        <Footer />
      </div>
    </main>
  );
}