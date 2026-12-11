"use client";

import { useState } from "react";
import { ArrowLeft, Check, FileText, PencilLine, SkipForward } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { RevisionChoiceRequest, RevisionSuggestion } from "@/services/gap-analysis/type/gap-analysis.type";
import { KIND_LABEL, REVISION_COPY } from "../_lib/revision";
import { DocumentPreview } from "./document-preview";
import { EditTextBox, MissingFact } from "./suggestion-parts";

/** One suggestion: what and why, where its facts come from, the one question the AI can't answer,
 * the document around it, and Use / Skip / Edit text. Use waits for the answer (or an edit). */
export function SuggestionCard({
  suggestion,
  choosing,
  onChoose,
  onBack,
}: {
  suggestion: RevisionSuggestion;
  choosing: RevisionChoiceRequest["action"] | null;
  onChoose: (body: RevisionChoiceRequest) => Promise<unknown>;
  onBack: (() => void) | null;
}) {
  const [editing, setEditing] = useState(false);
  const busy = choosing !== null;
  const { question } = suggestion;

  return (
    <Card className="gap-5 px-6 py-6">
      <header className="flex flex-col gap-1.5">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="info">{KIND_LABEL[suggestion.kind]}</Badge>
          <Badge variant={suggestion.required ? "warning" : "secondary"}>
            {suggestion.required ? REVISION_COPY.required : REVISION_COPY.optional}
          </Badge>
          {suggestion.decision && (
            <span className="text-[13px] font-semibold text-muted-foreground">
              {suggestion.decision === "use" ? "Used" : "Skipped"}
            </span>
          )}
        </div>
        <h2 className="font-manrope text-xl font-extrabold text-foreground">{suggestion.title}</h2>
        {suggestion.why && (
          <p className="text-sm text-muted-foreground">
            <span className="font-semibold text-foreground">{REVISION_COPY.why}: </span>
            {suggestion.why}
          </p>
        )}
        {suggestion.source && (
          <p className="flex items-center gap-1.5 text-[13px] text-muted-foreground">
            <FileText aria-hidden="true" className="size-4 shrink-0" />
            {REVISION_COPY.source} {suggestion.source.label}
          </p>
        )}
        {suggestion.edited_text && (
          <p className="flex items-center gap-1.5 text-[13px] text-info-ink">
            <PencilLine aria-hidden="true" className="size-4" />
            {REVISION_COPY.editedBy(suggestion.edited_by_name)}
          </p>
        )}
      </header>

      {question && !suggestion.edited_text && (
        <MissingFact
          suggestion={{ ...suggestion, question }}
          saving={choosing === "answer"}
          busy={busy}
          onAnswer={(value) => onChoose({ action: "answer", value })}
        />
      )}

      {editing ? (
        <EditTextBox
          initial={suggestion.final_text}
          saving={choosing === "edit"}
          onSave={(value) => onChoose({ action: "edit", value }).then(() => setEditing(false))}
          onCancel={() => setEditing(false)}
        />
      ) : (
        <DocumentPreview suggestion={suggestion} />
      )}

      <footer className="flex flex-wrap items-center justify-between gap-2 border-t pt-4">
        <div className="flex flex-wrap items-center gap-2">
          <Button
            icon={<Check className="size-4" />}
            disabled={!suggestion.can_use || editing || (busy && choosing !== "use")}
            loading={choosing === "use"}
            loadingText="Saving…"
            onClick={() => void onChoose({ action: "use" }).catch(() => {})}
          >
            {REVISION_COPY.use}
          </Button>
          <Button
            variant="outline"
            icon={<SkipForward className="size-4" />}
            disabled={editing || (busy && choosing !== "skip")}
            loading={choosing === "skip"}
            loadingText="Saving…"
            onClick={() => void onChoose({ action: "skip" }).catch(() => {})}
          >
            {REVISION_COPY.skip}
          </Button>
          {!editing && (
            <Button variant="ghost" icon={<PencilLine className="size-4" />} disabled={busy} onClick={() => setEditing(true)}>
              {REVISION_COPY.edit}
            </Button>
          )}
        </div>
        {onBack && (
          <Button variant="ghost" icon={<ArrowLeft className="size-4" />} disabled={busy} onClick={onBack}>
            {REVISION_COPY.back}
          </Button>
        )}
        {!suggestion.can_use && <p className="basis-full text-xs text-muted-foreground">{REVISION_COPY.answerFirst}</p>}
      </footer>
    </Card>
  );
}
