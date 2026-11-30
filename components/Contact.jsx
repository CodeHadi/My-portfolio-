"use client";
import { FaEnvelope } from "react-icons/fa6";
import Reveal from "./Reveal";
import { profile, socials } from "@/lib/data";

export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-4xl scroll-mt-20 px-6 py-20 md:px-12 md:py-24">
      <Reveal>
        <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-cyan-400/[0.08] to-violet-600/[0.08] px-6 py-14 text-center md:px-12 md:py-16">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-cyan-300 md:text-sm">
            Contact
          </p>
          <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-5xl">
            Let&apos;s work{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-violet-500 bg-clip-text text-transparent">
              together
            </span>
          </h2>
          <p className="mx-auto mb-8 max-w-xl text-base leading-7 text-white/65">
            Have a website, video, or automation project in mind? Send me a message and I will reply as soon as I can.
          </p>

          <a
            href={`mailto:${profile.email}`}
            className="button-primary inline-flex max-w-full items-center gap-3 rounded-lg px-6 py-3 text-sm font-semibold transition-opacity duration-300 hover:opacity-90 sm:px-8 sm:text-base"
          >
            <FaEnvelope aria-hidden="true" /> <span className="break-all">{profile.email}</span>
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
                className="social-icon flex h-12 w-12 items-center justify-center rounded-full border border-white/20 text-lg text-white/70 hover:-translate-y-1 hover:text-white hover:bg-[var(--brand)] hover:border-[var(--brand)]"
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
