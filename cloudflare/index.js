// ---------------------------------------------------------------------------
// Cloudflare Worker entry — remote MCP server.
//
// Exposes the same amCharts 5 tools as the stdio server (src/index.js) over a
// public HTTPS URL, so users can connect by pasting a URL into their AI client
// instead of installing the npm package.
//
//   Streamable HTTP transport:  https://<host>/mcp   no sessions, no request content kept
//   SSE transport (legacy):     https://<host>/sse   one Durable Object per session
//
// Content is bundled at build time (cloudflare/content.generated.js) and parsed by
// the same buildContent() the stdio server uses — single source of truth.
// ---------------------------------------------------------------------------

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { JSONRPCMessageSchema } from "@modelcontextprotocol/sdk/types.js";
import { McpAgent } from "agents/mcp";
import { buildContent } from "../src/content.js";
import { registerTools, serverInfo, SERVER_INSTRUCTIONS } from "../src/tools.js";
import { version, skillFiles, extendedFiles, geodata } from "./content.generated.js";
import { forSse, rejectBrokenJson } from "./sse-guard.js";
import { rejectUnknownSession } from "./session-guard.js";
import { serveStatelessMcp } from "./stateless-mcp.js";
import { usageOf, writeUsage } from "./usage.js";
// The server's icon (serverInfo, server.json), 256×256; a Data module (wrangler.jsonc rules)
import ICON from "./icon.png";
// show_chart's page (a Text module) and the class index its check uses
import CHART_PAGE from "../src/chart-page.html";
import CHART_INDEX from "../src/chart-index.json";

// Parse once per isolate (module scope), not per request.
const content = buildContent({ skillFiles, extendedFiles, geodata });
content.chart = { page: CHART_PAGE, index: CHART_INDEX };

function createServer() {
  const server = new McpServer(serverInfo(version), { instructions: SERVER_INSTRUCTIONS });
  registerTools(server, content);
  return server;
}

// A session's storage is deleted this long after its last request (seconds).
// The IDLE_TTL_SECONDS var overrides it, e.g. `wrangler dev --var IDLE_TTL_SECONDS:15`.
const IDLE_TTL_SECONDS = 24 * 60 * 60;
// An object woken without a connection (a late request after the session
// ended) is deleted after this long. Long enough that a client retrying the
// old ID reuses one object instead of recreating it each time.
const UNKNOWN_SESSION_TTL_SECONDS = 60 * 60;
const IDLE_CLEANUP_KEY = "idleCleanupId";

export class AmCharts5MCPSession extends McpAgent {
  server = new McpServer(serverInfo(version), { instructions: SERVER_INSTRUCTIONS });

  async init() {
    registerTools(this.server, content);
  }

  // Waking an object creates its tables, even for a request that never
  // connects. So every object that wakes has a cleanup, and a connection
  // moves it to the full idle time.
  async onStart(props) {
    await super.onStart(props);
    const armed = await this.ctx.storage.get(IDLE_CLEANUP_KEY);
    if (armed && await this.getScheduleById(armed)) return;
    await this.rearmIdleCleanup(Math.min(this.idleTtl(), UNKNOWN_SESSION_TTL_SECONDS));
  }

  // A legacy SSE stream connects here and every SSE message arrives below:
  // both count as activity.
  async onConnect(conn, ctx) {
    await this.rearmIdleCleanup();
    return super.onConnect(conn, ctx);
  }

  async onSSEMcpMessage(sessionId, messageBody, extraInfo) {
    await this.rearmIdleCleanup();
    // A malformed message is rejected here: the library would log its parse
    // error, which can name fields from the request body.
    if (!JSONRPCMessageSchema.safeParse(messageBody).success) {
      return new Error("Invalid JSON-RPC message");
    }
    // The answer goes out later on the stream, so the count is "accepted".
    // A notification gets no answer: not counted.
    if (messageBody.id !== undefined) {
      writeUsage(this.env?.USAGE, "sse", usageOf(messageBody, extraInfo?.requestInfo?.headers?.["user-agent"]), "accepted");
    }
    return super.onSSEMcpMessage(sessionId, messageBody, extraInfo);
  }

