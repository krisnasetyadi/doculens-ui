"use client";

import { useEffect, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { House, RotateCw, TriangleAlert } from "lucide-react";
import { BrandShell } from "@/components/brand-shell";
import { EmptyState } from "@/components/empty-state";
import { PillButton } from "@/components/pill-button";
import { StatusCard } from "@/components/status-card";
import { Button } from "@/components/ui/button";

/** What an error.tsx boundary renders. The raw error never reaches the screen:
 * it goes to the console (and the digest ties it to the server log), while the
 * user only gets a short explanation and a way forward. */
export function RouteError({
  error,
  reset,
  scope,
}: {
  error: Error & { digest?: string };
  reset: () => void;
  /** "workspace" renders inside the workspace shell, so the sidebar, header and
   * tab bar stay usable; "public" is a standalone page for everything else. */
  scope: "workspace" | "public";
}) {
  const router = useRouter();
  const [, startTransition] = useTransition();

  useEffect(() => {
    console.error(error);
  }, [error]);

  // reset() alone only re-renders the client tree. refresh() first, so a screen
  // that crashed on server data fetches it again, and both stay on this URL.
  function retry() {
    startTransition(() => {
      router.refresh();
      reset();
    });
  }

  if (scope === "public") {
    return (
      <BrandShell>
        <StatusCard
          tone="error"
          icon={<TriangleAlert />}
          title="Something went wrong"
          description="This page ran into a problem and could not be shown. Try again, or head back to the start."
        >
          <PillButton size="xl" icon={<RotateCw className="size-4.5" />} onClick={retry} className="w-full">
            Try again
          </PillButton>
          <Link
            href="/"
            className="focus-ring type-title-sm mx-auto mt-1.5 flex min-h-11 w-fit items-center rounded-lg px-3 text-link underline-offset-4 hover:underline"
          >
            Back to landing page
          </Link>
        </StatusCard>
      </BrandShell>
    );
  }

  return (
    <div className="flex h-full items-center justify-center overflow-y-auto">
      <EmptyState
        icon={TriangleAlert}
        heading="Something went wrong"
        description="This screen ran into a problem and could not be shown. Try again, or head back to Home."
        action={{ label: "Try again", onClick: retry, icon: RotateCw }}
        ctaVariant="primary"
        secondaryAction={
          <Button asChild variant="outline">
            <Link href="/home">
              <House className="size-3.5" />
              Go to Home
            </Link>
          </Button>
        }
      />
    </div>
  );
}
