"use client";
import { skills } from "@/lib/data";

export default function Skills() {
  const list = [...skills, ...skills];

  return (
    <section className="relative py-10 border-y border-white/10 overflow-hidden">
      <div className="marquee flex w-max gap-4">
        {list.map((s, i) => (
          <span
            key={i}
            className="skill-text whitespace-nowrap rounded-full border border-white/15 bg-white/5 px-6 py-2 text-white/80 hover:border-cyan-400 hover:text-cyan-400 transition-colors duration-500"
          >
            {s}
          </span>
        ))}
      </div>
    </section>
  );
}
