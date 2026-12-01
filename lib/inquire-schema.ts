export const AUDIENCE_OPTIONS = [
  { id: "small-business", label: "Small business" },
  { id: "church-ministry", label: "Church or ministry" },
  { id: "individual-other", label: "Individual / other" },
] as const;

export type AudienceType = (typeof AUDIENCE_OPTIONS)[number]["id"];

export const SERVICE_OPTIONS = [
  {
    id: "monthly",
    label: "Monthly one-pager (S$79/mo + S$190 setup)",
    shortLabel: "Monthly one-page website",
    priceLabel: "S$79/mo + S$190 setup",
    defaultPrice: 190,
    isWebsite: true,
    lineDescription: "One-page website setup (monthly plan: S$79/mo care included, 12-month min)",
  },
  {
    id: "monthly-five-page",
    label: "Monthly 5-page site (S$139/mo + S$290 setup)",
    shortLabel: "Monthly 5-page website",
    priceLabel: "S$139/mo + S$290 setup",
    defaultPrice: 290,
    isWebsite: true,
    lineDescription: "Up to 5-page website setup (monthly plan: S$139/mo care included, 12-month min)",
  },
  {
    id: "one-pager",
    label: "One-off website, 1 page (S$490 + S$39/mo care)",
    shortLabel: "One-page website",
    priceLabel: "S$490 + S$39/mo care",
    defaultPrice: 490,
    isWebsite: true,
    lineDescription: "One-page website design and build",
  },
  {
    id: "five-page",
    label: "One-off website, up to 5 pages (S$990 + S$39/mo care)",
    shortLabel: "Up to 5-page website",
    priceLabel: "S$990 + S$39/mo care",
    defaultPrice: 990,
    isWebsite: true,
    lineDescription: "Up to 5-page website design and build",
  },
  {
    id: "software",
    label: "Bots & automations (from S$800 + S$79/mo)",
    shortLabel: "Bots & automations",
    priceLabel: "From S$800 + S$79/mo",
    defaultPrice: 800,
    isWebsite: false,
    lineDescription: "WhatsApp / Telegram bot or internal tool setup",
  },
  {
    id: "ai",
    label: "AI chatbot & assistant (from S$1,200 + S$99/mo)",
    shortLabel: "AI chatbot & assistant",
    priceLabel: "From S$1,200 + S$99/mo",
    defaultPrice: 1200,
    isWebsite: false,
    lineDescription: "AI chatbot and assistant setup (trained on your docs)",
  },
  {
    id: "not-sure",
    label: "Not sure yet, help me scope it",
    shortLabel: "Scoping & recommendation",
    priceLabel: "Fixed quote after chat",
    defaultPrice: 0,
    isWebsite: false,
    lineDescription: "Project design and build (scope TBC)",
  },
] as const;

export type ServiceOptionId = (typeof SERVICE_OPTIONS)[number]["id"];

export const ADDON_OPTIONS = [
  {
    id: "booking",
    label: "Booking flow (+S$290)",
    shortLabel: "Booking flow",
    price: 290,
    lineDescription: "Booking flow integration",
  },
  {
    id: "payments",
    label: "Payments (+S$350)",
    shortLabel: "Payments",
    price: 350,
    lineDescription: "Payments integration",
  },
  {
    id: "whatsapp-bot",
    label: "WhatsApp lead-alert bot (+S$180)",
    shortLabel: "WhatsApp lead-alert bot",
    price: 180,
    lineDescription: "WhatsApp lead-alert bot",
  },
  {
    id: "care-plan",
    label: "Care plan (S$39/mo)",
    shortLabel: "Care plan (monthly)",
    price: 39,
    lineDescription: "Care plan (monthly: hosting, SSL, backups, 30 min edits)",
  },
] as const;

export type AddonId = (typeof ADDON_OPTIONS)[number]["id"];

export const TIMELINE_OPTIONS = [
  { id: "asap", label: "As soon as possible" },
  { id: "within-month", label: "Within a month" },
  { id: "one-to-three-months", label: "1 to 3 months" },
  { id: "exploring", label: "Just exploring" },
] as const;

export type TimelineId = (typeof TIMELINE_OPTIONS)[number]["id"];

export interface InquiryPayload {
  name: string;
  organization: string;
  audience: AudienceType;
  service: ServiceOptionId;
  addons: AddonId[];
  notes: string;
  timeline: TimelineId;
  whatsapp: string;
  email: string;
  source: string;
}

export interface StoredInquiry {
  inquiry: InquiryPayload;
  createdAt: string;
}

