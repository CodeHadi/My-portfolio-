import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import Services from "@/components/Services";
import Reveal from "@/components/Reveal";

export const metadata = {
  title: "Services | Abdul Hadi",
  description: "Web development, video editing, and AI agent services by Abdul Hadi in Karachi, Pakistan.",
};

const steps = [
  { n: "01", title: "Discuss", text: "We talk through your idea, goals, and timeline." },
  { n: "02", title: "Plan", text: "I outline the approach, schedule, and project cost." },
  { n: "03", title: "Build", text: "I work on the project and share progress along the way." },
  { n: "04", title: "Launch", text: "We launch the finished work and discuss any follow-up support." },
];

export default function ServicesPage() {
  return (
    <main>
      <PageHeader
        eyebrow="Services"
        title="What I"
        highlight="Offer"
        text="From responsive websites to video editing and AI agents, each service is shaped around your goals."
      />

      <Services showTitle={false} />

      <section className="mx-auto max-w-6xl px-6 py-12 md:px-12 md:py-16">
        <Reveal>
          <h2 className="mb-12 text-center text-3xl font-bold tracking-tight md:text-4xl">
            A clear <span className="text-cyan-400">process</span>
          </h2>
        </Reveal>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.12}>
              <div className="h-full rounded-2xl border border-white/10 bg-white/[0.035] p-6">
                <p className="mb-3 text-3xl font-semibold tracking-tight text-cyan-300/60">{s.n}</p>
                <h3 className="mb-2 text-lg font-semibold">{s.title}</h3>
                <p className="text-sm leading-7 text-white/65">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12 text-center">
          <Link
            href="/contact"
            className="button-primary rounded-lg px-7 py-3 text-sm font-semibold transition-opacity hover:opacity-90"
          >
            Discuss a project
          </Link>
        </Reveal>
      </section>
    </main>
  );
}
