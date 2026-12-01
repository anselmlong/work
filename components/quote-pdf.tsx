"use client";

import { Document, Page, StyleSheet, Text, View, pdf } from "@react-pdf/renderer";
import { useState } from "react";
import {
  formatDisplayDate,
  formatSGD,
  type QuoteDraft,
  type QuoteLineItem,
} from "@/lib/inquire-schema";

const styles = StyleSheet.create({
  page: {
    backgroundColor: "#ffffff",
    color: "#191714",
    fontFamily: "Helvetica",
    fontSize: 9.5,
    padding: 42,
  },
  header: {
    borderBottomColor: "#191714",
    borderBottomWidth: 1.2,
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 22,
    paddingBottom: 14,
  },
  brand: {
    fontFamily: "Helvetica-Bold",
    fontSize: 17,
    color: "#191714",
  },
  brandSub: {
    color: "#58524a",
    fontSize: 8.5,
    marginTop: 3,
  },
  brandMeta: {
    color: "#58524a",
    fontSize: 8,
    marginTop: 3,
  },
  quoteTitle: {
    fontFamily: "Helvetica-Bold",
    fontSize: 10,
    letterSpacing: 1,
    color: "#2437b8",
    textAlign: "right",
  },
  quoteNum: {
    fontFamily: "Helvetica-Bold",
    fontSize: 9.5,
    color: "#191714",
    marginTop: 3,
    textAlign: "right",
  },
  quoteDate: {
    color: "#58524a",
    fontSize: 8,
    marginTop: 2,
    textAlign: "right",
  },
  metaGrid: {
    flexDirection: "row",
    marginBottom: 18,
  },
  metaBlock: {
    flexBasis: 0,
    flexGrow: 1,
    marginRight: 22,
  },
  metaBlockLast: {
    flexBasis: 0,
    flexGrow: 1,
    marginRight: 0,
  },
  label: {
    color: "#58524a",
    fontSize: 7.5,
    letterSpacing: 0.7,
    marginBottom: 3,
    textTransform: "uppercase",
  },
  value: {
    fontFamily: "Helvetica-Bold",
    fontSize: 9.5,
    color: "#191714",
  },
  valueSub: {
    color: "#58524a",
    fontSize: 8.5,
    marginTop: 2,
    lineHeight: 1.4,
  },
  scopeBox: {
    borderTopColor: "#d9d1c1",
    borderTopWidth: 0.8,
    borderBottomColor: "#d9d1c1",
    borderBottomWidth: 0.8,
    marginBottom: 16,
    paddingVertical: 10,
  },
  scopeText: {
    color: "#191714",
    fontSize: 8.5,
    lineHeight: 1.55,
  },
  tableHead: {
    borderBottomColor: "#191714",
    borderBottomWidth: 1,
    flexDirection: "row",
    marginBottom: 4,
    marginTop: 8,
    paddingBottom: 6,
  },
  tableHeadText: {
    fontFamily: "Helvetica-Bold",
    fontSize: 8,
    color: "#58524a",
    textTransform: "uppercase",
  },
  tableRow: {
    borderBottomColor: "#e6dfd2",
    borderBottomWidth: 0.6,
    flexDirection: "row",
    paddingVertical: 7,
  },
  colDesc: { flexGrow: 4.5, flexBasis: 0, paddingRight: 8, fontSize: 9 },
  colQty: { flexGrow: 0.8, flexBasis: 0, fontSize: 9, textAlign: "right" },
  colRate: { flexGrow: 1.35, flexBasis: 0, fontSize: 9, textAlign: "right" },
  colAmt: { flexGrow: 1.45, flexBasis: 0, fontSize: 9, textAlign: "right" },
  totalBox: {
    backgroundColor: "#f5f1e8",
    borderRadius: 6,
    marginTop: 14,
    padding: 12,
  },
  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 2.5,
  },
  totalMuted: {
    color: "#58524a",
    fontSize: 8.5,
  },
  totalFinal: {
    borderTopColor: "#d9d1c1",
    borderTopWidth: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 7,
    paddingTop: 8,
  },
  totalFinalLabel: {
    fontFamily: "Helvetica-Bold",
    fontSize: 11,
    color: "#191714",
  },
  totalFinalValue: {
    fontFamily: "Helvetica-Bold",
    fontSize: 11.5,
    color: "#2437b8",
  },
  section: {
    marginTop: 16,
  },
  bodyText: {
    color: "#58524a",
    fontSize: 8.2,
    lineHeight: 1.55,
  },
  sigRow: {
    flexDirection: "row",
    marginTop: 30,
  },
  sigBlock: {
    borderTopColor: "#b8afa0",
    borderTopWidth: 0.7,
    flexBasis: 0,
    flexGrow: 1,
    marginRight: 36,
    paddingTop: 6,
  },
  sigBlockLast: {
    borderTopColor: "#b8afa0",
    borderTopWidth: 0.7,
    flexBasis: 0,
    flexGrow: 1,
    marginRight: 0,
    paddingTop: 6,
  },
  sigLabel: {
    color: "#58524a",
    fontSize: 7.5,
  },
});

function lineAmount(item: QuoteLineItem): number {
  return item.qty * item.unitPrice;
}