export interface QuoteLineItem {
  description: string;
  qty: number;
  unitPrice: number;
}

export interface QuoteDraft {
  quoteNumber: string;
  issueDate: string;
  validUntil: string;
  clientName: string;
  organization: string;
  clientEmail: string;
  clientWhatsapp: string;
  source: string;
  projectTitle: string;
  scopeSummary: string;
  lineItems: QuoteLineItem[];
  discount: number;
  discountLabel: string;
  terms: string;
  notes: string;
}

export const DEFAULT_QUOTE_TERMS =
  "50% deposit on setup or one-off builds, 50% before go-live, PayNow or card. Monthly plans can be billed monthly, quarterly or yearly, and cancelled after 12 months with full code handover. All prices in SGD. GST not included.";

export const DEFAULT_QUOTE_NOTES =
  "Copywriting, photos, domain purchase, email hosting, branding and ads are not included unless listed above. Care plan small edits cover up to 30 min/month of text and photo updates (does not roll over).";

export const QUOTE_PRESETS: ReadonlyArray<{
  label: string;
  description: string;
  unitPrice: number;
}> = [
  {
    label: "Monthly 1-pager (S$79/mo)",
    description: "Monthly one-page website plan (hosting, SSL, backups, 30 min edits/mo, 12-month min)",
    unitPrice: 79,
  },
  {
    label: "1-pager setup (S$190)",
    description: "One-page website setup fee",
    unitPrice: 190,
  },
  {
    label: "Monthly 5-page (S$139/mo)",
    description: "Monthly up to 5-page website plan (hosting, SSL, backups, 30 min edits/mo, 12-month min)",
    unitPrice: 139,
  },
  {
    label: "5-page setup (S$290)",
    description: "Up to 5-page website setup fee",
    unitPrice: 290,
  },
  {
    label: "One-off 1-pager (S$490)",
    description: "One-page website design and build (one-off)",
    unitPrice: 490,
  },
  {
    label: "One-off 5-page (S$990)",
    description: "Up to 5-page website design and build (one-off)",
    unitPrice: 990,
  },
  {
    label: "Care plan (S$39/mo)",
    description: "Website care plan (monthly: hosting, SSL, backups, 30 min edits/mo)",
    unitPrice: 39,
  },
  {
    label: "Bot setup (S$800)",
    description: "WhatsApp / Telegram bot or automation setup",
    unitPrice: 800,
  },
  {
    label: "Bot hosting (S$79/mo)",
    description: "Bot hosting, uptime monitoring and small monthly updates",
    unitPrice: 79,
  },
  {
    label: "AI chatbot setup (S$1,200)",
    description: "AI chatbot and assistant setup (trained on your docs)",
    unitPrice: 1200,
  },
  {
    label: "AI care (S$99/mo)",
    description: "AI assistant hosting, monitoring and monthly doc/FAQ updates",
    unitPrice: 99,
  },
  {
    label: "Booking flow (S$290)",
    description: "Booking flow integration",
    unitPrice: 290,
  },
  {
    label: "Payments (S$350)",
    description: "Payments integration",
    unitPrice: 350,
  },
  {
    label: "WhatsApp lead bot (S$180)",
    description: "WhatsApp lead-alert bot",
    unitPrice: 180,
  },
];

const audienceIds = new Set<string>(AUDIENCE_OPTIONS.map((item) => item.id));
const serviceIds = new Set<string>(SERVICE_OPTIONS.map((item) => item.id));
const addonIds = new Set<string>(ADDON_OPTIONS.map((item) => item.id));
const timelineIds = new Set<string>(TIMELINE_OPTIONS.map((item) => item.id));

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isWebsiteService(service: ServiceOptionId): boolean {
  return SERVICE_OPTIONS.find((item) => item.id === service)?.isWebsite ?? false;
}

export function normalizePackageParam(raw: string | null | undefined): ServiceOptionId {
  const value = (raw ?? "").trim().toLowerCase();
  if (value === "monthly" || value === "plan" || value === "websites") return "monthly";
  if (value === "monthly-five-page" || value === "monthly-5-page") return "monthly-five-page";
  if (value === "one-pager" || value === "one-page") return "one-pager";
  if (value === "five-page" || value === "5-page" || value === "multi-page") return "five-page";
  if (value === "ai" || value === "automation") return "ai";
  if (value === "software" || value === "custom-software" || value === "app" || value === "bots") {
    return "software";
  }
  if (value === "not-sure" || value === "scope") return "not-sure";
  return "monthly";
}

