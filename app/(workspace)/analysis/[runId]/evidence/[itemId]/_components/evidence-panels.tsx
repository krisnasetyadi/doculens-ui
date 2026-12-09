"use client";

import {
  CircleCheck,
  CircleHelp,
  CircleX,
  ExternalLink,
  FileText,
  Folder,
  Loader2,
  NotebookPen,
  Plus,
  Sparkles,
  Trash2,
  TriangleAlert,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { formatDate } from "@/lib/date";
import { cn } from "@/lib/utils";
import { openAuthenticatedFile } from "@/features/sources/lib/source-file";
import type {
  AnalysisEvidence,
  EvidenceCheck,
  EvidenceNeed,
  EvidenceSuggestion,
} from "@/services/gap-analysis/type/gap-analysis.type";
import { CHECK_LABEL, VERDICT_META, evidenceTitle, fileStateNote } from "../_lib/evidence";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";
const SECTION_LABEL = "font-manrope text-[11px] font-bold uppercase tracking-[0.12em] text-muted-foreground";

/** "What is needed": each need, ticked when a usable file covers it. */
export function NeedsChecklist({ needs, evidence }: { needs: EvidenceNeed[]; evidence: AnalysisEvidence[] }) {
  const nameOf = (id: string) => evidence.find((e) => e.evidence_id === id);
  return (
    <section className="flex flex-col gap-2">
      <h2 className={SECTION_LABEL}>What is needed</h2>
      <ul className="flex flex-col gap-2">
        {needs.map((need) => (
          <li key={need.key} className="flex items-start gap-2.5 text-sm">
            {need.covered ? (
              <CircleCheck aria-hidden="true" className="mt-0.5 size-[18px] shrink-0 text-success" />
            ) : (
              <span aria-hidden="true" className="mt-0.5 size-[18px] shrink-0 rounded-full border-2 border-border" />
            )}
            <div className="min-w-0">
              <p className="font-semibold text-foreground">
                {need.title}
                <span className="sr-only">{need.covered ? " (covered)" : " (not covered yet)"}</span>
              </p>
              {need.note && <p className="text-[13px] text-muted-foreground">{need.note}</p>}
              {need.covered && (
                <p className="text-xs text-success-ink">
                  Covered by {need.covered_by.map((id) => (nameOf(id) ? evidenceTitle(nameOf(id)!) : "a file")).join(", ")}
                </p>
              )}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** The evidence so far: each file or note with its verdict. Picking one shows what the AI checked. */
export function EvidenceList({
  evidence,
  selectedId,
  onSelect,
  busy,
}: {
  evidence: AnalysisEvidence[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  /** What is being added right now, shown as a row while the AI reads it. */
  busy: string | null;
}) {
  return (
    <section className="flex flex-col gap-2">
      <h2 className={SECTION_LABEL}>Evidence</h2>
      {evidence.length === 0 && !busy && (
        <p className="rounded-lg border border-dashed px-4 py-5 text-center text-sm text-muted-foreground">
          No evidence yet. Add a file from Sources, upload one, or write a note.
        </p>
      )}
      <ul className="flex flex-col gap-1.5">
        {evidence.map((e) => {
          const meta = VERDICT_META[e.verdict];
          const Icon = e.kind === "file" ? FileText : NotebookPen;
          const stale = fileStateNote(e);
          return (
            <li key={e.evidence_id}>
              <button
                type="button"
                onClick={() => onSelect(e.evidence_id)}
                aria-pressed={selectedId === e.evidence_id}
                className={cn(
                  "flex w-full items-center gap-2.5 rounded-lg border px-3 py-2.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  selectedId === e.evidence_id ? "border-primary bg-primary/[0.04]" : "hover:bg-muted/40",
                )}
              >
                <Icon aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-semibold text-foreground">{evidenceTitle(e)}</span>
                  {stale && (
                    <span className="flex items-center gap-1 text-xs text-warning-ink">
                      <TriangleAlert aria-hidden="true" className="size-3.5" />
                      {e.file_state === "gone" ? "Deleted from Sources" : "Changed since it was checked"}
                    </span>
                  )}
                </span>
                <Badge variant={meta.badge}>{meta.label}</Badge>
              </button>
            </li>
          );
        })}
        {busy && (
          <li role="status" className="flex items-center gap-2.5 rounded-lg border border-dashed px-3 py-2.5 text-sm text-muted-foreground">
            <Loader2 aria-hidden="true" className="size-4 animate-spin" />
            {busy}
          </li>
        )}
      </ul>
    </section>
  );
}

const CHECK_ICON = {
  yes: { Icon: CircleCheck, className: "text-success", text: "Yes" },
  no: { Icon: CircleX, className: "text-destructive", text: "No" },
  unclear: { Icon: CircleHelp, className: "text-muted-foreground", text: "Unclear" },
} as const;

/** One piece of evidence in full: for a file, what the AI checked and what it covers; for a note,
 * who declared it and where the original record is. Either can be removed. */
export function EvidencePreview({
  evidence,
  needs,
  onRemove,
  removing,
}: {
  evidence: AnalysisEvidence | null;
  needs: EvidenceNeed[];
  onRemove: (id: string) => void;
  removing: boolean;
}) {
  if (!evidence) {
    return (
      <Card className="flex min-h-[220px] items-center justify-center px-6 py-6 text-center text-sm text-muted-foreground">
        Pick a piece of evidence to see what the AI checked.
      </Card>
    );
  }
  const meta = VERDICT_META[evidence.verdict];
  const stale = fileStateNote(evidence);
  const covered = needs.filter((need) => evidence.covers.includes(need.key));
  const by = [evidence.added_by_name, evidence.created_at ? formatDate(evidence.created_at) : null].filter(Boolean).join(" · ");

  return (
    <Card className="gap-4 px-6 py-6">
      <header className="flex flex-col gap-1.5">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant={meta.badge}>{meta.label}</Badge>
          {by && <span className="text-xs text-muted-foreground">Added by {by}</span>}
        </div>
        <h3 className="break-words font-manrope text-lg font-extrabold text-foreground">{evidenceTitle(evidence)}</h3>
        <p className="text-[13px] text-muted-foreground">{meta.hint}</p>
        {stale && (
          <p className="flex items-center gap-1.5 text-[13px] text-warning-ink">
            <TriangleAlert aria-hidden="true" className="size-4" />
            {stale}
          </p>
        )}
      </header>

      {evidence.kind === "file" ? (
        <>
          <section className="flex flex-col gap-2">
            <h4 className={SECTION_LABEL}>What the AI checked</h4>
            <ul className="flex flex-col gap-2">
              {evidence.checks.map((check) => (
                <CheckRow key={check.key} check={check} />
              ))}
            </ul>
          </section>
          {evidence.summary && <p className="rounded-lg bg-muted/50 px-4 py-3 text-sm text-foreground">{evidence.summary}</p>}
          {evidence.verdict === "usable" && (
            <p className="text-[13px] text-muted-foreground">
              {covered.length ? `Covers: ${covered.map((need) => need.title).join(", ")}` : "It covers none of the needs on its own."}
            </p>
          )}
        </>
      ) : (
        <section className="flex flex-col gap-2">
          <p className="whitespace-pre-wrap text-sm text-foreground">{evidence.note}</p>
          <p className="text-[13px] text-muted-foreground">
            Original record: {evidence.record_location || "not said where it is kept"}
          </p>
        </section>
      )}

      <footer className="flex flex-wrap justify-between gap-2 border-t pt-4">
        {evidence.kind === "file" && evidence.collection_id && evidence.file_name && evidence.file_state !== "gone" ? (
          <Button
            variant="outline"
            size="sm"
            icon={<ExternalLink className="size-4" />}
            onClick={() =>
              openAuthenticatedFile(
                `${API_BASE}/api/v1/files/${evidence.collection_id}/${encodeURIComponent(evidence.file_name!)}`,
                evidence.file_name!,
              )
            }
          >
            Open file
          </Button>
        ) : (
          <span />
        )}
        <Button
          variant="outline"
          size="sm"
          icon={<Trash2 className="size-4" />}
          loading={removing}
          loadingText="Removing…"
          onClick={() => onRemove(evidence.evidence_id)}
        >
          Remove from evidence
        </Button>
      </footer>
    </Card>
  );
}

function CheckRow({ check }: { check: EvidenceCheck }) {
  const { Icon, className, text } = CHECK_ICON[check.result] ?? CHECK_ICON.unclear;
  return (
    <li className="flex items-start gap-2.5 text-sm">
      <Icon aria-hidden="true" className={`mt-0.5 size-[18px] shrink-0 ${className}`} />
      <div className="min-w-0">
        <p className="font-semibold text-foreground">
          {CHECK_LABEL[check.key]}
          <span className="sr-only">: {text}</span>
        </p>
        {check.note && <p className="text-[13px] text-muted-foreground">{check.note}</p>}
      </div>
    </li>
  );
}

/** Files from the same folders that look like records of this requirement, each one click to add. */
export function Suggestions({
  suggestions,
  onAdd,
  disabled,
}: {
  suggestions: EvidenceSuggestion[];
  onAdd: (suggestion: EvidenceSuggestion) => void;
  disabled: boolean;
}) {
  if (suggestions.length === 0) return null;
  return (
    <section className="flex flex-col gap-2 rounded-lg border border-info-ink/20 bg-info-soft/60 px-4 py-3">
      <h2 className="flex items-center gap-1.5 text-sm font-semibold text-info-ink">
        <Sparkles aria-hidden="true" className="size-4" />
        Found in the same folder
      </h2>
      <ul className="flex flex-col gap-1.5">
        {suggestions.map((s) => (
          <li key={`${s.collection_id}/${s.file_name}`} className="flex items-center gap-2.5 text-sm">
            <FileText aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
            <span className="min-w-0 flex-1">
              <span className="block truncate font-semibold text-foreground">{s.file_name}</span>
              {s.folder_path.length > 0 && (
                <span className="flex items-center gap-1 truncate text-xs text-muted-foreground">
                  <Folder aria-hidden="true" className="size-3.5" />
                  {s.folder_path.join(" / ")}
                </span>
              )}
            </span>
            <Button size="sm" variant="outline" icon={<Plus className="size-4" />} disabled={disabled} onClick={() => onAdd(s)}>
              Add
            </Button>
          </li>
        ))}
      </ul>
    </section>
  );
}
