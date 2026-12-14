// Type-only imports: `node --test` runs this file as is, and it cannot resolve extensionless paths.
import type {
  GapAnalysisItem,
  GapRecheck,
  GapRecheckMove,
  NewVersionDocument,
  NewVersionPage,
  NewVersionSignOff,
} from "@/services/gap-analysis/type/gap-analysis.type";

/** "Upload new version" (MS-1118): the page's words, in one place. */
export const NEW_VERSION_COPY = {
  title: "Upload new version",
  titleMissing: "Upload document",
  intro:
    "The document you revised and signed in Word, as usual. DocuLens keeps it as a new version and checks again only the requirements that use it.",
  introMissing: "The document this requirement needs. DocuLens reads it and checks this requirement again.",
  pick: "Choose or drop a file here",
  pickHint: "Word or PDF, including signed scans",
  revisingNote: (by: string | null, date: string) => `${by || "Someone"} is revising this document · draft downloaded ${date}`,
  afterTitle: "After the upload",
  afterRecognise: "The AI recognises the document",
  afterRecogniseText: "It matches the title and document number, then asks whether this replaces the old version.",
  afterSignOff: "It checks the approval block",
  afterSignOffText: "If it is not signed yet, the file is kept but the requirement shows \"not signed off\".",
  afterRecheck: (n: number) => `It checks ${n === 1 ? "1 requirement" : `${n} requirements`} again`,
  afterRecheckAny: "It checks the related requirements again",
  afterRecheckText: "Only the ones that use this document, in about a minute.",
  willRecheck: "Will be checked again",
  uploading: (name: string) => `Uploading ${name}…`,
  reading: "The AI is reading the document…",
  changeFile: "Change file",
  recognisedTitle: "What the AI recognised",
  sameDocument: (title: string, old: string) => `This is ${title}, a new revision of ${old}`,
  sameDocumentWhy: (from: string | null, to: string | null) =>
    from && to ? `Same title and document number; the revision goes from ${from} to ${to}` : "Same title and document number",
  notNewer: (from: string | null, to: string | null) =>
    `The revision number did not go up (${from ?? "?"} → ${to ?? "?"}). Check that this is the newer file.`,
  noMatch: "The AI could not match it to a document this analysis checks.",
  notRead: "The AI could not read this file. Choose the document it replaces.",
  signed: "Approval block is filled in",
  signedBy: (s: NewVersionSignOff) => [s.approved_by && `Approved: ${s.approved_by}`, s.approved_on].filter(Boolean).join(" · "),
  notSigned: "The approval block is still empty",
  notSignedText: (names: string) =>
    `You can still upload it, but ${names || "the related requirements"} will show Incomplete · not signed off until a signed version is uploaded.`,
  noBlock: "No approval block found",
  noBlockText: "The document has no approval block, so its sign-off is not checked.",
  replaceQuestion: (old: string) => `Replace ${old} with this?`,
  replaceText: (old: string, n: number) =>
    `${old} stays in the version history. Then ${n === 1 ? "the 1 requirement that uses this document is" : `the ${n} requirements that use this document are`} checked again automatically (about a minute).`,
  replaceTextNone: (old: string) => `${old} stays in the version history. No requirement uses it yet, so nothing is checked again.`,
  confirmReplace: "Yes, replace and check again",
  differentDocument: "No, this is a different document",
  pickQuestion: "Which document does this replace?",
  pickLabel: "Document it replaces",
  pickPlaceholder: "Choose a document",
  newDocument: "It's a new document",
  newDocumentText: "It is added to the analysis's documents. Nothing is replaced.",
  confirmPicked: "Replace and check again",
  confirmNew: "Add as a new document",
  missingQuestion: (label: string) => `Check ${label} with this document?`,
  missingText: "The requirement is checked again with this document added. Nothing is replaced.",
  confirmMissing: "Check again",
  checking: "Checking again…",
  checkingText: "You can leave this page. You'll see the result when it is ready.",
  blocked: "Another analysis is running. Try again when it finishes.",
} as const;

/** "Rev. 01", or the file name when the revision can't be read. */
export function versionName(revision: string | null | undefined, fallback: string): string {
  if (!revision) return fallback;
  return /^rev/i.test(revision.trim()) ? revision.trim() : `Rev. ${revision.trim()}`;
}

