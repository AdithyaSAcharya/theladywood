export const ENQUIRY_TYPES = [
  "Wedding or private party",
  "Corporate event",
  "Festival or venue",
  "College fest",
  "Press or media",
  "Something else",
] as const;

export const BUDGET_RANGES = [
  "Not sure yet",
  "Under ₹1,00,000",
  "₹1,00,000 – ₹2,50,000",
  "₹2,50,000 – ₹5,00,000",
  "Above ₹5,00,000",
] as const;

export const CONTACT_LIMITS = {
  name: 80,
  email: 120,
  phone: 24,
  location: 120,
  message: 2000,
  minMessage: 10,
} as const;

/** Hidden field that people never fill in; bots usually do. */
export const HONEYPOT_FIELD = "website";
