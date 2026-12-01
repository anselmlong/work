"use client";

import Link from "next/link";
import { useState } from "react";
import { terms } from "@/lib/site";
import { ArrowIcon } from "./icons";

type BillingMode = "monthly" | "one-off";

type Tier = {
  id: string;
  name: string;
  tag?: string;
  price: string;
  subline: string;
  description: string;
  features: readonly string[];
  ctaLabel: string;
  ctaHref: string;
  highlighted?: boolean;
};

const monthlyTiers: readonly Tier[] = [
  {
    id: "starter-monthly",
    name: "Starter Website",
    price: "S$79/mo",
    subline: "S$190 setup · 12-month minimum",
    description: "A sharp one-page site built to turn Google and Carousell visitors into WhatsApp enquiries.",
    features: [
      "Custom mobile-first one-page design",
      "Enquiry form with instant WhatsApp or email alerts",
      "Hosting, SSL and automated backups included",
      "Up to 30 min/mo of small text and photo updates",
      "Cancel after 12 months with full code handover",
    ],
    ctaLabel: "Start Starter plan",
    ctaHref: "/inquire?package=monthly",
  },
  {
    id: "business-monthly",
    name: "Business Website",
    tag: "MOST POPULAR",
    price: "S$139/mo",
    subline: "S$290 setup · 12-month minimum",
    description: "Up to 5 pages for growing small businesses, clinics, tuition centres and local teams.",
    features: [
      "Up to 5 custom pages (services, about, booking, FAQ)",
      "Structured enquiry or booking flow",
      "Hosting, SSL, backups and performance care",
      "Up to 30 min/mo of small updates included",
      "Full handover after 12 months, or buy out anytime",
    ],
    ctaLabel: "Start Business plan",
    ctaHref: "/inquire?package=monthly-five-page",
    highlighted: true,
  },
  {
    id: "bots-ai-monthly",
    name: "Bots & AI Assistants",
    price: "From S$800",
    subline: "+ S$79/mo bots · + S$99/mo AI chatbots",
    description: "WhatsApp/Telegram bots and AI assistants trained on your docs, pricing or FAQs.",
    features: [
      "Bots & automations: from S$800 setup + S$79/mo",
      "AI chatbots & assistants: from S$1,200 setup + S$99/mo",
      "Hosted, monitored and kept up to date monthly",
      "Wired into WhatsApp, Telegram or your website",
      "Fixed quote after a short discovery call",
    ],
    ctaLabel: "Scope a bot or AI",
    ctaHref: "/inquire?package=ai",
  },
];

const oneOffTiers: readonly Tier[] = [
  {
    id: "starter-one-off",
    name: "One-page Website",
    price: "S$490",
    subline: "+ S$39/mo care plan",
    description: "Own your site outright from day one, with hosting, backups and small updates handled for you.",
    features: [
      "Custom mobile-first one-page website",
      "Enquiry form with PDPA privacy notice",
      "S$39/mo care: hosting, SSL, backups, 30 min edits/mo",
      "Domain, accounts and code in your name",
      "50% deposit, 50% before go-live",
    ],
    ctaLabel: "Quote a one-pager",
    ctaHref: "/inquire?package=one-pager",
  },
  {
    id: "business-one-off",
    name: "Up to 5-page Website",
    tag: "UPFRONT BUILD",
    price: "S$990",
    subline: "+ S$39/mo care plan",
    description: "Full multi-page presence for businesses and organisations that prefer a single upfront payment.",
    features: [
      "Up to 5 custom pages built for phone and desktop",
      "Structured enquiry or signup forms",
      "S$39/mo care: hosting, SSL, backups, 30 min edits/mo",
      "Full code and handover doc from day one",
      "50% deposit, 50% before go-live",
    ],
    ctaLabel: "Quote a 5-page site",
    ctaHref: "/inquire?package=five-page",
    highlighted: true,
  },
  {
    id: "bots-ai-one-off",
    name: "Bots & AI Assistants",
    price: "From S$800",
    subline: "+ monthly hosting & care",
    description: "Custom WhatsApp/Telegram bots, internal tools and AI assistants quoted at a fixed price.",
    features: [
      "Bots & automations: from S$800 setup + S$79/mo",
      "AI chatbots & assistants: from S$1,200 setup + S$99/mo",
      "Includes server hosting, monitoring and small updates",
      "Clear written scope before any work begins",
      "Fixed quote after a short call",
    ],
    ctaLabel: "Scope a bot or AI",
    ctaHref: "/inquire?package=software",
  },
];

