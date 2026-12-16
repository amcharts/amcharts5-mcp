#!/usr/bin/env node
// Runs the hosted Worker locally (never deployed) and checks what it stores.
// /mcp must create no Durable Object. A legacy SSE session must leave nothing
// once it has gone idle, however it ended. Stored data is billed, so an object
// that is never deleted costs money for good.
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
}

// Opens a legacy SSE stream; returns its message address and a way to read and close it
async function openSse() {
  const control = new AbortController();
  const stream = await fetch(`${BASE}/sse`, { headers: { accept: "text/event-stream" }, signal: control.signal });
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
  console.log(`/mcp created no Durable Objects, and all ${total} SSE sessions were deleted.`);
  exitCode = 0;
} catch (error) {
  console.error(`Storage check failed: ${error.message}`);
} finally {
  stop();
  try { rmSync(state, { recursive: true, force: true }); } catch {}
}
process.exit(exitCode);
