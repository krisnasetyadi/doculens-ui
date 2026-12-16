import assert from "node:assert/strict";
import { test } from "node:test";
import { filterRuns, formatElapsed, runLabel, runNameSchema, runTitle } from "./runs.ts";

const labels = { ref: "ISO 27001", a: "Kebijakan IT.pdf", b: "SOP Backup.pdf" };
const labelOf = (id) => labels[id] ?? id;
const runs = [
  { run_id: "1", framework_name: "ISO 27001", reference_collection_ids: ["ref"], target_collection_ids: ["a"] },
  { run_id: "2", framework_name: "ISO 9001", reference_collection_ids: ["x"], target_collection_ids: ["b"] },
];
const ids = (list) => list.map((run) => run.run_id);

test("search matches the framework or any document name, ignoring case", () => {
  assert.deepEqual(ids(filterRuns(runs, "  iso 9001 ", labelOf)), ["2"]);
  assert.deepEqual(ids(filterRuns(runs, "backup", labelOf)), ["2"]);
  assert.deepEqual(ids(filterRuns(runs, "27001", labelOf)), ["1"]);
  assert.deepEqual(ids(filterRuns(runs, "", labelOf)), ["1", "2"]);
  assert.deepEqual(ids(filterRuns(runs, "nothing", labelOf)), []);
});

test("search also matches the name a run was given (MS-1239)", () => {
  const named = [...runs, { run_id: "3", name: "Q4 internal audit", framework_name: "ISO 27001", reference_collection_ids: [], target_collection_ids: [] }];
  assert.deepEqual(ids(filterRuns(named, "internal audit", labelOf)), ["3"]);
  assert.deepEqual(ids(filterRuns(named, "27001", labelOf)), ["1", "3"]);
});

test("a given name wins in the table and the heading; without one, the old labels stay", () => {
  const run = { framework_name: "ISO 27001", goal: "Are we audit ready?", name: null };
  assert.equal(runLabel(run), "ISO 27001");
  assert.equal(runTitle(run), "Are we audit ready?");
  assert.equal(runTitle({ ...run, goal: null }), "ISO 27001");
  assert.equal(runLabel({ ...run, name: "Q4 audit" }), "Q4 audit");
  assert.equal(runTitle({ ...run, name: "Q4 audit" }), "Q4 audit");
});

test("a run name is trimmed, and blank or longer than 200 characters is refused", () => {
  assert.deepEqual(runNameSchema.parse({ name: "  Q4 audit " }), { name: "Q4 audit" });
  assert.equal(runNameSchema.safeParse({ name: "   " }).success, false);
  assert.equal(runNameSchema.safeParse({ name: "x".repeat(201) }).success, false);
  assert.equal(runNameSchema.safeParse({ name: "x".repeat(200) }).success, true);
});

test("elapsed time reads as seconds, then minutes, then hours", () => {
  assert.equal(formatElapsed(0), "0s");
  assert.equal(formatElapsed(45_400), "45s");
  assert.equal(formatElapsed(185_000), "3m 05s");
  assert.equal(formatElapsed(3_720_000), "1h 02m");
  assert.equal(formatElapsed(-5), "0s");
});
