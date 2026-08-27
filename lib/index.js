/**
 * dsh-browser-tabs — DSH plugin to list and select browser tabs via
 * chrome-devtools-mcp.
 *
 * Host side:
 *   - Registers GET /api/dsh-browser-tabs/pages returning the browser tab list
 *     as JSON (consumed by the client popupSelect).
 *
 * Client side (lib/client.js):
 *   - Registers /tabs as a popupSelect command: opens a picker listing tabs;
 *     selecting one writes its URL into the composer via conversation.input.
 *
 * NOTE: The host side intentionally registers NO /tabs command. The client
 * registers /tabs as a "contribution" (client-owned command); a host command
 * with the same name would collide and break the command menu.
 *
 * @module dsh-browser-tabs
 */
import { CallId } from "@deepseek-ai/dsh-llm";

const name = "browser-tabs";
const inject = ["tools", "webServer", "llm"];

// chrome-devtools-mcp tool names
const LIST_PAGES_TOOL = "mcp__chrome-devtools-mcp__list_pages";

/** Generate a unique branded call id for tool execution. */
function makeCallId() {
  return CallId(`tabs-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`);
}

/** Invoke one MCP tool through the DSH tool runtime. */
async function callMcpTool(ctx, invocation, toolName, args) {
  return ctx.tools.execute({
    callId: makeCallId(),
    name: toolName,
    arguments: args,
    agent: invocation.agent,
    signal: invocation.signal
  });
}

/** Extract the text payload from a tool result value. */
function extractText(value) {
  if (value == null) return "";
  if (typeof value === "string") return value;
  if (typeof value === "object") {
    if (Array.isArray(value.content)) {
      return value.content
        .filter((b) => b && typeof b.text === "string")
        .map((b) => b.text)
        .join("\n");
    }
    if (typeof value.text === "string") return value.text;
    try { return JSON.stringify(value); } catch { return ""; }
  }
  return String(value);
}

/** Parse the markdown page list returned by list_pages into structured entries. */
function parsePages(text) {
  const lines = text.split("\n");
  const pages = [];
  for (const line of lines) {
    const m = line.match(/^\s*(\d+):\s*(.*?)\s*\(([^)]+)\)(?:\s*\[([^\]]+)\])?\s*$/);
    if (m) {
      pages.push({
        index: parseInt(m[1], 10),
        title: m[2].trim(),
        url: m[3].trim(),
        state: m[4] ? m[4].trim() : ""
      });
    }
  }
  return pages;
}

/** Fetch the browser tab list via chrome-devtools-mcp. */
async function fetchPages(ctx, invocation) {
  const result = await callMcpTool(ctx, invocation, LIST_PAGES_TOOL, {});
  if (result.isError) {
    throw new Error(result.error.message);
  }
  return parsePages(extractText(result.value));
}

/** Register the /api/dsh-browser-tabs/pages route. */
function apply(ctx) {
  ctx.effect(() => {
    const route = {
      kind: "exact",
      path: "/api/dsh-browser-tabs/pages",
      handler: async (req, res) => {
        try {
          const pages = await fetchPages(ctx, {
            agent: undefined,
            signal: new AbortController().signal
          });
          const body = JSON.stringify({
            pages: pages.map((p) => ({
              id: String(p.index),
              title: p.title,
              url: p.url,
              state: p.state
            }))
          });
          res.writeHead(200, { "Content-Type": "application/json" });
          res.end(body);
        } catch (error) {
          res.writeHead(500, { "Content-Type": "application/json" });
          res.end(JSON.stringify({ error: error.message }));
        }
      }
    };
    return ctx.webServer.register(route);
  }, "dsh-browser-tabs: routes");
}

export { apply, inject, name };