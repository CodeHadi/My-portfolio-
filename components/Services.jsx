"use client";
import { motion } from "framer-motion";
import { FaCheck, FaCode, FaVideo, FaRobot } from "react-icons/fa6";
import SectionTitle from "./SectionTitle";

const services = [
  {
    icon: FaCode,
    title: "Web Development",
    text: "Responsive, well-designed websites built with Next.js for businesses and personal brands.",
    points: ["Company websites", "Portfolios and landing pages", "Deployment and domain setup"],
  },
  {
    icon: FaVideo,
    title: "Video Editing",
    text: "Clear, engaging edits for YouTube, short-form video, and promotional content.",
    points: ["YouTube videos", "Short-form reels", "Promos and ads"],
  },
  {
    icon: FaRobot,
    title: "AI Agents",
    text: "AI agents designed to help with repetitive tasks and everyday workflows.",
    points: ["Task automation", "Chat and support helpers", "Custom workflows"],
  },
];

export default function Services({ showTitle = true }) {
  return (
    <section id="services" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-20 md:px-12 md:py-24">
      {showTitle && <SectionTitle eyebrow="Services" title="What I" highlight="Do" />}

      <div className="grid gap-5 md:grid-cols-3">
        {services.map(({ icon: Icon, title, text, points }, i) => (
          <motion.div
            key={title}
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            whileHover={{ y: -5 }}
            transition={{ duration: 0.45, delay: i * 0.1 }}
            className="group rounded-2xl border border-white/10 bg-white/[0.035] p-6 transition-colors duration-300 hover:border-cyan-400/40 hover:bg-white/[0.06] md:p-7"
          >
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400/15 to-violet-500/15 text-xl text-cyan-300 transition-transform duration-300 group-hover:scale-105">
              <Icon aria-hidden="true" />
            </div>
            <h3 className="mb-3 text-xl font-semibold tracking-tight">{title}</h3>
            <p className="mb-6 min-h-[4.5rem] text-sm leading-7 text-white/65">{text}</p>
            <ul className="space-y-3 border-t border-white/10 pt-5 text-sm text-white/70">
              {points.map((point) => (
                <li key={point} className="flex items-center gap-3">
                  <FaCheck className="shrink-0 text-xs text-cyan-400" aria-hidden="true" />
                  {point}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
