import { BUDGET_RANGES, CONTACT_LIMITS, ENQUIRY_TYPES } from "@/constants/enquiry";

export type EnquiryType = (typeof ENQUIRY_TYPES)[number];
export type BudgetRange = (typeof BUDGET_RANGES)[number];

export interface ContactEnquiry {
  name: string;
  email: string;
  phone: string;
  enquiryType: EnquiryType;
  eventDate: string;
  location: string;
  budget: BudgetRange;
  message: string;
}

export type ContactField = keyof ContactEnquiry;
export type ContactErrors = Partial<Record<ContactField, string>>;

export type ContactParseResult = { ok: true; data: ContactEnquiry } | { ok: false; errors: ContactErrors };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^[+\d][\d\s()-]{6,}$/;
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

function text(input: Record<string, unknown>, key: string): string {
  const value = input[key];
  return typeof value === "string" ? value.trim() : "";
}

function isOneOf<T extends string>(options: readonly T[], value: string): value is T {
  return (options as readonly string[]).includes(value);
}

/**
 * Validates an enquiry. Used by the form before sending and again by the API
 * route, which must never trust the browser.
 */
export function parseContactEnquiry(input: unknown): ContactParseResult {
  if (typeof input !== "object" || input === null) {
    return { ok: false, errors: { message: "Something went wrong. Please try again." } };
  }
  const raw = input as Record<string, unknown>;
  const errors: ContactErrors = {};

  const name = text(raw, "name");
  const email = text(raw, "email");
  const phone = text(raw, "phone");
  const enquiryType = text(raw, "enquiryType");
  const eventDate = text(raw, "eventDate");
  const location = text(raw, "location");
  const budget = text(raw, "budget") || BUDGET_RANGES[0];
  const message = text(raw, "message");

  if (name.length < 2) errors.name = "Please tell us your name.";
  else if (name.length > CONTACT_LIMITS.name) errors.name = "That name is a little long.";

  if (!EMAIL_PATTERN.test(email) || email.length > CONTACT_LIMITS.email)
    errors.email = "Please enter a valid email address.";

  if (phone && (!PHONE_PATTERN.test(phone) || phone.length > CONTACT_LIMITS.phone))
    errors.phone = "Please enter a valid phone number, or leave it empty.";

  if (!isOneOf(ENQUIRY_TYPES, enquiryType)) errors.enquiryType = "Please choose what you're getting in touch about.";

  if (eventDate && !DATE_PATTERN.test(eventDate)) errors.eventDate = "Please choose a valid date.";

  if (location.length > CONTACT_LIMITS.location) errors.location = "Please shorten the location.";

  if (!isOneOf(BUDGET_RANGES, budget)) errors.budget = "Please choose a budget range.";

  if (message.length < CONTACT_LIMITS.minMessage) errors.message = "Please add a few details about your enquiry.";
  else if (message.length > CONTACT_LIMITS.message)
    errors.message = `Please keep your message under ${CONTACT_LIMITS.message} characters.`;

  if (Object.keys(errors).length > 0) return { ok: false, errors };

  return {
    ok: true,
    data: {
      name,
      email,
      phone,
      enquiryType: enquiryType as EnquiryType,
      eventDate,
      location,
      budget: budget as BudgetRange,
      message,
    },
  };
}
