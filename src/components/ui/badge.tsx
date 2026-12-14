import type { HTMLAttributes } from "react";
import { cn } from "../../lib/cn";

type BadgeVariant = "dark" | "light";

const variantStyles: Record<BadgeVariant, string> = {
  dark: "bg-ink text-ivory",
  light: "bg-ivory text-ink",
};

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

/** Small uppercase label, e.g. "New" or "Featured". */
export function Badge({ variant = "dark", className, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-block px-3 py-1 font-sans text-[10px] font-medium uppercase tracking-[0.2em]",
        variantStyles[variant],
        className,
      )}
      {...props}
    />
  );
}