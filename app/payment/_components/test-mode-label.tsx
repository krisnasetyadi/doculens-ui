import { cn } from "@/lib/utils";

/** Payments run on Stripe's test keys for now. Every checkout screen says so, before anything else. */
export function TestModeLabel({ className }: { className?: string }) {
  return (
    <p
      className={cn(
        "flex items-center gap-2 font-manrope text-[11px] leading-4 font-bold tracking-[0.092em] text-link uppercase",
        className,
      )}
    >
      <span aria-hidden="true" className="size-1.75 rounded-full bg-current" />
      Test mode <span aria-hidden="true">·</span> No real charge
    </p>
  );
}
