import { ArrowRight, Search } from "lucide-react";
import { PillLink } from "@/components/pill-link";
import { SAMPLES } from "../_lib/samples";

const EXAMPLE = SAMPLES[SAMPLES.length - 1];

/**
 * Looks like the workspace's question box, but nothing is typed or answered here: every part of it opens
 * the workspace, which asks a guest to sign in first.
 */
export function FirstQuestion({ className }: { className?: string }) {
  return (
    <div className={className}>
      <PillLink
        href="/home"
        tone="inverse"
        size="xl"
        aria-label={`${EXAMPLE.question} Open workspace`}
        className="group mx-auto flex h-14 w-full max-w-[570px] gap-3 pr-1.5 pl-5 text-[15px] font-medium md:h-15 md:text-base md:gap-4 md:pl-6"
      >
        <Search />
        <span className="min-w-0 flex-1 truncate text-left leading-normal">{EXAMPLE.question}</span>
        <span className="grid size-11 shrink-0 place-items-center rounded-full bg-inverse-foreground text-inverse md:size-11.5">
          <ArrowRight className="size-5 transition-transform duration-200 group-hover:translate-x-0.5" />
        </span>
      </PillLink>
      <div className="mt-4 flex flex-wrap justify-center gap-2.5">
        {SAMPLES.map((sample) => (
          <PillLink key={sample.id} href="/home" tone="outline">
            {sample.label}
          </PillLink>
        ))}
      </div>
    </div>
  );
}
