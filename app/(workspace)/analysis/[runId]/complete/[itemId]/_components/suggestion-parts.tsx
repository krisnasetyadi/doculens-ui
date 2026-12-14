"use client";

import { useId, useState } from "react";
import { CircleHelp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import type { RevisionSuggestion } from "@/services/gap-analysis/type/gap-analysis.type";
import { MAX_ANSWER_CHARS, REVISION_COPY, answerProblem, editProblem } from "../_lib/revision";

/** The one fact the AI doesn't have: answers found in other documents as chips, or the user's own. */
export function MissingFact({
  suggestion,
  saving,
  busy,
  onAnswer,
}: {
  suggestion: RevisionSuggestion & { question: NonNullable<RevisionSuggestion["question"]> };
  /** This answer is being saved. */
  saving: boolean;
  /** Any choice on the suggestion is being saved: one at a time. */
  busy: boolean;
  onAnswer: (answer: string) => Promise<unknown>;
}) {
  const inputId = useId();
  const [own, setOwn] = useState("");
  const [problem, setProblem] = useState<string | null>(null);
  const { question, answer } = suggestion;

  const save = (value: string) => {
    const found = answerProblem(value);
    setProblem(found);
    if (found) return;
    void onAnswer(value.trim()).then(() => setOwn(""), () => {});
  };

  return (
    <section className="flex flex-col gap-2.5 rounded-lg border border-info-ink/20 bg-info-soft px-4 py-3">
      <h3 className="flex items-center gap-1.5 text-[13px] font-bold text-info-ink">
        <CircleHelp aria-hidden="true" className="size-4" />
        {REVISION_COPY.questionLabel}
      </h3>
      <p className="text-[15px] font-semibold text-foreground">{question.text}</p>
      {question.options.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {question.options.map((option) => (
            <button
              key={option}
              type="button"
              disabled={busy}
              aria-pressed={answer === option}
              onClick={() => save(option)}
              className={cn(
                "rounded-full border px-3 py-1 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-60",
                answer === option ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background hover:bg-muted",
              )}
            >
              {option}
            </button>
          ))}
        </div>
      )}
      <form
        noValidate
        className="flex flex-wrap items-start gap-2"
        onSubmit={(event) => {
          event.preventDefault();
          save(own);
        }}
      >
        <label htmlFor={inputId} className="sr-only">
          {REVISION_COPY.ownAnswer}
        </label>
        <div className="flex min-w-0 flex-[1_1_220px] flex-col gap-1">
          <Input
            id={inputId}
            value={own}
            placeholder={answer && !question.options.includes(answer) ? answer : REVISION_COPY.ownAnswer}
            maxLength={MAX_ANSWER_CHARS}
            aria-invalid={!!problem || undefined}
            onChange={(event) => setOwn(event.target.value)}
          />
          {problem && <p className="text-xs text-destructive">{problem}</p>}
        </div>
        <Button type="submit" variant="outline" loading={saving} loadingText="Saving…" disabled={busy && !saving}>
          {REVISION_COPY.saveAnswer}
        </Button>
      </form>
    </section>
  );
}

/** The suggestion's text, for the user to write in their own words. */
export function EditTextBox({
  initial,
  saving,
  onSave,
  onCancel,
}: {
  initial: string;
  saving: boolean;
  onSave: (text: string) => Promise<unknown>;
  onCancel: () => void;
}) {
  const inputId = useId();
  const [text, setText] = useState(initial);
  const [problem, setProblem] = useState<string | null>(null);
  return (
    <form
      noValidate
      className="flex flex-col gap-2"
      onSubmit={(event) => {
        event.preventDefault();
        const found = editProblem(text);
        setProblem(found);
        if (!found) void onSave(text.trim()).catch(() => {});
      }}
    >
      <label htmlFor={inputId} className="text-[13px] font-semibold text-foreground">
        {REVISION_COPY.edit}
      </label>
      <Textarea
        id={inputId}
        value={text}
        rows={6}
        maxLength={4000}
        aria-invalid={!!problem || undefined}
        onChange={(event) => setText(event.target.value)}
        autoFocus
      />
      {problem && <p className="text-xs text-destructive">{problem}</p>}
      <div className="flex gap-2">
        <Button type="submit" loading={saving} loadingText="Saving…">
          {REVISION_COPY.saveText}
        </Button>
        <Button type="button" variant="outline" onClick={onCancel} disabled={saving}>
          {REVISION_COPY.cancel}
        </Button>
      </div>
    </form>
  );
}
