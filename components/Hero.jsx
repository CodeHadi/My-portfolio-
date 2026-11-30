"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { FaArrowDown } from "react-icons/fa6";
import Typing from "./Typing";
import Avatar from "./Avatar";
import { profile } from "@/lib/data";

const fade = (delay) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay },
});

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[90vh] items-center justify-center overflow-hidden px-6 pb-16 pt-24 md:min-h-screen"
    >
      <div className="absolute inset-0 grid-bg opacity-60" />
      <motion.div
        animate={{ x: [0, 60, 0], y: [0, -40, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-20 -left-20 h-96 w-96 rounded-full bg-cyan-500/20 blur-3xl"
      />
      <motion.div
        animate={{ x: [0, -60, 0], y: [0, 50, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -bottom-20 -right-20 h-96 w-96 rounded-full bg-violet-600/20 blur-3xl"
      />

      <div className="relative z-10 text-center max-w-3xl">
        <motion.div {...fade(0.1)} className="mb-8">
          <Avatar />
        </motion.div>

        <motion.p
          {...fade(0.25)}
          className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-cyan-300 md:text-sm"
        >
          Hello, I&apos;m
        </motion.p>

        <motion.h1 {...fade(0.4)} className="mb-5 text-5xl font-bold tracking-tight md:text-7xl">
          {profile.name}
        </motion.h1>

        <motion.p {...fade(0.55)} className="mb-5 min-h-9 text-xl font-semibold md:text-2xl">
          <Typing words={profile.roles} />
        </motion.p>

        <motion.p {...fade(0.7)} className="mx-auto mb-9 max-w-xl text-base leading-7 text-white/65 md:text-lg">
          {profile.intro}
        </motion.p>

        <motion.div {...fade(0.85)} className="flex flex-wrap justify-center gap-4">
          <Link
            href="/projects"
            className="button-primary inline-flex rounded-lg px-7 py-3 font-semibold transition-transform duration-300 hover:scale-105"
          >
            View My Work
          </Link>
          <Link
            href="/contact"
            className="button-secondary rounded-lg px-7 py-3 font-semibold"
          >
            Contact Me
          </Link>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll down"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.8, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50 hover:text-cyan-400"
      >
        <FaArrowDown />
      </motion.a>
    </section>
  );
}