  idleTtl() {
    const configured = Number(this.env?.IDLE_TTL_SECONDS);
    return configured > 0 ? configured : IDLE_TTL_SECONDS;
  }

  // Moves the session's one idle cleanup to `ttl` seconds from now.
  // Bookkeeping only: a failure here is logged, never fails the request.
  async rearmIdleCleanup(ttl = this.idleTtl()) {
    try {
      const previous = await this.ctx.storage.get(IDLE_CLEANUP_KEY);
      if (previous) await this.cancelSchedule(previous);
      // Not idempotent: the previous cleanup was just cancelled, so this is the only one.
      const task = await this.schedule(ttl, "idleCleanup", undefined, { idempotent: false });
      await this.ctx.storage.put(IDLE_CLEANUP_KEY, task.id);
    } catch (error) {
      console.error("Idle cleanup could not be scheduled:", error?.message);
    }
  }

  // destroy() resets the object, so a later event builds a fresh one, and its
  // constructor creates the library's tables again. A WebSocket error on a
  // closing socket (the SSE stream reporting its end) is handled without
  // starting the object, so onStart arms no cleanup and those empty tables
  // would stay for good. Every started object has a cleanup, so one without
  // is such a leftover: delete it again. Defined here, this method replaces
  // the handler the library would install, so the library's runs first.
  // Not async: the library starts the object before an async method of ours,
  // which would arm a cleanup and delete the leftover only an hour later.
  webSocketError(ws, error) {
    return this.lifecycle.webSocketError(ws, error).then(async () => {
      if (!(await this.ctx.storage.get(IDLE_CLEANUP_KEY))) await this.destroy();
    });
  }

  // No request for IDLE_TTL_SECONDS: end the session. All of its storage is
  // deleted in a fresh alarm (destroy() → storage.deleteAll()).
  async idleCleanup() {
    if (typeof this._cf_terminateSession === "function") {
      await this._cf_terminateSession();
    } else if (typeof this._cf_scheduleDestroy === "function") {
      await this._cf_scheduleDestroy();
      await this.ctx.storage.delete("initializeRequest");
    } else {
      await this.destroy();
    }
  }
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    // OpenAI's plugin directory verifies the domain by fetching this token
    // (the OPENAI_APPS_CHALLENGE var in wrangler.jsonc): only the token, as
    // plain text.
    if (url.pathname === "/.well-known/openai-apps-challenge") {
      const token = String(env.OPENAI_APPS_CHALLENGE || "").trim();
      return token
        ? new Response(token, { status: 200, headers: { "content-type": "text/plain; charset=utf-8" } })
        : new Response("Not found", { status: 404 });
    }

    if (url.pathname === "/icon.png") {
      return new Response(ICON, { status: 200, headers: { "content-type": "image/png", "cache-control": "public, max-age=86400" } });
    }

    if (url.pathname === "/mcp") {
      return serveStatelessMcp(request, createServer, env.USAGE);
    }
    if (url.pathname === "/sse" || url.pathname === "/sse/message") {
      const unknown = rejectUnknownSession(request, url, env.MCP_OBJECT);
      if (unknown) return unknown;
      const sse = await forSse(request);
      if (sse instanceof Response) return sse;
      return rejectBrokenJson(sse, () => AmCharts5MCPSession.serveSSE("/sse").fetch(sse, env, ctx));
    }
    if (url.pathname === "/" || url.pathname === "") {
      return new Response(
        "amCharts 5 MCP server.\n\n" +
        "Connect your AI client to:\n" +
        `  ${url.origin}/mcp   (Streamable HTTP)\n` +
        `  ${url.origin}/sse   (SSE, legacy)\n`,
        { status: 200, headers: { "content-type": "text/plain; charset=utf-8" } }
      );
    }
    return new Response("Not found", { status: 404 });
  },
};
