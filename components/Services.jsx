"use client";
import { motion } from "framer-motion";
import { FaCode, FaVideo, FaRobot } from "react-icons/fa6";
import SectionTitle from "./SectionTitle";

const services = [
  {
    icon: FaCode,
    title: "Web Development",
    text: "Fast, responsive and animated websites built with Next.js for businesses and personal brands.",
    points: ["Company websites", "Portfolios and landing pages", "Deployment and domain setup"],
  },
  {
    icon: FaVideo,
    title: "Video Editing",
    text: "Clean, engaging edits for YouTube, reels and promos that keep viewers watching.",
    points: ["YouTube videos", "Short-form reels", "Promos and ads"],
  },
  {
    icon: FaRobot,
    title: "AI Agents",
    text: "Custom AI agents that handle repetitive tasks so your team can focus on real work.",
    points: ["Task automation", "Chat and support helpers", "Custom workflows"],
  },
];

export default function Services({ showTitle = true }) {
  return (
    <section id="services" className="scroll-mt-20 px-6 md:px-12 py-24 mx-auto max-w-6xl">
      {showTitle && <SectionTitle eyebrow="Services" title="What I" highlight="Do" />}

      <div className="grid gap-6 md:grid-cols-3">
        {services.map(({ icon: Icon, title, text, points }, i) => (
          <motion.div
            key={title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            whileHover={{ y: -10 }}
            transition={{ duration: 0.6, delay: i * 0.15 }}
            className="group rounded-2xl border border-white/10 bg-white/5 p-7 hover:border-cyan-400/60 hover:bg-white/[0.08] transition-colors duration-500"
          >
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400/20 to-violet-500/20 text-2xl text-cyan-400 group-hover:scale-110 transition-transform duration-500">
              <Icon />
            </div>
            <h3 className="text-xl font-semibold mb-3">{title}</h3>
            <p className="text-white/70 mb-5">{text}</p>
            <ul className="space-y-2 text-sm text-white/60">
              {points.map((p) => (
                <li key={p} className="flex items-center gap-2">
                  <span className="text-cyan-400">✓</span> {p}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}