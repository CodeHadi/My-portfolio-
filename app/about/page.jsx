import Link from "next/link";
import Image from "next/image";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import { about, skills } from "@/lib/data";

export const metadata = {
  title: "About | Abdul Hadi",
  description: "Learn about Abdul Hadi, a Mass Communication student, web developer, video editor, and AI agent builder in Karachi.",
};

export default function AboutPage() {
  return (
    <main>
      <PageHeader
        eyebrow="About"
        title="About"
        highlight="Me"
        text="I am Abdul Hadi, a Mass Communication student who builds websites, edits videos, and explores practical AI tools."
      />

      <section className="mx-auto max-w-6xl px-6 md:px-12 pb-24">
        <div className="grid items-center gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal className="mx-auto w-full max-w-md lg:max-w-none">
            <div className="relative aspect-square overflow-hidden rounded-3xl border border-white/10 bg-[#292929] shadow-2xl shadow-cyan-950/20">
              <Image
                src="/me.jpg"
                alt="Abdul Hadi"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                priority
                className="object-contain"
              />
              <div className="portrait-caption absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent px-6 pb-6 pt-16">
                <p className="font-semibold text-white">Abdul Hadi</p>
                <p className="mt-1 text-sm text-white/70">Developer, video editor, and AI agent builder</p>
              </div>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">A little about me</p>
              <h2 className="mb-6 text-3xl font-bold leading-tight md:text-4xl">
                Clear stories, thoughtful design, and <span className="text-cyan-400">useful technology.</span>
              </h2>
              {about.paragraphs.map((p) => (
                <p key={p} className="mb-4 text-base leading-8 text-white/70 md:text-lg">{p}</p>
              ))}
            </Reveal>

            <Reveal delay={0.1} className="mt-8">
              <h3 className="mb-4 text-lg font-semibold">At a glance</h3>
              <div className="grid gap-3 sm:grid-cols-3">
                {about.facts.map((f) => (
                  <div key={f.label} className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                    <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-cyan-400">{f.label}</p>
                    <p className="text-sm leading-6 text-white/80">{f.value}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>

        <Reveal delay={0.15} className="mt-16 border-t border-white/10 pt-10">
          <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">My toolkit</p>
              <h2 className="text-2xl font-bold md:text-3xl">Skills &amp; <span className="text-cyan-400">tools</span></h2>
            </div>
            <p className="max-w-lg text-sm leading-6 text-white/60">A mix of web, creative, and automation skills I use in my work.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            {skills.map((s) => (
              <span key={s} className="skill-text rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-white/75 transition-colors hover:border-cyan-400/60 hover:text-cyan-300">
                {s}
              </span>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.2} className="mt-10 flex flex-wrap gap-4">
          <Link
            href="/projects"
            className="button-primary inline-flex rounded-lg px-7 py-3 font-semibold transition-transform duration-300 hover:scale-105"
          >
            See My Work
          </Link>
          <Link
            href="/contact"
            className="button-secondary rounded-lg px-7 py-3 font-semibold"
          >
            Contact Me
          </Link>
        </Reveal>
      </section>
    </main>
  );
}
