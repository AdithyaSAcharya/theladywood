import { HONEYPOT_FIELD } from "@/constants/enquiry";
import { parseContactEnquiry } from "@/lib/contact";
import { sendEnquiryEmail } from "@/lib/email";

const MAX_BODY_BYTES = 10_000;

export async function POST(request: Request) {
  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES) {
    return Response.json({ ok: false, message: "Message is too large." }, { status: 413 });
  }

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return Response.json({ ok: false, message: "Invalid request." }, { status: 400 });
  }

  // Bots fill the hidden field. Answer as if it worked so they don't retry.
  if (typeof body === "object" && body !== null && (body as Record<string, unknown>)[HONEYPOT_FIELD]) {
    return Response.json({ ok: true });
  }

  const result = parseContactEnquiry(body);
  if (!result.ok) {
    return Response.json({ ok: false, errors: result.errors }, { status: 422 });
  }

  try {
    await sendEnquiryEmail(result.data);
  } catch (error) {
    console.error("[contact] Failed to send enquiry email", error);
    return Response.json({ ok: false, message: "We couldn't send your enquiry right now." }, { status: 502 });
  }

  return Response.json({ ok: true });
}
