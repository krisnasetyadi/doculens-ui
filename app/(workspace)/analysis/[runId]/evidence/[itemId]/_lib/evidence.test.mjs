import assert from "node:assert/strict";
import { test } from "node:test";
import { coverageText, evidenceTitle, fileStateNote, isAttached, saveMessage } from "./evidence.ts";

const need = (key, covered) => ({ key, title: key, note: null, covered, covered_by: covered ? ["e1"] : [] });
const outcome = (extra = {}) => ({
  status: "incomplete", needs_total: 3, needs_covered: 1, evidence_count: 1, usable_count: 1, self_declared_count: 0, ...extra,
});
const page = (extra = {}) => ({
  run_id: "r", item_id: 1, requirement_key: "A.9", code: "A.9", label: "Backup", status: "incomplete", ai_status: "incomplete",
  corrected: false, headline: null, explain: null, needs: [need("n1", true), need("n2", false), need("n3", false)],
  evidence: [], outcome: outcome(), suggestions: [], ...extra,
});

test("saving evidence that leaves needs open says the status stays incomplete", () => {
  const message = saveMessage(page());
  assert.equal(message.tone, "warning");
  assert.equal(message.text, "The status is Incomplete: 2 of 3 needs are not covered yet.");
  const raised = saveMessage(page({ ai_status: "missing", outcome: outcome({ needs_covered: 2 }) }));
  assert.equal(raised.text, "The status is Incomplete (it was Missing): 1 of 3 needs are not covered yet.");
});

test("a note alone is said not to cover a need", () => {
  const notes = saveMessage(page({ outcome: outcome({ needs_covered: 0, usable_count: 0, self_declared_count: 1 }) }));
  assert.match(notes.text, /A self-declared note doesn't cover a need/);
});

test("every need covered reads as done, and a correction as deciding", () => {
  assert.equal(saveMessage(page({ status: "done", outcome: outcome({ status: "done", needs_covered: 3 }) })).tone, "success");
  assert.equal(saveMessage(page({ corrected: true, status: "not_applicable" })).tone, "info");
  assert.equal(saveMessage(page({ outcome: null })), null);
});

test("the list names files and notes, and says when a file changed", () => {
  const note = { kind: "note", note: "We test the restore every quarter and keep the results in the IT binder on shelf 2." };
  assert.equal(evidenceTitle(note).length, 58);
  assert.equal(evidenceTitle({ kind: "file", file_name: "log.xlsx" }), "log.xlsx");
  assert.match(fileStateNote({ file_state: "changed" }), /changed/);
  assert.equal(fileStateNote({ file_state: "current" }), null);
  assert.equal(coverageText(page()), "1 of 3 needs covered");
  const attached = page({ evidence: [{ collection_id: "c", file_name: "log.xlsx" }] });
  assert.equal(isAttached(attached, "c", "log.xlsx"), true);
  assert.equal(isAttached(attached, "c", "other.xlsx"), false);
});
