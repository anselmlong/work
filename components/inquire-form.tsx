"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { type FormEvent, useMemo, useState } from "react";
import {
  ADDON_OPTIONS,
  AUDIENCE_OPTIONS,
  SERVICE_OPTIONS,
  TIMELINE_OPTIONS,
  formatSGD,
  getAddonOption,
  getServiceOption,
  isWebsiteService,
  normalizePackageParam,
  sanitizeSource,
  type AddonId,
  type AudienceType,
  type ServiceOptionId,
  type TimelineId,
} from "@/lib/inquire-schema";
import { whatsappHref } from "@/lib/site";

const inputBase =
  "w-full min-h-12 rounded-xl border border-rule bg-paper/50 px-4 py-3 text-base text-ink placeholder:text-ink-soft/65 transition-colors focus:border-cobalt focus:bg-sheet focus:outline-none";

export function InquireForm() {
  const searchParams = useSearchParams();
  const source = sanitizeSource(searchParams.get("source"));
  const initialService = normalizePackageParam(searchParams.get("package"));
  const initialContext = (searchParams.get("context") ?? "").slice(0, 2000);

  const [name, setName] = useState("");
  const [organization, setOrganization] = useState("");
  const [audience, setAudience] = useState<AudienceType>("small-business");
  const [service, setService] = useState<ServiceOptionId>(initialService);
  const [addons, setAddons] = useState<AddonId[]>([]);
  const [notes, setNotes] = useState(initialContext);
  const [timeline, setTimeline] = useState<TimelineId>("within-month");
  const [whatsapp, setWhatsapp] = useState("");
  const [email, setEmail] = useState("");
  const [honeypot, setHoneypot] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState<{
    fallbackNotice?: string;
    quoteUrl?: string;
  } | null>(null);

  const showAddons = isWebsiteService(service);
  const selectedServiceOption = getServiceOption(service);

  const estimatedTotal = useMemo(() => {
    const base = selectedServiceOption.defaultPrice;
    const addonsSum = showAddons
      ? addons.reduce((sum, id) => sum + (getAddonOption(id)?.price ?? 0), 0)
      : 0;
    return base + addonsSum;
  }, [selectedServiceOption.defaultPrice, showAddons, addons]);

  function toggleAddon(id: AddonId) {
    setAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  function validateClient(): Record<string, string> {
    const errors: Record<string, string> = {};
    if (!name.trim()) {
      errors.name = "Please enter your name.";
    }
    const trimmedNotes = notes.trim();
    if (trimmedNotes.length < 10) {
      errors.notes = "Please share a little more detail (at least 10 characters).";
    } else if (trimmedNotes.length > 2000) {
      errors.notes = "Please keep your notes under 2,000 characters.";
    }
    if (!whatsapp.trim() && !email.trim()) {
      errors.contact = "Please leave either a WhatsApp number or an email address.";
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errors.email = "Please enter a valid email address.";
    }
    return errors;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitError(null);

    const clientErrors = validateClient();
    if (Object.keys(clientErrors).length > 0) {
      setFieldErrors(clientErrors);
      setSubmitError(Object.values(clientErrors)[0] ?? "Please check the form fields.");
      return;
    }

    setFieldErrors({});
    setSubmitting(true);

    try {
      const response = await fetch("/api/inquire", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          organization: organization.trim(),
          audience,
          service,
          addons: showAddons ? addons : [],
          notes: notes.trim(),
          timeline,
          whatsapp: whatsapp.trim(),
          email: email.trim(),
          source,
          website_url: honeypot,
        }),
      });

      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
        fieldErrors?: Record<string, string>;
        fallback?: boolean;
        message?: string;
        quoteUrl?: string;
      } | null;

      if (!response.ok || !data?.ok) {
        if (data?.fieldErrors) setFieldErrors(data.fieldErrors);
        setSubmitError(
          data?.error ?? "Something went wrong sending your inquiry. Please try again."
        );
        return;
      }

      setSubmitted({
        fallbackNotice: data.fallback ? data.message : undefined,
        quoteUrl: data.quoteUrl,
      });
    } catch {
      setSubmitError(
        "Could not reach the server. Please check your connection and try again."
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    const waText = [
      `Hi Anselm, I just submitted an inquiry on Advocata Studios (${selectedServiceOption.shortLabel}).`,
      organization.trim() ? `Name: ${name.trim()} (${organization.trim()})` : `Name: ${name.trim()}`,
    ].join("\n");

    return (
      <div className="shot rounded-2xl border border-rule bg-sheet p-6 sm:p-10">
        <h2 className="display text-[2rem] leading-[1.08] text-ink sm:text-[2.5rem]">
          Thanks, {name.trim().split(/\s+/)[0] || "there"}. I have your brief.
        </h2>
        <p className="mt-4 text-ink-soft">
          I will review what you shared for{" "}
          <span className="font-medium text-ink">{selectedServiceOption.shortLabel}</span> and send
          over a clear fixed quote in SGD within one working day.
        </p>

        {submitted.fallbackNotice && (
          <p className="mt-4 rounded-xl border border-rule bg-paper-deep px-4 py-3 text-base text-ink">
            {submitted.fallbackNotice}
          </p>
        )}

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href={whatsappHref(waText)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center justify-center rounded-full bg-cobalt px-6 text-base font-medium text-paper transition-colors hover:bg-cobalt-deep"
          >
            Message on WhatsApp now
            <span className="sr-only"> (opens WhatsApp in a new tab)</span>
          </a>
          <Link
            href="/"
            className="inline-flex min-h-12 items-center justify-center rounded-full border border-rule bg-paper px-6 text-base font-medium text-ink transition-colors hover:bg-paper-deep"
          >
            Back to homepage
          </Link>
        </div>

        {submitted.quoteUrl && (
          <div className="mt-6 border-t border-rule pt-4 text-sm text-ink-soft">
            Dev preview:{" "}
            <a href={submitted.quoteUrl} className="text-cobalt underline">
              Open Quote Builder with this brief
            </a>
          </div>
        )}
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="shot rounded-2xl border border-rule bg-sheet p-6 sm:p-10"
    >
      {source === "carousell" && (
        <div className="mb-7 rounded-xl border border-rule bg-paper-deep px-4 py-3.5 text-base text-ink">
          Welcome from Carousell. Fill this in once and I will send you a clear fixed quote.
        </div>
      )}

      {/* Honeypot field for bots */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website_url">Website</label>
        <input
          id="website_url"
          name="website_url"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div className="space-y-8">
        {/* Identity */}
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="inquire-name" className="block text-base font-medium text-ink">
              Your name <span className="text-cobalt">*</span>
            </label>
            <input
              id="inquire-name"
              type="text"
              required
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Rachel Tan"
              aria-invalid={Boolean(fieldErrors.name)}
              className={`${inputBase} mt-2`}
            />
            {fieldErrors.name && (
              <p className="mt-1.5 text-sm text-red-700">{fieldErrors.name}</p>
            )}
          </div>

          <div>
            <label htmlFor="inquire-org" className="block text-base font-medium text-ink">
              Business, church or organization{" "}
              <span className="font-normal text-ink-soft">(optional)</span>
            </label>
            <input
              id="inquire-org"
              type="text"
              autoComplete="organization"
              value={organization}
              onChange={(e) => setOrganization(e.target.value)}
              placeholder="e.g. Grace Community Church"
              className={`${inputBase} mt-2`}
            />
          </div>
        </div>

        {/* Audience type */}
        <fieldset>
          <legend className="text-base font-medium text-ink">Who is this for?</legend>
          <div className="mt-3 flex flex-wrap gap-2.5">
            {AUDIENCE_OPTIONS.map((option) => {
              const active = audience === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setAudience(option.id)}
                  aria-pressed={active}
                  className={`inline-flex min-h-11 items-center rounded-full border px-4 py-2 text-base transition-colors ${
                    active
                      ? "border-cobalt bg-cobalt text-paper"
                      : "border-rule bg-paper/60 text-ink hover:bg-paper-deep"
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </fieldset>

        {/* Service selection */}
        <fieldset>
          <legend className="text-base font-medium text-ink">
            What do you need? <span className="text-cobalt">*</span>
          </legend>
          <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
            {SERVICE_OPTIONS.map((option) => {
              const active = service === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setService(option.id)}
                  aria-pressed={active}
                  className={`flex min-h-14 flex-col items-start justify-center rounded-xl border px-4 py-3 text-left transition-colors ${
                    active
                      ? "border-cobalt bg-cobalt text-paper"
                      : "border-rule bg-paper/50 text-ink hover:bg-paper-deep"
                  }`}
                >
                  <span className="text-base font-medium leading-snug">{option.shortLabel}</span>
                  <span
                    className={`tnum mt-0.5 text-sm ${
                      active ? "text-paper/85" : "text-ink-soft"
                    }`}
                  >
                    {option.priceLabel}
                  </span>
                </button>
              );
            })}
          </div>
        </fieldset>

        {/* Optional website add-ons */}
        {showAddons && (
          <fieldset className="rounded-xl border border-rule bg-paper/50 p-4 sm:p-5">
            <legend className="px-1 text-base font-medium text-ink">
              Optional website add-ons
            </legend>
            <div className="mt-2 grid gap-2.5 sm:grid-cols-2">
              {ADDON_OPTIONS.map((addon) => {
                const checked = addons.includes(addon.id);
                return (
                  <label
                    key={addon.id}
                    className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border px-3.5 py-2.5 text-base transition-colors ${
                      checked
                        ? "border-cobalt bg-sheet text-ink"
                        : "border-rule/80 bg-sheet/60 text-ink-soft hover:bg-sheet"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleAddon(addon.id)}
                      className="h-4 w-4 accent-cobalt"
                    />
                    <span className="tnum leading-snug">{addon.label}</span>
                  </label>
                );
              })}
            </div>
            {estimatedTotal > 0 && (
              <p className="tnum mt-4 border-t border-rule pt-3 text-sm text-ink-soft">
                Indicative starting total:{" "}
                <span className="font-medium text-ink">
                  {formatSGD(estimatedTotal)}
                  {service === "monthly" ? "/mo + one-off add-ons" : ""}
                </span>
              </p>
            )}
          </fieldset>
        )}

        {/* Notes */}
        <div>
          <div className="flex items-baseline justify-between gap-4">
            <label htmlFor="inquire-notes" className="block text-base font-medium text-ink">
              Tell me about what you need <span className="text-cobalt">*</span>
            </label>
            <span className="tnum text-sm text-ink-soft">{notes.length}/2000</span>
          </div>
          <textarea
            id="inquire-notes"
            required
            rows={5}
            maxLength={2000}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Share what your business or church does, any pages or features you have in mind, or a link to your current site."
            aria-invalid={Boolean(fieldErrors.notes)}
            className={`${inputBase} mt-2 resize-y`}
          />
          {fieldErrors.notes && (
            <p className="mt-1.5 text-sm text-red-700">{fieldErrors.notes}</p>
          )}
        </div>

        {/* Timeline */}
        <fieldset>
          <legend className="text-base font-medium text-ink">Timeline</legend>
          <div className="mt-3 flex flex-wrap gap-2.5">
            {TIMELINE_OPTIONS.map((option) => {
              const active = timeline === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setTimeline(option.id)}
                  aria-pressed={active}
                  className={`inline-flex min-h-11 items-center rounded-full border px-4 py-2 text-base transition-colors ${
                    active
                      ? "border-cobalt bg-cobalt text-paper"
                      : "border-rule bg-paper/60 text-ink hover:bg-paper-deep"
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </fieldset>

        {/* Contact details */}
        <div className="border-t border-rule pt-7">
          <p className="text-base font-medium text-ink">
            How to reach you <span className="text-cobalt">*</span>
          </p>
          <p className="mt-1 text-sm text-ink-soft">
            Leave your WhatsApp number, email, or both.
          </p>

          <div className="mt-4 grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="inquire-whatsapp" className="block text-sm font-medium text-ink">
                WhatsApp number or handle
              </label>
              <input
                id="inquire-whatsapp"
                type="tel"
                autoComplete="tel"
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
                placeholder="e.g. +65 9123 4567"
                aria-invalid={Boolean(fieldErrors.contact)}
                className={`${inputBase} mt-1.5`}
              />
            </div>

            <div>
              <label htmlFor="inquire-email" className="block text-sm font-medium text-ink">
                Email address
              </label>
              <input
                id="inquire-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                aria-invalid={Boolean(fieldErrors.email || fieldErrors.contact)}
                className={`${inputBase} mt-1.5`}
              />
              {fieldErrors.email && (
                <p className="mt-1.5 text-sm text-red-700">{fieldErrors.email}</p>
              )}
            </div>
          </div>

          {fieldErrors.contact && (
            <p className="mt-2 text-sm text-red-700">{fieldErrors.contact}</p>
          )}
        </div>

        {submitError && (
          <div
            role="alert"
            className="rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-base text-red-800"
          >
            {submitError}
          </div>
        )}

        <div className="flex flex-col gap-4 border-t border-rule pt-6 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex min-h-12 items-center justify-center rounded-full bg-cobalt px-7 text-base font-medium text-paper transition-colors hover:bg-cobalt-deep disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting ? "Sending your brief..." : "Send inquiry for a fixed quote"}
          </button>
          <p className="text-sm text-ink-soft">
            Your details are only used to reply and prepare your quote.
          </p>
        </div>
      </div>
    </form>
  );
}
