"use client";

import { useEffect, useRef } from "react";
import { buttonClass } from "@/components/ui/ButtonLink";
import { CopyButton } from "@/components/ui/CopyButton";

interface EmailDraftReadyProps {
  /** The band's address the draft is written to. */
  to: string;
  /** The mailto: link, to open the draft again. */
  mailtoHref: string;
  /** The enquiry as plain text, for visitors with no email app set up. */
  text: string;
  onStartOver: () => void;
}

/**
 * Shown once the form has opened the visitor's email app. The enquiry is only
 * sent when they press send there, so it says so, and offers a copy of the
 * text for anyone whose device opened nothing.
 */
export function EmailDraftReady({ to, mailtoHref, text, onStartOver }: EmailDraftReadyProps) {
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
        Your email app has opened with your enquiry written out to us. Check it and press{" "}
        <strong className="text-bone">send</strong> there. We reply to every message, usually within two working days.
      </p>

      <div className="mt-8 flex flex-wrap gap-3">
        <a href={mailtoHref} className={buttonClass("primary")}>
          Open the email again
        </a>
        <button type="button" onClick={onStartOver} className={buttonClass("outline")}>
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
          <CopyButton value={text} label="your enquiry" text="Copy enquiry" />
          <CopyButton value={to} label="our email address" text="Copy address" />
        </div>
      </div>
    </div>
  );
}
