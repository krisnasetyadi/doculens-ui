// Generic "Reference Framework Gap Analysis" capability. `skill_id` selects
// behavior; ISO 27001 is just the first framework_name used with
// "compliance_gap_check" — nothing here is ISO-specific.

export type SkillId = "compliance_gap_check" | "scenario_regulatory_impact";

/** The five statuses a user sees (MS-1112). */
export type GapItemStatus = "done" | "incomplete" | "missing" | "needs_decision" | "not_applicable";
/** A stored item's status: one of the five, or not_checked — its kind of document was not selected.
 * not_checked is never counted in a summary and never shown as missing. */
export type GapItemStoredStatus = GapItemStatus | "not_checked";

export interface GapAnalysisRequest {
  skill_id: SkillId;
  reference_collection_ids: string[]; // array from day one — supports checking multiple frameworks in one run later
  framework_name: string;
  target_collection_ids: string[]; // required for compliance_gap_check — the documents checked
  scenario_input?: string | null; // used by scenario_regulatory_impact instead of a target collection
  /** Run the latest rule set of this analysis again; without it a new analysis is made. */
  analysis_id?: string | null;
  goal?: string | null;
  /** The folders the documents were picked from: a missing item names them as where the AI searched. */
  target_folder_ids?: string[];
  /** The requirement list the user approved for a new analysis (rule set version 1, MS-1114). */
  requirements?: DraftRequirement[];
}

// ---------------------------------------------------------------------------
// Starting an analysis from one sentence (MS-1114)
// ---------------------------------------------------------------------------

export interface RuleFileOption {
  collection_id: string;
  file_name: string;
  title: string;
  /** Marked as a reference framework in Sources. */
  flagged: boolean;
  folder_path: string[];
}

export interface FolderOption {
  /** null: the documents that are in no folder. */
  folder_id: string | null;
  name: string;
  path: string[];
  document_count: number;
  /** Every document in it and its subfolders. */
  collection_ids: string[];
  suggested: boolean;
}

export interface SetupSuggestion {
  rule_file: RuleFileOption | null;
  rule_file_why: string | null;
  /** What "Use another file" offers, rule files first. */
  rule_files: RuleFileOption[];
  folders: FolderOption[];
  folders_why: string | null;
  /** "guess" when the AI could not be reached and names decided. */
  suggested_by: "ai" | "guess";
}

/** Which sheet, header row and columns (letters) of a spreadsheet hold the requirements. */
export interface TableMapping {
  sheet: string;
  header_row: number;
  code: string | null;
  name: string;
  applicable: string | null;
}

export interface DraftRequirement {
  key: string;
  code: string | null;
  label: string;
  expected_document?: string | null;
  /** What the rule file says; null when it doesn't say. */
  applicable?: boolean | null;
  /** Where it came from: { label: "SoA · row 12", sheet, row } or { label, page }. */
  source?: { label: string; sheet?: string; row?: number; page?: number } | null;
}

export interface SheetPreview {
  name: string;
  row_count: number;
  columns: string[];
  rows: { row: number; cells: string[] }[];
}

export interface SetupDraft {
  collection_id: string;
  file_name: string;
  framework_name: string;
  /** "table": a spreadsheet read row by row; "document": read by the AI. */
  kind: "table" | "document";
  sheets: SheetPreview[];
  mapping: TableMapping | null;
  mapped_by: "ai" | "guess" | "user" | null;
  requirements: DraftRequirement[];
}

export interface SetupDraftRequest {
  goal: string;
  collection_id: string;
  file_name?: string | null;
  /** The user's mapping; without it the AI proposes one. */
  mapping?: TableMapping | null;
}

/** An analysis whose rule set a new check can reuse. */
export interface ReusableAnalysis {
  analysis_id: string;
  goal: string;
  framework_name: string;
  reference_collection_ids: string[];
  requirement_count: number;
  rule_set_version: number | null;
  target_folder_ids: string[];
  last_run_id: string | null;
  last_run_at: string | null;
  last_target_collection_ids: string[];
}

