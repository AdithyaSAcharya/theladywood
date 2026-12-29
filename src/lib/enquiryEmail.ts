import type { ContactEnquiry } from "@/lib/contact";

const DATE_FORMAT = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "long", year: "numeric" });

function formatDate(isoDate: string): string {
  if (!isoDate) return "—";
  const date = new Date(`${isoDate}T00:00:00`);
  return Number.isNaN(date.getTime()) ? isoDate : DATE_FORMAT.format(date);
}

/** The enquiry written out as a ready-to-send email, in the visitor's own words first. */
export function enquiryEmail(enquiry: ContactEnquiry): { subject: string; body: string } {
  const details = [
    `Enquiry: ${enquiry.enquiryType}`,
    `Name: ${enquiry.name}`,
    `Email: ${enquiry.email}`,
    `Phone: ${enquiry.phone || "—"}`,
    `Event date: ${formatDate(enquiry.eventDate)}`,
    `City and venue: ${enquiry.location || "—"}`,
  ];
  return {
    subject: `Booking enquiry: ${enquiry.enquiryType} — ${enquiry.name}`,
    body: `Hi The Ladywood,\n\n${enquiry.message}\n\n${details.join("\n")}\n\nSent from the booking form on your website.`,
  };
}

/**
 * Gmail's compose page in the browser with the enquiry filled in. Works for
 * anyone signed in to Gmail, with no email app set up on the device.
 */
export function enquiryGmailHref(to: string, enquiry: ContactEnquiry): string {
  const { subject, body } = enquiryEmail(enquiry);
  // encodeURIComponent, not URLSearchParams: Gmail can show a "+" for each space.
  const query = [
    `to=${encodeURIComponent(to)}`,
    `su=${encodeURIComponent(subject)}`,
    `body=${encodeURIComponent(body)}`,
  ];
  return `https://mail.google.com/mail/?view=cm&fs=1&${query.join("&")}`;
}

/** A mailto: link that opens the visitor's email app with the enquiry filled in. */
export function enquiryMailto(to: string, enquiry: ContactEnquiry): string {
  const { subject, body } = enquiryEmail(enquiry);
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
