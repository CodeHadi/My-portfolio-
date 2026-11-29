import Reveal from "./Reveal";

export default function SectionTitle({ eyebrow, title, highlight }) {
  return (
    <Reveal className="text-center mb-14">
      <p className="text-cyan-400 font-semibold tracking-widest uppercase text-sm mb-3">
        {eyebrow}
      </p>
      <h2 className="text-3xl md:text-5xl font-bold">
        {title}{" "}
        <span className="bg-gradient-to-r from-cyan-400 to-violet-500 bg-clip-text text-transparent">
          {highlight}
        </span>
      </h2>
    </Reveal>
  );
}