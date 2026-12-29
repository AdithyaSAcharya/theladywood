"use client";

import { useEffect, useState } from "react";
import { Icon } from "@/components/ui/Icon";

interface CopyButtonProps {
  value: string;
  /** What is being copied, for the button's accessible name, e.g. "email address". */
  label: string;
  /** Visible text, when "Copy" alone would be unclear, e.g. "Copy enquiry". */
  text?: string;
}

const RESET_AFTER_MS = 2000;

/** Copies a value to the clipboard and confirms with a tick for a moment. */
export function CopyButton({ value, label, text = "Copy" }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), RESET_AFTER_MS);
    return () => window.clearTimeout(timer);
  }, [copied]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
    } catch {
      // Clipboard blocked: the text is still on screen or in the email draft.
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={`Copy ${label}`}
      className="inline-flex min-h-9 items-center gap-1.5 border border-line px-2.5 text-sm font-medium text-bone-dim transition-[color,border-color,scale] hover:border-ember hover:text-ember active:scale-95"
    >
      <span key={String(copied)} className="animate-fade-in">
        <Icon name={copied ? "check" : "copy"} size={16} />
      </span>
      <span aria-live="polite">{copied ? "Copied" : text}</span>
    </button>
  );
}
