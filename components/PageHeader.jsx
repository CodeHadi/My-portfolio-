import Reveal from "./Reveal";

export default function PageHeader({ eyebrow, title, highlight, text }) {
  return (
    <section className="relative overflow-hidden px-6 pt-36 pb-12 text-center">
      <div className="absolute inset-0 grid-bg opacity-40" />
      <Reveal className="relative">
        <p className="text-cyan-400 font-semibold tracking-widest uppercase text-sm mb-3">
          {eyebrow}
        </p>
        <h1 className="text-4xl md:text-6xl font-bold mb-4">
          {title}{" "}
          <span className="bg-gradient-to-r from-cyan-400 to-violet-500 bg-clip-text text-transparent">
            {highlight}
          </span>
        </h1>
        {text && <p className="text-white/70 max-w-2xl mx-auto">{text}</p>}
      </Reveal>
    </section>
  );
}