"use client";
import Reveal from "./Reveal";
import SectionTitle from "./SectionTitle";
import { about } from "@/lib/data";

export default function About() {
  return (
    <section id="about" className="scroll-mt-20 px-6 md:px-12 py-24 mx-auto max-w-6xl">
      <SectionTitle eyebrow="About" title="Who" highlight="I Am" />

      <div className="grid gap-10 lg:grid-cols-2 items-center">
        <Reveal>
          {about.paragraphs.map((p) => (
            <p key={p} className="text-white/70 text-lg leading-relaxed mb-5">
              {p}
            </p>
          ))}
        </Reveal>

        <div className="space-y-4">
          {about.facts.map((f, i) => (
            <Reveal key={f.label} delay={i * 0.15}>
              <div className="rounded-xl border border-white/10 bg-white/5 p-5 hover:border-cyan-400/60 transition-colors duration-500">
                <p className="text-sm uppercase tracking-widest text-cyan-400 mb-1">{f.label}</p>
                <p className="text-lg font-semibold">{f.value}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}