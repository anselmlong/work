"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { type ReactNode, useEffect, useMemo, useState } from "react";
import {
  QUOTE_PRESETS,
  createBlankQuoteDraft,
  createEmptyQuoteDraft,
  createQuoteDraftFromInquiry,
  decodeStatelessInquiry,
  formatDisplayDate,
  formatSGD,
  type InquiryPayload,
  type QuoteDraft,
  type QuoteLineItem,
} from "@/lib/inquire-schema";

const QuotePdfDownloadButton = dynamic(
  () => import("@/components/quote-pdf").then((mod) => mod.QuotePdfDownloadButton),
  {
    ssr: false,
    loading: () => (
      <button
        type="button"
        disabled
        className="inline-flex min-h-11 items-center justify-center rounded-full bg-cobalt/50 px-6 text-sm font-medium text-paper"
      >
        Loading PDF...
      </button>
    ),
  }
);

const inputClass =
  "w-full min-h-10 rounded-lg border border-rule bg-paper/60 px-3 py-2 text-sm text-ink placeholder:text-ink-soft/60 focus:border-cobalt focus:bg-sheet focus:outline-none";

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="flex flex-col gap-1">
      <span className="text-xs font-medium text-ink-soft">{label}</span>
      {children}
    </label>
  );
}

function makePdfFileName(clientName: string, quoteNumber: string): string {
  const slug = clientName
    .trim()
    .replace(/[^a-zA-Z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return `Advocata-Studios-Quote-${slug || quoteNumber || "Client"}.pdf`;
}

function buildWhatsAppSummary(draft: QuoteDraft, subtotal: number, total: number): string {
  const safeDiscount = Math.max(0, draft.discount || 0);
  const lines = [
    `Quotation ${draft.quoteNumber || "DRAFT"} - Advocata Studios`,
    draft.clientName
      ? `For: ${draft.clientName}${draft.organization ? ` (${draft.organization})` : ""}`
      : "",
    draft.projectTitle ? `Project: ${draft.projectTitle}` : "",
    "",
    "Items:",
    ...draft.lineItems.map(
      (item) =>
        `- ${item.description || "Project work"}${item.qty !== 1 ? ` x${item.qty}` : ""}: ${formatSGD(item.qty * item.unitPrice)}`
    ),
    "",
    safeDiscount > 0 ? `Subtotal: ${formatSGD(subtotal)}` : "",
    safeDiscount > 0
      ? `Discount${draft.discountLabel ? ` (${draft.discountLabel})` : ""}: -${formatSGD(safeDiscount)}`
      : "",
    `Total: ${formatSGD(total)}`,
    draft.validUntil ? `Valid until: ${formatDisplayDate(draft.validUntil)}` : "",
    "",
    draft.terms.trim() ? `Terms: ${draft.terms.trim()}` : "",
  ];
  return lines.filter((line) => line !== "").join("\n");
}

export function QuoteBuilder() {
  const [draft, setDraft] = useState<QuoteDraft>(() => createEmptyQuoteDraft());
  const [statusBanner, setStatusBanner] = useState<{
    tone: "info" | "error";
    text: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const hash = window.location.hash.replace(/^#/, "");
    const params = new URLSearchParams(hash);
    const token = params.get("t") || params.get("token");
    const encoded = params.get("d");

    if (hash) {
      window.history.replaceState(null, "", window.location.pathname);
    }

    let cancelled = false;

    void (async () => {
      await Promise.resolve();
      if (cancelled) return;

      if (token) {
        setStatusBanner({ tone: "info", text: "Loading inquiry details..." });
        try {
          const res = await fetch(`/api/inquire?token=${encodeURIComponent(token)}`, {
            cache: "no-store",
          });
          if (cancelled) return;
          if (!res.ok) {
            setDraft(createBlankQuoteDraft());
            setStatusBanner({
              tone: "error",
              text: "That quote link has expired or could not be found. You can still build a quote from scratch below.",
            });
            return;
          }
          const json = (await res.json()) as {
            ok?: boolean;
            data?: { inquiry?: InquiryPayload };
          };
          if (cancelled) return;
          if (json?.ok && json.data?.inquiry) {
            setDraft(createQuoteDraftFromInquiry(json.data.inquiry));
            setStatusBanner({
              tone: "info",
              text: `Loaded inquiry from ${json.data.inquiry.name}.`,
            });
            return;
          }
        } catch {
          if (cancelled) return;
          setDraft(createBlankQuoteDraft());
          setStatusBanner({
            tone: "error",
            text: "Could not load the inquiry link. You can still build a quote from scratch below.",
          });
          return;
        }
      }

      if (encoded) {
        const decoded = decodeStatelessInquiry(encoded);
        if (decoded) {
          setDraft(createQuoteDraftFromInquiry(decoded.inquiry));
          setStatusBanner({
            tone: "info",
            text: `Loaded inquiry from ${decoded.inquiry.name}.`,
          });
          return;
        }
        setDraft(createBlankQuoteDraft());
        setStatusBanner({
          tone: "error",
          text: "Could not decode that quote link. Starting with a blank quote.",
        });
        return;
      }

      setDraft(createBlankQuoteDraft());
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  const subtotal = useMemo(
    () => draft.lineItems.reduce((sum, item) => sum + item.qty * item.unitPrice, 0),
    [draft.lineItems]
  );
  const safeDiscount = Math.max(0, draft.discount || 0);
  const total = Math.max(0, subtotal - safeDiscount);
  const fileName = makePdfFileName(draft.clientName, draft.quoteNumber);

  function updateField<K extends keyof QuoteDraft>(key: K, value: QuoteDraft[K]) {
    setDraft((prev) => ({ ...prev, [key]: value }));
  }

  function updateLineItem<K extends keyof QuoteLineItem>(
    index: number,
    key: K,
    value: QuoteLineItem[K]
  ) {
    setDraft((prev) => ({
      ...prev,
      lineItems: prev.lineItems.map((item, i) =>
        i === index ? { ...item, [key]: value } : item
      ),
    }));
  }

  function addLineItem(preset?: { description: string; unitPrice: number }) {
    setDraft((prev) => ({
      ...prev,
      lineItems: [
        ...prev.lineItems,
        {
          description: preset?.description ?? "",
          qty: 1,
          unitPrice: preset?.unitPrice ?? 0,
        },
      ],
    }));
  }

  function removeLineItem(index: number) {
    setDraft((prev) => ({
      ...prev,
      lineItems:
        prev.lineItems.length <= 1
          ? prev.lineItems
          : prev.lineItems.filter((_, i) => i !== index),
    }));
  }

  function resetBlankQuote() {
    setDraft(createBlankQuoteDraft());
    setStatusBanner({ tone: "info", text: "Started a fresh blank quote." });
  }

  async function handleCopyWhatsApp() {
    const summary = buildWhatsAppSummary(draft, subtotal, total);
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setStatusBanner({
        tone: "error",
        text: "Clipboard access was blocked by the browser.",
      });
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-paper lg:flex-row">
      {/* Editor column */}
      <aside className="w-full border-b border-rule bg-sheet p-5 sm:p-7 lg:h-screen lg:w-[44%] lg:overflow-y-auto lg:border-r lg:border-b-0">
        <div className="flex items-start justify-between gap-4 border-b border-rule pb-4">
          <div>
            <Link
              href="/"
              className="text-xs font-medium text-cobalt underline-offset-4 hover:underline"
            >
              Advocata Studios
            </Link>
            <h1 className="display mt-1 text-[1.9rem] text-ink">Quote builder</h1>
          </div>
          <button
            type="button"
            onClick={resetBlankQuote}
            className="inline-flex min-h-9 items-center rounded-full border border-rule bg-paper px-3.5 text-xs font-medium text-ink transition-colors hover:bg-paper-deep"
          >
            New blank quote
          </button>
        </div>

        {statusBanner && (
          <div
            className={`mt-4 rounded-xl border px-3.5 py-2.5 text-xs ${
              statusBanner.tone === "error"
                ? "border-red-300 bg-red-50 text-red-800"
                : "border-rule bg-paper-deep text-ink"
            }`}
          >
            {statusBanner.text}
          </div>
        )}

        <div className="mt-5 space-y-6">
          {/* Quote metadata */}
          <div className="grid gap-3 sm:grid-cols-3">
            <Field label="Quote number">
              <input
                value={draft.quoteNumber}
                onChange={(e) => updateField("quoteNumber", e.target.value)}
                placeholder="ADV-2026-1042"
                className={`${inputClass} tnum`}
              />
            </Field>
            <Field label="Issue date">
              <input
                type="date"
                value={draft.issueDate}
                onChange={(e) => updateField("issueDate", e.target.value)}
                className={`${inputClass} tnum`}
              />
            </Field>
            <Field label="Valid until">
              <input
                type="date"
                value={draft.validUntil}
                onChange={(e) => updateField("validUntil", e.target.value)}
                className={`${inputClass} tnum`}
              />
            </Field>
          </div>

          {/* Client details */}
          <div className="border-t border-rule pt-5">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-ink-soft">
              Client details
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              <Field label="Client name">
                <input
                  value={draft.clientName}
                  onChange={(e) => updateField("clientName", e.target.value)}
                  placeholder="Rachel Tan"
                  className={inputClass}
                />
              </Field>
              <Field label="Business / church">
                <input
                  value={draft.organization}
                  onChange={(e) => updateField("organization", e.target.value)}
                  placeholder="Grace Community Church"
                  className={inputClass}
                />
              </Field>
              <Field label="Client WhatsApp">
                <input
                  value={draft.clientWhatsapp}
                  onChange={(e) => updateField("clientWhatsapp", e.target.value)}
                  placeholder="+65 9123 4567"
                  className={inputClass}
                />
              </Field>
              <Field label="Client email">
                <input
                  type="email"
                  value={draft.clientEmail}
                  onChange={(e) => updateField("clientEmail", e.target.value)}
                  placeholder="rachel@example.com"
                  className={inputClass}
                />
              </Field>
              <Field label="Lead source">
                <select
                  value={draft.source}
                  onChange={(e) => updateField("source", e.target.value)}
                  className={inputClass}
                >
                  <option value="Website">Website</option>
                  <option value="Carousell">Carousell</option>
                  <option value="Referral">Referral</option>
                  <option value="Other">Other</option>
                </select>
              </Field>
            </div>
          </div>

          {/* Project scope */}
          <div className="border-t border-rule pt-5">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-ink-soft">
              Project scope
            </p>
            <div className="space-y-3">
              <Field label="Project title">
                <input
                  value={draft.projectTitle}
                  onChange={(e) => updateField("projectTitle", e.target.value)}
                  placeholder="One-page business website"
                  className={inputClass}
                />
              </Field>
              <Field label="Short scope summary">
                <textarea
                  rows={3}
                  value={draft.scopeSummary}
                  onChange={(e) => updateField("scopeSummary", e.target.value)}
                  placeholder="Key deliverables, pages, integrations and goals..."
                  className={inputClass}
                />
              </Field>
            </div>
          </div>

          {/* Line items + rate card presets */}
          <div className="border-t border-rule pt-5">
            <div className="mb-2 flex items-center justify-between gap-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-ink-soft">
                Line items (SGD)
              </p>
              <button
                type="button"
                onClick={() => addLineItem()}
                className="text-xs font-medium text-cobalt underline-offset-4 hover:underline"
              >
                + Add custom row
              </button>
            </div>

            <div className="mb-3 flex flex-wrap gap-1.5">
              {QUOTE_PRESETS.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => addLineItem(preset)}
                  className="tnum inline-flex min-h-8 items-center rounded-full border border-rule bg-paper px-3 text-xs text-ink transition-colors hover:border-cobalt hover:bg-paper-deep"
                >
                  + {preset.label}
                </button>
              ))}
            </div>

            <div className="space-y-2">
              <div className="grid grid-cols-[1fr_58px_92px_28px] gap-2 px-1 text-[11px] font-medium text-ink-soft">
                <span>Description</span>
                <span className="text-right">Qty</span>
                <span className="text-right">Price</span>
                <span />
              </div>
              {draft.lineItems.map((item, index) => (
                <div key={index} className="grid grid-cols-[1fr_58px_92px_28px] gap-2">
                  <input
                    value={item.description}
                    onChange={(e) => updateLineItem(index, "description", e.target.value)}
                    placeholder="Line item description"
                    className={inputClass}
                  />
                  <input
                    type="number"
                    min={0}
                    step={1}
                    value={item.qty}
                    onChange={(e) =>
                      updateLineItem(index, "qty", Math.max(0, Number(e.target.value) || 0))
                    }
                    aria-label="Quantity"
                    className={`${inputClass} tnum text-right`}
                  />
                  <input
                    type="number"
                    min={0}
                    step={10}
                    value={item.unitPrice}
                    onChange={(e) =>
                      updateLineItem(
                        index,
                        "unitPrice",
                        Math.max(0, Number(e.target.value) || 0)
                      )
                    }
                    aria-label="Unit price SGD"
                    className={`${inputClass} tnum text-right`}
                  />
                  <button
                    type="button"
                    onClick={() => removeLineItem(index)}
                    disabled={draft.lineItems.length <= 1}
                    aria-label="Remove line item"
                    className="inline-flex items-center justify-center rounded-lg text-sm text-ink-soft hover:bg-paper-deep hover:text-ink disabled:opacity-30"
                  >
                    x
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Discount */}
          <div className="grid gap-3 border-t border-rule pt-5 sm:grid-cols-[120px_1fr]">
            <Field label="Discount (SGD)">
              <input
                type="number"
                min={0}
                value={draft.discount}
                onChange={(e) =>
                  updateField("discount", Math.max(0, Number(e.target.value) || 0))
                }
                className={`${inputClass} tnum`}
              />
            </Field>
            <Field label="Discount note (optional)">
              <input
                value={draft.discountLabel}
                onChange={(e) => updateField("discountLabel", e.target.value)}
                placeholder="e.g. Church / ministry rate"
                className={inputClass}
              />
            </Field>
          </div>

          {/* Terms and notes */}
          <div className="space-y-3 border-t border-rule pt-5">
            <Field label="Payment terms">
              <textarea
                rows={2}
                value={draft.terms}
                onChange={(e) => updateField("terms", e.target.value)}
                className={inputClass}
              />
            </Field>
            <Field label="Notes / exclusions">
              <textarea
                rows={3}
                value={draft.notes}
                onChange={(e) => updateField("notes", e.target.value)}
                className={inputClass}
              />
            </Field>
          </div>

          {/* Export actions */}
          <div className="flex flex-wrap items-start gap-2.5 border-t border-rule pt-5">
            <QuotePdfDownloadButton draft={draft} fileName={fileName} />
            <button
              type="button"
              onClick={handleCopyWhatsApp}
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-ink bg-ink px-5 text-sm font-medium text-paper transition-opacity hover:opacity-90"
            >
              {copied ? "Copied summary!" : "Copy WhatsApp Summary"}
            </button>
          </div>
        </div>
      </aside>

      {/* Live A4 quotation preview */}
      <section className="flex-1 overflow-x-auto bg-paper-deep p-5 sm:p-8 lg:h-screen lg:overflow-y-auto">
        <div className="shot mx-auto min-w-[560px] max-w-[680px] rounded-xl border border-rule bg-white p-10 text-[13px] leading-relaxed text-ink">
          <div className="mb-6 flex items-start justify-between border-b border-ink pb-4">
            <div>
              <p className="display text-[1.5rem] leading-tight text-ink">Advocata Studios</p>
              <p className="mt-0.5 text-xs text-ink-soft">Anselm Long, Singapore</p>
              <p className="mt-1 text-[11px] text-ink-soft">
                anselmpius@gmail.com | work.anselmlong.com
              </p>
            </div>
            <div className="text-right">
              <p className="text-xs font-bold uppercase tracking-widest text-cobalt">
                Quotation
              </p>
              <p className="tnum mt-0.5 text-sm font-semibold text-ink">
                {draft.quoteNumber || "ADV-DRAFT"}
              </p>
              {draft.issueDate && (
                <p className="tnum mt-1 text-[11px] text-ink-soft">
                  Issued: {formatDisplayDate(draft.issueDate)}
                </p>
              )}
              {draft.validUntil && (
                <p className="tnum text-[11px] text-ink-soft">
                  Valid until: {formatDisplayDate(draft.validUntil)}
                </p>
              )}
            </div>
          </div>

          <div className="mb-5 grid grid-cols-2 gap-6">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-widest text-ink-soft">
                Prepared for
              </p>
              <p className="mt-1 font-semibold text-ink">
                {draft.clientName || "Client name"}
              </p>
              {draft.organization && (
                <p className="text-xs text-ink-soft">{draft.organization}</p>
              )}
              {(draft.clientWhatsapp || draft.clientEmail) && (
                <p className="text-xs text-ink-soft">
                  {[draft.clientWhatsapp, draft.clientEmail].filter(Boolean).join(" / ")}
                </p>
              )}
            </div>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-widest text-ink-soft">
                Project
              </p>
              <p className="mt-1 font-semibold text-ink">
                {draft.projectTitle || "Project quotation"}
              </p>
              {draft.source && (
                <p className="text-xs text-ink-soft">Enquiry source: {draft.source}</p>
              )}
            </div>
          </div>

          {draft.scopeSummary.trim() && (
            <div className="mb-5 border-y border-rule py-3">
              <p className="text-[10px] font-semibold uppercase tracking-widest text-ink-soft">
                Scope summary
              </p>
              <p className="mt-1 whitespace-pre-wrap text-xs leading-relaxed text-ink">
                {draft.scopeSummary.trim()}
              </p>
            </div>
          )}

          <div className="mt-4">
            <div className="flex border-b border-ink pb-1.5 text-[10px] font-semibold uppercase tracking-wider text-ink-soft">
              <span className="flex-[4.5]">Description</span>
              <span className="flex-[0.8] text-right">Qty</span>
              <span className="flex-[1.35] text-right">Unit (SGD)</span>
              <span className="flex-[1.45] text-right">Amount</span>
            </div>
            {draft.lineItems.map((item, index) => (
              <div
                key={index}
                className="tnum flex border-b border-rule/70 py-2 text-xs text-ink"
              >
                <span className="flex-[4.5] pr-2">{item.description || "Project work"}</span>
                <span className="flex-[0.8] text-right">{item.qty}</span>
                <span className="flex-[1.35] text-right">{formatSGD(item.unitPrice)}</span>
                <span className="flex-[1.45] text-right">
                  {formatSGD(item.qty * item.unitPrice)}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-4 rounded-lg bg-paper p-3.5">
            <div className="tnum flex justify-between text-xs text-ink-soft">
              <span>Subtotal</span>
              <span>{formatSGD(subtotal)}</span>
            </div>
            {safeDiscount > 0 && (
              <div className="tnum mt-1 flex justify-between text-xs text-ink-soft">
                <span>
                  Discount{draft.discountLabel ? ` (${draft.discountLabel})` : ""}
                </span>
                <span>-{formatSGD(safeDiscount)}</span>
              </div>
            )}
            <div className="tnum mt-2.5 flex justify-between border-t border-rule pt-2.5 text-sm font-bold">
              <span className="text-ink">Total (SGD)</span>
              <span className="text-cobalt">{formatSGD(total)}</span>
            </div>
          </div>

          {draft.terms.trim() && (
            <div className="mt-5">
              <p className="text-[10px] font-semibold uppercase tracking-widest text-ink-soft">
                Payment terms
              </p>
              <p className="mt-1 whitespace-pre-wrap text-xs text-ink-soft">
                {draft.terms.trim()}
              </p>
            </div>
          )}

          {draft.notes.trim() && (
            <div className="mt-4">
              <p className="text-[10px] font-semibold uppercase tracking-widest text-ink-soft">
                Notes & exclusions
              </p>
              <p className="mt-1 whitespace-pre-wrap text-xs text-ink-soft">
                {draft.notes.trim()}
              </p>
            </div>
          )}

          <div className="mt-8 grid grid-cols-2 gap-10">
            <div className="border-t border-rule pt-1.5">
              <p className="text-[10px] text-ink-soft">Client acceptance and date</p>
            </div>
            <div className="border-t border-rule pt-1.5">
              <p className="text-[10px] text-ink-soft">Advocata Studios (Anselm Long)</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
