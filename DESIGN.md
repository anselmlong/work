---
name: Advocata Studios
description: A Swiss foundry interactive type specimen for Advocata Studios, run by Anselm Long in Singapore.
colors:
  paper: "#fafaf8"
  paper-deep: "#f0f0ee"
  sheet: "#ffffff"
  ink: "#0d0d0d"
  ink-soft: "#52565e"
  rule: "#d8d8d6"
  cobalt: "#1e40af"
  cobalt-deep: "#17308a"
  cobalt-wash: "#dbe4ff"
  obsidian: "#0d0d0d"
typography:
  display:
    fontFamily: "Commissioner, ui-sans-serif, sans-serif"
    fontWeight: 600
    lineHeight: 1.02
    letterSpacing: "-0.028em"
    sizes: ["1.35rem", "1.5rem", "1.6rem", "1.75rem", "1.9rem", "2rem", "2.25rem", "2.4rem", "2.5rem", "2.6rem", "2.85rem", "2.9rem", "3.4rem", "3.75rem", "4rem", "4.2rem"]
  body:
    fontFamily: "Geist, ui-sans-serif, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
    sizes: ["0.75rem", "0.875rem", "1rem", "1.0625rem", "1.125rem"]
  mono:
    fontFamily: "Geist Mono, ui-monospace, monospace"
    sizes: ["10px", "11px", "0.75rem", "0.875rem"]
rounded:
  control: "4px"
  tag: "3px"
  bar: "1px"
spacing:
  gutter-mobile: "16px"
  gutter-desktop: "32px"
  section-mobile: "80px"
  section-desktop: "112px"
  max-width: "88rem"
components:
  button-primary:
    backgroundColor: "{colors.cobalt}"
    textColor: "{colors.paper}"
    rounded: "{rounded.control}"
    minHeight: "44px"
  button-primary-hover:
    backgroundColor: "{colors.cobalt-deep}"
  button-secondary:
    backgroundColor: "{colors.paper-deep}"
    textColor: "{colors.ink}"
    borderColor: "{colors.rule}"
    rounded: "{rounded.control}"
---

## Overview

Advocata Studios is set as an interactive Swiss foundry type specimen (`seed: d656021e`, challenger `variable-font-specimen`). Uncoated foundry white (`#FAFAF8`) and matte secondary (`#F0F0EE`) surfaces are partitioned strictly by 1px architectural hairlines (`#D8D8D6`), with pure ink (`#0D0D0D`) for copy and Swiss cobalt (`#1E40AF`) reserved for active controls, pricing emphasis, and live axis indicators.

## Typography & Interaction

- **Display:** `Commissioner` variable font (`wght` 100..900, `FLAR` 0..100, `VOLM` 0..100, `slnt` -12..0). In the hero specimen plate, moving the pointer across the stage continuously interpolates `wght` (hairline to black) and `FLAR` (clean Swiss grotesque to sculpted flared terminals) in real time, synced with live `WEIGHT AXIS` and `FLARE AXIS` sliders, a vertical cobalt axis gauge, a breathing glyph strip, and an editable brand-name input so visitors can test their own business name live.
- **Body:** `Geist` at 17px (`1.0625rem`) with 1.6 line height.
- **Mono:** `Geist Mono` reserved strictly for axis coordinates, tabular SGD prices, hostnames, and character counts.

## Layout & Surfaces

- Zero drop-shadow SaaS cards, zero gradient text, zero eyebrow labels above headings, zero pulsing status-dot pills or dot-grid backgrounds.
- All multi-column regions (hero, services, pricing, process, AI demo results) use flat hairline-divided architectural grids (`border border-rule` with `divide-x divide-rule`).
- Primary buttons use crisp `4px` corners with full-width label-left / arrow-right alignment.
- Two contrasting dark obsidian (`#0D0D0D`) bands anchor the live AI ideas demo and the closing contact CTA.

## Rules

- No em dashes anywhere in copy or AI demo output.
- No invented client counts, years, stats, or testimonials.
- Do not print the WhatsApp number as text (links only).
- Respect `prefers-reduced-motion` and keep 44px+ touch targets and WCAG AA contrast across 390px and 1280px.
