"use client";

import { useState, type FormEvent } from "react";
import { CONTACT_LIMITS, ENQUIRY_TYPES, HONEYPOT_FIELD } from "@/constants/enquiry";
import { describedBy, FormField, inputClass } from "@/components/features/contact/FormField";
import { buttonClass } from "@/components/ui/ButtonLink";
import { Icon } from "@/components/ui/Icon";
import { parseContactEnquiry, type ContactErrors } from "@/lib/contact";

type Status = "idle" | "sending" | "sent" | "failed";

interface ContactFormProps {
  /** Null when no contact number is set; WhatsApp options are left out. */
  whatsappHref: string | null;
  email: string;
  instagramHref: string | null;
}

interface ApiResponse {
  ok: boolean;
  errors?: ContactErrors;
  message?: string;
}

function isApiResponse(value: unknown): value is ApiResponse {
  return typeof value === "object" && value !== null && "ok" in value;
}

export function ContactForm({ whatsappHref, email, instagramHref }: ContactFormProps) {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<ContactErrors>({});

  // Other ways to reach the band if sending fails; only the ones that are set.
  const fallbacks = [
    email && { href: `mailto:${email}`, label: email, external: false },
    whatsappHref && { href: whatsappHref, label: "on WhatsApp", external: true },
    instagramHref && { href: instagramHref, label: "on Instagram", external: true },
  ].filter((fallback) => !!fallback);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form));

    const checked = parseContactEnquiry(values);
    if (!checked.ok) {
      setErrors(checked.errors);
      const firstField = Object.keys(checked.errors)[0];
      form.querySelector<HTMLElement>(`[name="${firstField}"]`)?.focus();
      return;
    }

    setErrors({});
    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...checked.data, [HONEYPOT_FIELD]: values[HONEYPOT_FIELD] ?? "" }),
      });
      const body: unknown = await response.json().catch(() => null);
      if (response.ok && isApiResponse(body) && body.ok) {
        setStatus("sent");
        form.reset();
        return;
      }
      if (isApiResponse(body) && body.errors) setErrors(body.errors);
      setStatus("failed");
    } catch {
      setStatus("failed");
    }
  }

  if (status === "sent") {
    return (
      <div role="status" className="animate-fade-up border-2 border-ember p-8 sm:p-10">
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="mb-6 size-14 rounded-full bg-ember p-3 text-pine-deep"
          fill="none"
          stroke="currentColor"
          strokeWidth={2.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m5 12.5 4.5 4.5L19 7.5" pathLength={1} strokeDasharray={1} className="animate-draw" />
        </svg>
        <h2 className="text-5xl">Thank you — we&apos;ve got it</h2>
        <p className="mt-4 max-w-lg text-lg text-bone/85">
          Your enquiry is with the band. We reply to every message, usually within two working days.
          {whatsappHref && " If your date is close, message us on WhatsApp too."}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          {whatsappHref && (
            <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className={buttonClass("whatsapp")}>
              <Icon name="whatsapp" size={22} /> WhatsApp us
            </a>
          )}
          <button type="button" onClick={() => setStatus("idle")} className={buttonClass("outline")}>
            Send another enquiry
          </button>
        </div>
      </div>
    );
  }

  const sending = status === "sending";

  return (
    <form onSubmit={handleSubmit} noValidate className="grid gap-6 sm:grid-cols-2" aria-describedby="form-note">
      <fieldset className="sm:col-span-2">
        <legend className="mb-3 font-semibold">
          What are you getting in touch about?<span className="text-ember"> *</span>
        </legend>
        <div className="flex flex-wrap gap-2">
          {ENQUIRY_TYPES.map((type, index) => (
            <label key={type} className="cursor-pointer">
              <input
                type="radio"
                name="enquiryType"
                value={type}
                defaultChecked={index === 0}
                className="peer sr-only"
              />
              <span className="inline-flex min-h-11 items-center border-2 border-line px-4 font-medium transition-colors peer-checked:border-ember peer-checked:bg-ember peer-checked:text-pine-deep peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ember hover:border-bone">
                {type}
              </span>
            </label>
          ))}
        </div>
        {errors.enquiryType && <p className="mt-1.5 text-sm font-medium text-ember">{errors.enquiryType}</p>}
      </fieldset>

      <FormField id="name" label="Your name" error={errors.name} required>
        <input
          id="name"
          name="name"
          autoComplete="name"
          maxLength={CONTACT_LIMITS.name}
          className={inputClass}
          aria-invalid={!!errors.name}
          aria-describedby={describedBy("name", errors.name)}
        />
      </FormField>

      <FormField id="email" label="Email" error={errors.email} required>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          maxLength={CONTACT_LIMITS.email}
          className={inputClass}
          aria-invalid={!!errors.email}
          aria-describedby={describedBy("email", errors.email)}
        />
      </FormField>

      <FormField id="phone" label="Phone or WhatsApp" error={errors.phone} hint="Include your country code.">
        <input
          id="phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          maxLength={CONTACT_LIMITS.phone}
          placeholder="+91"
          className={inputClass}
          aria-invalid={!!errors.phone}
          aria-describedby={describedBy("phone", errors.phone, "Include your country code.")}
        />
      </FormField>

      <FormField id="eventDate" label="Event date" error={errors.eventDate}>
        <input
          id="eventDate"
          name="eventDate"
          type="date"
          className={`${inputClass} scheme-dark`}
          aria-invalid={!!errors.eventDate}
          aria-describedby={describedBy("eventDate", errors.eventDate)}
        />
      </FormField>

      <FormField id="location" label="City and venue" error={errors.location}>
        <input
          id="location"
          name="location"
          maxLength={CONTACT_LIMITS.location}
          placeholder="e.g. Bengaluru, garden venue"
          className={inputClass}
          aria-invalid={!!errors.location}
          aria-describedby={describedBy("location", errors.location)}
        />
      </FormField>

      <FormField
        id="message"
        label="Tell us about it"
        error={errors.message}
        hint="Event type, guest count, set length, and anything we should know."
        required
        className="sm:col-span-2"
      >
        <textarea
          id="message"
          name="message"
          rows={6}
          maxLength={CONTACT_LIMITS.message}
          className={inputClass}
          aria-invalid={!!errors.message}
          aria-describedby={describedBy(
            "message",
            errors.message,
            "Event type, guest count, set length, and anything we should know.",
          )}
        />
      </FormField>

      {/* Honeypot: hidden from people and assistive technology. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={HONEYPOT_FIELD}>Leave this field empty</label>
        <input id={HONEYPOT_FIELD} name={HONEYPOT_FIELD} tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-wrap items-center gap-x-6 gap-y-4 sm:col-span-2">
        <button
          type="submit"
          disabled={sending}
          className={`${buttonClass("primary")} disabled:cursor-wait disabled:opacity-70`}
        >
          {sending ? "Sending…" : "Send enquiry"}
          {sending ? (
            <span
              aria-hidden="true"
              className="size-4 animate-spin rounded-full border-2 border-current border-r-transparent"
            />
          ) : (
            <Icon name="arrow-right" size={20} />
          )}
        </button>
        <p id="form-note" className="text-sm text-bone-dim">
          We only use your details to reply to this enquiry.
        </p>
      </div>

      {status === "failed" && (
        <p role="alert" className="border-l-4 border-ember bg-ember/10 p-4 sm:col-span-2">
          Sorry, your enquiry didn&apos;t send. Please try again
          {fallbacks.length > 0 && (
            <>
              , or reach us directly{" "}
              {fallbacks.map((fallback, index) => (
                <span key={fallback.href}>
                  {index > 0 && (index === fallbacks.length - 1 ? " or " : ", ")}
                  <a
                    href={fallback.href}
                    {...(fallback.external && { target: "_blank", rel: "noopener noreferrer" })}
                    className="font-semibold underline"
                  >
                    {fallback.label}
                  </a>
                </span>
              ))}
            </>
          )}
          .
        </p>
      )}
    </form>
  );
}
