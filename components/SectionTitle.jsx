import Reveal from "./Reveal";

export default function SectionTitle({ eyebrow, title, highlight }) {
  return (
    <Reveal className="mb-12 text-center md:mb-14">
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-cyan-400 md:text-sm">
        {eyebrow}
      </p>
      <h2 className="text-3xl font-bold tracking-tight md:text-5xl">
        {title}{" "}
        <span className="bg-gradient-to-r from-cyan-400 to-violet-500 bg-clip-text text-transparent">
          {highlight}
        </span>
      </h2>
    </Reveal>
  );
}
