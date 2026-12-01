import { parseInquiryPayload } from "@/lib/inquire-schema";
import { notifyNewInquiry } from "@/lib/notify";
import { loadInquiryByToken, saveInquiryForQuote } from "@/lib/quote-store";

const windowMs = 10 * 60_000;
const maxRequests = 5;
const maxBodyBytes = 16 * 1024;
const hits = new Map<string, number[]>();

function rateLimited(ip: string, now: number): boolean {
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < windowMs);
  if (recent.length >= maxRequests) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5_000) {
    for (const [key, times] of hits) {
      if (hits.size <= 4_000) break;
      if (times.every((t) => now - t >= windowMs) || hits.size > 5_000) hits.delete(key);
    }
  }
  return false;
}

function clientIp(request: Request): string {
  const vercel = request.headers.get("x-vercel-forwarded-for")?.split(",")[0]?.trim();
  if (vercel) return vercel;
  const real = request.headers.get("x-real-ip")?.trim();
  if (real) return real;
  return request.headers.get("x-forwarded-for")?.split(",").at(-1)?.trim() || "unknown";
}

function sameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  let originHost: string;
  try {
    originHost = new URL(origin).host;
  } catch {
    return false;
  }
  const hosts = [
    new URL(request.url).host,
    request.headers.get("x-forwarded-host"),
    request.headers.get("host"),
  ];
  return hosts.some((host) => host && host === originHost);
}

function getBaseUrl(request: Request): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured) return configured.replace(/\/+$/, "");
  return new URL(request.url).origin.replace(/\/+$/, "");
}

function reply(body: Record<string, unknown>, status: number, headers?: HeadersInit) {
  return Response.json(body, {
    status,
    headers: { "Cache-Control": "no-store", ...headers },
  });
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  const token = url.searchParams.get("token");
  const stored = await loadInquiryByToken(token);
  if (!stored) {
    return reply({ ok: false, error: "Quote link is unavailable or expired." }, 404);
  }
  return reply({ ok: true, data: stored }, 200);
}

export async function POST(request: Request) {
  if (!sameOrigin(request)) {
    return reply({ ok: false, error: "Requests must come from this site." }, 403);
  }
  if (!request.headers.get("content-type")?.toLowerCase().startsWith("application/json")) {
    return reply({ ok: false, error: "Please send the inquiry as JSON." }, 415);
  }
  if (Number(request.headers.get("content-length") ?? 0) > maxBodyBytes) {
    return reply({ ok: false, error: "That submission is too large." }, 413);
  }

  if (rateLimited(clientIp(request), Date.now())) {
    return reply(
      {
        ok: false,
        error: "Too many submissions in a short window. Please wait a few minutes and try again.",
      },
      429,
      { "Retry-After": "600" }
    );
  }

  let raw: Uint8Array;
  try {
    raw = new Uint8Array(await request.arrayBuffer());
  } catch {
    raw = new Uint8Array();
  }
  if (raw.byteLength > maxBodyBytes) {
    return reply({ ok: false, error: "That submission is too large." }, 413);
  }

  let body: unknown;
  try {
    body = JSON.parse(new TextDecoder().decode(raw));
  } catch {
    return reply({ ok: false, error: "Could not read your submission." }, 400);
  }

  const parsed = parseInquiryPayload(body);
  if (!parsed.ok) {
    return reply(
      { ok: false, error: parsed.error, fieldErrors: parsed.fieldErrors },
      422
    );
  }

  if (parsed.honeypotTriggered) {
    return reply({ ok: true }, 200);
  }

  const inquiry = parsed.data;
  const baseUrl = getBaseUrl(request);
  const { quoteUrl } = await saveInquiryForQuote(inquiry, baseUrl);
  const { channels, errors } = await notifyNewInquiry(inquiry, quoteUrl);

  if (channels.length > 0) {
    if (errors.length > 0) {
      console.warn("inquire: partial notification errors", errors);
    }
    return reply(
      {
        ok: true,
        ...(process.env.NODE_ENV === "production" ? {} : { quoteUrl, channels }),
      },
      200
    );
  }

  console.info("inquire: received inquiry without active notification channel", {
    source: inquiry.source,
    name: inquiry.name,
    organization: inquiry.organization,
    service: inquiry.service,
    addons: inquiry.addons,
    timeline: inquiry.timeline,
    errors,
  });

  if (process.env.NODE_ENV !== "production") {
    return reply({ ok: true, quoteUrl, channels: [] }, 200);
  }

  return reply(
    {
      ok: true,
      fallback: true,
      message:
        "Your details were received, though our instant alert had a hiccup. You can also tap the WhatsApp button below so we see it right away.",
    },
    200
  );
}
