import type { ComponentProps } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * The browser's own select, for the public pages: a phone opens its own picker, and no menu code is
 * downloaded. Only the arrow is ours, because the browser's sits right on the field's edge.
 */
export function NativeSelect({
  className,
  flush = false,
  children,
  ...props
}: ComponentProps<"select"> & {
  /** For a select without a box around it: the arrow sits at the very end. */
  flush?: boolean;
}) {
  return (
    <span className="relative block">
      <select {...props} className={cn("h-11 w-full min-w-0 cursor-pointer appearance-none truncate", flush ? "pr-5" : "pr-9", className)}>
        {children}
      </select>
      <ChevronDown
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute top-1/2 size-4 -translate-y-1/2 stroke-[1.75] opacity-70",
          flush ? "right-0" : "right-2.5",
        )}
      />
    </span>
  );
}
