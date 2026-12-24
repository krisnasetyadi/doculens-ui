import { cn } from "@/lib/utils";

/** What the prices are called, on the landing page (h2) and as the title of /pricing (h1). */
export function PricingHeading({ as: Heading, id, className }: { as: "h1" | "h2"; id?: string; className?: string }) {
  return (
    <div className={cn("text-center", className)}>
      <Heading
        id={id}
        className="font-manrope text-[clamp(32px,9.4vw,50px)]/[1.05] font-[480] tracking-[-0.058em] text-balance md:text-[clamp(45px,4.4vw,76px)]/[1.12] dark:font-[460]"
      >
        Simple plans. <span className="max-md:block">No surprises.</span>
      </Heading>
      <p className="type-lead mx-auto mt-4.5 max-w-[32em] text-balance text-muted-foreground">
        Choose a plan for yourself or your team. Pay only for what you need.
      </p>
    </div>
  );
}
