import Link from "next/link";
import { ArrowIcon, WhatsAppIcon } from "./icons";
import { brandName, email, github, mailtoHref, whatsappHref } from "@/lib/site";

const nav = [
  ["Services", "/#services"],
  ["AI demo", "/#demo"],
  ["Work", "/#work"],
  ["Pricing", "/#pricing"],
  ["About", "/#about"],
  ["FAQ", "/#faq"],
] as const;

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
  const sizing = size === "lg" ? "min-h-13 px-6 text-base" : "min-h-11 px-4 text-sm";
  const colors =
    tone === "paper"
      ? "bg-paper text-ink hover:bg-paper-deep"
      : tone === "outline"
        ? "border border-rule bg-paper-deep/60 text-ink hover:border-cobalt hover:text-cobalt"
        : tone === "outline-dark"
          ? "border border-white/25 bg-transparent text-paper hover:border-paper hover:bg-white/10"
          : "bg-cobalt text-paper hover:bg-cobalt-deep";
  return (
    <a
      href={whatsappHref(text)}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2.5 rounded-[4px] font-medium transition-colors duration-150 ${sizing} ${colors}`}
    >
      <WhatsAppIcon />
      <span>{label}</span>
      <span className="sr-only"> (opens WhatsApp in a new tab)</span>
    </a>
  );
}

export function SiteHeader() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="sticky top-0 z-40 border-b border-rule bg-paper/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-[88rem] items-center justify-between gap-4 px-4 sm:px-8">
          <Link
            href="/"
            className="display inline-flex min-h-11 items-center text-[1.35rem] tracking-tight text-ink"
          >
            {brandName}
          </Link>
          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {nav.map(([label, href]) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="inline-flex min-h-11 items-center border-b-2 border-transparent px-3.5 text-sm font-medium text-ink-soft transition-colors hover:border-cobalt hover:text-ink"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-2.5">
            <div className="hidden sm:block">
              <WhatsAppButton tone="outline" />
            </div>
            <Link
              href="/inquire"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-[4px] bg-cobalt px-4 text-sm font-medium text-paper transition-colors hover:bg-cobalt-deep"
            >
              <span>Get a quote</span>
              <ArrowIcon />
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
      <div className="mx-auto flex max-w-[88rem] flex-col gap-4 px-4 py-10 text-sm text-ink-soft sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>{brandName}, Singapore. Run directly by Anselm Long.</p>
        <ul className="flex flex-wrap gap-x-6">
          <li>
            <Link href="/inquire" className="inline-flex min-h-11 items-center underline hover:text-ink">
              Start a project
            </Link>
          </li>
          <li>
            <a
              href={mailtoHref("A project for Advocata Studios")}
              className="inline-flex min-h-11 items-center underline hover:text-ink"
            >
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
