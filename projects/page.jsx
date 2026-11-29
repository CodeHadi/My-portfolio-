import PageHeader from "@/components/PageHeader";
import Projects from "@/components/Projects";

export const metadata = { title: "Projects | Abdul Hadi" };

export default function ProjectsPage() {
  return (
    <main>
      <PageHeader
        eyebrow="Portfolio"
        title="My"
        highlight="Projects"
        text="A selection of things I have designed and built."
      />
      <Projects showTitle={false} />
    </main>
  );
}