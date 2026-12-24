import { FileText } from "lucide-react";
import { LogoGlyph } from "@/components/brand-mark";
import { cn } from "@/lib/utils";
import type { Sample } from "../_lib/samples";

/** One question, its answer, and the source under it. */
export function AnswerExample({
  sample,
  language,
  className,
}: {
  sample: Sample;
  language: "en" | "id";
  className?: string;
}) {
  const { question, answer } = language === "id" ? sample.indonesian : sample;
  const { source } = sample;

  return (
    <div className={cn("font-manrope font-medium tracking-[-0.02em]", className)} aria-live="polite">
      <p
        lang={language}
        className="ml-auto w-fit max-w-[96%] rounded-[18px_18px_4px_18px] bg-track px-3.25 py-2.5 text-[clamp(14px,1.1vw,17px)]/[1.5] font-[550] text-[#1c355f] sm:px-4.5 sm:py-3 dark:text-foreground"
      >
        {question}
      </p>
      <div
        key={`${sample.id}-${language}`}
        className="mt-4.5 flex gap-3 animate-in fade-in-0 slide-in-from-bottom-2 duration-300 motion-reduce:animate-none sm:mt-6 sm:min-h-[3.1em] sm:gap-3.5"
      >
        <LogoGlyph className="mt-px size-6 text-link sm:size-6.5" />
        <p lang={language} className="text-base/[1.5] tracking-[-0.028em] sm:text-[17px]/[1.5]">
          {answer}
        </p>
      </div>
      <h3 className="mt-3 text-[13px] font-[650] tracking-normal text-muted-foreground sm:mt-4.75">
        {language === "id" ? "Sumber" : "Sources"}
      </h3>
      <div className="mt-2 flex items-center gap-3.5 rounded-[14px] bg-[#edf3ff] p-3 sm:p-[15px] dark:bg-secondary">
        <FileText aria-hidden="true" className="size-5 shrink-0 stroke-[1.6] text-link max-sm:hidden" />
        <div className="min-w-0">
          <p className="text-sm font-[650] break-words">{source.file}</p>
          <p className="mt-1 text-[13px]/[1.5] text-muted-foreground max-sm:hidden">“{source.passage}”</p>
          <p className="mt-2 flex items-center gap-1.5 text-[11px]/[1.4] text-muted-foreground tabular-nums">
            <span className="rounded-[5px] bg-info-soft px-1.75 py-[3px] font-[550] text-info-ink">{source.location}</span>
            {source.match} match
          </p>
        </div>
      </div>
    </div>
  );
}
