import { ArrowRight, Check, RotateCcw } from "lucide-react";
import { BrandLockup } from "@/components/brand-mark";
import { pillVariants } from "@/components/pill";
import { cn } from "@/lib/utils";
import { ANALYSIS_STEPS, AnalysisScreen } from "./analysis-screen";
import styles from "./analysis-section.module.css";

/** The frame around the example policy review. The section holds the step, because it also follows the scroll. */
export function AnalysisPanel({
  step,
  accepted,
  onStepChange,
  onAcceptedChange,
}: {
  step: number;
  accepted: boolean;
  onStepChange: (step: number) => void;
  onAcceptedChange: (accepted: boolean) => void;
}) {
  const done = step === ANALYSIS_STEPS - 1 && accepted;

  const next = () => {
    if (step < ANALYSIS_STEPS - 1) onStepChange(step + 1);
    else if (!accepted) onAcceptedChange(true);
    else {
      onAcceptedChange(false);
      onStepChange(0);
    }
  };

  return (
    <div role="group" aria-label="Example policy review" className={styles.frame}>
      <div className={styles.sheet}>
        <div className="relative flex items-center justify-between gap-3 border-b border-border py-[1.3em]">
          <BrandLockup className="text-[1.04em] font-[650] tracking-[-0.045em]" glyphClassName="size-[1.4em] text-link" />
          <span className="font-manrope text-[max(0.82em,12px)] font-medium tracking-[-0.018em] text-muted-foreground tabular-nums">
            Step {step + 1} of {ANALYSIS_STEPS}
          </span>
          <span
            aria-hidden="true"
            className="absolute -bottom-px left-0 h-0.5 rounded-full bg-primary transition-[width] duration-300 ease-settle motion-reduce:transition-none"
            style={{ width: `${((step + 1) / ANALYSIS_STEPS) * 100}%` }}
          />
        </div>

        <div aria-live="polite" className="min-h-[22.7em] py-[1.45em] max-sm:min-h-[25em]">
          <AnalysisScreen step={step} accepted={accepted} />
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-border py-[1.2em]">
          {step > 0 && !done ? (
            <button type="button" onClick={() => onStepChange(step - 1)} className={cn(pillVariants({ tone: "ghost", size: "lg" }), "-ml-4")}>
              Back
            </button>
          ) : (
            <span />
          )}
          <button
            type="button"
            onClick={next}
            className={cn(pillVariants({ size: "lg", tone: done ? "secondary" : "primary" }), "h-auto min-h-10.5 gap-2 px-[1.3em] py-[0.78em] text-[max(0.88em,13px)]/[1.5] pointer-coarse:min-h-11")}
          >
            {step === 0 && "Approve and start"}
            {step === 1 && "Complete with AI"}
            {step === 2 && (done ? "Start again" : "Use suggestion")}
            {step < 2 ? <ArrowRight /> : done ? <RotateCcw /> : <Check />}
          </button>
        </div>
      </div>
    </div>
  );
}
