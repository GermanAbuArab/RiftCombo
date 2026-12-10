/**
 * What test/rule-refs.test.ts and the per-batch files beside this one read (#807): the catalogue and
 * the #645 ledger through their loaders, the re-read rows, and the check of a moved entry against its
 * ledger row. A re-read batch adds its own `test/rereads/<issue>.test.ts` and edits no shared file.
 */
import { readFileSync } from "node:fs";
import { loadCatalogue } from "../../src/load.js";
// @ts-expect-error plain .mjs shared with scripts/remap-rules.mjs, which cannot import TypeScript.
import { REREAD, bornOnNew, citations, hash, legs, paragraphs, readLedger } from "../../scripts/rules-editions.mjs";
// @ts-expect-error plain .mjs, the remap's own reading of each entry (scripts/remap-rules.mjs).
import { remapRows } from "../../scripts/lib/remap.mjs";

export const root = new URL("../..", import.meta.url);
export const OLD = "2026-07-16";
export const NEW = "2026-10-09";

export type Entry = { id: string; rulesVersion?: string; walkedVersion?: string };
export const combos = loadCatalogue() as unknown as { combos: Entry[] };

/**
 * The #645 ledger. Per entry moved to 2026-10-09: the 07-16 numbers the move rewrote (`moved`) and,
 * per number the entry cites after it, [book, occurrences, hash of the 07-16 text it meant], and per
 * paragraph new in 10-09 it is declared to cite (`added`, CITE_NEW, #804), [book, hash of its 10-09 text].
 */
type LedgerRow = { moved: string[]; refs: Record<string, [string, number, string]>; added?: Record<string, [string, string]> };
/** `synergies`: the same rows for the data/synergies.json rules the remap moved, by rule id (#847). */
export type Ledger = { from: string; to: string; entries: Record<string, LedgerRow>; synergies: Record<string, LedgerRow> };
export const ledger = readLedger() as Ledger;

/**
 * Reworded paragraphs a re-read found to mean the same: per book and 07-16 number, the 10-09 number and
 * the hashes of both texts, or, for a paragraph Riot split, per 10-09 half its hash and the entries it holds (`into`).
 */
export type Half = { as: string; ids: string[] };
export type Row = { to?: string; from: string; as?: string; by: string; into?: Record<string, Half> };
export type Rereads = Record<string, Record<string, Row>>;
export type Leg = { id: string; to: string; from: string; as: string; by: string; ids?: string[] };
export const REREADS = REREAD as Rereads;
export const legsOf = legs as (rows: Record<string, Row>) => Leg[];
/** Whether a re-read reads the 07-16 text hashed `meant` as the 10-09 text hashed `now` at `num`, for the entry `who`. */
const heldAs = (rereads: Rereads, book: string, num: string, meant: string, now: string, who: string) =>
  legsOf(rereads[book] ?? {}).some((r) => r.to === num && r.from === meant && r.as === now && (!r.ids || r.ids.includes(who)));

/** Everything wrong with one moved entry against its ledger row; [] when it holds. */
export function ledgerFaults(entry: Entry, row: Ledger["entries"][string], rereads: Rereads = REREADS): string[] {
  const faults: string[] = [];
  const moved = new Set(row.moved);
  const seen = new Map<string, number>();
  for (const c of citations(entry) as { kind: string; tok: string; path: string }[]) {
    if (c.kind === "wild") continue;
    const r = row.refs[c.tok];
    if (r) seen.set(c.tok, (seen.get(c.tok) ?? 0) + 1);
    else if (moved.has(c.tok)) faults.push(`${c.tok} at ${c.path} is a 07-16 number the move rewrote`);
    // A paragraph new in 10-09, declared in CITE_NEW (#804); its text and its absence from 07-16 are checked below.
    else if (row.added?.[c.tok]) continue;
    // A dotted number with no row was never checked against the text it meant: the /h that #645 left
    // in 435.1.g/h, a shorthand member its reader did not see, names a new 10-09 paragraph (#698).
    else if (c.kind === "ref") faults.push(`${c.tok} at ${c.path} has no ledger row`);
  }
  for (const [num, [book, count, h]] of Object.entries(row.refs)) {
    const text = (paragraphs(NEW, book) as Map<string, string>).get(num);
    if (text === undefined) faults.push(`${num} is not a ${NEW} ${book} paragraph`);
    else if (hash(text) !== h && !heldAs(rereads, book, num, h, hash(text), entry.id)) faults.push(`${num} in the ${NEW} ${book} rules is not the paragraph the entry meant`);
    if ((seen.get(num) ?? 0) < count) faults.push(`${num} cited ${seen.get(num) ?? 0} times, the ledger counts ${count}`);
  }
  for (const [num, [book, h]] of Object.entries(row.added ?? {})) {
    const text = (paragraphs(NEW, book) as Map<string, string>).get(num);
    if (text === undefined) faults.push(`${num} is not a ${NEW} ${book} paragraph`);
    else if (hash(text) !== h) faults.push(`${num} in the ${NEW} ${book} rules is not the text declared new`);
    if ((paragraphs(OLD, book) as Map<string, string>).has(num)) faults.push(`${num} is a ${OLD} ${book} paragraph, not one new in ${NEW}`);
  }
  return faults;
}

/** Every entry on 2026-10-09, and those of them the remap moved there (not re-walked, not written on 10-09). */
export const onNew = combos.combos.filter((e) => e.rulesVersion === NEW);
const born = bornOnNew(combos, ledger.entries) as Set<string>;
export const remapped = onNew.filter((e) => e.walkedVersion !== NEW && !born.has(e.id));

/** One book of one edition, number -> text. */
export const core = (v: string) => paragraphs(v, "core") as Map<string, string>;
export const tr = (v: string) => paragraphs(v, "tournament") as Map<string, string>;
/** Every string in an entry. */
export const strings = (n: unknown): string[] => (typeof n === "string" ? [n] : n && typeof n === "object" ? Object.values(n).flatMap(strings) : []);
export const read = (path: string) => readFileSync(new URL(path, root), "utf8");
export const byId = (id: string) => combos.combos.find((x) => x.id === id)!;

type RemapRow = { id: string; pins: string[]; cites: Set<string> };
let rows: RemapRow[] | undefined;
const remap = (): RemapRow[] => (rows ??= remapRows());
/**
 * The reasons the remap keeps an entry on 2026-07-16, as the remap record's "Pinned entries" list
 * printed them; undefined for an entry it would move or does not read (one already on 10-09). Computed
 * from the data on first use (#807): the record is a report now, rebuilt by every run and committed by none.
 */
export const pinsOf = (id: string): string[] | undefined => {
  const r = remap().find((x) => x.id === id);
  return r?.pins.length ? r.pins : undefined;
};
/** The entries still on 2026-07-16 that cite `cite` ("<book> <07-16 number>"), as scripts/citers.mjs lists them. */
export const citersOn07 = (cite: string): string[] => remap().filter((r) => r.cites.has(cite)).map((r) => r.id);
