#!/usr/bin/env node
// Runs the hosted Worker locally (never deployed) and checks what it stores.
// /mcp must create no Durable Object. A legacy SSE session must leave nothing
// once it has gone idle, however it ended. Stored data is billed, so an object
// that is never deleted costs money for good. On the way it checks the
// Worker's limits on a request: its size, its batch and its headers.
import { existsSync, mkdtempSync, readdirSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { DatabaseSync } from "node:sqlite";
import { startLocalWorker } from "./local-worker.mjs";

let BASE = "";
const IDLE_SECONDS = 8;
const JSON_HEADERS = { "content-type": "application/json", accept: "application/json, text/event-stream" };
const SSE_HEADERS = { "content-type": "application/json" };
const INITIALIZE = { jsonrpc: "2.0", id: 1, method: "initialize", params: { protocolVersion: "2025-03-26", capabilities: {}, clientInfo: { name: "storage-check", version: "1" } } };
const INITIALIZED = { jsonrpc: "2.0", method: "notifications/initialized" };
const TOOL_CALL = { jsonrpc: "2.0", id: 2, method: "tools/call", params: { name: "search_all", arguments: { query: "pie chart" } } };
const MADE_UP_ID = "0123456789abcdef".repeat(4);

const wait = (ms) => new Promise((done) => setTimeout(done, ms));
const expect = (what, ok) => { if (!ok) throw new Error(what); };
// A body over the Worker's limit, sent with a Content-Length or as a stream without one
const TOO_LARGE = JSON.stringify({ ...TOOL_CALL, params: { ...TOOL_CALL.params, arguments: { query: "x".repeat(1100 * 1024) } } });
const streamed = (text) => new ReadableStream({ start(c) { const bytes = new TextEncoder().encode(text); for (let i = 0; i < bytes.length; i += 65536) c.enqueue(bytes.slice(i, i + 65536)); c.close(); } });
const post = async (path, headers, body) => {
  const response = await fetch(BASE + path, typeof body === "string" ? { method: "POST", headers, body } : { method: "POST", headers, body, duplex: "half" });
  return { status: response.status, text: await response.text() };
};
const send = async (path, method, headers = {}, body) => {
  const response = await fetch(BASE + path, { method, headers, body: body === undefined ? undefined : typeof body === "string" ? body : JSON.stringify(body) });
  await response.text();
  return response;
};

// Every way /mcp is used, including clients that still send a session ID
async function useMcp() {
  const withId = { ...JSON_HEADERS, "mcp-session-id": MADE_UP_ID };
  await send("/mcp", "POST", JSON_HEADERS, INITIALIZE);
  await send("/mcp", "POST", JSON_HEADERS, INITIALIZED);
  await send("/mcp", "POST", JSON_HEADERS, TOOL_CALL);
  await send("/mcp", "POST", withId, TOOL_CALL);
  await send("/mcp", "POST", JSON_HEADERS, "not json");
  await send("/mcp", "GET", { accept: "text/event-stream", "mcp-session-id": MADE_UP_ID });
  await send("/mcp", "DELETE", { "mcp-session-id": MADE_UP_ID });

  // Limits
  const call = (id) => ({ ...TOOL_CALL, id });
  const two = await post("/mcp", JSON_HEADERS, JSON.stringify([call(11), call(12)]));
  expect(`a batch of 2 got ${two.status}`, two.status === 200 && /"id":11\b/.test(two.text) && /"id":12\b/.test(two.text));
  const six = await post("/mcp", JSON_HEADERS, JSON.stringify([1, 2, 3, 4, 5, 6].map(call)));
  expect(`a batch of 6 got ${six.status}`, six.status === 400 && /at most 5/.test(six.text));
  expect("a body over the limit was taken", (await post("/mcp", JSON_HEADERS, TOO_LARGE)).status === 413);
  expect("a streamed body over the limit was taken", (await post("/mcp", JSON_HEADERS, streamed(TOO_LARGE))).status === 413);
}

// Opens a legacy SSE stream; returns its message address and a way to read and close it
async function openSse(headers = {}) {
  const control = new AbortController();
  const stream = await fetch(`${BASE}/sse`, { headers: { accept: "text/event-stream", ...headers }, signal: control.signal });
  const reader = stream.body.getReader();
  const decoder = new TextDecoder();
  let seen = "";
  const until = async (pattern) => {
    while (!pattern.test(seen)) {
      const { done, value } = await reader.read();
      if (done) throw new Error("the SSE stream ended early");
      seen += decoder.decode(value, { stream: true });
    }
  };
  await until(/data: \S*sessionId=\S+\r?\n/);
  return { endpoint: /data: (\S*sessionId=\S+)/.exec(seen)[1], until, close: () => control.abort() };
}

async function useSse() {
  // Opened and closed
  (await openSse()).close();

  // Used, then closed
  const used = await openSse();
  await send(used.endpoint, "POST", SSE_HEADERS, INITIALIZE);
  await used.until(/"id":1\b/);
  await send(used.endpoint, "POST", SSE_HEADERS, INITIALIZED);
  await send(used.endpoint, "POST", SSE_HEADERS, TOOL_CALL);
  await used.until(/"id":2\b/);
  used.close();

  // A session whose client sends a header the agents library reads: it must
  // work like any other, and a body over the limit is refused, streamed too
  const odd = await openSse({ "x-cf-agents-subagent-url": "http://x/sub/foo/bar/" });
  await send(odd.endpoint, "POST", SSE_HEADERS, INITIALIZE);
  await odd.until(/"id":1\b/);
  expect("an SSE message over the limit was taken", (await post(odd.endpoint, SSE_HEADERS, TOO_LARGE)).status === 413);
  expect("a streamed SSE message over the limit was taken", (await post(odd.endpoint, SSE_HEADERS, streamed(TOO_LARGE))).status === 413);
  await send(odd.endpoint, "POST", SSE_HEADERS, TOOL_CALL);
  await odd.until(/"id":2\b/);
  odd.close();

  // A late message after the session's stream has gone, and broken JSON
  const late = await openSse();
  late.close();
  await wait(500);
  await send(late.endpoint, "POST", SSE_HEADERS, TOOL_CALL);
  await send(late.endpoint, "POST", SSE_HEADERS, "not json");

  // A stream still open when the idle cleanup runs
  const held = await openSse();

  // A session that will get broken JSON after it has been cleaned up
  const expired = await openSse();
  expired.close();

  // IDs this server never issued
  await send(`/sse/message?sessionId=${MADE_UP_ID}`, "POST", SSE_HEADERS, TOOL_CALL);
  await send(`/sse/message?sessionId=${MADE_UP_ID}`, "POST", SSE_HEADERS, "not json");
  await send(`/sse?sessionId=${MADE_UP_ID}`, "GET", { accept: "text/event-stream" });

  return { closeHeldStream: () => held.close(), expiredEndpoint: expired.endpoint };
}

function objectFiles(state) {
  const files = [];
  const walk = (dir) => {
    if (!existsSync(dir)) return;
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const path = join(dir, entry.name);
      if (entry.isDirectory()) walk(path);
      else if (entry.name.endsWith(".sqlite") && entry.name !== "metadata.sqlite") files.push(path);
    }
  };
  walk(join(state, "v3", "do"));
  return files;
}

