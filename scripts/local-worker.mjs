// Runs the hosted Worker locally with wrangler dev (never deployed), on a free
// port, with its state in a folder of the caller's. For the checks that need
// the real Worker: check-worker-storage.mjs and check-chart-page.mjs.
import { execFileSync, spawn } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createServer } from "node:net";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");

const freePort = () => new Promise((resolve, reject) => {
  const probe = createServer();
  probe.once("error", reject);
  probe.listen(0, "127.0.0.1", () => {
    const { port } = probe.address();
    probe.close(() => resolve(port));
  });
});

// name: a label for the config file; state: the folder for Durable Object
// storage; vars: Worker variables. Returns { base, stop }, once the Worker answers.
export async function startLocalWorker({ name, state, vars = {} }) {
  if (!existsSync(join(ROOT, "cloudflare", "content.generated.js"))) throw new Error("run `npm run build:worker` first");
  const port = await freePort();
  const base = `http://127.0.0.1:${port}`;
  const config = JSON.parse(readFileSync(join(ROOT, "wrangler.jsonc"), "utf8").replace(/^\s*\/\/.*$/gm, ""));
  delete config.routes;
  delete config.$schema;
  config.main = "../cloudflare/index.js";
  const configFile = join(ROOT, ".wrangler", `${name}.local.json`);
  mkdirSync(dirname(configFile), { recursive: true });
  writeFileSync(configFile, JSON.stringify(config));
  const varArgs = Object.entries(vars).flatMap(([k, v]) => ["--var", `${k}:${v}`]);
  const child = spawn("npx", ["wrangler", "dev", "--config", configFile.replace(/\\/g, "/"), "--local", "--port", String(port), "--ip", "127.0.0.1", "--persist-to", state.replace(/\\/g, "/"), ...varArgs, "--show-interactive-dev-session=false"], { cwd: ROOT, shell: true, detached: process.platform !== "win32", stdio: "ignore" });
  const stop = () => {
    try {
      if (process.platform === "win32") execFileSync("taskkill", ["/pid", String(child.pid), "/T", "/F"], { stdio: "ignore" });
      else process.kill(-child.pid);
    } catch {}
    rmSync(configFile, { force: true });
  };
  for (let i = 0; i < 90; i++) {
    // A Worker that fails to build accepts the connection and never answers
    try { if ((await (await fetch(`${base}/`, { signal: AbortSignal.timeout(3000) })).text()).startsWith("amCharts 5 MCP server")) return { base, stop }; } catch {}
    await new Promise((done) => setTimeout(done, 2000));
  }
  stop();
  throw new Error("the local Worker didn't start");
}
