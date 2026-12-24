import { Plus } from "lucide-react";
import { PlanComparison } from "@/features/pricing/components/plan-comparison";
import { PricingCards } from "@/features/pricing/components/pricing-cards";
import { PricingHeading } from "@/features/pricing/components/pricing-heading";

export function PricingSection() {
  return (
    <section
      id="pricing"
      data-nav-section=""
      aria-labelledby="pricing-title"
      className="scroll-mt-0 border-t border-hairline pt-[clamp(74px,6.5vw,130px)] pb-[clamp(72px,6vw,128px)]"
    >
      <div className="mx-auto w-[90%] max-w-[1560px]">
        <PricingHeading as="h2" id="pricing-title" className="reveal" />
        <div className="mt-10 md:mt-[clamp(38px,3.6vw,60px)]">
          <PricingCards />
        </div>
        <details className="group mt-[clamp(32px,3.2vw,68px)]">
          <summary className="focus-ring mx-auto flex min-h-11 w-fit cursor-pointer list-none items-center gap-4 border-b border-[#788596] font-manrope text-[clamp(16px,1.17vw,21px)] font-semibold tracking-[-0.035em] transition-colors duration-150 hover:text-link [&::-webkit-details-marker]:hidden">
            Compare plans
            <Plus aria-hidden="true" className="size-[1.15em] stroke-[1.75] transition-transform duration-300 ease-settle group-open:rotate-45" />
          </summary>
          <div className="mt-8">
            <PlanComparison />
          </div>
        </details>
      </div>
    </section>
  );
}
