"use client";
import Reveal from "./Reveal";
import SectionTitle from "./SectionTitle";
import { about } from "@/lib/data";

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-20 md:px-12 md:py-24">
      <SectionTitle eyebrow="About" title="Who" highlight="I Am" />

      <div className="grid gap-10 lg:grid-cols-2 items-center">
        <Reveal>
          {about.paragraphs.map((p) => (
            <p key={p} className="mb-5 text-base leading-8 text-white/65 md:text-lg">
              {p}
            </p>
          ))}
        </Reveal>

        <div className="space-y-4">
          {about.facts.map((f, i) => (
            <Reveal key={f.label} delay={i * 0.15}>
              <div className="rounded-xl border border-white/10 bg-white/[0.035] p-5 transition-colors duration-300 hover:border-cyan-400/40">
                <p className="mb-1 text-xs font-semibold uppercase tracking-[0.16em] text-cyan-300">{f.label}</p>
                <p className="text-base font-medium leading-7 text-white/85 md:text-lg">{f.value}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
