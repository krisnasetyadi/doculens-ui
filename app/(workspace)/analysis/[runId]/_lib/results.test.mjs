import assert from "node:assert/strict";
import { test } from "node:test";
import {
  canAddEvidence,
  canOpen,
  checkedItems,
  completeHref,
  correctionNote,
  evidenceHref,
  evidenceNote,
  EXPORT_COPY,
  EXPORT_OPTIONS,
  exportFileName,
  firstItemKey,
  groupItems,
  newVersionHref,
  nextStepButton,
  pointerOpen,
  pointerPlace,
  rememberedDirection,
  revisingNote,
  searchedText,
  signOffNote,
  tabCounts,
  todoCount,
  trendText,
} from "./results.ts";

const item = (key, status, extra = {}) => ({
  label: key, status, requirement_key: key, code: null, reason: null, summary: null,
  next_step: null, findings: [], searched: null, trend: null, ...extra,
});

const pointer = (file_name, extra = {}) => ({
  file_name, collection_id: "c", kind: "file", page: null, section: null, paragraph: null, sheet: null, row: null,
  label: file_name, ...extra,
});

const items = checkedItems([
  item("d1", "done"),
  item("m1", "missing"),
  item("m2", "missing"),
  item("m3", "missing"),
  item("m4", "missing"),
  item("m5", "missing"),
  item("i1", "incomplete"),
  item("n1", "needs_decision"),
  item("x1", "not_checked"),
  item("na", "not_applicable"),
]);

test("not checked items are only counted, never listed", () => {
  assert.equal(items.length, 9);
  assert.deepEqual(tabCounts(items), { todo: 7, done: 2, all: 9 });
  assert.equal(todoCount({ missing: 5, incomplete: 1, needs_decision: 1, done: 1 }), 7);
});

test("a tab groups by status, what needs doing first, at most 3 rows each", () => {
  const groups = groupItems(items, "todo", null, new Set());
  assert.deepEqual(groups.map((g) => [g.status, g.total, g.rows.map((r) => r.key), g.hidden]), [
    ["missing", 5, ["m1", "m2", "m3"], 2],
    ["incomplete", 1, ["i1"], 0],
    ["needs_decision", 1, ["n1"], 0],
  ]);
  assert.deepEqual(groupItems(items, "done", null, new Set()).map((g) => g.status), ["done", "not_applicable"]);
});

test("the selected row stays visible and Show more opens a group", () => {
  const [missing] = groupItems(items, "todo", "m5", new Set());
  assert.deepEqual([missing.rows.map((r) => r.key), missing.hidden], [["m1", "m2", "m3", "m5"], 1]);
  const [open] = groupItems(items, "all", null, new Set(["missing"]));
  assert.deepEqual([open.rows.length, open.hidden], [5, 0]);
});

test("the page opens on the first thing to do", () => {
  assert.equal(firstItemKey(items), "m1");
  assert.equal(firstItemKey(checkedItems([item("d", "done")])), "d");
  assert.equal(firstItemKey([]), null);
  // Runs stored before requirement keys existed are keyed by position.
  assert.equal(checkedItems([{ ...item("a", "done"), requirement_key: null }])[0].key, "#0");
});

test("pointers open at their place", () => {
  assert.deepEqual(pointerOpen(pointer("a.pdf", { page: 4 })), { mode: "pdf", page: 4 });
  assert.deepEqual(pointerOpen(pointer("a.docx", { section: "Scope", section_index: 3, paragraph: 2 })),
    { mode: "text", anchor: { section: "Scope", sectionIndex: 3, paragraph: 2 } });
  // Pointers stored before section_index existed open by title.
  assert.deepEqual(pointerOpen(pointer("a.docx", { section: "4. Restore", paragraph: 2 })),
    { mode: "text", anchor: { section: "4. Restore", sectionIndex: null, paragraph: 2 } });
  assert.deepEqual(pointerOpen(pointer("a.xlsx", { sheet: "Access", row: 7 })), { mode: "text", anchor: { sheet: "Access", row: 7 } });
  assert.deepEqual(pointerOpen(pointer("deck.pptx", { page: 3 })), { mode: "text", anchor: { slide: 3 } });
  assert.deepEqual(pointerOpen(pointer("a.csv")), { mode: "download" });
});

const finding = (location) => ({ verdict: "partial", text: "x", quote: null, location, suggested_place: null, searched: null });
const revise = { action: "revise_document", explain: "Add a restore test." };

