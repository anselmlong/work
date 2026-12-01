"use client";

import Link from "next/link";
import { useId, useRef, useState, type CSSProperties, type FormEvent } from "react";
import { maxLength, minLength, type Idea, type IdeasResponse } from "@/lib/ideas";
import { mailtoHref, whatsappHref } from "@/lib/site";
import { ArrowIcon, MailIcon, WhatsAppIcon } from "./icons";

type State =
  | { kind: "idle" }
  | { kind: "loading" }
  | { kind: "ready"; ideas: Idea[]; description: string }
  | { kind: "error"; message: string; description: string };

const requestTimeoutMs = 20_000;

const examples = [
  "Dental clinic, 6 staff, bookings by phone",
  "Renovation contractor, quotes sent over WhatsApp",
  "Tuition centre, parents keep asking about class schedules",
];

const sizeLabel: Record<Idea["size"], string> = {
  small: "Small build",
  medium: "Medium build",
  larger: "Larger build",
};

const sizeSteps: Record<Idea["size"], number> = { small: 1, medium: 2, larger: 3 };

function enquiry(description: string, ideas?: Idea[]) {
  const lines = [
    "Hi Advocata Studios, I tried the AI ideas demo on your site.",
    `My business: ${description}`,
  ];
  if (ideas) lines.push(`Ideas I would like to talk about: ${ideas.map((idea) => idea.title).join("; ")}`);
  return lines.join("\n");
}

function inquireHref(description: string, ideas?: Idea[]) {
  const summary = ideas
    ? `${description}. Ideas of interest: ${ideas.map((idea) => idea.title).join("; ")}`
    : description;
  return `/inquire?package=ai&context=${encodeURIComponent(summary.slice(0, 500))}`;
}

function TalkButtons({ description, ideas }: { description: string; ideas?: Idea[] }) {
  const text = enquiry(description, ideas);
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
      <Link
        href={inquireHref(description, ideas)}
        className="inline-flex min-h-12 items-center justify-between gap-3 whitespace-nowrap rounded-[4px] bg-cobalt px-5 text-sm font-medium text-paper transition-colors hover:bg-cobalt-deep"
      >
        <span>Turn this into a quote</span>
        <ArrowIcon />
      </Link>
      <a
        href={whatsappHref(text)}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-[4px] border border-white/25 px-5 text-sm font-medium text-paper transition-colors hover:border-paper hover:bg-white/10"
      >
        <WhatsAppIcon />
        WhatsApp me
        <span className="sr-only"> (opens WhatsApp in a new tab)</span>
      </a>
      <a
        href={mailtoHref("AI ideas for my business", text)}
        className="inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-[4px] border border-white/25 px-5 text-sm font-medium text-paper transition-colors hover:border-paper hover:bg-white/10"
      >
        <MailIcon />
        Email
      </a>
    </div>
  );
}

function SizeMeter({ size }: { size: Idea["size"] }) {
  const steps = sizeSteps[size];
  return (
    <span className="inline-flex items-center gap-2 font-mono text-xs text-ink-soft">
      <span aria-hidden="true" className="flex gap-1">
        {[1, 2, 3].map((n) => (
          <span key={n} className={`h-2 w-4 rounded-[1px] ${n <= steps ? "bg-cobalt" : "bg-rule"}`} />
        ))}
      </span>
      {sizeLabel[size]}
    </span>
  );
}

