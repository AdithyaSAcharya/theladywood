"use client";

import { useEffect, useRef } from "react";
import { buttonClass } from "@/components/ui/ButtonLink";
import { CopyButton } from "@/components/ui/CopyButton";

export interface EmailDraft {
  /** How the visitor chose to send it. */
  via: "gmail" | "app";
  gmailHref: string;
  mailtoHref: string;
  /** The enquiry as plain text, for visitors with neither Gmail nor an email app. */
  text: string;
  /** The browser stopped Gmail's new tab from opening. */
  blocked: boolean;
}

interface EmailDraftReadyProps {
  /** The band's address the draft is written to. */
  to: string;
  draft: EmailDraft;
  onStartOver: () => void;
}

const OPENED = {
  gmail: "Gmail has opened in a new tab with your enquiry written out to us.",
  app: "Your email app has opened with your enquiry written out to us.",
};

/**
 * Shown once the form has opened Gmail or the visitor's email app. The enquiry
 * is only sent when they press send there, so it says so, offers the other way
 * to send it, and a copy of the text for anyone whose device opened nothing.
 */
export function EmailDraftReady({ to, draft, onStartOver }: EmailDraftReadyProps) {
  const panel = useRef<HTMLDivElement>(null);

  // The form it replaces was taller, so bring the panel into view and move focus to it.
  useEffect(() => {
    panel.current?.scrollIntoView({ block: "start" });
    panel.current?.focus({ preventScroll: true });
  }, []);

  return (
    <div
      ref={panel}
      role="status"
      tabIndex={-1}
      className="animate-fade-up scroll-mt-28 border-2 border-ember p-8 outline-none sm:p-10"
    >
      <h2 className="text-5xl">Almost there: press send</h2>
      <p className="mt-4 max-w-xl text-lg text-bone/85">
        {draft.blocked ? "Your browser stopped Gmail from opening. Press Open Gmail below." : OPENED[draft.via]} Check
        it and press <strong className="text-bone">send</strong> there. We reply to every message, usually within two
        working days.
      </p>

      <div className="mt-8 flex flex-wrap gap-3">
        <a
          href={draft.gmailHref}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonClass(draft.via === "gmail" ? "primary" : "outline")}
        >
          {draft.via === "gmail" ? (draft.blocked ? "Open Gmail" : "Open Gmail again") : "Use Gmail instead"}
        </a>
        <a href={draft.mailtoHref} className={buttonClass(draft.via === "app" ? "primary" : "outline")}>
          {draft.via === "app" ? "Open the email again" : "Use my email app instead"}
        </a>
        <button type="button" onClick={onStartOver} className={buttonClass("ghost")}>
          Change my enquiry
        </button>
      </div>

      <div className="mt-10 border-t border-line pt-6">
        <p className="font-semibold">Nothing opened?</p>
        <p className="mt-2 text-bone/85">
          Copy your enquiry and send it from any email account to{" "}
          <a href={`mailto:${to}`} className="font-semibold break-all underline">
            {to}
          </a>
          .
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <CopyButton value={draft.text} label="your enquiry" text="Copy enquiry" />
          <CopyButton value={to} label="our email address" text="Copy address" />
        </div>
      </div>
    </div>
  );
}
