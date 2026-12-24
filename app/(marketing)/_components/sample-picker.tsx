import { cn } from "@/lib/utils";
import { SAMPLES, type Sample } from "../_lib/samples";

/** Picks one of the example questions. */
export function SamplePicker({
  selected,
  onSelect,
  className,
}: {
  selected: Sample;
  onSelect: (sample: Sample) => void;
  className?: string;
}) {
  return (
    <div
      role="group"
      aria-label="Example question"
      className={cn("mx-auto flex w-fit max-w-full flex-wrap justify-center gap-[3px] rounded-[26px] border border-[#fffa] bg-[#fff7] p-1 backdrop-blur-lg dark:border-border dark:bg-track", className)}
    >
      {SAMPLES.map((sample) => (
        <button
          key={sample.id}
          type="button"
          aria-pressed={sample === selected}
          onClick={() => onSelect(sample)}
          className={cn(
            "focus-ring h-9.5 cursor-pointer rounded-full px-3.25 font-manrope text-xs leading-none font-semibold tracking-[-0.02em] whitespace-nowrap transition-colors duration-200 sm:px-4.75 sm:text-sm min-[103.125rem]:text-base pointer-coarse:h-11",
            sample === selected
              ? "bg-inverse text-inverse-foreground"
              : "text-foreground hover:bg-white/60 dark:text-muted-foreground dark:hover:bg-white/8 dark:hover:text-foreground",
          )}
        >
          {sample.label}
        </button>
      ))}
    </div>
  );
}
