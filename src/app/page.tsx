import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { ArchitecturePillars } from "@/components/ArchitecturePillars";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";
import { Credentials } from "@/components/Credentials";
import { ContactFooter } from "@/components/ContactFooter";

export default function Home() {
  return (
    <div className="min-h-screen overflow-x-clip bg-[var(--bg-page)] text-[var(--text-main)]">
      <Navbar />
      <main>
        <Hero />
        <ArchitecturePillars />
        <Projects />
        <Skills />
        <Credentials />
      </main>
      <ContactFooter />
    </div>
  );
}