export function QuotePDF({ draft }: { draft: QuoteDraft }) {
  const subtotal = draft.lineItems.reduce((sum, item) => sum + lineAmount(item), 0);
  const safeDiscount = Math.max(0, draft.discount || 0);
  const total = Math.max(0, subtotal - safeDiscount);

  const clientContact = [draft.clientWhatsapp, draft.clientEmail].filter(Boolean).join(" / ");

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <View>
            <Text style={styles.brand}>Advocata Studios</Text>
            <Text style={styles.brandSub}>Anselm Long, Singapore</Text>
            <Text style={styles.brandMeta}>anselmpius@gmail.com | work.anselmlong.com</Text>
          </View>
          <View>
            <Text style={styles.quoteTitle}>QUOTATION</Text>
            <Text style={styles.quoteNum}>{draft.quoteNumber || "ADV-DRAFT"}</Text>
            {draft.issueDate && (
              <Text style={styles.quoteDate}>Issued: {formatDisplayDate(draft.issueDate)}</Text>
            )}
            {draft.validUntil && (
              <Text style={styles.quoteDate}>
                Valid until: {formatDisplayDate(draft.validUntil)}
              </Text>
            )}
          </View>
        </View>

        <View style={styles.metaGrid}>
          <View style={styles.metaBlock}>
            <Text style={styles.label}>Prepared for</Text>
            <Text style={styles.value}>{draft.clientName || "Client"}</Text>
            {draft.organization ? (
              <Text style={styles.valueSub}>{draft.organization}</Text>
            ) : null}
            {clientContact ? <Text style={styles.valueSub}>{clientContact}</Text> : null}
          </View>
          <View style={styles.metaBlockLast}>
            <Text style={styles.label}>Project</Text>
            <Text style={styles.value}>{draft.projectTitle || "Project quotation"}</Text>
            {draft.source ? (
              <Text style={styles.valueSub}>Enquiry source: {draft.source}</Text>
            ) : null}
          </View>
        </View>

        {draft.scopeSummary.trim() ? (
          <View style={styles.scopeBox}>
            <Text style={styles.label}>Scope summary</Text>
            <Text style={styles.scopeText}>{draft.scopeSummary.trim()}</Text>
          </View>
        ) : null}

        <View style={styles.tableHead}>
          <Text style={[styles.colDesc, styles.tableHeadText]}>Description</Text>
          <Text style={[styles.colQty, styles.tableHeadText]}>Qty</Text>
          <Text style={[styles.colRate, styles.tableHeadText]}>Unit (SGD)</Text>
          <Text style={[styles.colAmt, styles.tableHeadText]}>Amount</Text>
        </View>

        {draft.lineItems.map((item, index) => (
          <View key={`${index}-${item.description}`} style={styles.tableRow}>
            <Text style={styles.colDesc}>{item.description || "Project work"}</Text>
            <Text style={styles.colQty}>{item.qty}</Text>
            <Text style={styles.colRate}>{formatSGD(item.unitPrice)}</Text>
            <Text style={styles.colAmt}>{formatSGD(lineAmount(item))}</Text>
          </View>
        ))}

        <View style={styles.totalBox}>
          <View style={styles.totalRow}>
            <Text style={styles.totalMuted}>Subtotal</Text>
            <Text>{formatSGD(subtotal)}</Text>
          </View>
          {safeDiscount > 0 ? (
            <View style={styles.totalRow}>
              <Text style={styles.totalMuted}>
                Discount{draft.discountLabel ? ` (${draft.discountLabel})` : ""}
              </Text>
              <Text>-{formatSGD(safeDiscount)}</Text>
            </View>
          ) : null}
          <View style={styles.totalFinal}>
            <Text style={styles.totalFinalLabel}>Total (SGD)</Text>
            <Text style={styles.totalFinalValue}>{formatSGD(total)}</Text>
          </View>
        </View>

        {draft.terms.trim() ? (
          <View style={styles.section}>
            <Text style={styles.label}>Payment terms</Text>
            <Text style={styles.bodyText}>{draft.terms.trim()}</Text>
          </View>
        ) : null}

        {draft.notes.trim() ? (
          <View style={styles.section}>
            <Text style={styles.label}>Notes & exclusions</Text>
            <Text style={styles.bodyText}>{draft.notes.trim()}</Text>
          </View>
        ) : null}

        <View style={styles.sigRow}>
          <View style={styles.sigBlock}>
            <Text style={styles.sigLabel}>Client acceptance and date</Text>
          </View>
          <View style={styles.sigBlockLast}>
            <Text style={styles.sigLabel}>Advocata Studios (Anselm Long)</Text>
          </View>
        </View>
      </Page>
    </Document>
  );
}

export function QuotePdfDownloadButton({
  draft,
  fileName,
}: {
  draft: QuoteDraft;
  fileName: string;
}) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleDownload() {
    setBusy(true);
    setError(null);
    try {
      const blob = await pdf(<QuotePDF draft={draft} />).toBlob();
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = fileName;
      document.body.appendChild(anchor);
      anchor.click();
      document.body.removeChild(anchor);
      setTimeout(() => URL.revokeObjectURL(url), 5000);
    } catch (err) {
      console.error("quote-pdf: failed to generate PDF", err);
      setError("Could not generate PDF. Try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex flex-col gap-1">
      <button
        type="button"
        onClick={handleDownload}
        disabled={busy}
        className="inline-flex min-h-11 items-center justify-center rounded-full bg-cobalt px-6 text-sm font-medium text-paper transition-colors hover:bg-cobalt-deep disabled:cursor-not-allowed disabled:opacity-60"
      >
        {busy ? "Preparing PDF..." : "Download Quote PDF"}
      </button>
      {error && <span className="text-xs text-red-700">{error}</span>}
    </div>
  );
}
