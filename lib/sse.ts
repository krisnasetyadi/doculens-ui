/** One server-sent event: its `event:` name ("message" when none) and its `data:` lines joined. */
export interface SseEvent {
  event: string;
  data: string;
}

/** Splits a text/event-stream into events. An event ends at a blank line; a
 * chunk can end in the middle of one, so the unfinished tail is kept until the
 * next chunk. Comment lines (": ping") keep the connection open and are dropped. */
export class SseParser {
  private tail = "";

  push(chunk: string): SseEvent[] {
    const blocks = (this.tail + chunk).replace(/\r\n?/g, "\n").split("\n\n");
    this.tail = blocks.pop() ?? "";
    return blocks.flatMap(parseBlock);
  }
}

function parseBlock(block: string): SseEvent[] {
  let event = "message";
  const data: string[] = [];
  for (const line of block.split("\n")) {
    if (!line || line.startsWith(":")) continue;
    const at = line.indexOf(":");
    const field = at === -1 ? line : line.slice(0, at);
    const value = at === -1 ? "" : line.slice(at + 1).replace(/^ /, "");
    if (field === "event") event = value;
    else if (field === "data") data.push(value);
  }
  return data.length ? [{ event, data: data.join("\n") }] : [];
}

/** The events of a text/event-stream response, each one as soon as it has
 * arrived. Stopping early (a `break`, or an abort) cancels the response. */
export async function* readSse(response: Response): AsyncGenerator<SseEvent> {
  if (!response.body) throw new Error("The response has no body to read");
  const parser = new SseParser();
  const decoder = new TextDecoder();
  const reader = response.body.getReader();
  let finished = false;
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      yield* parser.push(decoder.decode(value, { stream: true }));
    }
    yield* parser.push(decoder.decode() + "\n\n");
    finished = true;
  } finally {
    if (!finished) await reader.cancel().catch(() => {});
    reader.releaseLock();
  }
}
