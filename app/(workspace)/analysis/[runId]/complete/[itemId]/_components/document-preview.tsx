"use client";

import { useState } from "react";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import type { RevisionSuggestion } from "@/services/gap-analysis/type/gap-analysis.type";
import { REVISION_COPY, textPieces } from "../_lib/revision";

type View = "before" | "after";

/** The document around the suggestion: Before is the file as it is; After shows the suggestion in
 * place, marked as Word will mark it (inserted underlined in green, replaced struck through), and a
 * typed heading number after a new section shifted. */
export function DocumentPreview({ suggestion }: { suggestion: RevisionSuggestion }) {
  const [view, setView] = useState<View>("after");
  const { preview, kind } = suggestion;
  const after = view === "after";
  const next = preview.next_heading;

  return (
    <section className="flex flex-col gap-3">
      <div className="flex items-center justify-between gap-2">
        <h3 className="font-manrope text-[11px] font-bold uppercase tracking-[0.12em] text-muted-foreground">
          {REVISION_COPY.previewLabel}
        </h3>
        <ToggleGroup
          type="single"
          variant="outline"
          size="sm"
          value={view}
          onValueChange={(value) => value && setView(value as View)}
          aria-label="Show the document"
        >
          <ToggleGroupItem value="before">{REVISION_COPY.before}</ToggleGroupItem>
          <ToggleGroupItem value="after">{REVISION_COPY.after}</ToggleGroupItem>
        </ToggleGroup>
      </div>

      <div className="flex flex-col gap-3 rounded-lg border bg-background px-5 py-4 font-serif text-[15px] leading-relaxed text-foreground">
        {preview.context_heading && <p className="font-sans font-bold">{preview.context_heading}</p>}
        {preview.context_text && kind !== "replace_sentence" && (
          <p>
            {preview.context_text}
            {kind === "add_sentence" && after && (
              <>
                {" "}
                <Inserted suggestion={suggestion} />
              </>
            )}
          </p>
        )}
        {preview.context_text && kind === "replace_sentence" && <Replaced paragraph={preview.context_text} suggestion={suggestion} after={after} />}
        {kind === "new_section" && after && (
          <div className="flex flex-col gap-2 border-l-2 border-success pl-3">
            {suggestion.heading && <p className="font-sans font-bold text-success-ink underline">{suggestion.heading}</p>}
            {(suggestion.edited_text ?? suggestion.text).split(/\n+/).filter((l) => l.trim()).map((line, i) => (
              <p key={i}>
                <Inserted suggestion={{ ...suggestion, text: line, edited_text: suggestion.edited_text ? line : null }} />
              </p>
            ))}
          </div>
        )}
        {next && (
          <p className="font-sans font-bold">
            {after && next.becomes ? (
              <>
                <del className="text-danger-ink">{next.text}</del> <ins className="text-success-ink">{next.becomes}</ins>
              </>
            ) : (
              next.text
            )}
          </p>
        )}
      </div>
    </section>
  );
}

/** The paragraph with the old sentence struck through and the new one after it (After), or as it is (Before). */
function Replaced({ paragraph, suggestion, after }: { paragraph: string; suggestion: RevisionSuggestion; after: boolean }) {
  const at = suggestion.old ? paragraph.indexOf(suggestion.old) : -1;
  if (!after || at === -1) return <p>{paragraph}</p>;
  const old = suggestion.old!;
  return (
    <p>
      {paragraph.slice(0, at)}
      <del className="text-danger-ink decoration-danger-ink">{old}</del> <Inserted suggestion={suggestion} />
      {paragraph.slice(at + old.length)}
    </p>
  );
}

/** The suggestion's text as an insertion; the blank (or its answer) is highlighted. */
function Inserted({ suggestion }: { suggestion: Pick<RevisionSuggestion, "text" | "answer" | "edited_text"> }) {
  return (
    <ins className="text-success-ink decoration-success-ink">
      {textPieces(suggestion).map((piece, i) =>
        piece.blank ? (
          <mark key={i} className="rounded bg-warning-soft px-1 text-warning-ink">
            {piece.text}
          </mark>
        ) : (
          <span key={i}>{piece.text}</span>
        ),
      )}
    </ins>
  );
}
