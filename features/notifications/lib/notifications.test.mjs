import { test } from "node:test";
import assert from "node:assert/strict";
import { badgeLabel, reconnectDelay, shouldMarkRunRead, withIncoming } from "./notifications.ts";

const note = (id, extra = {}) => ({
  notification_id: id, kind: "analysis_done", title: "Analysis finished", body: "2 things to do",
  link: `/analysis/${id}`, payload: { run_id: `run-${id}` }, read: false, created_at: "2026-12-15T10:00:00Z", ...extra,
});

test("the badge counts unread, 9+ past nine, nothing at zero", () => {
  assert.equal(badgeLabel(0), null);
  assert.equal(badgeLabel(3), "3");
  assert.equal(badgeLabel(12), "9+");
});

test("a streamed notification goes on top once, and counts as unread", () => {
  const list = { items: [note("a", { read: true })], unread_count: 0 };
  const next = withIncoming(list, note("b"));
  assert.deepEqual(next.items.map((n) => n.notification_id), ["b", "a"]);
  assert.equal(next.unread_count, 1);
  assert.equal(withIncoming(next, note("b")), next); // sent again after a reconnect
  assert.equal(withIncoming(undefined, note("c")).unread_count, 1);
  const full = { items: Array.from({ length: 20 }, (_, i) => note(`n${i}`)), unread_count: 20 };
  assert.equal(withIncoming(full, note("new")).items.length, 20);
});

test("opening a result marks it read only when one of its notifications may be unread", () => {
  const list = { items: [note("a"), note("b", { read: true })], unread_count: 1 };
  assert.equal(shouldMarkRunRead(list, "run-a"), true);
  assert.equal(shouldMarkRunRead(list, "run-b"), false);
  assert.equal(shouldMarkRunRead(undefined, "run-a"), false);
  // An unread one older than the cached 20 may be for this run.
  assert.equal(shouldMarkRunRead({ ...list, unread_count: 3 }, "run-b"), true);
});

test("reconnecting waits longer each time, up to 30 seconds", () => {
  assert.deepEqual([0, 1, 2, 5, 9].map(reconnectDelay), [1000, 2000, 4000, 30000, 30000]);
});
