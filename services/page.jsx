import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import Services from "@/components/Services";
import Reveal from "@/components/Reveal";

export const metadata = { title: "Services | Abdul Hadi" };

const steps = [
  { n: "01", title: "Discuss", text: "You tell me your idea, goals and deadline." },
  { n: "02", title: "Plan", text: "I share a clear plan, timeline and price." },
  { n: "03", title: "Build", text: "I design and develop it, with updates along the way." },
  { n: "04", title: "Launch", text: "We go live and I help with changes after launch." },
];

export default function ServicesPage() {
  return (
    <main>
      <PageHeader
        eyebrow="Services"
        title="What I"
        highlight="Offer"
        text="Websites, videos and AI agents, built to help your brand or business grow."
      />

      <Services showTitle={false} />

      <section className="mx-auto max-w-6xl px-6 md:px-12 py-16">
        <Reveal>
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            How I <span className="text-cyan-400">Work</span>
          </h2>
        </Reveal>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.12}>
              <div className="h-full rounded-xl border border-white/10 bg-white/5 p-6">
                <p className="text-5xl font-bold text-cyan-400/30 mb-3">{s.n}</p>
                <h3 className="text-xl font-semibold mb-2">{s.title}</h3>
                <p className="text-white/70">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12 text-center">
          <Link
            href="/contact"
            className="inline-block rounded-lg bg-gradient-to-r from-cyan-400 to-violet-500 px-8 py-3 font-semibold text-black hover:scale-105 transition-transform duration-300"
          >
            Start a Project
          </Link>
        </Reveal>
      </section>
    </main>
  );
}