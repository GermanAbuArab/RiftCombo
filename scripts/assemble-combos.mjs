#!/usr/bin/env node
// The browser bundle's copy of the combo catalogue (#807). web/main.ts imports one JSON file and
// esbuild inlines it, but the catalogue is authored one file per entry in data/combos/; this writes
// what loadCombos() returns to build/generated/combos.json, the one file that import names. It is
// gitignored and rebuilt by every reader of it: scripts/build-web.mjs (so `npm run build:web` and
// `npm run dev` on Vercel and here), `npm run typecheck` (pretypecheck) and vitest (globalSetup).
//
//   node scripts/assemble-combos.mjs
import { mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { ROOT, loadCombos, serialize, writeIfChanged } from "./lib/combos.mjs";

export const GENERATED = "build/generated/combos.json";

/** Write the assembled catalogue under `root`; unchanged text is not rewritten, so a watcher stays quiet. */
export function assembleCombos(root = ROOT) {
  const out = join(root, GENERATED);
  mkdirSync(dirname(out), { recursive: true });
  writeIfChanged(out, serialize(loadCombos(root)));
  return out;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) assembleCombos();
