import { test } from "node:test";
import assert from "node:assert/strict";
import { SseParser, readSse } from "./sse.ts";

test("events are split at blank lines, also across chunks", () => {
  const parser = new SseParser();
  assert.deepEqual(parser.push('event: ready\ndata: {"unread_count": 2}\n\nevent: notif'), [
    { event: "ready", data: '{"unread_count": 2}' },
  ]);
  assert.deepEqual(parser.push('ication\ndata: {"a":1}\n\n'), [{ event: "notification", data: '{"a":1}' }]);
});

test("comments keep the connection open and are dropped; CRLF works", () => {
  const parser = new SseParser();
  assert.deepEqual(parser.push(": ping\n\n"), []);
  assert.deepEqual(parser.push("data: one\r\ndata: two\r\n\r\n"), [{ event: "message", data: "one\ntwo" }]);
});

test("a stream is read as it arrives, the last event included", async () => {
  const body = new ReadableStream({
    start(controller) {
      const encode = (text) => new TextEncoder().encode(text);
      controller.enqueue(encode("event: ready\ndata: {}\n\n"));
      controller.enqueue(encode("event: notification\ndata: {\"title\":\"café\"}"));
      controller.close();
    },
  });
  const events = [];
  for await (const event of readSse(new Response(body))) events.push(event);
  assert.deepEqual(events, [
    { event: "ready", data: "{}" },
    { event: "notification", data: '{"title":"café"}' },
  ]);
});
