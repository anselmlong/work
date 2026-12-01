import { Resend } from "resend";
import {
  buildSuggestedLineItems,
  formatSGD,
  formatSourceLabel,
  getAddonOption,
  getAudienceLabel,
  getServiceOption,
  getTimelineLabel,
  normalizeWhatsAppDigits,
  type InquiryPayload,
} from "./inquire-schema";

function escapeHtml(value: unknown): string {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function htmlRow(label: string, value: string | null | undefined): string {
  if (!value) return "";
  return `<p style="margin:6px 0"><strong>${escapeHtml(label)}:</strong> ${escapeHtml(value)}</p>`;
}

function errorMessage(error: unknown): string {
  if (!error) return "Unknown error";
  if (typeof error === "string") return error;
  if (typeof error === "object" && "message" in error) {
    return String((error as { message?: unknown }).message ?? "Unknown error");
  }
  return String(error);
}

export interface NotificationResult {
  channels: Array<"telegram" | "email">;
  errors: string[];
}

export async function notifyNewInquiry(
  inquiry: InquiryPayload,
  quoteUrl: string
): Promise<NotificationResult> {
  const sourceLabel = formatSourceLabel(inquiry.source);
  const service = getServiceOption(inquiry.service);
  const addonLabels = inquiry.addons
    .map((id) => getAddonOption(id)?.label ?? "")
    .filter((label) => label.length > 0);
  const suggestedItems = buildSuggestedLineItems(inquiry);
  const estimatedSubtotal = suggestedItems.reduce(
    (sum, item) => sum + item.qty * item.unitPrice,
    0
  );
  const waDigits = inquiry.whatsapp ? normalizeWhatsAppDigits(inquiry.whatsapp) : null;
  const waQuickLink = waDigits
    ? `https://wa.me/${waDigits}?text=${encodeURIComponent(
        `Hi ${inquiry.name}, thanks for your inquiry with Advocata Studios. I am putting together your quote now.`
      )}`
    : null;

  const notesSnippet =
    inquiry.notes.length > 500 ? `${inquiry.notes.slice(0, 497)}...` : inquiry.notes;

  const plainLines = [
    `[${sourceLabel}] New inquiry - Advocata Studios`,
    "",
    `Client: ${inquiry.name}${inquiry.organization ? ` (${inquiry.organization})` : ""}`,
    `Audience: ${getAudienceLabel(inquiry.audience)}`,
    `Service: ${service.label}`,
    addonLabels.length > 0 ? `Add-ons: ${addonLabels.join(", ")}` : "",
    estimatedSubtotal > 0 ? `Suggested subtotal: ${formatSGD(estimatedSubtotal)}` : "",
    `Timeline: ${getTimelineLabel(inquiry.timeline)}`,
    inquiry.whatsapp ? `WhatsApp: ${inquiry.whatsapp}` : "",
    inquiry.email ? `Email: ${inquiry.email}` : "",
    waQuickLink ? `Quick WhatsApp reply: ${waQuickLink}` : "",
    "",
    "Brief:",
    notesSnippet,
    "",
    `Open Quote Builder: ${quoteUrl}`,
  ]
    .filter((line) => line !== "")
    .join("\n");

  const emailHtml = `
    <div style="font-family:Arial,sans-serif;max-width:580px;color:#191714;line-height:1.55">
      <p style="margin:0 0 4px;font-size:12px;text-transform:uppercase;letter-spacing:0.06em;color:#2437b8;font-weight:700">
        [${escapeHtml(sourceLabel)}] Advocata Studios Inquiry
      </p>
      <h2 style="margin:0 0 12px;font-size:20px;color:#191714">
        ${escapeHtml(inquiry.name)}${inquiry.organization ? ` (${escapeHtml(inquiry.organization)})` : ""}
      </h2>
      <hr style="border:none;border-top:1px solid #d9d1c1;margin:14px 0" />
      ${htmlRow("Audience", getAudienceLabel(inquiry.audience))}
      ${htmlRow("Service", service.label)}
      ${addonLabels.length > 0 ? htmlRow("Add-ons", addonLabels.join(", ")) : ""}
      ${estimatedSubtotal > 0 ? htmlRow("Suggested subtotal", formatSGD(estimatedSubtotal)) : ""}
      ${htmlRow("Timeline", getTimelineLabel(inquiry.timeline))}
      ${htmlRow("WhatsApp", inquiry.whatsapp)}
      ${htmlRow("Email", inquiry.email)}
      ${
        waQuickLink
          ? `<p style="margin:8px 0"><a href="${escapeHtml(waQuickLink)}" style="color:#2437b8">Reply on WhatsApp</a></p>`
          : ""
      }
      <hr style="border:none;border-top:1px solid #d9d1c1;margin:14px 0" />
      <p style="margin:0 0 6px"><strong>Project brief:</strong></p>
      <p style="margin:0 0 18px;white-space:pre-wrap;color:#58524a">${escapeHtml(inquiry.notes)}</p>
      <p style="margin:0 0 14px">
        <a href="${escapeHtml(quoteUrl)}" style="display:inline-block;background:#2437b8;color:#f5f1e8;padding:11px 22px;border-radius:999px;text-decoration:none;font-size:14px;font-weight:600">
          Open Quote Builder
        </a>
      </p>
      <p style="margin:0;font-size:12px;color:#58524a;word-break:break-all">
        Direct link: ${escapeHtml(quoteUrl)}
      </p>
    </div>
  `;

  const channels: Array<"telegram" | "email"> = [];
  const errors: string[] = [];

  const tasks: Promise<void>[] = [];

  const telegramToken = process.env.TELEGRAM_BOT_TOKEN;
  const telegramChatId = process.env.TELEGRAM_CHAT_ID;
  if (telegramToken && telegramChatId) {
    tasks.push(
      (async () => {
        try {
          const res = await fetch(
            `https://api.telegram.org/bot${telegramToken}/sendMessage`,
            {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                chat_id: telegramChatId,
                text: plainLines,
                disable_web_page_preview: true,
              }),
              signal: AbortSignal.timeout(8000),
            }
          );
          if (res.ok) {
            channels.push("telegram");
          } else {
            errors.push(`Telegram returned ${res.status}`);
          }
        } catch (err) {
          errors.push(`Telegram failed: ${errorMessage(err)}`);
        }
      })()
    );
  }

  const resendKey = process.env.RESEND_API_KEY;
  if (resendKey) {
    tasks.push(
      (async () => {
        try {
          const resend = new Resend(resendKey);
          const to = process.env.ADMIN_EMAIL || "anselmpius@gmail.com";
          const from =
            process.env.RESEND_FROM_EMAIL || "Advocata Studios <onboarding@resend.dev>";
          const { error } = await resend.emails.send({
            from,
            to,
            replyTo: inquiry.email || undefined,
            subject: `[${sourceLabel}] New inquiry from ${inquiry.name} - ${service.shortLabel}`,
            html: emailHtml,
            text: plainLines,
          });
          if (!error) {
            channels.push("email");
          } else {
            errors.push(`Resend failed: ${errorMessage(error)}`);
          }
        } catch (err) {
          errors.push(`Resend threw: ${errorMessage(err)}`);
        }
      })()
    );
  }

  await Promise.all(tasks);

  return { channels, errors };
}
