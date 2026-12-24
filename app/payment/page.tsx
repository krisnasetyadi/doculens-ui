"use client";

import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Check, LockKeyhole } from "lucide-react";
import { paymentsApi } from "@/services/payments/handler/payments.api";
import { useToast, errorToast } from "@/hooks/use-toast";
import { ShellCard } from "@/components/brand-shell";
import { PillButton } from "@/components/pill-button";
import { Skeleton } from "@/components/ui/skeleton";
import { getPlan } from "@/lib/pricing-plans";
import { BackToPricing } from "./_components/back-to-pricing";
import { TestModeLabel } from "./_components/test-mode-label";

export default function PaymentPage() {
  return (
    <Suspense fallback={<PaymentCard plan={null} loading={false} onPay={() => {}} />}>
      <PaymentSummary />
    </Suspense>
  );
}

function PaymentSummary() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { toast } = useToast();
  const plan = getPlan(searchParams.get("plan"));

  const [loading, setLoading] = useState(false);

  const checkoutable = plan && plan.id !== "enterprise" && plan.id !== "free";

  useEffect(() => {
    if (!checkoutable) {
      router.replace("/pricing");
    }
  }, [checkoutable, router]);

  // Redirecting to /pricing: keep the card's shape on screen instead of a blank page.
  if (!plan || !checkoutable) {
    return <PaymentCard plan={null} loading={false} onPay={() => {}} />;
  }

  const planId = plan.id;

  function handlePay() {
    if (loading) return;
    setLoading(true);
    paymentsApi.createCheckoutSession({ plan_id: planId })
      .then((res) => {
        window.location.href = res.checkout_url;
      })
      .catch((err: unknown) => {
        toast(errorToast("Couldn't start checkout", err));
        setLoading(false);
      });
  }

  return <PaymentCard plan={plan} loading={loading} onPay={handlePay} />;
}

type Plan = NonNullable<ReturnType<typeof getPlan>>;

/**
 * The summary card. With no plan yet it is the same card with placeholders for the plan's name,
 * price and features, so the page keeps its shape while the plan resolves. The badge, title, pay
 * button and back link are static and stay real.
 */
function PaymentCard({ plan, loading, onPay }: { plan: Plan | null; loading: boolean; onPay: () => void }) {
  return (
    <ShellCard
      role={plan ? undefined : "status"}
      aria-busy={!plan}
      className="pb-4 sm:pb-5"
    >
      {!plan && <span className="sr-only">Loading plan…</span>}
      <TestModeLabel />
      <h1 className="type-card-title mt-3.5 text-balance">Complete your subscription</h1>
      <div className="type-body-md mt-2 text-muted-foreground">
        {plan ? (
          <>You&apos;re subscribing to the {plan.name} plan.</>
        ) : (
          <span className="flex h-[21px] items-center">
            <Skeleton className="h-3.5 w-3/5" />
          </span>
        )}
      </div>

      <div className="on-ink mt-6 rounded-2xl bg-ink px-4 py-4.5 dark:ring-1 dark:ring-white/8 dark:ring-inset sm:px-6 sm:py-5.5 short:mt-4.5">
        {plan ? (
          <>
            <div className="flex flex-wrap items-center justify-between gap-2 font-manrope">
              <p className="type-title-lg">{plan.name}</p>
              <p className="text-[22px] leading-tight font-[650] tracking-[-0.045em] whitespace-nowrap">
                {plan.price} <span className="text-[13px] font-medium tracking-[-0.015em]">{plan.period}</span>
              </p>
            </div>
            <p className="type-body-md mt-1.5">{plan.tagline}</p>
          </>
        ) : (
          <div aria-hidden="true">
            <div className="flex h-7 items-center justify-between">
              <Skeleton className="h-3.5 w-24 bg-current/15" />
              <Skeleton className="h-4 w-28 bg-current/15" />
            </div>
            <div className="mt-1.5 flex h-[21px] items-center">
              <Skeleton className="h-[9px] w-56 max-w-full bg-current/15" />
            </div>
          </div>
        )}
      </div>

      <ul className="type-body-md my-6 grid gap-2.5 short:my-4.5">
        {plan
          ? plan.features.slice(0, 3).map((f) => (
              <li key={f} className="flex items-start gap-3">
                <Check aria-hidden="true" className="mt-[3px] size-4.25 shrink-0 stroke-[2.4] text-link" />
                {f}
              </li>
            ))
          : ["w-4/5", "w-3/5", "w-[70%]"].map((width) => (
              <li key={width} aria-hidden="true" className="flex items-start gap-3">
                <Skeleton className="mt-[3px] size-4.25 shrink-0 rounded-full" />
                <span className="flex h-[21px] flex-1 items-center">
                  <Skeleton className={`h-[9px] ${width}`} />
                </span>
              </li>
            ))}
      </ul>

      <PillButton
        size="xl"
        onClick={onPay}
        loading={loading}
        loadingText="Redirecting to Stripe…"
        disabled={!plan}
        icon={<LockKeyhole className="size-4.5" />}
        className="w-full"
      >
        Pay with Stripe (Test Mode)
      </PillButton>
      <BackToPricing />
    </ShellCard>
  );
}
