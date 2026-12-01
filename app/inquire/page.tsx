import type { Metadata } from "next";
import { Suspense } from "react";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { InquireForm } from "@/components/inquire-form";

export const metadata: Metadata = {
  title: "Request a quote | Advocata Studios",
  description:
    "Share what you need for your business or church website, AI automation, or custom software and receive a clear fixed quote in SGD.",
};

function FormFallback() {
  return (
    <div className="rounded-2xl border border-rule bg-sheet p-6 sm:p-10">
      <div className="h-8 w-56 rounded bg-paper-deep" />
      <div className="mt-4 h-5 w-80 max-w-full rounded bg-paper-deep" />
      <div className="mt-8 space-y-4">
        <div className="h-12 rounded-lg bg-paper-deep" />
        <div className="h-12 rounded-lg bg-paper-deep" />
        <div className="h-28 rounded-lg bg-paper-deep" />
      </div>
    </div>
  );
}

export default function InquirePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main id="main" className="flex-1">
        <section className="mx-auto max-w-[84rem] px-4 py-14 sm:px-8 sm:py-20">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <h1 className="display text-[2.5rem] leading-[1.02] text-ink sm:text-[3.25rem]">
                Request a fixed quote
              </h1>
              <p className="mt-5 text-ink-soft">
                Tell me what you are building and how to reach you. I will read it personally and
                reply with a clear, fixed quote in SGD.
              </p>

              <div className="mt-8 border-t border-rule pt-6 text-base text-ink-soft">
                <p className="font-medium text-ink">What happens next</p>
                <ol className="mt-3 space-y-2.5">
                  <li className="flex gap-3">
                    <span className="tnum font-medium text-cobalt">01</span>
                    <span>I review your brief and check if anything needs a quick clarifying question.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="tnum font-medium text-cobalt">02</span>
                    <span>You receive a written PDF quote with line items, timeline and PayNow terms.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="tnum font-medium text-cobalt">03</span>
                    <span>No obligation until you confirm and put down the 50% deposit.</span>
                  </li>
                </ol>
              </div>
            </div>

            <div className="lg:col-span-8">
              <Suspense fallback={<FormFallback />}>
                <InquireForm />
              </Suspense>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
