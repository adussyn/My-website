import Image from "next/image";
import Link from "next/link";
import { socials, type Social } from "./socials";

const navItems = [
  { label: "Portfolios", href: "/portfolios" },
  { label: "Motion", href: "#" },
  { label: "Education", href: "#" },
  { label: "About", href: "#" },
  { label: "Contact", href: "#" },
];

function SocialIcon({ label, href, path }: Social) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="text-white/70 transition-colors hover:text-white"
    >
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d={path} />
      </svg>
    </a>
  );
}

export default function Header({
  active,
  variant = "solid",
}: {
  active?: string;
  variant?: "solid" | "overlay";
}) {
  return (
    <header
      className={
        variant === "overlay"
          ? "absolute inset-x-0 top-0 z-20 flex items-center justify-center px-4 py-5"
          : "relative z-20 flex items-center justify-center border-b border-white/10 bg-black px-4 py-5 sm:min-h-[112px]"
      }
    >
      {variant === "solid" && (
        <Link href="/" aria-label="Home" className="absolute left-5 top-1/2 -translate-y-1/2">
          <Image
            src="/yassyn-logo.png"
            alt="Yassyn Nizeyimana"
            width={200}
            height={200}
            className="h-16 w-auto sm:h-20"
          />
        </Link>
      )}
      <nav aria-label="Main">
        <ul className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 sm:gap-x-8">
          {navItems.map((item) => (
            <li key={item.label}>
              <Link
                href={item.href}
                className={`text-[10px] font-medium uppercase tracking-[0.16em] transition-colors hover:text-white/60 sm:text-[13px] sm:tracking-[0.22em] ${
                  active === item.label ? "text-red-500" : "text-white"
                }`}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <div className="absolute right-5 top-5 hidden items-center gap-4 lg:flex">
        {socials.map((s) => (
          <SocialIcon key={s.label} {...s} />
        ))}
      </div>
    </header>
  );
}
