import Image from "next/image";
import Link from "next/link";
import { ContactSection } from "@/components/contact-section";
import { HeroStage } from "@/components/hero-stage";
import { ArrowIcon, OutIcon } from "@/components/icons";
import { IdeasDemo } from "@/components/ideas-demo";
import { PricingSection } from "@/components/pricing-section";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { SpotlightCard } from "@/components/spotlight-card";
import { flagships, otherWork } from "@/lib/projects";
import { brandName, lanes, type LaneId } from "@/lib/site";

const laneLabel: Record<LaneId, string> = {
  websites: "Website",
  software: "Bots & automations",
  ai: "AI chatbots & assistants",
};

const steps = [
  {
    title: "A short call",
    text: "We talk through what your business or church needs and where time is being lost. No spec required.",
  },
  {
    title: "A fixed quote",
    text: "You get a written scope and a clear price before anything is built. No surprise hours.",
  },
  {
    title: "Live previews early",
    text: "You click through real working links as it comes together instead of waiting for a big reveal.",
  },
  {
    title: "Cared for, always yours",
    text: "Hosting, backups and small updates are handled monthly, with clean handover whenever you need it.",
  },
];

const faqs = [
  {
    q: "Do I own the site?",
    a: "Yes. On one-off builds, you own everything from day one. On monthly plans, you can cancel anytime after 12 months and take the full code and handover, or buy out early anytime.",
  },
  { q: "What if you disappear?", a: "Everything is in your name plus a written handover doc." },
  { q: "What is not included?", a: "Copywriting, photos, domain purchase, email, branding, and ads." },
  {
    q: "What counts as small edits on the care plan?",
    a: "Up to 30 minutes a month of text, photo, price or schedule updates (does not roll over). Larger changes are quoted separately or billed at S$35/hr.",
  },
  {
    q: "Do contact forms handle personal data properly?",
    a: "Contact forms come with a privacy notice. Small and PDPA-friendly.",
  },
  {
    q: "How are bots and AI projects priced?",
    a: "After a short call I send a fixed quote. Bots and automations start from S$800 setup + S$79/mo, and AI chatbots start from S$1,200 setup + S$99/mo for hosting, monitoring and updates.",
  },
  {
    q: "What happens to what I type into the AI demo?",
    a: "It is sent to an AI model through OpenRouter to write the ideas. This site does not store or log it.",
  },
];

function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="mx-auto max-w-[84rem] px-4 py-24 sm:px-8 sm:py-32"
    >
      <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-6">
          <p className="text-sm font-medium uppercase tracking-[0.12em] text-cobalt">What we build</p>
          <h2 id="services-title" className="display mt-3 text-[2.5rem] sm:text-[3.5rem]">
            Three ways we advocate for your brand.
          </h2>
        </div>
        <p className="max-w-[48ch] text-ink-soft lg:col-span-6 lg:self-end">
          Built for Singapore small businesses (shops, clinics, tuition centres, F&amp;B,
          contractors) and churches or ministries. Start with a high-converting site, or automate
          the work eating your week.
        </p>
      </div>

      <div className="mt-14 grid gap-6 lg:grid-cols-3">
        {lanes.map((lane, index) => (
          <SpotlightCard
            key={lane.id}
            className="flex flex-col rounded-3xl border border-rule bg-sheet p-7 shadow-[0_12px_36px_-24px_rgba(15,17,23,0.18)] transition-transform duration-300 hover:-translate-y-1 sm:p-8"
          >
            <div className="relative z-10 flex flex-1 flex-col">
              <div className="flex items-center justify-between gap-3">
                <span className="tnum inline-flex size-9 items-center justify-center rounded-full bg-paper-deep text-sm font-semibold text-cobalt">
                  0{index + 1}
                </span>
                <span className="tnum text-base font-semibold text-cobalt">{lane.price}</span>
              </div>

              <h3 className="display mt-6 text-[2rem] leading-tight">{lane.name}</h3>
              <p className="mt-3 text-base leading-relaxed text-ink-soft">{lane.pitch}</p>

              <ul className="mt-6 flex flex-wrap gap-2">
                {lane.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-rule bg-paper px-3 py-1 text-sm text-ink-soft"
                  >
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-8">
                <Link
                  href={`/inquire?package=${lane.id}`}
                  className="inline-flex min-h-11 items-center gap-2 text-base font-medium text-ink transition-colors hover:text-cobalt"
                >
                  Get a quote
                  <ArrowIcon />
                </Link>
              </div>
            </div>
          </SpotlightCard>
        ))}
      </div>
    </section>
  );
}

