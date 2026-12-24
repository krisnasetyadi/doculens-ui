"use client";

import { Suspense, useEffect, useRef, useState, type ComponentProps, type ReactNode } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowRight, Check, LoaderCircle, RotateCcw, X } from "lucide-react";
import { paymentsApi } from "@/services/payments/handler/payments.api";
import type { PaymentStatus } from "@/services/payments/type/checkout.type";
import { useToast } from "@/hooks/use-toast";
import { PillButton } from "@/components/pill-button";
import { PillLink } from "@/components/pill-link";
import { StatusCard } from "@/components/status-card";
import { BackToPricing } from "../_components/back-to-pricing";
import { TestModeLabel } from "../_components/test-mode-label";

type ResolvedState = "loading" | "idle" | PaymentStatus;

const REDIRECT_SECONDS = 5;
const MAX_RETRIES = 4;
const RETRY_DELAY_MS = 1500;

export default function PaymentResultPage() {
  return (
    <Suspense fallback={<PaymentResultSkeleton />}>
      <PaymentResult />
    </Suspense>
  );
}

function PaymentResult() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { toast } = useToast();
  const status = searchParams.get("status");
  const sessionId = searchParams.get("session_id");

  const [state, setState] = useState<ResolvedState>(status === "cancelled" ? "cancelled" : "loading");
  const [planId, setPlanId] = useState<string | null>(null);
  const [checkNonce, setCheckNonce] = useState(0);
  const toasted = useRef(false);

  useEffect(() => {
    if (status === "cancelled") return; // nothing to look up — Stripe's own cancel_url
    if (!sessionId) {
      setState("idle");
      return;
    }

    let cancelled = false;
    let attempt = 0;

    function check() {
      paymentsApi.getSessionStatus(sessionId!)
        .then((res) => {
          if (cancelled) return;
          if (res.payment.status === "pending" && attempt < MAX_RETRIES) {
            // Webhook may not have landed yet — the checkout redirect and the
            // webhook delivery are a race, so give it a few short retries
            // before treating it as "still processing" instead of failed.
            attempt += 1;
            setTimeout(check, RETRY_DELAY_MS);
            return;
          }
          setPlanId(res.payment.plan_id);
          setState(res.payment.status);
        })
        .catch(() => {
          if (!cancelled) setState("idle");
        });
    }
    setState("loading");
    check();

    return () => {
      cancelled = true;
    };
  }, [status, sessionId, checkNonce]);

  useEffect(() => {
    if (toasted.current) return;
    if (state === "succeeded") {
      toasted.current = true;
      toast({ title: "Payment successful", description: "Test transaction — no real charge was made.", variant: "success" });
    } else if (state === "failed") {
      toasted.current = true;
      toast({ title: "Payment failed", description: "Test transaction — no real charge was made.", variant: "destructive" });
    }
  }, [state, toast]);

  // Success: count down to an automatic redirect into the workspace, same
  // pattern as a "you're all set" screen elsewhere — user can still jump
  // ahead immediately via the button instead of waiting it out.
  const [secondsLeft, setSecondsLeft] = useState(REDIRECT_SECONDS);
  useEffect(() => {
    if (state !== "succeeded") return;
    setSecondsLeft(REDIRECT_SECONDS);
    const interval = setInterval(() => {
      setSecondsLeft((s) => s - 1);
    }, 1000);
    const redirect = setTimeout(() => router.push("/home"), REDIRECT_SECONDS * 1000);
    return () => {
      clearInterval(interval);
      clearTimeout(redirect);
    };
  }, [state, router]);

  if (state === "loading") {
    return <PaymentResultSkeleton />;
  }

  if (state === "succeeded") {
    return (
      <ResultCard
        key={state}
        tone="success"
        icon={<Check />}
        title="Payment successful"
        description={`This was a test transaction — no real charge was made. Your plan is now active. Redirecting to your workspace in ${Math.max(secondsLeft, 0)}s…`}
        action={
          <PillLink href="/home" size="xl" className="w-full">
            Go to Workspace now
            <ArrowRight className="size-4.5" />
          </PillLink>
        }
      />
    );
  }

  if (state === "pending") {
    return (
      <ResultCard
        key={state}
        tone="waiting"
        icon={<LoaderCircle className="animate-spin motion-reduce:animate-none" />}
        title="Still confirming your payment"
        description="Stripe hasn't told us the outcome yet — this is usually just a few seconds' delay. Check again in a moment."
        action={
          <PillButton
            size="xl"
            icon={<RotateCcw className="size-4.5" />}
            onClick={() => setCheckNonce((n) => n + 1)}
            className="w-full"
          >
            Check again
          </PillButton>
        }
        backToPricing
      />
    );
  }

  if (state === "failed" || state === "cancelled") {
    return (
      <ResultCard
        key={state}
        tone={state === "cancelled" ? "info" : "error"}
        icon={<X />}
        title={state === "cancelled" ? "Payment cancelled" : "Payment failed"}
        description="No charge was made — this is a test transaction. You can try again with a different test card."
        action={
          planId && (
            <PillLink href={`/payment?plan=${planId}`} size="xl" className="w-full">
              Try again
            </PillLink>
          )
        }
        backToPricing
      />
    );
  }

  // idle — direct navigation with nothing to look up
  return (
    <ResultCard
      key={state}
      tone="info"
      icon={<X />}
      title="Nothing to show here"
      description="There's no payment to confirm. Pick a plan to get started."
      backToPricing
    />
  );
}

/** The result card while the outcome is looked up. */
function PaymentResultSkeleton() {
  return (
    <div role="status" aria-busy="true">
      <ResultCard
        tone="info"
        icon={<LoaderCircle className="animate-spin motion-reduce:animate-none" />}
        title="Confirming your payment…"
        description="This takes a few seconds."
      />
    </div>
  );
}

function ResultCard({
  action,
  backToPricing = false,
  ...card
}: Omit<ComponentProps<typeof StatusCard>, "top" | "children"> & {
  /** The main way on: a page to go to or an action to run. */
  action?: ReactNode;
  backToPricing?: boolean;
}) {
  return (
    <StatusCard top={<TestModeLabel className="justify-center" />} {...card}>
      {action}
      {backToPricing && <BackToPricing />}
    </StatusCard>
  );
}
