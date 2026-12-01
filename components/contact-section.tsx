import Link from "next/link";
import { ArrowIcon, GitHubIcon, MailIcon } from "./icons";
import { WhatsAppButton } from "./site-chrome";
import { email, github, mailtoHref } from "@/lib/site";

export function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="on-dark relative overflow-hidden bg-obsidian text-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-0 size-[34rem] rounded-full bg-cobalt/25 blur-3xl"
      />
      <div className="relative z-10 mx-auto grid max-w-[84rem] gap-12 px-4 py-24 sm:px-8 sm:py-32 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="text-sm font-medium uppercase tracking-[0.12em] text-cobalt-wash">
            Ready when you are
          </p>
          <h2 id="contact-title" className="display mt-4 text-[2.75rem] sm:text-[4.25rem]">
            Let&apos;s build something that works for your brand.
          </h2>
          <p className="mt-6 max-w-[52ch] text-white/75">
            Whether you run a small business, a clinic, a tuition centre or a church ministry,
            share a sentence or two about what you need and I will reply personally with next steps.
          </p>
        </div>
        <div className="flex flex-col items-start gap-4 lg:col-span-5 lg:items-stretch lg:self-end">
          <Link
            href="/inquire"
            className="inline-flex min-h-14 items-center justify-center gap-2.5 rounded-full bg-cobalt px-7 text-lg font-medium text-white shadow-[0_12px_36px_-10px_rgba(37,65,232,0.85)] transition-all hover:-translate-y-0.5 hover:bg-[#3150ff]"
          >
            Fill out a 60-second project brief
            <ArrowIcon />
          </Link>
          <WhatsAppButton label="Message me on WhatsApp" size="lg" tone="paper" />
          <a
            href={mailtoHref("A project for Advocata Studios")}
            className="inline-flex min-h-14 items-center justify-center gap-2.5 rounded-full border border-white/25 px-7 text-lg text-white transition-colors hover:border-white hover:bg-white/10"
          >
            <MailIcon />
            {email}
          </a>
          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2.5 text-white/70 underline hover:text-white lg:justify-center"
          >
            <GitHubIcon />
            github.com/anselmlong
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </div>
    </section>
  );
}
