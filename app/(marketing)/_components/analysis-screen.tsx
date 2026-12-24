import type { ReactNode } from "react";
import { Check, FileText } from "lucide-react";
import { cn } from "@/lib/utils";
import { SAMPLE_COMPANY, SAMPLE_EDIT } from "../_lib/samples";

export const ANALYSIS_STEPS = 3;

/**
 * One of the three screens of a policy review: set it up, read the findings, take the suggested edit.
 * All sizes follow the font size of the frame around it, which holds the step and the buttons.
 */
export function AnalysisScreen({
  step,
  accepted,
}: {
  step: number;
  /** The suggested edit has been used; only shown on the last step. */
  accepted: boolean;
}) {
  return (
    <div
      key={`${step}-${accepted}`}
      className="animate-in font-manrope font-medium tracking-[-0.018em] fade-in-0 slide-in-from-right-4 duration-300 ease-settle motion-reduce:animate-none"
    >
      {step === 0 && <SetupScreen />}
      {step === 1 && <FindingsScreen />}
      {step === 2 && <EditScreen accepted={accepted} />}
    </div>
  );
}

function Title({ children }: { children: ReactNode }) {
  return <h3 className="mb-[0.65em] text-[1.85em]/[1.2] font-[620] tracking-[-0.05em]">{children}</h3>;
}

function SetupScreen() {
  return (
    <>
      <Title>New analysis</Title>
      <SetupRow label="What do you want to check?">Check our IT policies against ISO 27001.</SetupRow>
      <SetupRow label="Rule file">
        <FileText aria-hidden="true" className="size-[1.2em] shrink-0 stroke-[1.75] text-link" />
        <span className="min-w-0 break-words">ISO 27001 controls.xlsx</span>
        <span className="ml-auto rounded-[5px] bg-info-soft px-1.75 py-[3px] text-[11px]/[1.4] font-[550] text-info-ink max-[359px]:hidden">Suggested</span>
      </SetupRow>
      <SetupRow label="Which documents?">
        <Check aria-hidden="true" className="size-[1.2em] shrink-0 stroke-2 text-link" />
        Policies & procedures
      </SetupRow>
    </>
  );
}

function SetupRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <>
      <p className="mt-[0.95em] mb-[0.45em] text-[13px] font-[650] text-muted-foreground">{label}</p>
      <div className="flex items-center gap-[0.7em] rounded-[10px] bg-muted px-3.5 py-3.5 leading-[1.4] max-[1100px]:px-2.5 max-[1100px]:text-[0.94em] max-[1100px]:tracking-[-0.03em]">{children}</div>
    </>
  );
}

function FindingsScreen() {
  return (
    <>
      <Title>{SAMPLE_COMPANY}</Title>
      <ul className="divide-y divide-border">
        <Finding rule="A.5.15" name="Access control" status="Done" className="bg-success-soft text-success-ink" />
        <Finding rule="A.8.13" name="Information backup" status="Incomplete" className="bg-warning-soft text-warning-ink" />
      </ul>
      <div className="mt-[0.8em] rounded-xl bg-muted p-[1em]">
        <FileName>{SAMPLE_EDIT.file} · § 4.2</FileName>
        <blockquote className="mt-[0.55em] leading-[1.5]">“{SAMPLE_EDIT.text}”</blockquote>
      </div>
      <Note>The procedure gives a schedule but does not say how restores are tested.</Note>
    </>
  );
}

function Finding({ rule, name, status, className }: { rule: string; name: string; status: string; className: string }) {
  return (
    <li className="flex min-h-[3.3em] items-center gap-[0.85em]">
      <span className="w-[4em] shrink-0 text-[0.85em] text-muted-foreground tabular-nums">{rule}</span>
      {name}
      <span className={cn("ml-auto rounded-lg px-2.25 py-1.25 text-[max(0.75em,11px)]/[1.25] font-semibold", className)}>{status}</span>
    </li>
  );
}

function EditScreen({ accepted }: { accepted: boolean }) {
  return (
    <>
      <Title>{accepted ? "Suggestion used" : "Complete with AI"}</Title>
      <div>
        <FileName>{SAMPLE_EDIT.file}</FileName>
      </div>
      <div className="mt-[0.8em] rounded-xl border border-border p-[1em] leading-[1.6]">
        <p className="text-[1.05em] font-[650]">{SAMPLE_EDIT.heading}</p>
        <p className="mt-[0.35em]">{SAMPLE_EDIT.text}</p>
        <p className="mt-[0.6em]">
          <AddedText />
        </p>
      </div>
      {accepted ? (
        <p className="mt-[0.95em] flex items-start gap-1.75 text-[max(0.87em,12px)] font-semibold text-success-ink">
          <Check aria-hidden="true" className="mt-px size-[1.3em] shrink-0 stroke-2" />
          Tracked change added. Your original document stays unchanged.
        </p>
      ) : (
        <Note>Accepted suggestions appear as tracked changes in a copy of the Word file.</Note>
      )}
    </>
  );
}

function Note({ children }: { children: ReactNode }) {
  return <p className="mt-[0.95em] text-[max(0.84em,12px)] text-muted-foreground">{children}</p>;
}

function FileName({ children }: { children: ReactNode }) {
  return (
    <p className="flex items-center gap-[0.5em] text-[0.9em] font-semibold">
      <FileText aria-hidden="true" className="size-[1.3em] shrink-0 stroke-[1.75] text-link" />
      {children}
    </p>
  );
}

/** The text the suggestion adds, marked the way Word marks an insertion. */
export function AddedText() {
  return (
    <ins className="bg-success-soft box-decoration-clone py-0.5 text-success-ink decoration-1 underline-offset-3">
      <strong className="font-[650]">{SAMPLE_EDIT.addedHeading}</strong> {SAMPLE_EDIT.added}
    </ins>
  );
}