const addons = [
  { name: "Extra page", price: "S$120" },
  { name: "Booking flow", price: "S$290" },
  { name: "Payments", price: "From S$350" },
  { name: "WhatsApp lead-alert bot", price: "S$180" },
  { name: "Extra edits outside plan", price: "S$35/hr" },
] as const;

export function PricingSection() {
  const [mode, setMode] = useState<BillingMode>("monthly");
  const tiers = mode === "monthly" ? monthlyTiers : oneOffTiers;

  return (
    <section
      id="pricing"
      aria-labelledby="pricing-title"
      className="border-b border-rule bg-paper"
    >
      <div className="mx-auto max-w-[88rem] px-4 py-20 sm:px-8 sm:py-28">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[42rem]">
            <h2 id="pricing-title" className="display text-[2.4rem] sm:text-[3.4rem]">
              Simple monthly plans, or pay once.
            </h2>
            <p className="mt-4 text-ink-soft">
              No surprise agency retainers. Every project gets a clear fixed quote after a short call.
            </p>
          </div>

          <div
            role="group"
            aria-label="Billing preference"
            className="inline-flex self-start rounded-[4px] border border-rule bg-paper-deep p-1"
          >
            <button
              type="button"
              onClick={() => setMode("monthly")}
              aria-pressed={mode === "monthly"}
              className={`min-h-11 rounded-[3px] px-5 text-sm font-medium transition-colors ${
                mode === "monthly"
                  ? "bg-ink text-paper"
                  : "text-ink-soft hover:text-ink"
              }`}
            >
              Monthly plans
            </button>
            <button
              type="button"
              onClick={() => setMode("one-off")}
              aria-pressed={mode === "one-off"}
              className={`min-h-11 rounded-[3px] px-5 text-sm font-medium transition-colors ${
                mode === "one-off"
                  ? "bg-ink text-paper"
                  : "text-ink-soft hover:text-ink"
              }`}
            >
              One-off builds
            </button>
          </div>
        </div>

        <div className="mt-12 grid border border-rule bg-sheet lg:grid-cols-3 lg:divide-x lg:divide-rule">
          {tiers.map((tier) => (
            <div
              key={tier.id}
              className={`flex flex-col border-b border-rule p-7 sm:p-8 lg:border-b-0 ${
                tier.highlighted ? "bg-paper-deep/55 ring-1 ring-inset ring-cobalt" : ""
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-lg font-semibold text-ink">{tier.name}</h3>
                {tier.tag && (
                  <span className="rounded-[3px] bg-cobalt px-2.5 py-1 font-mono text-[11px] font-medium tracking-wider text-paper">
                    {tier.tag}
                  </span>
                )}
              </div>

              <p className="tnum display mt-5 text-[2.5rem] leading-none text-ink sm:text-[2.9rem]">
                {tier.price}
              </p>
              <p className="mt-2 font-mono text-xs text-cobalt">{tier.subline}</p>
              <p className="mt-4 text-sm leading-relaxed text-ink-soft">{tier.description}</p>

              <ul className="mt-6 space-y-2.5 border-t border-rule pt-6 text-sm text-ink-soft">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5">
                    <span aria-hidden="true" className="font-mono text-xs text-cobalt">
                      +
                    </span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-8">
                <Link
                  href={tier.ctaHref}
                  className={`inline-flex min-h-12 w-full items-center justify-between rounded-[4px] px-4 text-sm font-medium transition-colors ${
                    tier.highlighted
                      ? "bg-cobalt text-paper hover:bg-cobalt-deep"
                      : "border border-ink bg-paper text-ink hover:bg-ink hover:text-paper"
                  }`}
                >
                  <span>{tier.ctaLabel}</span>
                  <ArrowIcon />
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="border-x border-b border-rule bg-paper-deep/40 px-6 py-6 sm:px-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <h3 className="text-sm font-semibold text-ink">Optional add-ons</h3>
            <ul className="tnum flex flex-wrap gap-x-6 gap-y-2 text-sm">
              {addons.map((addon) => (
                <li key={addon.name} className="inline-flex items-baseline gap-2">
                  <span className="text-ink-soft">{addon.name}</span>
                  <span className="font-mono text-xs font-medium text-ink">{addon.price}</span>
                </li>
              ))}
            </ul>
          </div>
          <p className="mt-5 border-t border-rule pt-4 text-xs leading-relaxed text-ink-soft">
            {terms} All prices are in SGD. GST is not included.
          </p>
        </div>
      </div>
    </section>
  );
}