function Work() {
  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="mx-auto max-w-[84rem] px-4 py-24 sm:px-8 sm:py-32"
    >
      <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-6">
          <p className="text-sm font-medium uppercase tracking-[0.12em] text-cobalt">Selected work</p>
          <h2 id="work-title" className="display mt-3 text-[2.5rem] sm:text-[3.5rem]">
            Live products, not mockups.
          </h2>
        </div>
        <p className="max-w-[48ch] text-ink-soft lg:col-span-6 lg:self-end">
          Everything here is live and in use. Open any site and click around, or read how it was
          built.
        </p>
      </div>

      <ul className="mt-16 space-y-20 sm:space-y-28">
        {flagships.map((project, i) => (
          <li key={project.slug}>
            <article className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
              <div className={`lg:col-span-7 ${i % 2 ? "lg:order-2" : ""}`}>
                <Link
                  href={`/work/${project.slug}`}
                  className="group block overflow-hidden rounded-2xl border border-rule bg-sheet shadow-[0_24px_56px_-28px_rgba(15,17,23,0.28)] transition-all duration-300 hover:-translate-y-1 hover:border-cobalt/40"
                >
                  <div className="flex items-center justify-between border-b border-rule bg-paper-deep/80 px-4 py-2.5">
                    <span className="flex items-center gap-1.5" aria-hidden="true">
                      <span className="size-2.5 rounded-full bg-ink/15" />
                      <span className="size-2.5 rounded-full bg-ink/15" />
                      <span className="size-2.5 rounded-full bg-ink/15" />
                    </span>
                    <span className="rounded-full bg-sheet px-3 py-0.5 text-xs font-medium text-ink-soft">
                      {project.host}
                    </span>
                    <span className="w-10" aria-hidden="true" />
                  </div>
                  <div className="overflow-hidden bg-paper-deep">
                    <Image
                      src={project.image}
                      alt={project.alt}
                      width={1600}
                      height={1000}
                      sizes="(min-width: 1024px) 56vw, 100vw"
                      className="aspect-[16/10] h-auto w-full object-cover object-top transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-[1.02]"
                    />
                  </div>
                  <span className="sr-only">Read the {project.name} case study</span>
                </Link>
              </div>
              <div className="lg:col-span-5">
                <span className="inline-flex rounded-full border border-rule bg-sheet px-3.5 py-1 text-sm font-medium text-cobalt">
                  {laneLabel[project.lane]}
                </span>
                <h3 className="display mt-4 text-[2.25rem] sm:text-[2.75rem]">{project.name}</h3>
                <p className="mt-4 max-w-[42ch] text-ink-soft">{project.summary}</p>
                <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
                  <Link
                    href={`/work/${project.slug}`}
                    className="inline-flex min-h-12 items-center gap-2 rounded-full bg-ink px-5 text-base font-medium text-white transition-colors hover:bg-cobalt"
                  >
                    Read the case study
                    <ArrowIcon />
                  </Link>
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-1.5 text-base text-ink-soft underline hover:text-ink"
                  >
                    {project.host}
                    <OutIcon />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </div>
              </div>
            </article>
          </li>
        ))}
      </ul>

      <div className="mt-24 grid gap-8 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <h3 className="display text-[2rem] sm:text-[2.4rem]">More live work</h3>
          <p className="mt-3 text-base text-ink-soft">
            Tools, bots and experiments shipped and running today.
          </p>
        </div>
        <ul className="divide-y divide-rule rounded-3xl border border-rule bg-sheet px-5 sm:px-7 lg:col-span-8">
          {otherWork.map((project) => (
            <li key={project.slug}>
              <a
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group grid grid-cols-[5.5rem_1fr] items-center gap-5 py-5 sm:grid-cols-[7.5rem_1fr_auto] sm:gap-6"
              >
                <Image
                  src={project.image}
                  alt=""
                  width={1600}
                  height={1000}
                  sizes="7.5rem"
                  className="aspect-[16/10] h-auto w-full rounded-lg object-cover object-top ring-1 ring-rule transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <span>
                  <span className="flex flex-wrap items-baseline gap-x-3">
                    <span className="text-[1.15rem] font-semibold group-hover:text-cobalt">
                      {project.name}
                    </span>
                    <span className="text-sm text-ink-soft">{laneLabel[project.lane]}</span>
                  </span>
                  <span className="mt-1 block text-base leading-relaxed text-ink-soft">
                    {project.summary}
                  </span>
                </span>
                <span className="col-start-2 inline-flex items-center gap-1.5 text-sm text-ink-soft underline group-hover:text-cobalt sm:col-start-auto">
                  {project.host}
                  <OutIcon />
                </span>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section id="process" aria-labelledby="process-title" className="border-y border-rule bg-paper-deep/70">
      <div className="mx-auto max-w-[84rem] px-4 py-24 sm:px-8 sm:py-32">
        <p className="text-sm font-medium uppercase tracking-[0.12em] text-cobalt">Process</p>
        <h2 id="process-title" className="display mt-3 text-[2.5rem] sm:text-[3.5rem]">
          How a project goes live.
        </h2>
        <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <li
              key={step.title}
              className="rounded-2xl border border-rule bg-sheet p-6 shadow-[0_10px_30px_-24px_rgba(15,17,23,0.2)]"
            >
              <span className="tnum inline-flex size-9 items-center justify-center rounded-full bg-cobalt/10 text-sm font-semibold text-cobalt">
                0{i + 1}
              </span>
              <h3 className="mt-5 text-[1.25rem] font-semibold">{step.title}</h3>
              <p className="mt-2.5 text-base leading-relaxed text-ink-soft">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="border-t border-rule">
      <div className="mx-auto grid max-w-[84rem] gap-10 px-4 py-24 sm:px-8 sm:py-32 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <p className="text-sm font-medium uppercase tracking-[0.12em] text-cobalt">Who you work with</p>
          <h2 id="about-title" className="display mt-3 text-[2.5rem] sm:text-[3.5rem]">
            One studio, zero handoffs.
          </h2>
        </div>
        <div className="lg:col-span-7">
          <p className="display text-[1.75rem] leading-snug sm:text-[2.15rem]">
            {brandName} is run directly by Anselm Long. The person on your first call is the
            engineer who designs, builds and maintains your site.
          </p>
          <p className="mt-6 max-w-[60ch] text-ink-soft">
            With software engineering experience at Visa and Open Government Products (GovTech),
            every project is built with the same care, speed and reliability, without big-agency
            overhead.
          </p>
          <dl className="mt-9 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-rule bg-sheet p-5">
              <dt className="text-sm text-ink-soft">Software engineering</dt>
              <dd className="mt-1 text-[1.25rem] font-semibold">Visa</dd>
            </div>
            <div className="rounded-2xl border border-rule bg-sheet p-5">
              <dt className="text-sm text-ink-soft">Software engineering</dt>
              <dd className="mt-1 text-[1.25rem] font-semibold">Open Government Products (GovTech)</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="border-t border-rule">
      <div className="mx-auto grid max-w-[84rem] gap-10 px-4 py-24 sm:px-8 sm:py-32 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <p className="text-sm font-medium uppercase tracking-[0.12em] text-cobalt">FAQ</p>
          <h2 id="faq-title" className="display mt-3 text-[2.5rem] sm:text-[3.5rem]">
            Common questions.
          </h2>
        </div>
        <div className="divide-y divide-rule rounded-3xl border border-rule bg-sheet px-6 sm:px-8 lg:col-span-7">
          {faqs.map((item) => (
            <details key={item.q} className="group">
              <summary className="flex min-h-16 cursor-pointer items-center justify-between gap-6 py-5 text-[1.12rem] font-medium hover:text-cobalt">
                <span>{item.q}</span>
                <span
                  aria-hidden="true"
                  className="relative size-4 shrink-0 before:absolute before:inset-x-0 before:top-1/2 before:h-px before:bg-current after:absolute after:inset-y-0 after:left-1/2 after:w-px after:bg-current after:transition-transform group-open:after:scale-y-0"
                />
              </summary>
              <p className="max-w-[60ch] pb-6 text-base leading-relaxed text-ink-soft">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <SiteHeader variant="dark" />
      <main id="main">
        <HeroStage flagships={flagships} />
        <Services />
        <IdeasDemo />
        <Work />
        <Process />
        <PricingSection />
        <About />
        <Faq />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  );
}
