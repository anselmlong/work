import Link from "next/link";
import { WhatsAppIcon } from "./icons";
import { brandName, email, github, mailtoHref, whatsappHref } from "@/lib/site";

const nav = [
  ["Services", "/#services"],
  ["AI demo", "/#demo"],
  ["Work", "/#work"],
  ["Pricing", "/#pricing"],
  ["About", "/#about"],
  ["FAQ", "/#faq"],
] as const;

function BrandMark() {
  return (
    <span
      aria-hidden="true"
      className="inline-flex size-8 items-center justify-center rounded-lg bg-cobalt text-white shadow-[0_6px_18px_-6px_rgba(37,65,232,0.85)]"
    >
      <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.2">
        <path d="M12 3.5 4.5 20.5h3.2l1.7-4h5.2l1.7 4h3.2L12 3.5Z" strokeLinejoin="round" />
        <path d="M10.4 13.5h3.2" strokeLinecap="round" />
      </svg>
    </span>
  );
}

export function WhatsAppButton({
  label = "WhatsApp",
  text,
  size = "md",
  tone = "cobalt",
}: {
  label?: string;
  text?: string;
  size?: "md" | "lg";
  tone?: "cobalt" | "paper" | "outline" | "outline-dark";
}) {
  const sizing = size === "lg" ? "min-h-14 px-7 text-lg" : "min-h-11 px-4 text-base";
  const colors =
    tone === "paper"
      ? "bg-white text-obsidian hover:bg-paper"
      : tone === "outline"
        ? "border border-ink/20 bg-sheet text-ink hover:border-cobalt hover:text-cobalt"
        : tone === "outline-dark"
          ? "border border-white/25 bg-white/[0.06] text-white backdrop-blur-sm hover:border-white/60 hover:bg-white/[0.12]"
          : "bg-cobalt text-white hover:bg-cobalt-deep";
  return (
    <a
      href={whatsappHref(text)}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2.5 rounded-full font-medium transition-colors duration-200 ${sizing} ${colors}`}
    >
      <WhatsAppIcon />
      {label}
      <span className="sr-only"> (opens WhatsApp in a new tab)</span>
    </a>
  );
}

export function SiteHeader({ variant = "light" }: { variant?: "light" | "dark" }) {
  const dark = variant === "dark";
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header
        className={`sticky top-0 z-40 border-b backdrop-blur-md ${
          dark
            ? "on-dark border-white/10 bg-obsidian/90 text-white"
            : "border-rule/80 bg-paper/95 text-ink supports-[backdrop-filter]:bg-paper/85"
        }`}
      >
        <div className="mx-auto flex h-[4.5rem] max-w-[84rem] items-center justify-between gap-4 px-4 sm:px-8">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center gap-2.5 text-[1.25rem] font-semibold tracking-tight"
          >
            <BrandMark />
            <span>{brandName}</span>
          </Link>
          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {nav.map(([label, href]) => (
                <li key={href}>
                  <Link
                    href={href}
                    className={`inline-flex min-h-11 items-center rounded-full px-3.5 text-[0.96rem] transition-colors ${
                      dark
                        ? "text-white/75 hover:bg-white/10 hover:text-white"
                        : "text-ink-soft hover:bg-paper-deep hover:text-ink"
                    }`}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-2.5">
            <div className="hidden sm:block">
              <WhatsAppButton tone={dark ? "outline-dark" : "outline"} />
            </div>
            <Link
              href="/inquire"
              className="inline-flex min-h-11 items-center justify-center rounded-full bg-cobalt px-4 text-base font-medium text-white transition-colors duration-200 hover:bg-[#3150ff] sm:px-5"
            >
              Get a quote
            </Link>
          </div>
        </div>
      </header>
    </>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-rule bg-paper">
      <div className="mx-auto flex max-w-[84rem] flex-col gap-4 px-4 py-10 text-base text-ink-soft sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div className="flex items-center gap-2.5">
          <BrandMark />
          <p>{brandName}, Singapore. Run directly by Anselm Long.</p>
        </div>
        <ul className="flex flex-wrap gap-x-5">
          <li>
            <Link href="/inquire" className="inline-flex min-h-11 items-center underline hover:text-ink">
              Start a project
            </Link>
          </li>
          <li>
            <a href={mailtoHref("A project for Advocata Studios")} className="inline-flex min-h-11 items-center underline hover:text-ink">
              {email}
            </a>
          </li>
          <li>
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center underline hover:text-ink"
            >
              GitHub
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