/** One exact place in a checked document. */
export interface GapAnalysisPointer {
  file_name: string;
  collection_id: string | null;
  kind: "pdf" | "docx" | "xlsx" | "slide" | "file";
  /** PDF page or slide number. */
  page: number | null;
  /** DOCX section heading; null before the first heading. */
  section: string | null;
  /** Which heading the section is (1 = first, 0 = before any), for repeated titles. Missing on
   * pointers stored before it existed. */
  section_index?: number | null;
  /** DOCX paragraph number within its section. */
  paragraph: number | null;
  sheet: string | null;
  /** XLSX row number as Excel shows it. */
  row: number | null;
  /** How it reads, e.g. "Backup.docx · Section 4. Restore, paragraph 2". */
  label: string;
}

export interface GapAnalysisFinding {
  verdict: "met" | "partial" | "missing";
  text: string;
  quote: string | null;
  location: GapAnalysisPointer | null;
  /** Where a missing part of an existing document should go. */
  suggested_place: string | null;
  /** Where the AI looked, for a missing finding. */
  searched: string | null;
  /** The person who pointed at it: a document the AI missed (MS-1115). */
  added_by?: string | null;
}

/** What was wrong when a person corrects the AI's status (MS-1115). */
export type GapCorrectionKind = "missed_document" | "wrong_status" | "not_applicable";
/** The statuses a person can set; needs_decision is what a correction settles. */
export type GapCorrectableStatus = Exclude<GapItemStatus, "needs_decision">;

export interface GapAnalysisCorrectionRequest {
  kind: GapCorrectionKind;
  status: GapCorrectableStatus;
  /** Shown to the team and in the export. */
  reason: string;
  /** Required for missed_document: where the proof is. */
  document?: { collection_id: string; file_name: string; section?: string | null } | null;
  /** Add the correction as a direction to the analysis's rule set for next checks. */
  remember: boolean;
}

export interface GapAnalysisCorrection {
  kind: GapCorrectionKind;
  status: GapCorrectableStatus;
  reason: string;
  document: GapAnalysisPointer | null;
  corrected_by: string | null;
  corrected_by_name: string | null;
  corrected_at: string | null;
  /** The direction "Remember for next checks" added to the rule set. */
  direction: string | null;
  /** Set when the correction was made on an earlier run and kept. */
  carried_from_run_id: string | null;
}

// ---------------------------------------------------------------------------
// Evidence that a procedure was carried out (MS-1116)
// ---------------------------------------------------------------------------

/** The status an item's evidence leaves it at, and how far it got. */
export interface GapEvidenceOutcome {
  status: GapItemStoredStatus;
  needs_total: number;
  needs_covered: number;
  evidence_count: number;
  usable_count: number;
  self_declared_count: number;
}

export type EvidenceVerdict = "usable" | "needs_checking" | "not_evidence" | "self_declared";
export type EvidenceCheckKey = "filled_in" | "dated" | "reviewer" | "matches";
export type EvidenceSource = "sources" | "upload" | "suggested";

export interface EvidenceNeed {
  key: string;
  title: string;
  note: string | null;
  covered: boolean;
  /** The evidence ids that cover it. */
  covered_by: string[];
}

export interface EvidenceCheck {
  key: EvidenceCheckKey;
  result: "yes" | "no" | "unclear";
  note: string | null;
}

export interface AnalysisEvidence {
  evidence_id: string;
  kind: "file" | "note";
  source: EvidenceSource | "note";
  collection_id: string | null;
  file_name: string | null;
  note: string | null;
  /** A note: where the original record is kept. */
  record_location: string | null;
  verdict: EvidenceVerdict;
  checks: EvidenceCheck[];
  /** The need keys it covers. */
  covers: string[];
  summary: string | null;
  added_by_name: string | null;
  created_at: string;
  /** "changed": the file changed after it was rated; "gone": it was deleted. */
  file_state: "current" | "changed" | "gone";
}

export interface EvidenceSuggestion {
  collection_id: string;
  file_name: string;
  folder_path: string[];
  /** Named like a record (log, minutes, form...). */
  record_like: boolean;
}

export interface EvidencePage {
  run_id: string;
  item_id: number;
  requirement_key: string;
  code: string | null;
  label: string;
  /** The status in use: a correction, else what the evidence leaves it at, else the AI's. */
  status: GapItemStoredStatus;
  ai_status: GapItemStoredStatus;
  /** A person's correction decides the status, whatever the evidence. */
  corrected: boolean;
  headline: string | null;
  explain: string | null;
  needs: EvidenceNeed[];
  evidence: AnalysisEvidence[];
  outcome: GapEvidenceOutcome | null;
  suggestions: EvidenceSuggestion[];
}

