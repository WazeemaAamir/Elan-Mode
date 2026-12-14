import type { HTMLAttributes } from "react";
import { cn } from "../../lib/cn";

/**
 * Keeps page content at a comfortable width with consistent side padding.
 * Wrap sections in this so margins line up across the whole site.
 */
export function Container({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("mx-auto w-full max-w-[1440px] px-5 md:px-10 lg:px-16", className)}
      {...props}
    />
  );
}