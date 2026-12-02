import Link from "next/link";

// Small "back" link shown under the header on gallery pages.
export default function BackLink({
  href = "/portfolios",
  label = "Back to Portfolios",
}: {
  href?: string;
  label?: string;
}) {
  return (
    <div className="px-4 pt-5 sm:px-6">
      <Link
        href={href}
        className="inline-flex items-center gap-2 py-2 text-[11px] font-medium uppercase tracking-[0.25em] text-red-500 transition-colors hover:text-red-400"
      >
        <span aria-hidden>←</span>
        {label}
      </Link>
    </div>
  );
}
