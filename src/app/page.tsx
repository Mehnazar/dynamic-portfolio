import Hero from "@/components/public/Hero";
import Skills from "@/components/public/Skills";
import Projects from "@/components/public/Projects";
import Contact from "@/components/public/Contact";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <Skills />
      <Projects />
      <Contact />
    </main>
  );
}
