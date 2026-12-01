export const brandName = "Advocata Studios";
export const siteUrl = "https://work.anselmlong.com";
export const email = "anselmpius@gmail.com";
export const github = "https://github.com/anselmlong";

const whatsappNumber = "6588536376";
const greeting = "Hi Anselm, I found Advocata Studios and would like to talk about a project.";

export function whatsappHref(text: string = greeting) {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export function mailtoHref(subject: string, body?: string) {
  const query = [`subject=${encodeURIComponent(subject)}`];
  if (body) query.push(`body=${encodeURIComponent(body)}`);
  return `mailto:${email}?${query.join("&")}`;
}

export const lanes = [
  {
    id: "websites",
    name: "Websites",
    price: "From S$79/mo",
    pitch: "Business and church websites that look right on a phone and bring in enquiries or signups, with hosting and updates handled.",
    items: ["Business & parish sites", "Booking & event signups", "Payments", "WhatsApp lead alerts"],
  },
  {
    id: "software",
    name: "Bots & automations",
    price: "From S$800 + S$79/mo",
    pitch: "WhatsApp and Telegram bots, ministry tools and internal dashboards that replace the spreadsheet, the inbox and the manual step.",
    items: ["WhatsApp & Telegram bots", "Internal & ministry tools", "Dashboards", "Hosting & monitoring"],
  },
  {
    id: "ai",
    name: "AI chatbots & assistants",
    price: "From S$1,200 + S$99/mo",
    pitch: "Assistants trained on your docs, pricing, menus or weekly bulletins, hosted and kept up to date every month.",
    items: ["Customer & parish chatbots", "Bulletin & document assistants", "Workflow automation"],
  },
] as const;

export type LaneId = (typeof lanes)[number]["id"];

export const rates = [
  "monthly one-pager: s$79/mo (s$190 setup, care included, 12-month minimum)",
  "monthly up to 5 pages: s$139/mo (s$290 setup, care included, 12-month minimum)",
  "one-off builds: s$490 one-pager, s$990 up to 5 pages (+ s$39/mo care plan)",
  "care plan includes: hosting, ssl, backups, up to 30 min/mo of small text and photo updates (does not roll over)",
  "edits outside a plan: s$35/hr",
  "add-ons: extra page s$120, booking flow s$290, payments from s$350, whatsapp lead-alert bot s$180",
] as const;

export const terms =
  "50% deposit on setup or one-off builds, 50% before go-live, paynow or card. cancel monthly plans after 12 months with full code handover, or buy out early anytime.";
