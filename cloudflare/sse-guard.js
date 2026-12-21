import { readRequestBody, requestBodyTooLargeMessage } from "@modelcontextprotocol/sdk/server/requestBody.js";
import { MAX_BODY_BYTES } from "./stateless-mcp.js";

// The headers a legacy SSE client needs. The agents library copies every
// header of the request into the session object's, where it reads some of its
// own (x-cf-agents-*, cf-mcp-*): the others don't reach it.
const SSE_HEADERS = ["accept", "content-type", "user-agent", "origin", "mcp-protocol-version", "last-event-id"];

// The request the library gets: those headers, and the body read here up to
// /mcp's limit. The library limits a message by its Content-Length header
// only, so a body sent without one had no limit.
export async function forSse(request) {
  const headers = new Headers();
  for (const name of SSE_HEADERS) {
    const value = request.headers.get(name);
    if (value !== null) headers.set(name, value);
  }
  if (request.method !== "POST") return new Request(request.url, { method: request.method, headers });
  const body = await readRequestBody(request, MAX_BODY_BYTES);
  if (body.tooLarge) return new Response(requestBodyTooLargeMessage(MAX_BODY_BYTES), { status: 413 });
  return new Request(request.url, { method: "POST", headers, body: body.text });
}

// The agents library parses a legacy SSE message's body without a guard. The
// parse error quotes the body, and an error that reaches the runtime is logged,
// so broken JSON on that route is answered here and its error goes no further.
export async function rejectBrokenJson(request, serve) {
  if (request.method !== "POST" || new URL(request.url).pathname !== "/sse/message") {
    return serve();
  }
  try {
    return await serve();
  } catch (error) {
    if (error instanceof SyntaxError) {
      return new Response("Invalid JSON", { status: 400 });
    }
    throw error;
  }
}
