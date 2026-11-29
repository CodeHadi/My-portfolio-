import Link from "next/link";

export default function MoreLink({ href, children }) {
  return (
    <div className="text-center pb-10">
      <Link
        href={href}
        className="inline-block rounded-lg border border-cyan-400 px-6 py-3 text-cyan-400 hover:bg-cyan-400 hover:text-black transition-colors duration-500"
      >
        {children}
      </Link>
    </div>
  );
}