import Link from "next/link";
import Image from "next/image";
import { profile, socials } from "@/lib/data";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="relative z-10 mt-10 border-t border-white/10">
      <div className="mx-auto max-w-6xl px-6 py-12 flex flex-col items-center gap-8 md:flex-row md:justify-between">
        <Link href="/" className="flex items-center gap-3">
          <Image src="/logo.svg" alt="Abdul Hadi logo" width={36} height={36} className="h-9 w-9" />
          <span className="text-lg font-bold">{profile.name}</span>
        </Link>

        <ul className="flex flex-wrap justify-center gap-6 text-white/70">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="hover:text-cyan-400 transition-colors duration-500">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex gap-3">
          {socials.map(({ name, href, icon: Icon, color }) => (
            <a
              key={name}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={name}
              style={{
                "--brand": color,
                transition: "color 1s ease, background-color 1.5s ease, border-color 1.5s ease",
              }}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white/70 hover:text-white hover:bg-[var(--brand)] hover:border-[var(--brand)]"
            >
              <Icon />
            </a>
          ))}
        </div>
      </div>
      <p className="border-t border-white/10 py-5 text-center text-sm text-white/50">
        © {new Date().getFullYear()} {profile.name}. Built with Next.js and Framer Motion.
      </p>
    </footer>
  );
}