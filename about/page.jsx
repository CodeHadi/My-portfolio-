import Link from "next/link";
import Avatar from "@/components/Avatar";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import { about, skills } from "@/lib/data";

export const metadata = { title: "About | Abdul Hadi" };

export default function AboutPage() {
  return (
    <main>
      <PageHeader
        eyebrow="About"
        title="About"
        highlight="Me"
        text="A student, a developer and a creator who loves building things people enjoy using."
      />

      <section className="mx-auto max-w-6xl px-6 md:px-12 pb-16 grid gap-12 lg:grid-cols-5 items-start">
        <Reveal className="lg:col-span-2">
          <Avatar size="h-64 w-64 md:h-80 md:w-80" />
          <div className="mt-10 space-y-3">
            {about.facts.map((f) => (
              <div key={f.label} className="rounded-xl border border-white/10 bg-white/5 p-4 hover:border-cyan-400/60 transition-colors duration-500">
                <p className="text-xs uppercase tracking-widest text-cyan-400 mb-1">{f.label}</p>
                <p className="font-semibold">{f.value}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <div className="lg:col-span-3">
          <Reveal>
            <h2 className="text-2xl md:text-3xl font-bold mb-5">
              My <span className="text-cyan-400">Story</span>
            </h2>
            {about.paragraphs.map((p) => (
              <p key={p} className="text-white/70 text-lg leading-relaxed mb-5">{p}</p>
            ))}
          </Reveal>

          <Reveal delay={0.1}>
            <h2 className="text-2xl md:text-3xl font-bold mt-10 mb-5">
              Skills &amp; <span className="text-cyan-400">Tools</span>
            </h2>
            <div className="flex flex-wrap gap-3">
              {skills.map((s) => (
                <span
                  key={s}
                  className="rounded-full border border-white/15 bg-white/5 px-5 py-2 text-white/80 hover:border-cyan-400 hover:text-cyan-400 transition-colors duration-500"
                >
                  {s}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.2} className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/projects"
              className="rounded-lg bg-gradient-to-r from-cyan-400 to-violet-500 px-7 py-3 font-semibold text-black hover:scale-105 transition-transform duration-300"
            >
              See My Work
            </Link>
            <Link
              href="/contact"
              className="rounded-lg border border-white/20 px-7 py-3 font-semibold hover:border-cyan-400 hover:text-cyan-400 transition-colors duration-500"
            >
              Contact Me
            </Link>
          </Reveal>
        </div>
      </section>
    </main>
  );
}