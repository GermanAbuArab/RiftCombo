import { spawn } from "node:child_process";
import { type AddressInfo, createServer } from "node:net";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { BUDGET_MS, TEST_BUDGET_MS } from "./budget.js";

// A teardown that kills `vercel dev` by its port never reached scripts/dev-static.mjs: the child was reparented
// to pid 1 and kept serving from a removed worktree (four orphans measured 2026-11-27, #780). It now exits on
// its own once its parent is gone, so the parent here is killed with SIGKILL, which it cannot forward.
const DEV_STATIC = join(import.meta.dirname, "..", "scripts", "dev-static.mjs");
const PARENT = `
  const { spawn } = require("node:child_process");
  const child = spawn(process.execPath, [process.argv[1]], { stdio: ["ignore", "ignore", "inherit"] });
  console.log(child.pid);
  setInterval(() => {}, 1000);
`;

const alive = (pid: number) => {
  try { process.kill(pid, 0); return true; } catch (e) { return (e as NodeJS.ErrnoException).code !== "ESRCH"; }
};

const freePort = () => new Promise<number>((ok, fail) => {
  const probe = createServer().once("error", fail).listen(0, "127.0.0.1", () => {
    const { port } = probe.address() as AddressInfo;
    probe.close(() => ok(port));
  });
});

const answers = async (port: number) => {
  try {
    await (await fetch(`http://127.0.0.1:${port}/`, { signal: AbortSignal.timeout(TEST_BUDGET_MS) })).arrayBuffer();
    return true;
  } catch { return false; }
};

describe("dev-static exits when its parent dies (#780)", () => {
  it("is gone within 5 s, scaled by load, of a SIGKILL to its parent", async () => {
    const port = await freePort();
    const parent = spawn(process.execPath, ["-e", PARENT, DEV_STATIC], { stdio: ["ignore", "pipe", "inherit"], env: { ...process.env, PORT: String(port) } });
    let pid = 0;
    try {
      pid = Number(await new Promise<string>((ok) => parent.stdout.once("data", (d) => ok(String(d).trim()))));
      expect(pid).toBeGreaterThan(0);
      // Wait until it answers, so the exit is the watch's and not a crash before listen. An answer also proves
      // `const PARENT = process.ppid` ran: the server answers from the event loop, after the module body's run.
      // A flat 500 ms did not at load 29-31 on the tower: dev-static then recorded `systemd --user`, the
      // subreaper it had been reparented to, as its parent and never exited (#930).
      let deadline = Date.now() + TEST_BUDGET_MS;
      while (!(await answers(port)) && Date.now() < deadline) await new Promise((ok) => setTimeout(ok, 100));
      expect(await answers(port)).toBe(true);
      // Still its answer and not another process's: one that took the port first would have crashed it.
      expect(alive(pid)).toBe(true);
      parent.kill("SIGKILL");
      // dev-static polls its ppid once a second, so a flat 5 s missed at load 36 to 59 on 12 cores (#834).
      deadline = Date.now() + TEST_BUDGET_MS;
      while (alive(pid) && Date.now() < deadline) await new Promise((ok) => setTimeout(ok, 100));
      expect(alive(pid)).toBe(false);
    } finally {
      parent.kill("SIGKILL");
      if (pid > 0 && alive(pid)) process.kill(pid, "SIGKILL");
    }
  }, BUDGET_MS);
});
