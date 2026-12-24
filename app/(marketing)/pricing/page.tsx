import type { Metadata } from "next";
import { PlanComparison } from "@/features/pricing/components/plan-comparison";
import { PricingCards } from "@/features/pricing/components/pricing-cards";
import { PricingHeading } from "@/features/pricing/components/pricing-heading";
import { BRAND } from "@/lib/brand";
import { SiteFooter } from "../../_components/site-footer";
import { SiteHeader } from "../../_components/site-header";

export const metadata: Metadata = {
  title: "Pricing",
  description: `Compare ${BRAND.name} plans: Free, Individual, Team, and Enterprise. See seats, storage, source types, and monthly queries side by side.`,
};

export default function PricingPage() {
  return (
    <>
      <SiteHeader currentSection="pricing" />
      <main id="main" tabIndex={-1} className="mx-auto w-[90%] max-w-[1560px] pt-32 pb-[clamp(72px,6vw,128px)] outline-none sm:pt-40">
        <PricingHeading as="h1" />
        <div className="mt-10 md:mt-[clamp(38px,3.6vw,60px)]">
          <PricingCards />
        </div>
        <section id="compare" aria-labelledby="compare-title" className="mt-[clamp(72px,6.5vw,112px)] scroll-mt-28">
          <h2
            id="compare-title"
            className="mb-8 text-center font-manrope text-[clamp(28px,2.6vw,44px)]/[1.12] font-[480] tracking-[-0.052em] dark:font-[460]"
          >
            Compare plans
          </h2>
          <PlanComparison />
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
