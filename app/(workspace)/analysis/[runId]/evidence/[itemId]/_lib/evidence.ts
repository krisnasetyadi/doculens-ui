// Type-only imports: `node --test` runs this file as is, and it cannot resolve extensionless paths.
import type {
  AnalysisEvidence,
  EvidenceCheckKey,
  EvidencePage,
  EvidenceVerdict,
  GapItemStoredStatus,
} from "@/services/gap-analysis/type/gap-analysis.type";

/** How each verdict reads: its chip and what it means for the status. */
export const VERDICT_META: Record<
  EvidenceVerdict,
  { label: string; badge: "success" | "warning" | "destructive" | "info"; hint: string }
> = {
  usable: { label: "Usable", badge: "success", hint: "Counts as proof for the needs it covers." },
  needs_checking: {
    label: "Needs checking",
    badge: "warning",
    hint: "Something could not be confirmed. It covers nothing until it is clear.",
  },
  not_evidence: { label: "Not evidence", badge: "destructive", hint: "It doesn't show the procedure was carried out." },
  self_declared: {
    label: "Self-declared",
    badge: "info",
    hint: "Your own statement. It is kept on record, but it never covers a need.",
  },
};

/** What the AI checks in a file, in the order it lists them. */
export const CHECK_LABEL: Record<EvidenceCheckKey, string> = {
  filled_in: "Filled in",
  dated: "Dated",
  reviewer: "Reviewer present",
  matches: "Matches the requirement",
};

const STATUS_LABEL: Record<GapItemStoredStatus, string> = {
  done: "Done",
  incomplete: "Incomplete",
  missing: "Missing",
  needs_decision: "Needs your decision",
  not_applicable: "Not applicable",
  not_checked: "Not checked",
};

export function statusLabel(status: GapItemStoredStatus): string {
  return STATUS_LABEL[status] ?? status;
}

/** The evidence's name in the list: its file, or the start of a note. */
export function evidenceTitle(evidence: AnalysisEvidence): string {
  if (evidence.kind === "file") return evidence.file_name ?? "File";
  const note = (evidence.note ?? "").trim();
  return note.length > 60 ? `${note.slice(0, 57)}…` : note || "Note";
}

/** Why a file's verdict may not hold any more: it changed or was deleted after it was rated. */
export function fileStateNote(evidence: AnalysisEvidence): string | null {
  if (evidence.file_state === "gone") return "The file was deleted from Sources. It covers nothing now.";
  if (evidence.file_state === "changed") return "The file changed after it was checked. Open this page again to check it.";
  return null;
}

export type SaveMessage = { tone: "success" | "warning" | "info"; title: string; text: string };

/** What saving the evidence did to the item, for the message after each change. Null when there is
 * no evidence left. */
export function saveMessage(page: EvidencePage): SaveMessage | null {
  const outcome = page.outcome;
  if (!outcome) return null;
  const status = statusLabel(page.status);
  if (page.corrected) {
    return {
      tone: "info",
      title: "Evidence saved",
      text: `The status stays ${status}: a person's correction decides it. Undo the correction to let the evidence count.`,
    };
  }
  if (page.status === "done") {
    return { tone: "success", title: "Evidence saved", text: "Every need is covered, so this requirement is now Done." };
  }
  const left = outcome.needs_total - outcome.needs_covered;
  const missing = left > 0 ? `${left} of ${outcome.needs_total} need${outcome.needs_total === 1 ? " is" : "s are"} not covered yet` : "";
  const notes =
    outcome.self_declared_count > 0 && outcome.usable_count === 0
      ? " A self-declared note doesn't cover a need: add the record itself."
      : "";
  const changed = page.status !== page.ai_status ? ` (it was ${statusLabel(page.ai_status)})` : "";
  return {
    tone: "warning",
    title: "Evidence saved, still incomplete",
    text: `The status is ${status}${changed}${missing ? `: ${missing}` : ""}.${notes}`,
  };
}

/** "2 of 3 needs covered" beside the evidence list. */
export function coverageText(page: EvidencePage): string {
  const covered = page.needs.filter((need) => need.covered).length;
  return `${covered} of ${page.needs.length} need${page.needs.length === 1 ? "" : "s"} covered`;
}

/** A file already attached is not offered again (from Sources or the AI's suggestions). */
export function isAttached(page: EvidencePage | undefined, collectionId: string, fileName: string): boolean {
  return !!page?.evidence.some((e) => e.collection_id === collectionId && e.file_name === fileName);
}
