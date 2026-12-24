import type { Metadata } from "next";
import { BrandShell } from "@/components/brand-shell";

export const metadata: Metadata = { title: "Checkout" };

export default function PaymentLayout({ children }: { children: React.ReactNode }) {
  return <BrandShell maxWidth="max-w-[536px]">{children}</BrandShell>;
}
