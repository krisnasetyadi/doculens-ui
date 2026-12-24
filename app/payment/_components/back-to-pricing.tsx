import Link from "next/link";

/** The quiet way out under the main button. */
export function BackToPricing() {
  return (
    <Link
      href="/pricing"
      className="focus-ring type-title-sm mx-auto mt-1.5 flex min-h-11 w-fit items-center rounded-lg px-3 text-link underline-offset-4 hover:underline"
    >
      Back to pricing
    </Link>
  );
}
