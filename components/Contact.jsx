"use client";
import { FaEnvelope } from "react-icons/fa6";
import Reveal from "./Reveal";
import { profile, socials } from "@/lib/data";

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-20 px-6 md:px-12 py-24 mx-auto max-w-4xl">
      <Reveal>
        <div className="rounded-3xl border border-cyan-400/30 bg-gradient-to-br from-cyan-400/10 to-violet-600/10 px-6 py-16 text-center">
          <p className="text-cyan-400 font-semibold tracking-widest uppercase text-sm mb-3">
            Contact
          </p>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Let&apos;s work{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-violet-500 bg-clip-text text-transparent">
              together
            </span>
          </h2>
          <p className="text-white/70 max-w-xl mx-auto mb-8">
            Need a website, a video edit or an AI agent? Send me a message and I will reply as soon as I can.
          </p>

          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-3 rounded-lg bg-gradient-to-r from-cyan-400 to-violet-500 px-8 py-3 font-semibold text-black hover:scale-105 transition-transform duration-300"
          >
            <FaEnvelope /> {profile.email}
          </a>

          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {socials.map(({ name, href, icon: Icon, color }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={name}
                title={name}
                style={{
                  "--brand": color,
                  transition: "color 1s ease, background-color 1.5s ease, border-color 1.5s ease, transform 0.4s ease",
                }}
                className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 text-lg text-white/70 hover:-translate-y-1 hover:text-white hover:bg-[var(--brand)] hover:border-[var(--brand)]"
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}