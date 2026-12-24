import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { BrandShell } from "@/components/brand-shell";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <BrandShell
      descriptor
      maxWidth="max-w-[450px]"
      back={
        <Link
          href="/"
          className="focus-ring type-body-md flex min-h-10 items-center gap-2 rounded-lg font-bold text-muted-foreground underline-offset-4 hover:underline pointer-coarse:min-h-11"
        >
          <ArrowLeft aria-hidden="true" className="size-4.5 stroke-[1.65]" />
          Back to home
        </Link>
      }
    >
      {children}
    </BrandShell>
  );
}
