"use client";
import Image from "next/image";
import { FaArrowUpRightFromSquare, FaCode, FaYoutube } from "react-icons/fa6";
import Reveal from "./Reveal";
import SectionTitle from "./SectionTitle";
import { projects, socials } from "@/lib/data";

export default function Projects({ showTitle = true }) {
  const youtube = socials.find((social) => social.name === "YouTube");

  return (
    <section id="projects" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-20 md:px-12 md:py-24">
      {showTitle && <SectionTitle eyebrow="Portfolio" title="Featured" highlight="Projects" />}

      <div className="grid gap-5 md:grid-cols-2">
        {projects.map((project, index) => (
          <Reveal key={project.title} delay={index * 0.12}>
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group block h-full overflow-hidden rounded-2xl border border-white/10 bg-white/[0.035] transition-colors duration-300 hover:border-cyan-400/40"
            >
              <div className="relative h-56 overflow-hidden bg-[#11131a]">
                {project.image ? (
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                ) : (
                  <div className="project-placeholder absolute inset-0 flex items-center justify-center bg-gradient-to-br from-cyan-400/15 to-violet-600/20 px-6 text-center text-4xl font-semibold tracking-tight text-white/90 transition-transform duration-700 group-hover:scale-105">
                    {project.title}
                  </div>
                )}
              </div>
              <div className="p-6">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-[0.16em] text-cyan-300">
                    {project.category}
                  </span>
                  <FaArrowUpRightFromSquare className="text-sm text-white/45 transition-colors group-hover:text-cyan-300" aria-hidden="true" />
                </div>
                <h3 className="mb-2 text-xl font-semibold tracking-tight">{project.title}</h3>
                <p className="mb-5 text-sm leading-7 text-white/65">{project.text}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/65">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </a>
          </Reveal>
        ))}

        <Reveal delay={0.2}>
          <div className="flex h-full min-h-[300px] flex-col items-center justify-center rounded-2xl border border-dashed border-white/15 bg-white/[0.02] p-8 text-center">
            <FaCode className="mb-4 text-2xl text-cyan-400" aria-hidden="true" />
            <h3 className="mb-2 text-xl font-semibold">More projects coming soon</h3>
            <p className="max-w-sm text-sm leading-6 text-white/60">
              I am working on new projects. In the meantime, find more of my content on YouTube and X.
            </p>
          </div>
        </Reveal>
      </div>

      {youtube && (
        <Reveal className="mt-10 text-center">
          <a
            href={youtube.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 rounded-lg border border-white/15 px-6 py-3 text-sm font-semibold text-white/80 transition-colors hover:border-red-500/60 hover:bg-red-500/10 hover:text-white"
          >
            <FaYoutube className="text-lg text-red-400" aria-hidden="true" />
            Watch my videos on YouTube
          </a>
        </Reveal>
      )}
    </section>
  );
}
