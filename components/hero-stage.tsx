"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, type PointerEvent } from "react";
import { ArrowIcon, WhatsAppIcon } from "./icons";
import { whatsappHref } from "@/lib/site";

const PRESETS = [
  { label: "Advocata", text: "Advocata", wght: 640, wdth: 94 },
  { label: "Bold", text: "Stand out.", wght: 800, wdth: 100 },
  { label: "Editorial", text: "Your brand.", wght: 340, wdth: 78 },
] as const;

const MIN_WGHT = 200;
const MAX_WGHT = 800;
const MIN_WDTH = 75;
const MAX_WDTH = 100;

export function HeroStage() {
  const stageRef = useRef<HTMLDivElement>(null);
  const wghtId = useId();
  const wdthId = useId();

  const [specimenText, setSpecimenText] = useState("Advocata");
  const [wght, setWght] = useState(640);
  const [wdth, setWdth] = useState(94);
  const [pointerTracking, setPointerTracking] = useState(true);
  const [isTrackingNow, setIsTrackingNow] = useState(false);

  const reducedMotionRef = useRef(false);

  useEffect(() => {
    reducedMotionRef.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (!pointerTracking || reducedMotionRef.current) return;
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = Math.max(0, Math.min(1, (event.clientX - rect.left) / Math.max(1, rect.width)));
    const ny = Math.max(0, Math.min(1, (event.clientY - rect.top) / Math.max(1, rect.height)));

    const nextWght = Math.round(MIN_WGHT + nx * (MAX_WGHT - MIN_WGHT));
    const nextWdth = Math.round(MAX_WDTH - ny * (MAX_WDTH - MIN_WDTH));
    setWght(nextWght);
    setWdth(nextWdth);
    setIsTrackingNow(true);
  }

  function handlePointerLeave() {
    setIsTrackingNow(false);
  }

  const wghtPct = ((wght - MIN_WGHT) / (MAX_WGHT - MIN_WGHT)) * 100;
  const wdthPct = ((wdth - MIN_WDTH) / (MAX_WDTH - MIN_WDTH)) * 100;
  const activeSpecimen = specimenText.trim() || "Advocata";

  return (
    <section aria-labelledby="hero-title" className="border-b border-rule bg-paper">
      <div className="mx-auto max-w-[88rem] px-4 sm:px-8">
        <div className="grid lg:grid-cols-12">
          {/* Left column: clear offer and actions */}
          <div className="flex flex-col justify-between py-10 sm:py-12 lg:col-span-5 lg:border-r lg:border-rule lg:py-12 lg:pr-10">
            <div>
              <h1
                id="hero-title"
                className="display text-[2.85rem] leading-[0.98] text-ink sm:text-[3.75rem] lg:text-[4.2rem]"
                style={{
                  fontVariationSettings: `"wght" ${Math.max(480, Math.min(760, wght))}, "wdth" ${wdth}, "opsz" 72`,
                }}
              >
                We advocate for your brand.
              </h1>

              <p className="mt-5 max-w-[44ch] text-[1.0625rem] leading-relaxed text-ink-soft">
                Websites, WhatsApp &amp; Telegram bots, and AI assistants for Singapore small
                businesses. Built fast, hosted and cared for every month so you never worry about
                the tech.
              </p>

              <div className="mt-7 flex flex-col gap-2.5 sm:max-w-[23rem]">
                <Link
                  href="/inquire"
                  className="inline-flex min-h-12 items-center justify-between rounded-[4px] bg-cobalt px-5 text-base font-medium text-paper transition-colors hover:bg-cobalt-deep"
                >
                  <span>Start a project</span>
                  <ArrowIcon />
                </Link>
                <a
                  href={whatsappHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center justify-between rounded-[4px] border border-rule bg-paper-deep/70 px-5 text-base font-medium text-ink transition-colors hover:border-cobalt hover:text-cobalt"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <WhatsAppIcon />
                    Message on WhatsApp
                  </span>
                  <ArrowIcon />
                  <span className="sr-only"> (opens WhatsApp in a new tab)</span>
                </a>
                <Link
                  href="#demo"
                  className="inline-flex min-h-11 items-center gap-2 pt-1 text-sm font-medium text-cobalt underline decoration-cobalt/40 hover:decoration-cobalt"
                >
                  Try the live AI ideas demo
                  <ArrowIcon />
                </Link>
              </div>
            </div>

            <div className="mt-8 border-t border-rule pt-4 text-sm text-ink-soft">
              <p className="font-medium text-ink">Run directly by Anselm Long, Singapore</p>
              <p className="mt-0.5">
                Software engineering experience at Visa and Open Government Products (GovTech).
              </p>
            </div>
          </div>

          {/* Right column: live interactive variable-type specimen */}
          <div className="flex flex-col border-t border-rule py-8 lg:col-span-7 lg:border-t-0 lg:py-10 lg:pl-10">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-rule pb-4">
              <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Specimen presets">
                {PRESETS.map((preset) => {
                  const active =
                    specimenText === preset.text &&
                    Math.abs(wght - preset.wght) < 25 &&
                    Math.abs(wdth - preset.wdth) < 4;
                  return (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => {
                        setSpecimenText(preset.text);
                        setWght(preset.wght);
                        setWdth(preset.wdth);
                      }}
                      className={`min-h-10 rounded-[4px] border px-3 text-xs font-medium transition-colors ${
                        active
                          ? "border-cobalt bg-cobalt text-paper"
                          : "border-rule bg-paper text-ink-soft hover:border-ink hover:text-ink"
                      }`}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => setPointerTracking((v) => !v)}
                aria-pressed={pointerTracking}
                className={`min-h-10 rounded-[4px] border px-3 font-mono text-xs transition-colors ${
                  pointerTracking
                    ? "border-cobalt/40 bg-cobalt-wash/50 text-cobalt"
                    : "border-rule bg-paper text-ink-soft hover:border-ink hover:text-ink"
                }`}
              >
                {pointerTracking ? "POINTER LIVE: ON" : "POINTER LIVE: OFF"}
              </button>
            </div>

            {/* Interactive specimen plate */}
            <div
              ref={stageRef}
              onPointerMove={handlePointerMove}
              onPointerLeave={handlePointerLeave}
              className="relative flex min-h-[17rem] flex-1 flex-col justify-between overflow-hidden bg-paper-deep/45 px-5 py-8 sm:min-h-[21rem] sm:px-8"
            >
              {/* Architectural typographic measurement guides */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-[20%] border-t border-dashed border-rule"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-[28%] border-t border-rule"
              />

              {/* Editable monumental variable specimen */}
              <div className="relative z-10 my-auto w-full pr-10">
                <label htmlFor="brand-specimen-input" className="sr-only">
                  Type your business name to preview it in the live specimen
                </label>
                <input
                  id="brand-specimen-input"
                  type="text"
                  value={specimenText}
                  maxLength={24}
                  onChange={(e) => setSpecimenText(e.target.value)}
                  aria-label="Type your brand name"
                  className="display w-full bg-transparent text-[clamp(3.3rem,8.8vw,7.8rem)] leading-[0.95] text-ink outline-none placeholder:text-ink-soft/40"
                  style={{
                    fontVariationSettings: `"wght" ${wght}, "wdth" ${wdth}, "opsz" 96`,
                  }}
                />
                <p className="mt-3 font-mono text-xs text-ink-soft">
                  {isTrackingNow
                    ? `LIVE POINTER · ${activeSpecimen.toUpperCase()}`
                    : "MOVE CURSOR ACROSS OR CLICK ABOVE TO TYPE YOUR BRAND NAME"}
                </p>
              </div>

              {/* Live breathing glyph strip */}
              <p
                aria-hidden="true"
                className="relative z-10 mt-6 truncate border-t border-rule/80 pt-3 pr-10 text-sm tracking-[0.22em] text-ink/70"
                style={{
                  fontFamily: "var(--font-display)",
                  fontVariationSettings: `"wght" ${wght}, "wdth" ${wdth}, "opsz" 24`,
                }}
              >
                ABCDEFGHIJKLMNOPQRSTUVWXYZ 0123456789
              </p>

              {/* Vertical cobalt axis gauge (exact foundry grammar) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-8 right-5 flex flex-col items-center justify-between"
              >
                <span className="font-mono text-[10px] text-ink-soft">{MAX_WDTH}</span>
                <div className="relative my-2 w-px flex-1 bg-cobalt/35">
                  <span
                    className="absolute left-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cobalt transition-[top] duration-75"
                    style={{ top: `${100 - wdthPct}%` }}
                  />
                </div>
                <span className="font-mono text-[10px] text-ink-soft">{MIN_WDTH}</span>
              </div>
            </div>

            {/* Live variable axis sliders and coordinate readout */}
            <div className="grid gap-5 border-t border-rule pt-5 sm:grid-cols-2">
              <div>
                <div className="flex items-center justify-between font-mono text-xs">
                  <label htmlFor={wghtId} className="text-ink-soft">
                    WEIGHT AXIS
                  </label>
                  <span className="tnum font-medium text-ink">wght {wght}</span>
                </div>
                <div className="mt-3">
                  <input
                    id={wghtId}
                    type="range"
                    min={MIN_WGHT}
                    max={MAX_WGHT}
                    value={wght}
                    onChange={(e) => {
                      setPointerTracking(false);
                      setWght(Number(e.target.value));
                    }}
                    className="specimen-range"
                  />
                </div>
                <div className="mt-1.5 flex justify-between font-mono text-[11px] text-ink-soft">
                  <span>{MIN_WGHT}</span>
                  <span>{Math.round(wghtPct)}%</span>
                  <span>{MAX_WGHT}</span>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between font-mono text-xs">
                  <label htmlFor={wdthId} className="text-ink-soft">
                    WIDTH AXIS
                  </label>
                  <span className="tnum font-medium text-ink">wdth {wdth}</span>
                </div>
                <div className="mt-3">
                  <input
                    id={wdthId}
                    type="range"
                    min={MIN_WDTH}
                    max={MAX_WDTH}
                    value={wdth}
                    onChange={(e) => {
                      setPointerTracking(false);
                      setWdth(Number(e.target.value));
                    }}
                    className="specimen-range"
                  />
                </div>
                <div className="mt-1.5 flex justify-between font-mono text-[11px] text-ink-soft">
                  <span>{MIN_WDTH}</span>
                  <span>{Math.round(wdthPct)}%</span>
                  <span>{MAX_WDTH}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