export function sanitizeSource(raw: unknown): string {
  if (typeof raw !== "string") return "website";
  const cleaned = raw.trim().toLowerCase().replace(/[^a-z0-9_-]/g, "").slice(0, 40);
  return cleaned || "website";
}

export function formatSourceLabel(source: string): string {
  const cleaned = sanitizeSource(source);
  if (cleaned === "carousell") return "Carousell";
  if (cleaned === "website") return "Website";
  if (cleaned === "referral") return "Referral";
  return cleaned
    .split(/[-_]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export function getAudienceLabel(id: AudienceType): string {
  return AUDIENCE_OPTIONS.find((item) => item.id === id)?.label ?? id;
}

export function getServiceOption(id: ServiceOptionId) {
  return SERVICE_OPTIONS.find((item) => item.id === id) ?? SERVICE_OPTIONS[0];
}

export function getAddonOption(id: AddonId) {
  return ADDON_OPTIONS.find((item) => item.id === id);
}

export function getTimelineLabel(id: TimelineId): string {
  return TIMELINE_OPTIONS.find((item) => item.id === id)?.label ?? id;
}

export function normalizeWhatsAppDigits(input: string): string | null {
  const digits = input.replace(/\D/g, "");
  if (digits.length === 8 && /^[689]/.test(digits)) {
    return `65${digits}`;
  }
  if (digits.length >= 10 && digits.length <= 15) {
    return digits;
  }
  return null;
}

export function buildSuggestedLineItems(inquiry: InquiryPayload): QuoteLineItem[] {
  const service = getServiceOption(inquiry.service);
  const items: QuoteLineItem[] = [
    {
      description: service.lineDescription,
      qty: 1,
      unitPrice: service.defaultPrice,
    },
  ];

  if (service.isWebsite) {
    for (const addonId of inquiry.addons) {
      const addon = getAddonOption(addonId);
      if (addon) {
        items.push({
          description: addon.lineDescription,
          qty: 1,
          unitPrice: addon.price,
        });
      }
    }
  }

  return items;
}

export function parseInquiryPayload(
  raw: unknown
):
  | { ok: true; data: InquiryPayload; honeypotTriggered: boolean }
  | { ok: false; error: string; fieldErrors: Record<string, string> } {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    return { ok: false, error: "Invalid request payload.", fieldErrors: {} };
  }

  const input = raw as Record<string, unknown>;
  const honeypot = typeof input.website_url === "string" ? input.website_url.trim() : "";

  const name = typeof input.name === "string" ? input.name.trim().slice(0, 120) : "";
  const organization =
    typeof input.organization === "string" ? input.organization.trim().slice(0, 140) : "";
  const audienceRaw = typeof input.audience === "string" ? input.audience.trim() : "";
  const serviceRaw = typeof input.service === "string" ? input.service.trim() : "";
  const timelineRaw = typeof input.timeline === "string" ? input.timeline.trim() : "";
  const notes = typeof input.notes === "string" ? input.notes.trim() : "";
  const whatsapp = typeof input.whatsapp === "string" ? input.whatsapp.trim().slice(0, 60) : "";
  const email = typeof input.email === "string" ? input.email.trim().slice(0, 160) : "";
  const source = sanitizeSource(input.source);

  const rawAddons = Array.isArray(input.addons) ? input.addons : [];
  const addons = Array.from(
    new Set(
      rawAddons.filter(
        (item): item is AddonId => typeof item === "string" && addonIds.has(item)
      )
    )
  );

  if (honeypot.length > 0) {
    return {
      ok: true,
      honeypotTriggered: true,
      data: {
        name: name || "Bot",
        organization,
        audience: "small-business",
        service: "one-pager",
        addons: [],
        notes: notes || "Honeypot submission",
        timeline: "exploring",
        whatsapp,
        email,
        source,
      },
    };
  }

  const fieldErrors: Record<string, string> = {};

  if (name.length < 1) {
    fieldErrors.name = "Please enter your name.";
  }

  if (!audienceIds.has(audienceRaw)) {
    fieldErrors.audience = "Please choose who this is for.";
  }

  if (!serviceIds.has(serviceRaw)) {
    fieldErrors.service = "Please pick what you need.";
  }

  if (!timelineIds.has(timelineRaw)) {
    fieldErrors.timeline = "Please choose a timeline.";
  }

  if (notes.length < 10) {
    fieldErrors.notes = "Please share a little more detail (at least 10 characters).";
  } else if (notes.length > 2000) {
    fieldErrors.notes = "Please keep your project notes under 2,000 characters.";
  }

  if (!whatsapp && !email) {
    fieldErrors.contact = "Please leave either a WhatsApp number or an email address.";
  }

  if (email && !EMAIL_RE.test(email)) {
    fieldErrors.email = "Please enter a valid email address.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    const firstError = Object.values(fieldErrors)[0] ?? "Please check the highlighted fields.";
    return { ok: false, error: firstError, fieldErrors };
  }

  const service = serviceRaw as ServiceOptionId;

  return {
    ok: true,
    honeypotTriggered: false,
    data: {
      name,
      organization,
      audience: audienceRaw as AudienceType,
      service,
      addons: isWebsiteService(service) ? addons : [],
      notes,
      timeline: timelineRaw as TimelineId,
      whatsapp,
      email,
      source,
    },
  };
}

export function formatDateISO(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function makeQuoteNumber(now: Date = new Date()): string {
  const year = now.getFullYear();
  const randomDigits = String(Math.floor(1000 + Math.random() * 9000));
  return `ADV-${year}-${randomDigits}`;
}

export function createEmptyQuoteDraft(): QuoteDraft {
  return {
    quoteNumber: "",
    issueDate: "",
    validUntil: "",
    clientName: "",
    organization: "",
    clientEmail: "",
    clientWhatsapp: "",
    source: "Website",
    projectTitle: "",
    scopeSummary: "",
    lineItems: [{ description: "One-page website design and build", qty: 1, unitPrice: 490 }],
    discount: 0,
    discountLabel: "",
    terms: DEFAULT_QUOTE_TERMS,
    notes: DEFAULT_QUOTE_NOTES,
  };
}

export function createBlankQuoteDraft(now: Date = new Date()): QuoteDraft {
  const valid = new Date(now);
  valid.setDate(valid.getDate() + 14);
  return {
    ...createEmptyQuoteDraft(),
    quoteNumber: makeQuoteNumber(now),
    issueDate: formatDateISO(now),
    validUntil: formatDateISO(valid),
  };
}

export function createQuoteDraftFromInquiry(
  inquiry: InquiryPayload,
  now: Date = new Date()
): QuoteDraft {
  const blank = createBlankQuoteDraft(now);
  const service = getServiceOption(inquiry.service);
  const orgPrefix = inquiry.organization ? `${inquiry.organization}: ` : "";
  return {
    ...blank,
    clientName: inquiry.name,
    organization: inquiry.organization,
    clientEmail: inquiry.email,
    clientWhatsapp: inquiry.whatsapp,
    source: formatSourceLabel(inquiry.source),
    projectTitle: `${orgPrefix}${service.shortLabel}`,
    scopeSummary: inquiry.notes,
    lineItems: buildSuggestedLineItems(inquiry),
  };
}

export function formatSGD(amount: number): string {
  const safe = Number.isFinite(amount) ? amount : 0;
  return `S$${safe.toLocaleString("en-SG", {
    minimumFractionDigits: safe % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  })}`;
}

export function formatDisplayDate(isoDate: string): string {
  if (!isoDate) return "";
  const parsed = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return parsed.toLocaleDateString("en-SG", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function bytesToBase64Url(bytes: Uint8Array): string {
  let binary = "";
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  const base64 =
    typeof btoa === "function" ? btoa(binary) : Buffer.from(bytes).toString("base64");
  return base64.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

function base64UrlToBytes(input: string): Uint8Array {
  const normalized = input.replace(/-/g, "+").replace(/_/g, "/");
  const padLength = (4 - (normalized.length % 4)) % 4;
  const padded = normalized + "=".repeat(padLength);
  if (typeof atob === "function") {
    const binary = atob(padded);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    return bytes;
  }
  return new Uint8Array(Buffer.from(padded, "base64"));
}

export function encodeStatelessInquiry(stored: StoredInquiry): string {
  const json = JSON.stringify(stored);
  const bytes = new TextEncoder().encode(json);
  return bytesToBase64Url(bytes);
}

export function decodeStatelessInquiry(encoded: string): StoredInquiry | null {
  try {
    const bytes = base64UrlToBytes(encoded);
    const json = new TextDecoder().decode(bytes);
    const raw = JSON.parse(json) as { inquiry?: unknown; createdAt?: unknown };
    const parsed = parseInquiryPayload(raw?.inquiry);
    if (!parsed.ok || parsed.honeypotTriggered) return null;
    return {
      inquiry: parsed.data,
      createdAt: typeof raw.createdAt === "string" ? raw.createdAt : new Date().toISOString(),
    };
  } catch {
    return null;
  }
}
