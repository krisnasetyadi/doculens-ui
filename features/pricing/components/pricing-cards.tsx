"use client";

import { ArrowUpRight, Check } from "lucide-react";
import { ArtBackground } from "@/components/art-background";
import { PillLink } from "@/components/pill-link";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuthReady } from "@/hooks/use-auth-ready";
import { PLANS, type Plan } from "@/lib/pricing-plans";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/stores/auth-store";
import { PlanFolio } from "./plan-folio";
import styles from "./pricing-cards.module.css";

/** A paid plan needs a real account behind it — a guest who checks out
 * without one would have no way to ever sign back into what they paid for.
 * So Individual/Team route through /login first when logged out; Free has
 * nothing to charge (straight to /register); Enterprise is sales-assisted. */
function ctaHref(planId: Plan["id"], isLoggedIn: boolean): string {
  if (planId === "free") return "/register";
  if (planId === "enterprise") return "/home";
  const target = `/payment?plan=${planId}`;
  return isLoggedIn ? target : `/login?next=${encodeURIComponent(target)}`;
}

/** The 4-plan card grid — shared by the landing page and the /pricing page,
 * so the pitch never drifts between the two. */
export function PricingCards() {
  return (
    <ul className={styles.grid}>
      {PLANS.map((plan, index) => (
        <li key={plan.id} className={cn("group", styles.card, plan.highlight && cn("on-ink", styles.recommended))}>
          {plan.highlight && (
            <ArtBackground
              src="/marketing/light-trails.webp"
              className="object-[85%_56%]"
              tintClassName="bg-[linear-gradient(156deg,#113577b8,#050e24ce_39%,#050e24eb_81%,#050e24a8)]"
            />
          )}
          <div className="mb-[clamp(20px,1.7vw,34px)] flex items-center justify-between">
            <PlanFolio sheets={index + 1} warm={plan.highlight} />
            {plan.highlight && (
              <span className="flex items-center gap-2 rounded-full border border-white/20 bg-white/8 px-2.75 py-1.25 text-[clamp(11px,0.86vw,14px)] font-[560] tracking-[-0.02em]">
                <span aria-hidden="true" className="size-1.25 rounded-full bg-signal" />
                Recommended
              </span>
            )}
          </div>
          <h3 className={styles.name}>{plan.name}</h3>
          <p className={styles.tagline}>{plan.tagline}</p>
          <p className={styles.price}>
            {plan.price}
            {plan.period && <span className={styles.period}>{plan.period}</span>}
          </p>
          <PlanAction plan={plan} />
          <ul className={styles.features}>
            {plan.features.map((feature) => (
              <li key={feature}>
                <Check aria-hidden="true" className={plan.highlight ? "text-signal" : "text-link"} />
                {feature}
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  );
}

function PlanAction({ plan }: { plan: Plan }) {
  const isLoggedIn = useAuthStore((s) => !!s.user);
  const authReady = useAuthReady();
  const tone = plan.highlight ? "inverse" : "outline";
  const className = cn(!plan.highlight && styles.quiet, styles.action);
  // The button's target depends on the login state, so until it is known only its place is shown,
  // never the signed-out version.
  if (!authReady) return <Skeleton aria-label="Loading plan action…" className={cn("rounded-full bg-current/10", styles.action)} />;
  return (
    <PillLink href={ctaHref(plan.id, isLoggedIn)} tone={tone} size="lg" className={className}>
      {plan.cta}
      <ArrowUpRight />
    </PillLink>
  );
}
