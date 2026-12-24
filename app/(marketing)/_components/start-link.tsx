import type { ComponentProps } from "react";
import { ArrowRight } from "lucide-react";
import { PillLink } from "@/components/pill-link";

/** The main invitation of the page. It opens the workspace, which asks a guest to sign in first. */
export function StartLink(props: Omit<ComponentProps<typeof PillLink>, "href" | "children">) {
  return (
    <PillLink href="/home" tone="inverse" size="xl" {...props}>
      Open workspace
      <ArrowRight />
    </PillLink>
  );
}
