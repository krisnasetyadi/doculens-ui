"use client";

import { CircleCheck, PenLine, TrendingDown, TrendingUp } from "lucide-react";
import type { GapRecheck } from "@/services/gap-analysis/type/gap-analysis.type";
import { STATUS_META } from "../../_lib/runs";
import { changedStatus, recheckHeadline, recheckSummary, versionStep } from "../new-version/_lib/new-version";

/** On a run made by uploading a new version (MS-1118): which document was uploaded, which requirements
 * were checked again, and how each one moved. */
export function RecheckBanner({ recheck, onSelect }: { recheck: GapRecheck; onSelect: (requirementKey: string) => void }) {
  const step = versionStep(recheck);
  return (
    <section role="status" className="flex flex-col gap-2 rounded-xl border border-success/25 bg-success-soft px-4 py-3.5 text-success-ink">
      <p className="flex items-start gap-3 text-sm">
        <CircleCheck aria-hidden="true" className="mt-0.5 size-5 shrink-0" />
        <span>
          <b className="font-semibold">{recheckHeadline(recheck)}</b> {recheckSummary(recheck)}
          {step && <span className="text-success-ink/80"> ({step})</span>}
        </span>
      </p>
      {recheck.rechecked.length > 0 && (
        <ul className="ml-8 flex flex-col gap-1 text-[13px] text-foreground">
          {recheck.rechecked.map((move) => (
            <li key={move.requirement_key} className="flex flex-wrap items-center gap-x-2">
              <button
                type="button"
                onClick={() => onSelect(move.requirement_key)}
                className="font-semibold underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {[move.code, move.label].filter(Boolean).join(" ")}
              </button>
              <span className="text-muted-foreground">{statusMove(move)}</span>
              {move.trend === "improved" && <TrendingUp aria-label="Improved" className="size-4 text-success-ink" />}
              {move.trend === "worse" && <TrendingDown aria-label="Worse" className="size-4 text-danger-ink" />}
              {move.sign_off === "not_signed" && (
                <span className="inline-flex items-center gap-1 text-warning-ink">
                  <PenLine aria-hidden="true" className="size-3.5" />
                  not signed off
                </span>
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

function label(status: string | null): string {
  return status && status in STATUS_META ? STATUS_META[status as keyof typeof STATUS_META].label : "Not checked";
}

function statusMove(move: GapRecheck["rechecked"][number]): string {
  return changedStatus(move) && move.previous_status ? `${label(move.previous_status)} → ${label(move.status)}` : label(move.status);
}
