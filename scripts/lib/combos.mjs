// The combo catalogue, one file per entry (#807): data/combos/<id>.json, plus data/combos/_notes.json
// for the catalogue's top-level notes. Every .mjs reader loads it here; src/load.ts does the same for
// TypeScript, and test/combos-loader.test.ts pins that the two return the same thing.
//
// One file per entry lets two implementers edit different entries without sharing a file: a re-read
// batch's diff names only the entries it moved. The order is by id; the single file this replaced was
// in authoring order, and a reader that wants another order sorts by a stated key.
import fs from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

export const ROOT = fileURLToPath(new URL("../../", import.meta.url));
export const COMBOS_DIR = "data/combos";

/** A unit of data as written to its file: two-space JSON and a final newline, as data/combos.json was. */
export const serialize = (value, indent = 2) => JSON.stringify(value, null, indent) + "\n";

/** Entries sorted by id (code-unit order, as `sort` in the C locale and jq's `sort` order them). */
export const byId = (a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0);

/** `{ notes, combos }`, the shape data/combos.json had, with `combos` sorted by id. */
export function loadCombos(root = ROOT) {
  const dir = join(root, COMBOS_DIR);
  const read = (f) => JSON.parse(fs.readFileSync(join(dir, f), "utf8"));
  const combos = fs.readdirSync(dir).filter((f) => f.endsWith(".json") && !f.startsWith("_")).map((f) => {
    const e = read(f);
    if (f !== `${e.id}.json`) throw new Error(`${COMBOS_DIR}/${f} holds the entry ${e.id}`);
    return e;
  });
  return { notes: read("_notes.json"), combos: combos.sort(byId) };
}

/** The path of an entry's file, relative to the repo root. */
export const comboPath = (id) => `${COMBOS_DIR}/${id}.json`;

/** Write `text` to `path` only when it differs from what is there; true when it wrote. */
export function writeIfChanged(path, text) {
  if (fs.existsSync(path) && fs.readFileSync(path, "utf8") === text) return false;
  fs.writeFileSync(path, text);
  return true;
}