export function IdeasDemo() {
  const inputId = useId();
  const hintId = useId();
  const [description, setDescription] = useState("");
  const [state, setState] = useState<State>({ kind: "idle" });
  const length = description.trim().length;
  const loading = state.kind === "loading";
  const inFlight = useRef(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (loading || inFlight.current) return;
    const text = description.trim();
    if (text.length < minLength) {
      setState({
        kind: "error",
        message: "Add a few words about your business first.",
        description: text,
      });
      return;
    }
    inFlight.current = true;
    setState({ kind: "loading" });
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), requestTimeoutMs);
    try {
      const res = await fetch("/api/ideas", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ description: text }),
        signal: controller.signal,
      });
      const body = (await res.json().catch(() => null)) as IdeasResponse | null;
      if (body?.ok) {
        setState({ kind: "ready", ideas: body.ideas, description: text });
      } else if (body?.reason === "unavailable") {
        setState({
          kind: "error",
          message:
            "The live demo is resting right now. Send me the same description and I will reply with ideas myself.",
          description: text,
        });
      } else {
        setState({
          kind: "error",
          message: body?.message ?? "Something went wrong on my side. Try again in a moment.",
          description: text,
        });
      }
    } catch {
      setState({
        kind: "error",
        message: controller.signal.aborted
          ? "That took too long to come back. Try again in a moment."
          : "The request did not go through. Check your connection and try again.",
        description: text,
      });
    } finally {
      clearTimeout(timeout);
      inFlight.current = false;
    }
  }

  return (
    <section id="demo" aria-labelledby="demo-title" className="on-dark border-b border-rule bg-obsidian text-paper">
      <div className="mx-auto max-w-[88rem] px-4 py-20 sm:px-8 sm:py-28">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <h2 id="demo-title" className="display text-[2.4rem] text-paper sm:text-[3.4rem]">
              What could AI do for your business?
            </h2>
            <p className="mt-5 max-w-[44ch] text-paper/80">
              Describe your business in a sentence or two. You get three concrete ideas in plain
              language: what each one does, what it saves you, and roughly how big a job it is.
            </p>
            <p className="mt-4 max-w-[44ch] font-mono text-xs text-paper/60">
              LIVE MODEL OUTPUT · NOTHING YOU TYPE IS STORED ON THIS SITE
            </p>
          </div>

          <form onSubmit={submit} className="lg:col-span-7" aria-busy={loading}>
            <label htmlFor={inputId} className="block text-sm font-medium text-paper/90">
              Your business
            </label>
            <div className="demo-sheet mt-2.5 rounded-[4px] border border-white/20 bg-paper text-ink focus-within:border-cobalt">
              <textarea
                id={inputId}
                aria-describedby={hintId}
                value={description}
                onChange={(event) => setDescription(event.target.value.slice(0, maxLength))}
                maxLength={maxLength}
                rows={3}
                placeholder="For example: dental clinic, 6 staff, bookings by phone"
                className="block w-full resize-none bg-transparent px-4 py-3.5 text-lg leading-snug placeholder:text-ink-soft focus:outline-none"
              />
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-rule px-4 py-2.5">
                <span id={hintId} className="tnum font-mono text-xs text-ink-soft">
                  {length} / {maxLength}
                </span>
                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-[4px] bg-cobalt px-5 text-sm font-medium text-paper transition-colors hover:bg-cobalt-deep disabled:cursor-wait disabled:opacity-70"
                >
                  <span>{loading ? "Thinking it through" : "Show me three ideas"}</span>
                  <ArrowIcon />
                </button>
              </div>
            </div>
            <div className="mt-4">
              <p className="text-xs text-paper/65">Try an example:</p>
              <ul className="mt-2 flex flex-wrap gap-2">
                {examples.map((example) => (
                  <li key={example}>
                    <button
                      type="button"
                      onClick={() => setDescription(example)}
                      className="inline-flex min-h-10 items-center rounded-[4px] border border-white/20 px-3.5 py-1.5 text-left text-sm text-paper/85 transition-colors hover:border-paper hover:bg-white/10"
                    >
                      {example}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </form>
        </div>

        <div aria-live="polite" className="mt-14">
          {state.kind === "loading" && (
            <div>
              <p className="sr-only">Writing three ideas for your business.</p>
              <ul className="grid border border-white/15 md:grid-cols-3 md:divide-x md:divide-white/15" aria-hidden="true">
                {[0, 1, 2].map((n) => (
                  <li key={n} className="bg-paper p-6">
                    <div className="shimmer h-6 w-3/4 rounded-[2px]" />
                    <div className="shimmer mt-5 h-4 w-full rounded-[2px]" />
                    <div className="shimmer mt-2.5 h-4 w-5/6 rounded-[2px]" />
                    <div className="shimmer mt-7 h-4 w-2/3 rounded-[2px]" />
                  </li>
                ))}
              </ul>
            </div>
          )}

          {state.kind === "ready" && (
            <div>
              <h3 className="sr-only">Three ideas for your business</h3>
              <ol className="grid border border-rule bg-paper text-ink md:grid-cols-3 md:divide-x md:divide-rule">
                {state.ideas.map((idea, index) => (
                  <li
                    key={index}
                    style={{ "--i": index } as CSSProperties}
                    className="sheet-in flex flex-col border-b border-rule p-6 md:border-b-0 sm:p-7"
                  >
                    <h4 className="display text-[1.5rem] leading-tight text-ink">{idea.title}</h4>
                    <dl className="mt-5 space-y-4 text-sm leading-relaxed">
                      <div>
                        <dt className="font-semibold text-ink">What it does</dt>
                        <dd className="mt-1 text-ink-soft">{idea.does}</dd>
                      </div>
                      <div>
                        <dt className="font-semibold text-ink">What it saves</dt>
                        <dd className="mt-1 text-ink-soft">{idea.saves}</dd>
                      </div>
                    </dl>
                    <div className="mt-auto pt-6">
                      <SizeMeter size={idea.size} />
                    </div>
                  </li>
                ))}
              </ol>
              <div className="mt-8 flex flex-col gap-5 border-t border-white/15 pt-7 lg:flex-row lg:items-center lg:justify-between">
                <p className="max-w-[46ch] text-sm text-paper/80">
                  These are starting points. On a call we work out which one is worth building first,
                  and you get a fixed quote.
                </p>
                <TalkButtons description={state.description} ideas={state.ideas} />
              </div>
            </div>
          )}

          {state.kind === "error" && (
            <div className="flex flex-col gap-5 rounded-[4px] border border-white/25 p-6 lg:flex-row lg:items-center lg:justify-between">
              <p className="max-w-[52ch] text-base">{state.message}</p>
              {state.description.length >= minLength && <TalkButtons description={state.description} />}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
