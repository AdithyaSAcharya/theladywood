import "server-only";
import { SITE_CONFIG } from "@/config/site";
import type { ContactEnquiry } from "@/lib/contact";

const RESEND_ENDPOINT = "https://api.resend.com/emails";

export class EmailConfigError extends Error {}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function enquiryRows(enquiry: ContactEnquiry): [string, string][] {
  return [
    ["Name", enquiry.name],
    ["Email", enquiry.email],
    ["Phone", enquiry.phone || "—"],
    ["Enquiry", enquiry.enquiryType],
    ["Event date", enquiry.eventDate || "—"],
    ["Location", enquiry.location || "—"],
  ];
}

function renderHtml(enquiry: ContactEnquiry): string {
  const rows = enquiryRows(enquiry)
    .map(
      ([label, value]) =>
        `<tr><td style="padding:6px 16px 6px 0;color:#666">${label}</td><td style="padding:6px 0"><strong>${escapeHtml(value)}</strong></td></tr>`,
    )
    .join("");
  return `<div style="font-family:Arial,sans-serif;font-size:15px;color:#111">
    <h2 style="margin:0 0 16px">New enquiry from the website</h2>
    <table style="border-collapse:collapse">${rows}</table>
    <h3 style="margin:24px 0 8px">Message</h3>
    <p style="white-space:pre-wrap;margin:0">${escapeHtml(enquiry.message)}</p>
  </div>`;
}

function renderText(enquiry: ContactEnquiry): string {
  const rows = enquiryRows(enquiry).map(([label, value]) => `${label}: ${value}`);
  return `New enquiry from the website\n\n${rows.join("\n")}\n\nMessage:\n${enquiry.message}`;
}

/**
 * Sends the enquiry to the band's inbox through Resend (https://resend.com).
 * Replying to the email replies to the person who sent the enquiry.
 */
export async function sendEnquiryEmail(enquiry: ContactEnquiry): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL?.trim() || SITE_CONFIG.email;
  const from = process.env.CONTACT_FROM_EMAIL;

  if (!apiKey || !from || !to) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[contact] Email is not configured; enquiry logged instead:\n" + renderText(enquiry));
      return;
    }
    throw new EmailConfigError(
      "RESEND_API_KEY, CONTACT_FROM_EMAIL and CONTACT_TO_EMAIL must be set to send enquiries.",
    );
  }

  const response = await fetch(RESEND_ENDPOINT, {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: to.split(",").map((address) => address.trim()),
      reply_to: enquiry.email,
      subject: `Enquiry: ${enquiry.enquiryType} — ${enquiry.name}`,
      html: renderHtml(enquiry),
      text: renderText(enquiry),
    }),
    cache: "no-store",
  });

  if (!response.ok) {
    const detail = await response.text().catch(() => "");
    throw new Error(`Resend responded ${response.status}: ${detail.slice(0, 300)}`);
  }
}
