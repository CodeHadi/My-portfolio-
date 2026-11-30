import Link from "next/link";
import { FaEnvelope } from "react-icons/fa6";
import { profile, socials } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10 bg-[#09090d]">
      <div className="mx-auto flex max-w-6xl flex-col gap-7 px-6 py-8 sm:flex-row sm:items-center sm:justify-between md:px-12">
        <div className="text-center sm:text-left">
          <p className="text-xl font-semibold tracking-tight text-white">{profile.name}</p>
          <p className="mt-2 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/[0.06] px-3 py-1 text-xs text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
            Open for client work
          </p>
        </div>

        <div className="flex flex-col items-center gap-4 sm:flex-row">
          <nav aria-label="Social links" className="flex gap-3">
            {socials.map(({ name, href, icon: Icon, color }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={name}
                title={name}
                style={{ "--brand": color }}
                className="social-icon flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/60 transition-colors duration-300 hover:border-[var(--brand)] hover:bg-[var(--brand)] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
              >
                <Icon />
              </a>
            ))}
          </nav>
          <Link
            href="/contact"
            className="button-primary inline-flex rounded-lg px-5 py-2.5 text-sm font-semibold transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
          >
            Start a project
          </Link>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-6 py-4 text-xs text-white/45 sm:flex-row md:px-12">
          <p>Copyright {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
          <div className="flex flex-col items-center gap-2 sm:flex-row sm:gap-5">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 transition-colors hover:text-cyan-300"
            >
              <FaEnvelope aria-hidden="true" />
              {profile.email}
            </a>
            <p>Karachi, Pakistan</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
