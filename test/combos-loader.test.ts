import { readdirSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { loadCatalogue } from "../src/load.js";
// @ts-expect-error plain .mjs shared with the scripts, which cannot import TypeScript.
import { COMBOS_DIR, loadCombos, serialize } from "../scripts/lib/combos.mjs";
// @ts-expect-error plain .mjs shared with scripts/remap-rules.mjs, which cannot import TypeScript.
import { BOOKS, EDITIONS, REREAD } from "../scripts/rules-editions.mjs";

const root = new URL("../", import.meta.url);
const files = (dir: string) => readdirSync(new URL(`${dir}/`, root)).filter((f) => f.endsWith(".json"));
const text = (path: string) => readFileSync(new URL(path, root), "utf8");

// The catalogue, the #645 ledger and the re-read rows: one file per entry or row since #807.
describe("the data files split one per entry or row (#807)", () => {
  it("loads the same catalogue in TypeScript as in the scripts, sorted by id", () => {
    const ts = loadCatalogue();
    expect(ts).toEqual(loadCombos());
    const ids = ts.combos.map((e) => e.id);
    expect(ids).toEqual([...ids].sort());
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("keeps every catalogue file in the form the remap writes, so a rewrite of an unchanged entry is a no-op", () => {
    for (const f of files(COMBOS_DIR)) {
      const t = text(`${COMBOS_DIR}/${f}`);
      expect(t, f).toBe(serialize(JSON.parse(t)));
    }
  });

  it("keeps every ledger file in the one-space form the remap writes", () => {
    const [, NEW] = Object.keys(EDITIONS);
    const dir = `data/rules-remap-${NEW}`;
    for (const f of files(dir)) {
      const t = text(`${dir}/${f}`);
      expect(t, f).toBe(serialize(JSON.parse(t), 1));
    }
  });

  it("names its issue and reasoning in every re-read file, and gives a no-row note no row", () => {
    for (const book of BOOKS as string[]) {
      for (const f of files(`data/rereads/${book}`)) {
        const row = JSON.parse(text(`data/rereads/${book}/${f}`)) as { by?: unknown; why?: unknown; to?: unknown; into?: unknown };
        const key = f.slice(0, -".json".length);
        expect([typeof row.by, typeof row.why], `${book}/${f}`).toEqual(["string", "string"]);
        expect(key in REREAD[book], `${book}/${f}`).toBe(Boolean(row.to || row.into));
        if (key in REREAD[book]) expect("why" in REREAD[book][key], `${book}/${f}`).toBe(false);
      }
    }
  });
});
