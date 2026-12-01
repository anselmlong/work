# Product

Brief updated for the Advocata Studios rebrand and `/inquire` fixed-quote pipeline.

## Platform

web

## Users

Primary: small business owners and managers in Singapore (shops, clinics, tuition centres, F&B, contractors) and church or ministry leaders (parish offices, event coordinators, community ministries). They want affordable websites, custom tools or practical AI automation and judge the studio on whether one capable engineer is accountable. They read on a laptop as often as a phone.

## Product Purpose

The studio site for Advocata Studios, run directly by Anselm Long. A visitor should leave thinking "this engineer knows what he is doing" and either submit a project brief at `/inquire` or send a WhatsApp or email message about a real project.

## Offer

Three service lanes, in this order:

1. **Websites.** Business and parish sites, booking and event signups, payments, WhatsApp lead alerts. Monthly plans from S$79/mo (care included) or one-off builds from S$490 (+ S$39/mo care).
2. **Bots & automations.** WhatsApp and Telegram bots, internal and ministry tools, dashboards. From S$800 setup + S$79/mo, fixed quote after a call.
3. **AI chatbots & assistants.** Assistants trained on business docs, menus, pricing or weekly parish bulletins, hosted and updated monthly. From S$1,200 setup + S$99/mo, fixed quote after a call. Proven by the live demo on the site.

Website rate card: monthly one-pager s$79/mo (s$190 setup, care included, 12-month minimum); monthly up to 5 pages s$139/mo (s$290 setup, care included, 12-month minimum); one-off builds s$490 one-pager, s$990 up to 5 pages (+ s$39/mo care plan); care plan includes hosting, ssl, backups, up to 30 min/mo of small text and photo updates (does not roll over); edits outside a plan s$35/hr; add-ons extra page s$120, booking flow s$290, payments from s$350, WhatsApp lead-alert bot s$180. Terms: 50% deposit on setup or one-off builds, 50% before go-live, PayNow or card. Cancel monthly plans after 12 months with full code handover, or buy out early anytime. All prices SGD, GST not included.

Website FAQ points stay: the client owns the site; if Anselm disappears, everything is in their name plus a handover doc; copywriting, photos, domain purchase, email, branding and ads are not included. Contact forms come with a privacy notice, PDPA-friendly.

## Signature feature: live AI demo

"What could AI do for your business or church?" The visitor describes their business, church or ministry in a sentence or two (e.g. "Dental clinic, 6 staff, bookings by phone" or "Church office, weekly bulletins and volunteer rosters"). The site returns three concrete, plain-language software or automation ideas, each with what it does, what it saves, and a rough size (small / medium / larger). It ends with "Turn this into a quote" linking to `/inquire?package=ai&context=...`, alongside WhatsApp and email with the context pre-filled.

- Claude Haiku through OpenRouter's OpenAI-compatible chat completions endpoint, called with plain fetch from a Next.js route handler. Key in `OPENROUTER_API_KEY`; model in `OPENROUTER_MODEL`, default `anthropic/claude-haiku-4.5`.
- Input capped (about 300 characters), output capped, per-IP rate limit, graceful error and fallback copy. No storage of what visitors type.

## Structure

- Home page: hero, three service lanes (each linking to `/inquire?package=...`), live demo, selected work, how I work, pricing sheet (with quote links for one-pager, 5-page and custom builds), about, FAQ, contact.
- Project brief and quote pipeline: `/inquire` (accepts optional `package` and `context` query parameters) and `/admin/quote` for generating client-ready quotes.
- Case study pages for three flagships: Photos booking site (photos.anselmlong.com), Scallion (scallion.io), MassGoWhere (massgowhere.com). Each: the problem, what was built, how it works, what it enables. Real screenshots only. No invented numbers.
- Other live work as a compact list: Kopitype, Computah, Optifiner, Canvas scraper, Telegram bots, anselmlong.com.

## Contact

- Primary brief form: `/inquire`.
- WhatsApp: wa.me/6588536376 button with a pre-filled greeting. The number is not printed as text.
- Email: mailto:anselmpius@gmail.com.
- GitHub https://github.com/anselmlong.
- No Ko-fi link on this site.

## Brand Commitments

Studio name: Advocata Studios. Run directly by Anselm Long, independent software engineer in Singapore. Voice: plain, confident, professional, sentence case, first person "I" where Anselm speaks directly. Experience that may be stated: software engineering at Visa and Open Government Products (GovTech). Do not name SAGE. No photo of Anselm. Headline is outcome-led, e.g. "Websites and AI that take work off your plate."

## Hard rules

- Do not say he is a student. Do not invent years, client counts, testimonials, results or stats.
- No em dashes. No hype words.
- Vercel Analytics allowed. Server routes allowed for the AI demo (`/api/ideas`) and the inquiry pipeline (`/api/inquire`). Everything else static.
- Site URL: https://work.anselmlong.com (until a custom domain is pointed). Stack: Next.js App Router, Tailwind, TypeScript.

## Design direction

Fresh design, not the old timber/brass look. Light editorial: warm off-white, strong serif display headlines, a clean sans for body, generous whitespace, one confident accent colour. Premium consultancy feel. Restrained motion that never blocks content. Large readable body text for older eyes.

## Accessibility

WCAG AA contrast. Visible focus. Keyboard access. prefers-reduced-motion respected. Touch targets at least 44px. Works at 390px and 1280px.
