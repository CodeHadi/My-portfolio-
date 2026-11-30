import PageHeader from "@/components/PageHeader";
import Projects from "@/components/Projects";

export const metadata = {
  title: "Projects | Abdul Hadi",
  description: "Selected web and creative projects by Abdul Hadi.",
};

export default function ProjectsPage() {
  return (
    <main>
      <PageHeader
        eyebrow="Portfolio"
        title="My"
        highlight="Projects"
        text="Selected work across web development and digital media."
      />
      <Projects showTitle={false} />
    </main>
  );
}
