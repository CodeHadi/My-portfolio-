"use client";
import Image from "next/image";
import { FaArrowUpRightFromSquare, FaYoutube } from "react-icons/fa6";
import Reveal from "./Reveal";
import SectionTitle from "./SectionTitle";
import { projects, socials } from "@/lib/data";

export default function Projects({ showTitle = true }) {
  const youtube = socials.find((s) => s.name === "YouTube");

  return (
    <section id="projects" className="scroll-mt-20 px-6 md:px-12 py-24 mx-auto max-w-6xl">
      {showTitle && <SectionTitle eyebrow="Portfolio" title="Featured" highlight="Projects" />}

      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.15}>
            <a
              href={p.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group block overflow-hidden rounded-2xl border border-white/10 bg-white/5 hover:border-cyan-400/60 transition-colors duration-500"
            >
              <div className="relative h-56 overflow-hidden">
                {p.image ? (
                  <Image
                    src={p.image}
                    alt={p.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-cyan-400/25 to-violet-600/25 text-5xl font-bold text-white/80 group-hover:scale-105 transition-transform duration-700">
                    {p.title}
                  </div>
                )}
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs uppercase tracking-widest text-cyan-400">
                    {p.category}
                  </span>
                  <FaArrowUpRightFromSquare className="text-white/50 group-hover:text-cyan-400 transition-colors duration-500" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{p.title}</h3>
                <p className="text-white/70 mb-4">{p.text}</p>
                <div className="flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-white/15 px-3 py-1 text-xs text-white/70"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </a>
          </Reveal>
        ))}

        <Reveal delay={0.3}>
          <div className="flex h-full min-h-[300px] flex-col items-center justify-center rounded-2xl border border-dashed border-white/20 p-6 text-center">
            <p className="text-3xl mb-3">🚀</p>
            <h3 className="text-xl font-semibold mb-2">More projects coming soon</h3>
            <p className="text-white/60">I am building new things. Follow along on YouTube and X.</p>
          </div>
        </Reveal>
      </div>

      {youtube && (
        <Reveal className="mt-10 text-center">
          <a
            href={youtube.href}
            target="_blank"
            rel="noopener noreferrer"
            style={{ "--brand": youtube.color, transition: "background-color 1s ease, border-color 1s ease" }}
            className="inline-flex items-center gap-3 rounded-lg border border-white/20 px-7 py-3 font-semibold hover:bg-[var(--brand)] hover:border-[var(--brand)]"
          >
            <FaYoutube className="text-xl" /> Watch my videos on YouTube
          </a>
        </Reveal>
      )}
    </section>
  );
}