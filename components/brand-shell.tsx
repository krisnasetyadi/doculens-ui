import type { ComponentProps, ReactNode } from "react";
import Link from "next/link";

import { LogoGlyph } from "@/components/brand-mark";
import { ThemeToggle } from "@/components/theme-toggle";
import { BRAND } from "@/lib/brand";
import { cn } from "@/lib/utils";

/**
 * A page that holds one thing: the logo and a card in the middle of an empty screen. Sign in,
 * register, checkout and the public error page all use it, so they stay one design.
 */
export function BrandShell({
  children,
  maxWidth = "max-w-md",
  descriptor = false,
  back,
}: {
  children: ReactNode;
  maxWidth?: string;
  /** Show what the product is under its name. */
  descriptor?: boolean;
  /** The way out, in the top left corner. */
  back?: ReactNode;
}) {
  return (
    <div data-public-theme="" className="relative flex min-h-svh flex-col bg-background text-foreground">
      {back && (
        <div className="absolute top-4 left-[clamp(16px,3vw,46px)] pointer-coarse:top-3">{back}</div>
      )}
      <ThemeToggle
        glyph="next"
        className="absolute top-3.5 right-4 rounded-full pointer-coarse:top-3 pointer-coarse:right-2.5 pointer-coarse:size-11"
      />

      <main
        id="main"
        className={cn(
          "flex flex-1 flex-col items-center justify-center px-4",
          back ? "pt-12 pb-3 pointer-coarse:pt-16 pointer-coarse:pb-6" : "py-4 pointer-coarse:py-14",
        )}
      >
        <div className={cn("flex w-full flex-col", descriptor ? "gap-4" : "gap-6 short:gap-4", maxWidth)}>
          <Link
            href="/"
            aria-label={`${BRAND.name} home`}
            className="focus-ring mx-auto flex min-h-11 w-fit items-center gap-2.5 rounded-lg px-1 font-manrope"
          >
            <LogoGlyph className="size-7.5 text-link" />
            <span>
              <span className="block text-[25px] leading-none font-[710] tracking-[-0.062em]">{BRAND.name}</span>
              {descriptor && (
                <span className="mt-1.5 block text-[9px] leading-none font-bold tracking-[0.13em] text-muted-foreground uppercase">
                  {BRAND.descriptor}
                </span>
              )}
            </span>
          </Link>
          {children}
        </div>
      </main>
    </div>
  );
}

/** The card of a BrandShell page. */
export function ShellCard({ className, ...props }: ComponentProps<"section">) {
  return (
    <section
      className={cn(
        "rounded-3xl border border-border bg-card px-5 py-6 text-card-foreground shadow-stage animate-in fade-in-0 slide-in-from-bottom-1.5 duration-300 motion-reduce:animate-none sm:p-9 sm:short:py-6",
        className,
      )}
      {...props}
    />
  );
}
