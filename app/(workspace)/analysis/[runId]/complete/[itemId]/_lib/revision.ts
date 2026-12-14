// Type-only imports: `node --test` runs this file as is, and it cannot resolve extensionless paths.
import type { RevisionKind, RevisionPage, RevisionSuggestion } from "@/services/gap-analysis/type/gap-analysis.type";

/** "Complete with AI" (MS-1117): the page's words, in one place. */
export const REVISION_COPY = {
  title: "Complete with AI",
  writing: "The AI is reading the document and writing suggestions…",
  required: "Required",
  optional: "Optional",
  why: "Why",
  source: "From",
  questionLabel: "One thing the AI doesn't know",
  ownAnswer: "Or type the answer",
  saveAnswer: "Save answer",
  answerFirst: "Answer the question first, or edit the text yourself.",
  use: "Use this suggestion",
  skip: "Skip",
  edit: "Edit text",
  saveText: "Save text",
  cancel: "Cancel",
  editedBy: (name: string | null) => `Edited by ${name || "you"}`,
  back: "Previous",
  before: "Before",
  after: "After",
  previewLabel: "In the document",
  reviewTitle: "Ready to download",
  reviewText:
    "The used suggestions go into a copy of the document as tracked changes. The original in Sources is not changed.",
  nothingUsed: "No suggestion is used, so there is nothing to download. Review them again to use one.",
  download: "Download to Word",
  downloading: "Preparing…",
  uploadNew: "Upload new version",
  restart: "Review the suggestions again",
  restarting: "Clearing…",
  nextStepsTitle: "Next steps",
  // MS-1117 AC: 1. Download to Word, 2. Upload new version, and one line that signing happens in Word.
  downloadStep: "Open it in Word and accept or reject each tracked change.",
  uploadStep: "Upload the finished document. The requirements that use it are checked again.",
  signingLine: "Sign and approve the document in Word, as you usually do. DocuLens has no approval step.",
  stillIncomplete: "The requirement stays Incomplete until the new version is checked.",
} as const;

export const KIND_LABEL: Record<RevisionKind, string> = {
  new_section: "New section",
  add_sentence: "Add a sentence",
  replace_sentence: "Change a sentence",
};

/** The blank the AI leaves for the user's answer. */
export const ANSWER_SLOT = "{{answer}}";

/** Where the page opens: the first suggestion not yet used or skipped, else the review (the index
 * one past the last suggestion). */
export function firstOpenStep(suggestions: RevisionSuggestion[]): number {
  const open = suggestions.findIndex((s) => !s.decision);
  return open === -1 ? suggestions.length : open;
}

export function isReviewStep(step: number, suggestions: RevisionSuggestion[]): boolean {
  return step >= suggestions.length;
}

export type StepState = "used" | "skipped" | "open";

export function stepState(s: RevisionSuggestion): StepState {
  return s.decision === "use" ? "used" : s.decision === "skip" ? "skipped" : "open";
}

export function usedCount(page: Pick<RevisionPage, "suggestions">): number {
  return page.suggestions.filter((s) => s.decision === "use").length;
}

/** "2 of 3 suggestions used". */
export function usedText(page: Pick<RevisionPage, "suggestions">): string {
  const total = page.suggestions.length;
  return `${usedCount(page)} of ${total} suggestion${total === 1 ? "" : "s"} used`;
}

/** "Step 2 of 4", or "Review" past the last one. */
export function stepText(step: number, total: number): string {
  return step >= total ? "Review" : `Step ${step + 1} of ${total}`;
}

/** The text in pieces, so the blank (or the answer filling it) can be marked in the preview. With
 * an edited text there is no blank: it is all the user's. */
export function textPieces(s: Pick<RevisionSuggestion, "text" | "answer" | "edited_text">): { text: string; blank: boolean }[] {
  if (s.edited_text) return [{ text: s.edited_text, blank: false }];
  const parts = s.text.split(ANSWER_SLOT);
  return parts.flatMap((text, i) => {
    const pieces = text ? [{ text, blank: false }] : [];
    if (i < parts.length - 1) pieces.push({ text: s.answer?.trim() || "…", blank: true });
    return pieces;
  });
}

/** As the server takes it (services/compliance_revision.py MAX_ANSWER_CHARS). */
export const MAX_ANSWER_CHARS = 200;

/** An answer the user may save: something typed, and not longer than the server takes. */
export function answerProblem(value: string): string | null {
  const answer = value.trim();
  if (!answer) return "Type the answer, or choose one above";
  if (answer.length > MAX_ANSWER_CHARS) return `Keep the answer under ${MAX_ANSWER_CHARS} characters, or edit the text instead`;
  return null;
}

/** An edited text the user may save: not empty, without the AI's blank still in it. */
export function editProblem(value: string): string | null {
  const text = value.trim();
  if (!text) return "Write the text, or cancel";
  if (text.includes(ANSWER_SLOT)) return `Replace ${ANSWER_SLOT} with the answer`;
  if (text.length > 4000) return "Keep the text under 4000 characters";
  return null;
}

/** "Backup procedure (draft).docx", as the server names the download. */
export function draftName(fileName: string): string {
  const dot = fileName.toLowerCase().endsWith(".docx") ? fileName.length - 5 : fileName.length;
  return `${fileName.slice(0, dot)} (draft).docx`;
}

/** The text a used suggestion puts in the document, as one line per paragraph. */
export function finalLines(s: Pick<RevisionSuggestion, "final_text">): string[] {
  return s.final_text.split(/\n+/).map((line) => line.trim()).filter(Boolean);
}
