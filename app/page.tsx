import Image from "next/image";
import Link from "next/link";
import { ContactSection } from "@/components/contact-section";
import { HeroStage } from "@/components/hero-stage";
import { ArrowIcon, OutIcon } from "@/components/icons";
import { IdeasDemo } from "@/components/ideas-demo";
import { PricingSection } from "@/components/pricing-section";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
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
    text: "We talk through what your business needs and where time is being lost. No spec required.",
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
      className="border-b border-rule bg-paper"
    >
      <div className="mx-auto max-w-[88rem] px-4 py-20 sm:px-8 sm:py-28">
        <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
          <h2 id="services-title" className="display text-[2.4rem] sm:text-[3.4rem] lg:col-span-6">
            Three ways we advocate for your brand.
          </h2>
          <p className="max-w-[48ch] text-ink-soft lg:col-span-6 lg:self-end">
            Built for Singapore small businesses (shops, clinics, tuition centres, F&amp;B,
            contractors) and local organisations. Start with a high-converting site, or automate
            the work eating your week.
          </p>
        </div>

        <div className="mt-12 grid border border-rule bg-sheet lg:grid-cols-3 lg:divide-x lg:divide-rule">
          {lanes.map((lane) => (
            <div
              key={lane.id}
              className="flex flex-col border-b border-rule p-7 sm:p-8 lg:border-b-0"
            >
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="display text-[1.75rem] leading-tight text-ink">{lane.name}</h3>
              </div>
              <p className="tnum mt-2 font-mono text-sm font-medium text-cobalt">{lane.price}</p>
              <p className="mt-4 text-sm leading-relaxed text-ink-soft">{lane.pitch}</p>

              <ul className="mt-6 flex flex-wrap gap-1.5">
                {lane.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-[3px] border border-rule bg-paper px-2.5 py-1 text-xs text-ink-soft"
                  >
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-8">
                <Link
                  href={`/inquire?package=${lane.id}`}
                  className="inline-flex min-h-11 w-full items-center justify-between rounded-[4px] border border-rule bg-paper px-4 text-sm font-medium text-ink transition-colors hover:border-cobalt hover:text-cobalt"
                >
                  <span>Get a quote</span>
                  <ArrowIcon />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Work() {
  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="border-b border-rule bg-paper"
    >
      <div className="mx-auto max-w-[88rem] px-4 py-20 sm:px-8 sm:py-28">
        <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
          <h2 id="work-title" className="display text-[2.4rem] sm:text-[3.4rem] lg:col-span-6">
            Live products, not mockups.
          </h2>
          <p className="max-w-[48ch] text-ink-soft lg:col-span-6 lg:self-end">
            Everything here is live and in use. Open any site and click around, or read how it was
            built.
          </p>
        </div>

        <ul className="mt-14 divide-y divide-rule border-y border-rule">
          {flagships.map((project, i) => (
            <li key={project.slug} className="py-12 sm:py-16">
              <article className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
                <div className={`lg:col-span-7 ${i % 2 ? "lg:order-2" : ""}`}>
                  <Link
                    href={`/work/${project.slug}`}
                    className="group block overflow-hidden border border-rule bg-sheet transition-colors hover:border-cobalt"
                  >
                    <div className="flex items-center justify-between border-b border-rule bg-paper-deep/70 px-4 py-2 font-mono text-xs text-ink-soft">
                      <span>{project.host}</span>
                      <span>{laneLabel[project.lane]}</span>
                    </div>
                    <div className="overflow-hidden bg-paper-deep">
                      <Image
                        src={project.image}
                        alt={project.alt}
                        width={1600}
                        height={1000}
                        loading={i === 0 ? "eager" : "lazy"}
                        sizes="(min-width: 1024px) 56vw, 100vw"
                        className="aspect-[16/10] h-auto w-full object-cover object-top transition-transform duration-500 ease-[var(--ease-out)] group-hover:scale-[1.015]"
                      />
                    </div>
                    <span className="sr-only">Read the {project.name} case study</span>
                  </Link>
                </div>
                <div className="lg:col-span-5">
                  <h3 className="display text-[2rem] sm:text-[2.5rem]">{project.name}</h3>
                  <p className="mt-4 max-w-[44ch] text-ink-soft">{project.summary}</p>
                  <div className="mt-7 flex flex-wrap items-center gap-4">
                    <Link
                      href={`/work/${project.slug}`}
                      className="inline-flex min-h-12 items-center gap-3 rounded-[4px] bg-ink px-5 text-sm font-medium text-paper transition-colors hover:bg-cobalt"
                    >
                      <span>Read the case study</span>
                      <ArrowIcon />
                    </Link>
                    <a
                      href={project.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center gap-1.5 font-mono text-xs text-ink-soft underline hover:text-cobalt"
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

        <div className="mt-16 grid gap-8 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <h3 className="display text-[1.9rem] sm:text-[2.25rem]">More live work</h3>
            <p className="mt-3 text-sm text-ink-soft">
              Tools, bots and experiments shipped and running today.
            </p>
          </div>
          <ul className="divide-y divide-rule border-y border-rule lg:col-span-8">
            {otherWork.map((project) => (
              <li key={project.slug}>
                <a
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group grid grid-cols-[5.5rem_1fr] items-center gap-5 py-4 transition-colors hover:bg-paper-deep/50 sm:grid-cols-[7.5rem_1fr_auto] sm:gap-6 sm:px-3"
                >
                  <Image
                    src={project.image}
                    alt=""
                    width={1600}
                    height={1000}
                    sizes="7.5rem"
                    className="aspect-[16/10] h-auto w-full border border-rule object-cover object-top"
                  />
                  <span>
                    <span className="flex flex-wrap items-baseline gap-x-3">
                      <span className="text-base font-semibold text-ink group-hover:text-cobalt">
                        {project.name}
                      </span>
                      <span className="font-mono text-xs text-ink-soft">{laneLabel[project.lane]}</span>
                    </span>
                    <span className="mt-1 block text-sm leading-relaxed text-ink-soft">
                      {project.summary}
                    </span>
                  </span>
                  <span className="col-start-2 inline-flex items-center gap-1.5 font-mono text-xs text-ink-soft underline group-hover:text-cobalt sm:col-start-auto">
                    {project.host}
                    <OutIcon />
                  </span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section id="process" aria-labelledby="process-title" className="border-b border-rule bg-paper-deep/55">
      <div className="mx-auto max-w-[88rem] px-4 py-20 sm:px-8 sm:py-28">
        <h2 id="process-title" className="display text-[2.4rem] sm:text-[3.4rem]">
          How a project goes live.
        </h2>
        <ol className="mt-12 grid border border-rule bg-sheet sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-rule">
          {steps.map((step, i) => (
            <li
              key={step.title}
              className="border-b border-rule p-6 sm:p-7 lg:border-b-0"
            >
              <span className="tnum font-mono text-xs font-medium text-cobalt">
                STEP {i + 1}
              </span>
              <h3 className="mt-4 text-lg font-semibold text-ink">{step.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-soft">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="border-b border-rule bg-paper">
      <div className="mx-auto grid max-w-[88rem] gap-10 px-4 py-20 sm:px-8 sm:py-28 lg:grid-cols-12 lg:gap-8">
        <h2 id="about-title" className="display text-[2.4rem] sm:text-[3.4rem] lg:col-span-5">
          One studio, zero handoffs.
        </h2>
        <div className="lg:col-span-7">
          <p className="display text-[1.6rem] leading-snug text-ink sm:text-[2rem]">
            {brandName} is run directly by Anselm Long. The person on your first call is the
            engineer who designs, builds and maintains your site.
          </p>
          <p className="mt-5 max-w-[60ch] text-ink-soft">
            With software engineering experience at Visa and Open Government Products (GovTech),
            every project is built with the same care, speed and reliability, without big-agency
            overhead.
          </p>
          <dl className="mt-8 grid border border-rule bg-sheet sm:grid-cols-2 sm:divide-x sm:divide-rule">
            <div className="border-b border-rule p-5 sm:border-b-0">
              <dt className="font-mono text-xs text-ink-soft">SOFTWARE ENGINEERING</dt>
              <dd className="mt-1.5 text-lg font-semibold text-ink">Visa</dd>
            </div>
            <div className="p-5">
              <dt className="font-mono text-xs text-ink-soft">SOFTWARE ENGINEERING</dt>
              <dd className="mt-1.5 text-lg font-semibold text-ink">
                Open Government Products (GovTech)
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="border-b border-rule bg-paper">
      <div className="mx-auto grid max-w-[88rem] gap-10 px-4 py-20 sm:px-8 sm:py-28 lg:grid-cols-12 lg:gap-8">
        <h2 id="faq-title" className="display text-[2.4rem] sm:text-[3.4rem] lg:col-span-5">
          Common questions.
        </h2>
        <div className="divide-y divide-rule border-y border-rule lg:col-span-7">
          {faqs.map((item) => (
            <details key={item.q} className="group">
              <summary className="flex min-h-15 cursor-pointer items-center justify-between gap-6 py-4 text-base font-medium text-ink hover:text-cobalt">
                <span>{item.q}</span>
                <span
                  aria-hidden="true"
                  className="relative size-4 shrink-0 before:absolute before:inset-x-0 before:top-1/2 before:h-px before:bg-current after:absolute after:inset-y-0 after:left-1/2 after:w-px after:bg-current after:transition-transform group-open:after:scale-y-0"
                />
              </summary>
              <p className="max-w-[60ch] pb-5 text-sm leading-relaxed text-ink-soft">{item.a}</p>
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
      <SiteHeader />
      <main id="main">
        <HeroStage />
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