export type EvidenceAddRequest =
  | { kind: "file"; source: EvidenceSource; collection_id: string; file_name: string }
  | { kind: "note"; note: string; record_location: string | null };

// ---------------------------------------------------------------------------
// Complete with AI (MS-1117)
// ---------------------------------------------------------------------------

export type RevisionKind = "new_section" | "add_sentence" | "replace_sentence";
export type RevisionDecision = "use" | "skip";

/** One change the AI proposes to the item's Word document, with what the user chose. */
export interface RevisionSuggestion {
  id: string;
  kind: RevisionKind;
  /** False: a helpful extra the requirement does not need. */
  required: boolean;
  title: string;
  why: string | null;
  /** new_section: its heading. */
  heading: string | null;
  /** replace_sentence: the sentence it replaces. */
  old: string | null;
  /** The AI's text; "{{answer}}" marks the blank its question fills. */
  text: string;
  /** What goes into the document now: the answer filled in, or the user's edited text. */
  final_text: string;
  source: { label: string; file_name: string; collection_id: string | null; page: number | string | null } | null;
  /** The one fact the AI does not have, with answers found in other documents. */
  question: { text: string; options: string[] } | null;
  answer: string | null;
  edited_text: string | null;
  edited_by_name: string | null;
  decision: RevisionDecision | null;
  /** False while its question is unanswered. */
  can_use: boolean;
  preview: {
    context_heading: string | null;
    context_text: string | null;
    anchor_is_heading: boolean;
    /** A new section: the heading after it, and its new typed number. */
    next_heading: { text: string; becomes: string | null } | null;
  };
}

/** "<name> is revising · downloaded <date>", until the document changes. */
export interface RevisionMark {
  by_name: string | null;
  downloaded_at: string;
}

export interface RevisionPage {
  run_id: string;
  item_id: number;
  requirement_key: string;
  code: string | null;
  label: string;
  status: GapItemStoredStatus;
  /** What is missing, from the check. */
  headline: string | null;
  collection_id: string;
  file_name: string;
  suggestions: RevisionSuggestion[];
  /** Every suggestion used or skipped. */
  finished: boolean;
  revising: RevisionMark | null;
}

export type RevisionChoiceRequest = { action: "answer" | "edit"; value: string } | { action: "use" | "skip" };

export type GapNextStepAction = "upload_document" | "revise_document" | "add_evidence" | "decide_status" | "upload_signed";

export interface GapAnalysisSearched {
  folders: string[];
  document_count: number;
}

export interface GapAnalysisItem {
  label: string;
  status: GapItemStoredStatus;
  /** Stable across the runs of one analysis; null on runs stored before MS-1112. */
  requirement_key: string | null;
  code: string | null;
  /** One sentence. */
  reason: string | null;
  /** What is missing, or why it is done. */
  summary: string | null;
  next_step: { action: GapNextStepAction; explain: string | null } | null;
  findings: GapAnalysisFinding[];
  searched: GapAnalysisSearched | null;
  /** Against the previous run of the same analysis; null on a first run. */
  trend: "improved" | "worse" | "unchanged" | null;
  /** False when the AI gave no answer for it in this run: no findings, no trend. */
  answered?: boolean;
  /** Addresses the item for a correction (MS-1115). */
  item_id?: number | null;
  /** The AI's own status; `status` is the corrected one when a person corrected it. */
  ai_status?: GapItemStoredStatus | null;
  correction?: GapAnalysisCorrection | null;
  /** What its evidence did to the status (MS-1116); null when it has none. */
  evidence_outcome?: GapEvidenceOutcome | null;
  /** "Complete with AI" is offered: Incomplete, and its document is a .docx (MS-1117). */
  can_complete?: boolean;
  /** Someone downloaded the AI's draft of its document, which has not changed since. */
  revising?: RevisionMark | null;
  /** "not_signed": a new version made it Done, but its approval block is empty (MS-1118). */
  sign_off?: "not_signed" | null;
  evidence?: string | null;
  source_citation?: string | null;
  recommendation?: string | null;
  target_collection_id?: string | null;
}

