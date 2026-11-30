"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { FaBars, FaXmark } from "react-icons/fa6";
import { profile } from "@/lib/data";
import ThemeToggle from "./ThemeToggle";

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
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "border-b border-white/10 bg-[#0b0b10]/90 backdrop-blur-xl" : ""
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6" aria-label="Main navigation">
        <Link href="/" onClick={() => setOpen(false)} className="group flex items-center gap-3">
          <Image
            src="/logo.svg"
            alt=""
            width={40}
            height={40}
            priority
            className="h-10 w-10 transition-transform duration-300 group-hover:scale-105"
          />
          <span className="bg-gradient-to-r from-cyan-400 to-violet-500 bg-clip-text text-lg font-bold tracking-tight text-transparent">
            {profile.name}
          </span>
        </Link>

        <ul className="hidden items-center gap-7 md:flex">
          {links.map(({ href, label }) => {
            const active = pathname === href;
            return (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={`navbar-link group relative inline-block py-2 text-sm font-medium transition-colors ${
                    active ? "text-cyan-300" : "text-white/70 hover:text-cyan-300"
                  }`}
                >
                  {label}
                  <span className={`absolute inset-x-0 bottom-0 h-px origin-left bg-cyan-400 transition-transform ${active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`} />
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link
            href="/contact"
            className="button-primary hidden rounded-lg px-4 py-2 text-sm font-semibold transition-opacity hover:opacity-90 md:inline-flex"
          >
            Let&apos;s talk
          </Link>
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 text-lg text-white md:hidden"
            onClick={() => setOpen((value) => !value)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
          >
            {open ? <FaXmark aria-hidden="true" /> : <FaBars aria-hidden="true" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.ul
            id="mobile-navigation"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-white/10 bg-[#0b0b10] px-6 md:hidden"
          >
            {links.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  onClick={() => setOpen(false)}
                  aria-current={pathname === href ? "page" : undefined}
                  className={`navbar-link block border-b border-white/5 py-3 text-base ${pathname === href ? "text-cyan-300" : "text-white/75"}`}
                >
                  {label}
                </Link>
              </li>
            ))}
            <li className="py-4">
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="button-primary block rounded-lg py-3 font-semibold"
              >
                Let&apos;s talk
              </Link>
            </li>
          </motion.ul>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
