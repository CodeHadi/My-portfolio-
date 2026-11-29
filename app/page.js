import Hero from "@/components/Hero";
import Skills from "@/components/Skills";
import About from "@/components/About";
import Services from "@/components/Services";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import MoreLink from "@/components/MoreLink";

export default function Home() {
  return (
    <main>
      <Hero />
      <Skills />
      <About />
      <MoreLink href="/about">More About Me</MoreLink>
      <Services />
      <MoreLink href="/services">All Services</MoreLink>
      <Projects />
      <MoreLink href="/projects">All Projects</MoreLink>
      <Contact />
    </main>
  );
}