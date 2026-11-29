"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { profile } from "@/lib/data";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-[#0b0b10]/85 backdrop-blur border-b border-white/10" : ""
      }`}
    >
      <nav className="mx-auto max-w-6xl flex items-center justify-between px-6 h-16">
        <Link href="/" onClick={() => setOpen(false)} className="group flex items-center gap-3">
          <Image
            src="/logo.svg"
            alt="Abdul Hadi logo"
            width={40}
            height={40}
            priority
            className="h-10 w-10 transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110"
          />
          <span className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-violet-500 bg-clip-text text-transparent">
            {profile.name}
          </span>
        </Link>

        <ul className="hidden md:flex items-center gap-8">
          {links.map((l) => {
            const active = pathname === l.href;
            return (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className={`group relative inline-block pb-1 transition-colors duration-500 hover:text-cyan-400 ${
                    active ? "text-cyan-400" : "text-white/80"
                  }`}
                >
                  {l.label}
                  <span
                    className={`absolute left-0 -bottom-0.5 h-0.5 w-full origin-left rounded-full bg-cyan-400 transition-transform duration-500 group-hover:scale-x-100 ${
                      active ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </Link>
              </li>
            );
          })}
        </ul>

        <Link
          href="/contact"
          className="hidden md:inline-block rounded-lg bg-gradient-to-r from-cyan-400 to-violet-500 px-5 py-2 font-semibold text-black hover:opacity-90 transition-opacity"
        >
          Hire Me
        </Link>

        <button
          className="md:hidden text-2xl w-10 h-10"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          {open ? "✕" : "☰"}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden px-6 bg-[#0b0b10] border-t border-white/10"
          >
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className={`block py-3 text-lg hover:text-cyan-400 ${
                    pathname === l.href ? "text-cyan-400" : "text-white/80"
                  }`}
                >
                  {l.label}
                </Link>
              </li>
            ))}
            <li className="py-4">
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="block text-center rounded-lg bg-gradient-to-r from-cyan-400 to-violet-500 py-3 font-semibold text-black"
              >
                Hire Me
              </Link>
            </li>
          </motion.ul>
        )}
      </AnimatePresence>
    </motion.header>
  );
}