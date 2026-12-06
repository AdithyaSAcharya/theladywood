import type { ReactNode } from "react";

interface FormFieldProps {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  required?: boolean;
  className?: string;
  children: ReactNode;
}

export const inputClass =
  "w-full min-h-12 border-2 border-line bg-pine-deep/60 px-4 py-3 text-base text-bone placeholder:text-bone/40 transition-colors duration-300 hover:border-bone/40 focus:border-ember focus:bg-pine-deep focus:outline-none aria-invalid:border-ember";

/** Label, control, hint and error message wired together for screen readers. */
export function FormField({ id, label, error, hint, required, className = "", children }: FormFieldProps) {
  return (
    <div className={`group/field ${className}`}>
      <label htmlFor={id} className="mb-2 block font-semibold transition-colors group-focus-within/field:text-ember">
        {label}
        {required ? (
          <span className="text-ember"> *</span>
        ) : (
          <span className="font-normal text-bone-dim"> (optional)</span>
        )}
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-1.5 text-sm text-bone-dim">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm font-medium text-ember">
          {error}
        </p>
      )}
    </div>
  );
}

export function describedBy(id: string, error?: string, hint?: string): string | undefined {
  if (error) return `${id}-error`;
  if (hint) return `${id}-hint`;
  return undefined;
}
