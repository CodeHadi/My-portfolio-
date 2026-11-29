import Image from "next/image";

export default function Avatar({ size = "h-40 w-40 md:h-44 md:w-44" }) {
  return (
    <div className={`relative mx-auto ${size}`}>
      <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-cyan-400 via-violet-500 to-cyan-400 spin-slow blur-sm" />
      <div className="absolute inset-[3px] overflow-hidden rounded-full bg-[#0b0b10]">
        <Image
          src="/me.jpg"
          alt="Abdul Hadi"
          fill
          sizes="320px"
          priority
          className="object-cover"
        />
      </div>
    </div>
  );
}