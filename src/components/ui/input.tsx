import type { InputHTMLAttributes } from "react";
import { cn } from "../../lib/cn";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  /** Visible label. Always shown, so no field depends on placeholder text alone. */
  label: string;
  /** Error message shown under the field. */
  error?: string;
  /** Required so the label and error message can be linked to the field. */
  id: string;
}

export function Input({ label, error, id, className, ...props }: InputProps) {
  const errorId = `${id}-error`;

  return (
    <div className="flex flex-col gap-2">
      <label
        htmlFor={id}
        className="font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-ink"
      >
        {label}
        {props.required && <span aria-hidden="true"> *</span>}
      </label>
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className={cn(
          "h-12 w-full border-b bg-transparent px-0 font-sans text-base text-ink placeholder:text-muted/70 focus:outline-none",
          error ? "border-red-700" : "border-stone focus:border-ink",
          className,
        )}
        {...props}
      />
      {error && (
        <p id={errorId} role="alert" className="text-sm text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}