export interface GapAnalysisRun {
  run_id: string;
  skill_id: SkillId;
  framework_name: string;
  /** The name the user gave this run (MS-1239); null shows the goal, else framework_name. */
  name?: string | null;
  reference_collection_ids: string[];
  target_collection_ids: string[];
  scenario_input?: string | null;
  status: string;
  created_at: string;
  /** collection_id -> name for this run's own collections. The reader may not own them (an admin
   * opening a member's run), so their own collection list can't name them. */
  collection_labels: Record<string, string>;
  analysis_id: string | null;
  goal: string | null;
  rule_set_version: number | null;
  target_folder_ids: string[];
  searched: GapAnalysisSearched | null;
  /** The run this one's trends compare against. */
  previous_run_id: string | null;
  previous_run_at: string | null;
  /** The analysis's newest run; a new version is uploaded against it (MS-1118). */
  latest_run_id?: string | null;
  /** Set on a run made by uploading a new version: which document, and what moved. */
  recheck?: GapRecheck | null;
}

export interface GapAnalysisResponse {
  run: GapAnalysisRun;
  items: GapAnalysisItem[];
  /** Counts per status; not_checked is left out. */
  summary: Record<GapItemStatus, number>;
  not_checked: number;
  /** Every requirement in the rule set, checked or not. */
  total_requirements: number;
  disclaimer?: string | null;
  /** How many of the AI's statuses were checked, and how many of those a person changed. */
  ai_accuracy?: { checked: number; corrected: number };
}

/** A run in the history list: its result counts per status, and for an admin who ran it. */
/** The history list does not compare runs, so its rows carry no previous run. */
export interface GapAnalysisRunListItem extends Omit<GapAnalysisRun, "previous_run_id" | "previous_run_at"> {
  summary: Record<GapItemStatus, number>;
  not_checked: number;
  /** The owner's email; only sent to admins, who are the only ones seeing other people's runs. */
  run_by: string | null;
}

export interface RunRenamedResponse {
  run_id: string;
  name: string;
}

export interface RunDeletedResponse {
  run_id: string;
  deleted: boolean;
}

/** "xlsx" is the auditor's checklist (MS-1119): one row per requirement. */
export type GapAnalysisExportFormat = "xlsx" | "pdf" | "markdown";

// ---------------------------------------------------------------------------
// A new version of a document (MS-1118)
// ---------------------------------------------------------------------------

export type SignOffState = "signed" | "not_signed" | "no_block";

export interface NewVersionSignOff {
  state: SignOffState;
  approved_by: string | null;
  approved_on: string | null;
}

export interface NewVersionDocument {
  collection_id: string;
  file_name: string;
  label: string;
  revision: string | null;
}

export interface NewVersionRequirement {
  item_id: number | null;
  requirement_key: string;
  code: string | null;
  label: string;
  status: GapItemStoredStatus;
}

/** What the AI read in the uploaded file, the document it replaces (if it found one) and what
 * confirming it would recheck. */
export interface NewVersionPage {
  run_id: string;
  collection_id: string;
  file_name: string;
  title: string;
  number: string | null;
  revision: string | null;
  sign_off: NewVersionSignOff;
  /** False: the AI couldn't read it; the user picks the document. */
  read: boolean;
  match: NewVersionDocument | null;
  /** The revision is higher than the match's; null when either can't be read. */
  newer: boolean | null;
  documents: NewVersionDocument[];
  rechecks: NewVersionRequirement[];
  from_item: NewVersionRequirement | null;
  /** Uploaded for a Missing item: no replace question. */
  missing_item: boolean;
}

export interface NewVersionRequest {
  collection_id: string;
  file_name: string;
  item_id?: number | null;
}

export interface NewVersionConfirmRequest extends NewVersionRequest {
  /** null: a different document, nothing replaced. */
  replaces: { collection_id: string; file_name: string } | null;
}

export interface GapRecheckMove {
  requirement_key: string;
  code: string | null;
  label: string;
  status: GapItemStoredStatus;
  previous_status: GapItemStoredStatus | null;
  trend: "improved" | "worse" | "unchanged" | null;
  sign_off: "not_signed" | null;
}

export interface GapRecheck {
  document: { collection_id: string; file_name: string; label: string; revision: string | null };
  replaced: { collection_id: string; file_name: string; revision: string | null } | null;
  sign_off: NewVersionSignOff | null;
  rechecked: GapRecheckMove[];
}