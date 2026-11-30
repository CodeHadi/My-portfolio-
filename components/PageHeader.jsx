import Reveal from "./Reveal";

export default function PageHeader({ eyebrow, title, highlight, text }) {
  return (
    <section className="relative overflow-hidden px-6 pb-12 pt-32 text-center md:pb-14 md:pt-36">
      <div className="absolute inset-0 grid-bg opacity-40" />
      <Reveal className="relative">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-cyan-400 md:text-sm">
          {eyebrow}
        </p>
        <h1 className="mb-4 text-4xl font-bold tracking-tight md:text-6xl">
          {title}{" "}
          <span className="bg-gradient-to-r from-cyan-400 to-violet-500 bg-clip-text text-transparent">
            {highlight}
          </span>
        </h1>
        {text && <p className="mx-auto max-w-2xl text-base leading-7 text-white/65 md:text-lg">{text}</p>}
      </Reveal>
    </section>
  );
}
