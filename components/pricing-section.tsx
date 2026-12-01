"use client";

import Link from "next/link";
import { useState } from "react";
import { terms } from "@/lib/site";
import { ArrowIcon } from "./icons";
import { SpotlightCard } from "./spotlight-card";

type BillingMode = "monthly" | "one-off";

type Tier = {
  id: string;
  name: string;
  badge?: string;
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
    subline: "S$190 setup, 12-month minimum",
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
    name: "Business & Parish Site",
    badge: "Most popular",
    price: "S$139/mo",
    subline: "S$290 setup, 12-month minimum",
    description: "Up to 5 pages for growing businesses, clinics, tuition centres and church ministries.",
    features: [
      "Up to 5 custom pages (services, about, booking, FAQ)",
      "Structured enquiry or event signup flow",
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
    subline: "+ S$79/mo (bots) or + S$99/mo (AI chatbots)",
    description: "WhatsApp/Telegram bots and AI assistants trained on your docs, pricing or weekly bulletins.",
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
    badge: "Best for established brands",
    price: "S$990",
    subline: "+ S$39/mo care plan",
    description: "Full multi-page presence for businesses and churches that prefer a single upfront payment.",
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
    description: "Custom WhatsApp/Telegram bots, ministry tools and AI assistants quoted at a fixed price.",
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
      className="mx-auto max-w-[84rem] px-4 py-24 sm:px-8 sm:py-32"
    >
      <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-[42rem]">
          <p className="text-sm font-medium uppercase tracking-[0.12em] text-cobalt">
            Transparent pricing
          </p>
          <h2 id="pricing-title" className="display mt-3 text-[2.5rem] sm:text-[3.5rem]">
            Simple monthly plans, or pay once.
          </h2>
          <p className="mt-4 text-ink-soft">
            No surprise agency retainers. Every project gets a clear fixed quote after a short call.
          </p>
        </div>

        <div
          role="group"
          aria-label="Billing preference"
          className="inline-flex self-start rounded-full border border-rule bg-paper-deep p-1.5"
        >
          <button
            type="button"
            onClick={() => setMode("monthly")}
            aria-pressed={mode === "monthly"}
            className={`min-h-11 rounded-full px-5 text-base font-medium transition-all ${
              mode === "monthly"
                ? "bg-ink text-white shadow-sm"
                : "text-ink-soft hover:text-ink"
            }`}
          >
            Monthly plans
          </button>
          <button
            type="button"
            onClick={() => setMode("one-off")}
            aria-pressed={mode === "one-off"}
            className={`min-h-11 rounded-full px-5 text-base font-medium transition-all ${
              mode === "one-off"
                ? "bg-ink text-white shadow-sm"
                : "text-ink-soft hover:text-ink"
            }`}
          >
            One-off builds
          </button>
        </div>
      </div>

      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {tiers.map((tier) => (
          <SpotlightCard
            key={tier.id}
            tone={tier.highlighted ? "dark" : "light"}
            className={`flex flex-col rounded-3xl border p-7 sm:p-8 transition-transform duration-300 hover:-translate-y-1 ${
              tier.highlighted
                ? "on-dark border-cobalt/40 bg-obsidian text-white shadow-[0_24px_60px_-24px_rgba(11,13,19,0.55)]"
                : "border-rule bg-sheet text-ink shadow-[0_12px_36px_-22px_rgba(15,17,23,0.18)]"
            }`}
          >
            <div className="relative z-10 flex flex-1 flex-col">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-xl font-semibold">{tier.name}</h3>
                {tier.badge && (
                  <span className="rounded-full bg-cobalt px-3 py-1 text-xs font-medium text-white">
                    {tier.badge}
                  </span>
                )}
              </div>

              <p className="tnum display mt-5 text-[2.6rem] leading-none sm:text-[3rem]">
                {tier.price}
              </p>
              <p
                className={`mt-2 text-sm font-medium ${
                  tier.highlighted ? "text-cobalt-wash" : "text-cobalt"
                }`}
              >
                {tier.subline}
              </p>
              <p
                className={`mt-4 text-base leading-relaxed ${
                  tier.highlighted ? "text-white/75" : "text-ink-soft"
                }`}
              >
                {tier.description}
              </p>

              <ul
                className={`mt-6 space-y-3 border-t pt-6 text-[0.98rem] ${
                  tier.highlighted
                    ? "border-white/12 text-white/85"
                    : "border-rule text-ink-soft"
                }`}
              >
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className={`mt-2 size-1.5 shrink-0 rounded-full ${
                        tier.highlighted ? "bg-[#7f9bff]" : "bg-cobalt"
                      }`}
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-8">
                <Link
                  href={tier.ctaHref}
                  className={`inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full px-5 text-base font-medium transition-colors ${
                    tier.highlighted
                      ? "bg-cobalt text-white hover:bg-[#3150ff]"
                      : "bg-ink text-white hover:bg-cobalt"
                  }`}
                >
                  {tier.ctaLabel}
                  <ArrowIcon />
                </Link>
              </div>
            </div>
          </SpotlightCard>
        ))}
      </div>

      <div className="mt-10 rounded-2xl border border-rule bg-sheet p-6 sm:p-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h3 className="text-lg font-semibold">Optional add-ons</h3>
            <p className="mt-1 text-base text-ink-soft">
              Add only what you need to any website plan.
            </p>
          </div>
          <ul className="tnum flex flex-wrap gap-2.5">
            {addons.map((addon) => (
              <li
                key={addon.name}
                className="inline-flex items-center gap-2 rounded-full border border-rule bg-paper px-4 py-2 text-sm"
              >
                <span className="text-ink-soft">{addon.name}</span>
                <span className="font-semibold text-ink">{addon.price}</span>
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-6 border-t border-rule pt-5 text-sm text-ink-soft">
          {terms} All prices are in SGD. GST is not included.
        </p>
      </div>
    </section>
  );
}
