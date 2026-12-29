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

/** A mailto: link that opens the visitor's email app with the enquiry filled in. */
export function enquiryMailto(to: string, enquiry: ContactEnquiry): string {
  const { subject, body } = enquiryEmail(enquiry);
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