function objectsWithStorage(state) {
  const files = objectFiles(state);
  const kept = files.filter((file) => {
    const db = new DatabaseSync(file, { readOnly: true });
    const { n } = db.prepare("SELECT COUNT(*) n FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%'").get();
    db.close();
    return n > 0;
  });
  return { total: files.length, kept: kept.length };
}

const state = mkdtempSync(join(tmpdir(), "amcharts5-mcp-storage-"));
let stop = () => {};

let exitCode = 1;
try {
  ({ base: BASE, stop } = await startLocalWorker({ name: "storage-check", state, vars: { IDLE_TTL_SECONDS: IDLE_SECONDS } }));
  await useMcp();
  await wait(1000);
  const fromMcp = objectFiles(state).length;
  if (fromMcp > 0) throw new Error(`/mcp created ${fromMcp} Durable Objects`);
  const { closeHeldStream, expiredEndpoint } = await useSse();
  await wait((IDLE_SECONDS + 12) * 1000);
  closeHeldStream();
  // The library wakes the object before it parses the body, so only the
  // cleanup armed at startup can remove this one.
  await send(expiredEndpoint, "POST", SSE_HEADERS, "not json");
  await wait((IDLE_SECONDS + 8) * 1000);
  stop();
  await wait(2500);
  const { total, kept } = objectsWithStorage(state);
  if (total === 0) throw new Error("no SSE session created a Durable Object, so nothing was checked");
  if (kept > 0) throw new Error(`${kept} of ${total} Durable Objects still hold storage`);
  console.log(`The Worker refused requests over its limits; /mcp created no Durable Objects, and all ${total} SSE sessions were deleted.`);
  exitCode = 0;
} catch (error) {
  console.error(`Storage check failed: ${error.message}`);
} finally {
  stop();
  try { rmSync(state, { recursive: true, force: true }); } catch {}
}
process.exit(exitCode);
