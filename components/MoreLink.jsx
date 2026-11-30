import Link from "next/link";

export default function MoreLink({ href, children }) {
  return (
    <div className="pb-8 text-center">
      <Link
        href={href}
        className="button-secondary inline-flex items-center rounded-lg px-5 py-2.5 text-sm font-medium"
      >
        {children}
      </Link>
    </div>
  );
}
