import { Check, FileText, Minus, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { RevisionPage } from "@/services/gap-analysis/type/gap-analysis.type";
import { STATUS_META } from "../../../../_lib/runs";
import { revisingNote } from "../../../_lib/results";
import { REVISION_COPY, stepState, stepText } from "../_lib/revision";

/** What is being completed: the requirement, its document, what the check found missing, and who
 * is revising it. */
export function RevisionHeader({ page }: { page: RevisionPage }) {
  const meta = STATUS_META[page.status as keyof typeof STATUS_META];
  const revising = revisingNote(page);
  return (
    <Card className="gap-2 px-6 py-6">
      <div className="flex flex-wrap items-center gap-2">
        {meta && <Badge variant={meta.badge}>{meta.label}</Badge>}
        {page.code && <span className="text-[13px] text-muted-foreground">{page.code}</span>}
      </div>
      <h1 className="font-manrope text-2xl font-extrabold text-foreground">
        {REVISION_COPY.title}: {page.label}
      </h1>
      <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
        <FileText aria-hidden="true" className="size-4 shrink-0" />
        <span className="truncate">{page.file_name}</span>
      </p>
      {page.headline && <p className="text-[15px] font-semibold text-foreground">{page.headline}</p>}
      {revising && (
        <p className="flex items-center gap-1.5 text-[13px] text-muted-foreground">
          <Sparkles aria-hidden="true" className="size-4" />
          {revising}
        </p>
      )}
    </Card>
  );
}

/** One dot per suggestion, then the review: done ones ticked (used) or dashed (skipped). Each opens its step. */
export function ProgressDots({
  page,
  step,
  onGoTo,
}: {
  page: RevisionPage;
  step: number;
  onGoTo: (step: number) => void;
}) {
  const total = page.suggestions.length;
  return (
    <nav aria-label="Suggestions" className="flex flex-wrap items-center gap-3">
      <ol className="flex items-center gap-1.5">
        {page.suggestions.map((s, i) => {
          const state = stepState(s);
          return (
            <li key={s.id}>
              <button
                type="button"
                onClick={() => onGoTo(i)}
                aria-current={i === step ? "step" : undefined}
                aria-label={`${stepText(i, total)}: ${s.title} (${state === "open" ? "not chosen yet" : state})`}
                className={cn(
                  "flex size-7 items-center justify-center rounded-full border text-xs font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  state === "used" && "border-success bg-success text-white",
                  state === "skipped" && "border-border bg-muted text-muted-foreground",
                  state === "open" && "border-border bg-background text-foreground",
                  i === step && "ring-2 ring-primary ring-offset-2",
                )}
              >
                {state === "used" ? <Check className="size-3.5" /> : state === "skipped" ? <Minus className="size-3.5" /> : i + 1}
              </button>
            </li>
          );
        })}
        <li>
          <button
            type="button"
            onClick={() => onGoTo(total)}
            disabled={!page.finished}
            aria-current={step >= total ? "step" : undefined}
            className={cn(
              "rounded-full border px-2.5 py-1 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50",
              step >= total ? "border-primary text-primary" : "border-border text-muted-foreground",
            )}
          >
            Review
          </button>
        </li>
      </ol>
      {step < total && <span className="text-[13px] font-semibold text-muted-foreground">{stepText(step, total)}</span>}
    </nav>
  );
}
