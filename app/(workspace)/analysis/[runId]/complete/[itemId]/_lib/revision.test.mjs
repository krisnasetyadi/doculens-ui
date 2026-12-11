import { test } from "node:test";
import assert from "node:assert/strict";
import {
  answerProblem,
  draftName,
  editProblem,
  finalLines,
  firstOpenStep,
  isReviewStep,
  stepState,
  stepText,
  textPieces,
  usedText,
} from "./revision.ts";

const s = (over = {}) => ({ id: "s1", text: "Checked by {{answer}}.", answer: null, edited_text: null, decision: null, final_text: "", ...over });

test("the page opens on the first suggestion not yet chosen, else the review", () => {
  const list = [s({ decision: "use" }), s({ decision: null }), s({ decision: "skip" })];
  assert.equal(firstOpenStep(list), 1);
  const done = [s({ decision: "use" }), s({ decision: "skip" })];
  assert.equal(firstOpenStep(done), 2);
  assert.equal(isReviewStep(2, done), true);
  assert.equal(stepText(0, 3), "Step 1 of 3");
  assert.equal(stepText(3, 3), "Review");
});

test("each step's state and the count used", () => {
  assert.deepEqual([s({ decision: "use" }), s({ decision: "skip" }), s()].map(stepState), ["used", "skipped", "open"]);
  assert.equal(usedText({ suggestions: [s({ decision: "use" }), s()] }), "1 of 2 suggestions used");
  assert.equal(usedText({ suggestions: [s({ decision: "use" })] }), "1 of 1 suggestion used");
});

test("the blank is marked, then filled by the answer; an edited text has none", () => {
  assert.deepEqual(textPieces(s()), [
    { text: "Checked by ", blank: false },
    { text: "…", blank: true },
    { text: ".", blank: false },
  ]);
  assert.deepEqual(textPieces(s({ answer: "Head of IT" }))[1], { text: "Head of IT", blank: true });
  assert.deepEqual(textPieces(s({ answer: "x", edited_text: "Andi checks it." })), [{ text: "Andi checks it.", blank: false }]);
  assert.deepEqual(textPieces(s({ text: "No blank here." })), [{ text: "No blank here.", blank: false }]);
});

test("what may be saved", () => {
  assert.equal(answerProblem("  "), "Type the answer, or choose one above");
  assert.equal(answerProblem("Head of IT"), null);
  // The server refuses a longer answer instead of cutting it.
  assert.equal(answerProblem("x".repeat(200)), null);
  assert.equal(answerProblem("x".repeat(201)), "Keep the answer under 200 characters, or edit the text instead");
  assert.equal(editProblem(""), "Write the text, or cancel");
  assert.equal(editProblem("Checked by {{answer}}."), "Replace {{answer}} with the answer");
  assert.equal(editProblem("Checked by Andi."), null);
});

test("the download's name and a new section's paragraphs", () => {
  assert.equal(draftName("MLT-INF-P05 Backup.docx"), "MLT-INF-P05 Backup (draft).docx");
  assert.equal(draftName("Policy.DOCX"), "Policy (draft).docx");
  assert.deepEqual(finalLines({ final_text: "First.\n\nSecond.\n" }), ["First.", "Second."]);
});
