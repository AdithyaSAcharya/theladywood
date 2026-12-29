"use client";

import { useState, type FormEvent } from "react";
import { CONTACT_LIMITS, ENQUIRY_TYPES } from "@/constants/enquiry";
import { EmailDraftReady } from "@/components/features/contact/EmailDraftReady";
import { describedBy, FormField, inputClass } from "@/components/features/contact/FormField";
import { buttonClass } from "@/components/ui/ButtonLink";
import { Icon } from "@/components/ui/Icon";
import { parseContactEnquiry, type ContactErrors } from "@/lib/contact";
import { enquiryEmail, enquiryGmailHref, enquiryMailto } from "@/lib/enquiryEmail";
import type { EmailDraft } from "@/components/features/contact/EmailDraftReady";

interface ContactFormProps {
  /** The band's booking address the enquiry is written to. */
  email: string;
}

/**
 * The booking form. It sends nothing itself: once the details check out, it
 * opens the visitor's own email app with the enquiry written out to the band,
 * so it needs no server or email service.
 */
export function ContactForm({ email }: ContactFormProps) {
  const [errors, setErrors] = useState<ContactErrors>({});
  const [draft, setDraft] = useState<EmailDraft | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const checked = parseContactEnquiry(Object.fromEntries(new FormData(form)));
    if (!checked.ok) {
      setErrors(checked.errors);
      const firstField = Object.keys(checked.errors)[0];
      form.querySelector<HTMLElement>(`[name="${firstField}"]`)?.focus();
      return;
    }

    setErrors({});
    const { subject, body } = enquiryEmail(checked.data);
    const submitter = (event.nativeEvent as SubmitEvent).submitter;
    const via = submitter instanceof HTMLButtonElement && submitter.value === "app" ? "app" : "gmail";
    const next: EmailDraft = {
      via,
      gmailHref: enquiryGmailHref(email, checked.data),
      mailtoHref: enquiryMailto(email, checked.data),
      text: `${subject}\n\n${body}`,
      blocked: false,
    };

    if (via === "gmail") {
      // Gmail opens in a new tab, so the site stays open behind it.
      const tab = window.open(next.gmailHref, "_blank");
      if (tab) tab.opener = null;
      else next.blocked = true;
    } else {
      window.location.href = next.mailtoHref;
    }
    setDraft(next);
  }

  return (
    <>
      {draft && <EmailDraftReady to={email} draft={draft} onStartOver={() => setDraft(null)} />}
      {/* Hidden, not removed, while the draft is open, so "Change my enquiry" brings back what they typed. */}
      <form
        onSubmit={handleSubmit}
        noValidate
        hidden={!!draft}
        className="grid gap-6 sm:grid-cols-2"
        aria-describedby="form-note"
      >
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

        <div className="flex flex-wrap items-center gap-x-6 gap-y-4 sm:col-span-2">
          <button type="submit" name="via" value="gmail" className={buttonClass("primary")}>
            Send with Gmail <Icon name="arrow-right" size={20} />
          </button>
          <button type="submit" name="via" value="app" className={buttonClass("outline")}>
            <Icon name="mail" size={20} /> Use my email app
          </button>
          <p id="form-note" className="w-full text-sm text-bone-dim">
            Either way, your enquiry opens as an email written out to us. Just press send.
          </p>
        </div>
      </form>
    </>
  );
}
