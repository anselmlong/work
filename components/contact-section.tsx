import Link from "next/link";
import { ArrowIcon, GitHubIcon, MailIcon } from "./icons";
import { WhatsAppButton } from "./site-chrome";
import { email, github, mailtoHref } from "@/lib/site";

export function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="on-dark bg-obsidian text-paper"
    >
      <div className="mx-auto grid max-w-[88rem] gap-10 px-4 py-20 sm:px-8 sm:py-28 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 id="contact-title" className="display text-[2.6rem] text-paper sm:text-[4rem]">
            Let&apos;s build something that works for your brand.
          </h2>
          <p className="mt-5 max-w-[50ch] text-paper/75">
            Whether you run a clinic, a tuition centre, an F&amp;B shop or a local team, share a
            sentence or two about what you need and I will reply personally with next steps.
          </p>
        </div>
        <div className="flex flex-col items-start gap-3 lg:col-span-5 lg:items-stretch lg:self-end">
          <Link
            href="/inquire"
            className="inline-flex min-h-13 items-center justify-between rounded-[4px] bg-cobalt px-6 text-base font-medium text-paper transition-colors hover:bg-cobalt-deep"
          >
            <span>Fill out a 60-second project brief</span>
            <ArrowIcon />
          </Link>
          <WhatsAppButton label="Message me on WhatsApp" size="lg" tone="paper" />
          <a
            href={mailtoHref("A project for Advocata Studios")}
            className="inline-flex min-h-13 items-center justify-center gap-2.5 rounded-[4px] border border-white/25 px-6 text-base text-paper transition-colors hover:border-paper hover:bg-white/10"
          >
            <MailIcon />
            {email}
          </a>
          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2.5 text-sm text-paper/70 underline hover:text-paper lg:justify-center"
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