test("the next step is one button with a one-line explanation", () => {
  const pdf = pointer("a.pdf");
  assert.deepEqual(nextStepButton(item("a", "incomplete", { findings: [finding(pdf)], next_step: revise })),
    { label: "Open in document", explain: "Add a restore test.", kind: "open", pointer: pdf });
  assert.equal(nextStepButton(item("a", "missing", { next_step: { action: "upload_document", explain: null } })).label, "Upload document");
  assert.equal(nextStepButton(item("a", "done")), null);
});

test("download for auditor offers Excel first, each file named for its format (MS-1119)", () => {
  assert.equal(EXPORT_COPY.button, "Download for auditor");
  assert.deepEqual(EXPORT_OPTIONS.map((o) => o.format), ["xlsx", "pdf", "markdown"]);
  const name = "gap-analysis-iso-27001-audit-2026-12-15-1430";
  assert.equal(exportFileName(name, "xlsx"), `${name}.xlsx`);
  assert.equal(exportFileName(name, "pdf"), `${name}.pdf`);
  assert.equal(exportFileName(name, "markdown"), `${name}.md`);
});

test("a document is uploaded on the new version page; evidence without an analysis in Sources (MS-1118)", () => {
  const upload = nextStepButton(item("a", "missing", { next_step: { action: "upload_document", explain: null } }));
  assert.deepEqual([upload.kind, upload.target], ["upload", "new_version"]);
  const unsigned = nextStepButton(item("a", "incomplete", { sign_off: "not_signed", next_step: { action: "upload_signed", explain: null } }));
  assert.deepEqual([unsigned.label, unsigned.target], ["Upload signed version", "new_version"]);
  const proof = nextStepButton(item("a", "incomplete", { next_step: { action: "add_evidence", explain: null } }));
  assert.deepEqual([proof.label, proof.target], ["Upload evidence", "sources"]);
  assert.equal(newVersionHref("run 1", 7), "/analysis/run%201/new-version?item=7");
  assert.equal(newVersionHref("run 1", null), "/analysis/run%201/new-version");
  assert.equal(signOffNote(item("a", "incomplete", { sign_off: "not_signed" })), "Not signed off: the new version's approval block is empty");
  assert.equal(signOffNote(item("a", "incomplete")), null);
});

test("an item the AI could not settle is decided in the correction dialog", () => {
  const decide = nextStepButton(item("a", "needs_decision", { next_step: { action: "decide_status", explain: null } }));
  assert.deepEqual([decide.kind, decide.label], ["decide", "Decide the status"]);
  // Also one the AI gave no answer for, which carries no next step of its own.
  assert.equal(nextStepButton(item("a", "needs_decision", { answered: false })).kind, "decide");
  // An item that can't be corrected opens what the AI found instead, or shows no step.
  const pdf = pointer("a.pdf");
  const undecided = item("a", "needs_decision", { findings: [finding(pdf)], next_step: { action: "decide_status", explain: null } });
  assert.equal(nextStepButton(undecided, { canDecide: false }).label, "Review in document");
  assert.equal(nextStepButton(item("a", "needs_decision", { answered: false }), { canDecide: false }), null);
});

test("a corrected item says who corrected it and what the AI said", () => {
  const corrected = item("a", "done", { ai_status: "missing", correction: { corrected_by_name: "Dewi", status: "done" } });
  assert.equal(correctionNote(corrected), "Corrected by Dewi · AI said Missing");
  assert.equal(correctionNote(item("a", "done")), null);
});

test("remember for next checks words the direction like the server", () => {
  const req = { code: "A.8.26", label: "Security requirements" };
  assert.equal(rememberedDirection(req, { kind: "wrong_status", reason: " Reviewed yearly. " }), "A.8.26: Reviewed yearly.");
  assert.equal(
    rememberedDirection(req, { kind: "missed_document", reason: "It is in PO-P03.", fileName: "PO-P03.docx", section: "Section 2" }),
    "A.8.26: It is in PO-P03. Evidence: PO-P03.docx (Section 2).",
  );
  assert.equal(rememberedDirection({ code: null, label: "Screening" }, { kind: "not_applicable", reason: "No hiring." }),
    "Screening does not apply to us: No hiring.");
});

test("a next step never opens a pointer that cannot be opened", () => {
  const orphan = pointer("a.pdf", { collection_id: null });
  assert.equal(nextStepButton(item("a", "incomplete", { next_step: revise })).kind, "upload");
  assert.equal(nextStepButton(item("a", "incomplete", { findings: [finding(orphan)], next_step: revise })).kind, "upload");
  assert.equal(canOpen(orphan), false);
  assert.equal(canOpen(null), false);
});

