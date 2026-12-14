import { test } from "node:test";
import assert from "node:assert/strict";
import {
  documentFromValue,
  documentValue,
  itemDocument,
  itemsUsing,
  oldVersionName,
  questionFor,
  recheckHeadline,
  recheckSummary,
  versionName,
  versionStep,
} from "./new-version.ts";

const match = { collection_id: "c1", file_name: "MLT-INF-P05 Prosedur Backup Rev 00.docx", label: "Prosedur Backup Rev 00.docx", revision: "00" };

const move = (status, previous_status, trend = null) => ({
  requirement_key: "A.8.13", code: "A.8.13", label: "Backup", status, previous_status, trend, sign_off: null,
});

const recheck = (rechecked, replaced = { collection_id: "c1", file_name: "old.docx", revision: "00" }) => ({
  document: { collection_id: "c2", file_name: "MLT-INF-P05 Rev 01 ttd.pdf", label: "Prosedur Backup", revision: "01" },
  replaced,
  sign_off: { state: "signed", approved_by: "Andi", approved_on: "7 Nov 2026" },
  rechecked,
});

test("versions are named Rev. NN, the file when there is no revision", () => {
  assert.equal(versionName("01", "file.pdf"), "Rev. 01");
  assert.equal(versionName("Rev. 2", "file.pdf"), "Rev. 2");
  assert.equal(versionName(null, "file.pdf"), "file.pdf");
  assert.equal(oldVersionName({ number: "MLT-INF-P05" }, match), "MLT-INF-P05 Rev. 00");
  assert.equal(oldVersionName({ number: null }, match), "Prosedur Backup Rev 00.docx (Rev. 00)");
  assert.equal(oldVersionName({ number: "X" }, { ...match, revision: null }), "Prosedur Backup Rev 00.docx");
});

test("the page asks the replace question only when the AI matched the document", () => {
  assert.equal(questionFor({ missing_item: false, match }), "replace");
  assert.equal(questionFor({ missing_item: false, match: null }), "pick");
  assert.equal(questionFor({ missing_item: true, match: null }), "missing");
});

test("a picked document survives a file name with colons", () => {
  const value = documentValue({ collection_id: "c1", file_name: "PO::P03.docx" });
  assert.deepEqual(documentFromValue(value), { collection_id: "c1", file_name: "PO::P03.docx" });
  assert.equal(documentFromValue(""), null);
});

test("what an upload from an item would recheck: the requirements using its document", () => {
  const at = (collection_id, file_name, verdict = "partial") => ({ verdict, location: { collection_id, file_name } });
  const backup = { requirement_key: "A.8.13", status: "incomplete", findings: [at("p", "policy.pdf", "met"), at("b", "backup.docx")] };
  const facility = { requirement_key: "A.7.11", status: "done", findings: [at("b", "backup.docx", "met")] };
  const corrected = { requirement_key: "A.5.30", status: "done", findings: [], correction: { document: { collection_id: "b", file_name: "backup.docx" } } };
  const skipped = { requirement_key: "A.6.1", status: "not_checked", findings: [at("b", "backup.docx")] };
  assert.deepEqual(itemDocument(backup), { collection_id: "b", file_name: "backup.docx" });
  assert.equal(itemDocument({ findings: [{ verdict: "missing", location: null }] }), null);
  assert.deepEqual(
    itemsUsing([backup, facility, corrected, skipped], itemDocument(backup)).map((i) => i.requirement_key),
    ["A.8.13", "A.7.11", "A.5.30"],
  );
  assert.deepEqual(itemsUsing([backup], null), []);
});

test("the banner names the upload and what moved", () => {
  const moved = recheck([move("done", "incomplete", "improved"), move("done", "done", "unchanged")]);
  assert.equal(recheckHeadline(moved), "Rechecked automatically after Prosedur Backup Rev. 01 was uploaded.");
  assert.equal(recheckSummary(moved), "The AI checked the 2 requirements that use it: 1 changed. Other requirements are unchanged.");
  assert.equal(recheckSummary(recheck([move("done", "done")])), "The AI checked the 1 requirement that uses it; none changed. Other requirements are unchanged.");
  assert.equal(recheckSummary(recheck([])), "No requirement uses this document yet, so nothing was checked again.");
  assert.equal(versionStep(moved), "Rev. 00 → Rev. 01");
  assert.equal(versionStep(recheck([], null)), null);
});
