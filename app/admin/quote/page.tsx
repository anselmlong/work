import type { Metadata } from "next";
import { QuoteBuilder } from "@/components/quote-builder";

export const metadata: Metadata = {
  title: "Quote Builder | Advocata Studios",
  description: "Internal quotation builder for Advocata Studios.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminQuotePage() {
  return <QuoteBuilder />;
}