test("a pointer's place reads without its file name", () => {
  assert.equal(pointerPlace(pointer("a.pdf", { kind: "pdf", page: 3 })), "p. 3");
  assert.equal(pointerPlace(pointer("d.pptx", { kind: "slide", page: 4 })), "Slide 4");
  assert.equal(pointerPlace(pointer("b.docx", { kind: "docx", section: "4. Restore", paragraph: 2 })), "Section 4. Restore, paragraph 2");
  assert.equal(pointerPlace(pointer("b.docx", { kind: "docx", paragraph: 1 })), "Paragraph 1");
  assert.equal(pointerPlace(pointer("c.xlsx", { kind: "xlsx", sheet: "Access", row: 7 })), "Access, row 7");
  assert.equal(pointerPlace(pointer("c.xlsx", { kind: "xlsx" })), null);
});

test("trend and search scope read as sentences", () => {
  assert.equal(trendText("improved", "5 Nov"), "Improved since the check on 5 Nov");
  assert.equal(trendText("worse", null), "Worse since the last check");
  assert.equal(trendText(null, "5 Nov"), null);
  assert.equal(searchedText({ folders: ["02 IT Infra"], document_count: 1 }), "02 IT Infra (1 document)");
  assert.equal(searchedText({ folders: ["a", "b"], document_count: 5 }), "2 folders (5 documents)");
  assert.equal(searchedText({ folders: [], document_count: 3 }), "3 documents");
});

test("proof is added on the evidence page when the item can have evidence (MS-1116)", () => {
  const needsProof = item("a", "incomplete", { item_id: 7, next_step: { action: "add_evidence", explain: null } });
  assert.deepEqual(
    [nextStepButton(needsProof, { canAddEvidence: true }).kind, nextStepButton(needsProof, { canAddEvidence: true }).label],
    ["evidence", "Add evidence"],
  );
  assert.equal(nextStepButton(needsProof).kind, "upload"); // a run without an analysis has nowhere to keep it
  assert.equal(canAddEvidence(needsProof, "an-1"), true);
  assert.equal(canAddEvidence(needsProof, null), false);
  assert.equal(canAddEvidence(item("a", "incomplete", { item_id: null }), "an-1"), false);
  assert.equal(evidenceHref("run 1", 7), "/analysis/run%201/evidence/7");
});

test("an item with evidence says how far it got, and what the AI said when the evidence changed it", () => {
  const outcome = { status: "done", needs_total: 2, needs_covered: 2, evidence_count: 1, usable_count: 1, self_declared_count: 0 };
  assert.equal(evidenceNote(item("a", "done", { ai_status: "missing", evidence_outcome: outcome })),
    "Evidence: 2 of 2 needs covered · AI said Missing");
  assert.equal(evidenceNote(item("a", "incomplete", { ai_status: "incomplete", evidence_outcome: { ...outcome, status: "incomplete", needs_covered: 1 } })),
    "Evidence: 1 of 2 needs covered");
  assert.equal(evidenceNote(item("a", "missing")), null);
});

test("an Incomplete item with a .docx is completed with AI, its place one click away (MS-1117)", () => {
  const docx = pointer("Backup procedure.docx", { kind: "docx", paragraph: 4 });
  const incomplete = item("a", "incomplete", { findings: [finding(docx)], next_step: revise, can_complete: true });
  const step = nextStepButton(incomplete, { canComplete: true });
  assert.deepEqual([step.kind, step.label, step.pointer.file_name], ["complete", "Complete with AI", "Backup procedure.docx"]);
  assert.equal(nextStepButton(incomplete).kind, "open"); // a run without an analysis has nowhere to keep the choices
  assert.equal(nextStepButton({ ...incomplete, can_complete: false }, { canComplete: true }).label, "Open in document");
  assert.equal(nextStepButton({ ...incomplete, status: "missing" }, { canComplete: true }).kind, "open");
  assert.equal(completeHref("run 1", 7), "/analysis/run%201/complete/7");
});

test("someone revising the document is named until it changes", () => {
  assert.equal(revisingNote({ revising: { by_name: "Dewi", downloaded_at: "2026-12-10T03:00:00Z" } }), "Dewi is revising · downloaded 10 Dec 2026");
  assert.equal(revisingNote({ revising: { by_name: null, downloaded_at: "not a date" } }), "Someone is revising");
  assert.equal(revisingNote({ revising: null }), null);
});