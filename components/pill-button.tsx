import type { ComponentProps, ReactNode } from "react";
import type { VariantProps } from "class-variance-authority";

import { pillVariants } from "@/components/pill";
import { Spinner } from "@/components/ui/spinner";
import { cn } from "@/lib/utils";

/**
 * A pill that does something, with the same loading behaviour as the shared Button: disabled, a
 * spinner where the icon was, and the label switched to `loadingText`. For a pill that goes to
 * another page use PillLink.
 */
export function PillButton({
  tone,
  size,
  loading = false,
  loadingText,
  icon,
  trailingIcon,
  disabled,
  className,
  children,
  ...props
}: ComponentProps<"button"> &
  VariantProps<typeof pillVariants> & {
    loading?: boolean;
    loadingText?: string;
    icon?: ReactNode;
    trailingIcon?: ReactNode;
  }) {
  return (
    <button
      type="button"
      aria-busy={loading || undefined}
      disabled={disabled || loading}
      className={cn(pillVariants({ tone, size }), "disabled:aria-busy:opacity-80", className)}
      {...props}
    >
      {loading ? <Spinner aria-hidden="true" role="presentation" aria-label={undefined} /> : icon}
      {loading ? (loadingText ?? children) : children}
      {!loading && trailingIcon}
    </button>
  );
}
