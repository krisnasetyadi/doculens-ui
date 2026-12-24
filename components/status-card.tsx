"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { ShellCard } from "@/components/brand-shell";
import { cn } from "@/lib/utils";

const medallionVariants = cva(
  "mx-auto mb-5 grid size-17 place-items-center rounded-full bg-[color-mix(in_srgb,currentColor_11%,var(--card))] short:mb-3.5 [&_svg]:size-8 [&_svg]:stroke-[1.65]",
  {
    variants: {
      tone: {
        info: "text-link",
        waiting: "text-warning-ink",
        error: "text-danger-ink",
        success: "text-success-ink",
      },
    },
  },
);

/**
 * What a page has to say in one card: a round icon, a title, a sentence and the way on. The title
 * takes focus when it appears, so a screen reader says it at once.
 */
export function StatusCard({
  top,
  tone,
  icon,
  title,
  description,
  children,
}: Required<Pick<VariantProps<typeof medallionVariants>, "tone">> & {
  /** A line above the icon. */
  top?: ReactNode;
  icon: ReactNode;
  title: string;
  description: string;
  children?: ReactNode;
}) {
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    titleRef.current?.focus({ preventScroll: true });
  }, []);

  return (
    <ShellCard aria-labelledby="status-title" className="text-center sm:pb-7">
      {top}
      <span aria-hidden="true" className={cn(medallionVariants({ tone }), top && "mt-7 short:mt-4")}>
        {icon}
      </span>
      <h1 ref={titleRef} id="status-title" tabIndex={-1} className="type-card-title text-balance outline-none">
        {title}
      </h1>
      <p className="type-body-md mx-auto mt-3 mb-6 max-w-[37ch] text-muted-foreground">{description}</p>
      {children}
    </ShellCard>
  );
}