/** What the replace question names: "MLT-INF-P05 Rev. 00", the file's name when there is no number. */
export function oldVersionName(page: Pick<NewVersionPage, "number">, match: NewVersionDocument): string {
  if (!match.revision) return match.label;
  return page.number ? `${page.number} ${versionName(match.revision, "")}` : `${match.label} (${versionName(match.revision, "")})`;
}

/** Which question the page asks: the replace question when the AI matched the document, the
 * requirement's own question for a Missing item, else the user picks what it replaces. */
export type NewVersionQuestion = "missing" | "replace" | "pick";

export function questionFor(page: Pick<NewVersionPage, "missing_item" | "match">): NewVersionQuestion {
  if (page.missing_item) return "missing";
  return page.match ? "replace" : "pick";
}

/** The documents a file can replace, as select options: value `${collection_id}::${file_name}`. */
export function documentValue(document: Pick<NewVersionDocument, "collection_id" | "file_name">): string {
  return `${document.collection_id}::${document.file_name}`;
}

export function documentFromValue(value: string): { collection_id: string; file_name: string } | null {
  const at = value.indexOf("::");
  if (at <= 0) return null;
  return { collection_id: value.slice(0, at), file_name: value.slice(at + 2) };
}

type DocumentItem = Pick<GapAnalysisItem, "status" | "findings" | "requirement_key"> & {
  correction?: GapAnalysisItem["correction"];
};

/** The document an item rests on, the one its missing or partial findings point into first: what a
 * new version uploaded from that item most likely replaces. */
export function itemDocument(item: Pick<GapAnalysisItem, "findings">): { collection_id: string; file_name: string } | null {
  const ranked = [...item.findings].sort((a, b) => rank(a.verdict) - rank(b.verdict));
  const place = ranked.map((f) => f.location).find((l) => l && l.collection_id);
  return place?.collection_id ? { collection_id: place.collection_id, file_name: place.file_name } : null;
}

const rank = (verdict: string) => (verdict === "missing" || verdict === "partial" ? 0 : 1);

/** The checked requirements that use a document (a finding points into it, or a correction names
 * it), as the server picks what to check again. */
export function itemsUsing<T extends DocumentItem>(items: T[], document: { collection_id: string; file_name: string } | null): T[] {
  if (!document) return [];
  const same = (p: { collection_id: string | null; file_name: string } | null | undefined) =>
    !!p && p.collection_id === document.collection_id && p.file_name === document.file_name;
  return items.filter(
    (i) => i.status !== "not_checked" && (i.findings.some((f) => same(f.location)) || same(i.correction?.document)),
  );
}

/** The upload form accepts what Sources reads; signed scans come as PDF or images. */
export const NEW_VERSION_ACCEPT = ".pdf,.doc,.docx,.png,.jpg,.jpeg";

// ---------------------------------------------------------------------------
// The banner on the result (MS-1118)
// ---------------------------------------------------------------------------

/** "Rechecked automatically after Prosedur Backup Rev. 01 was uploaded." */
export function recheckHeadline(recheck: GapRecheck): string {
  const name = recheck.document.revision
    ? `${recheck.document.label} ${versionName(recheck.document.revision, "")}`
    : recheck.document.label;
  return `Rechecked automatically after ${name} was uploaded.`;
}

/** What the banner says moved: the requirements whose status changed, else that none did. */
export function recheckSummary(recheck: GapRecheck): string {
  const n = recheck.rechecked.length;
  if (n === 0) return "No requirement uses this document yet, so nothing was checked again.";
  const changed = recheck.rechecked.filter(changedStatus).length;
  const checked = `The AI checked ${n === 1 ? "the 1 requirement that uses it" : `the ${n} requirements that use it`}`;
  if (changed === 0) return `${checked}; none changed. Other requirements are unchanged.`;
  return `${checked}: ${changed === 1 ? "1 changed" : `${changed} changed`}. Other requirements are unchanged.`;
}

export function changedStatus(move: GapRecheckMove): boolean {
  return move.status !== move.previous_status;
}

/** "Rev. 00 → Rev. 01" for the banner, or null when nothing was replaced. */
export function versionStep(recheck: GapRecheck): string | null {
  if (!recheck.replaced) return null;
  const from = versionName(recheck.replaced.revision, recheck.replaced.file_name);
  const to = versionName(recheck.document.revision, recheck.document.file_name);
  return `${from} → ${to}`;
}
