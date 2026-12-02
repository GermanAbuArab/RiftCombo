import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
// @ts-expect-error plain .mjs shared with scripts/remap-rules.mjs, which cannot import TypeScript.
import { BOOKS, CITE_NEW, EDITIONS, HELD_ON_OLD, REREAD, bornOnNew, catalogueText, citations, hash, legs, paragraphs } from "../scripts/rules-editions.mjs";

/**
 * Every rule paragraph this catalogue cites has to exist in a rules document we ship.
 *
 * Written 2026-09-09 after the #137 citation audit swept all of them by hand and found one defect
 * (`485.4a` for `485.4.a`, a missing dot, in two entries) plus a misattribution inside a note written
 * that same morning to correct a misattribution. Nothing in `test/` checked a rule reference before,
 * so both survived review; the sweep is cheap enough to run on every commit instead.
 *
 * Three things make this test correct rather than merely green, and each one is a trap that has
 * already cost this project time:
 *
 * 1. BOTH rules documents. `703.3.a.3` is a Tournament Rules paragraph, labelled as such at both use
 *    sites. A Core-Rules-only probe reports every Tournament Rules citation as missing.
 * 2. The anchor is `^\s*`, never `^`. The Core Rules carry 120 form-feed page breaks and 89 headings
 *    sit immediately after one, where a bare `^` cannot see them — JavaScript's `^` matches after a
 *    newline, not after a `\f`. Measured: 57 of those 89 are invisible to the bare anchor and 25 of
 *    the 57 are cited by `data/combos.json`, among them `143.4.a`, `170.11.a`, `190.6.b`, `377.2.b`
 *    and `416.3`. With the wrong anchor this test would fail 25 correct citations and someone would
 *    "fix" the data. `\s` matches `\f`, which is what makes the safe form safe.
 * 3. The tokenizer, not an exclusion list, is where a non-reference gets dropped. `probe-500-899.md`
 *    in a source title used to tokenize as the reference `899.md`. The fix is that a sub-part of a
 *    real paragraph number is a run of digits or a SINGLE letter — verified against all 2,381 distinct
 *    headings in the Core Rules, none of which has a multi-letter sub-part — so `.md` cannot match.
 *    An exclusion would have hidden the whole class; this drops exactly the artifact.
 *
 * Since #645 two editions are live and an entry's `rulesVersion` says which one its numbers name.
 * Existence is not enough for an entry moved to 2026-10-09: 260 Core numbers that changed paragraph
 * between the editions still exist in 10-09 holding other text, so a 07-16 number left behind would
 * resolve and cite the wrong rule. Those entries are checked against the committed ledger
 * (data/rules-remap-2026-10-09.json) by the TEXT each number meant; see the last describe block.
 */
const root = new URL("..", import.meta.url);
type Edition = { core: string; tournament: string };
const TEXTS: Record<string, Edition> = Object.fromEntries(
  Object.entries(EDITIONS as Record<string, Edition>).map(([v, f]) => [
    v,
    { core: readFileSync(new URL(f.core, root), "utf8"), tournament: readFileSync(new URL(f.tournament, root), "utf8") },
  ]),
);
const OLD = "2026-07-16";
const NEW = "2026-10-09";
const { core, tournament } = TEXTS[OLD]!;

/**
 * A paragraph number: three digits, then sub-parts that are a run of digits with an optional single
 * trailing letter, or a single letter.
 *
 * The optional trailing letter is deliberate and load-bearing: `485.4a` (a real defect this audit
 * found, a missing dot in `485.4.a`) must TOKENIZE so that it can then fail to resolve. A first
 * version required sub-parts to be digits-or-one-letter and silently stopped seeing `485.4a`
 * altogether, so the test went green on the exact defect it was written for. Verified by injecting
 * both `485.4a` and `999.9.z` into a copy of the catalogue: the test must name both.
 *
 * `.md` still cannot match — two letters — which is what keeps `probe-500-899.md` out.
 */
const REF = /\b\d{3}\.(?:\d+[a-z]?|[a-z])(?:\.(?:\d+[a-z]?|[a-z]))*\b/g;

const anchored = (ref: string) => new RegExp("^\\s*" + ref.replace(/\./g, "\\.") + "(\\.|\\s)", "m");
/**
 * Every reference `anchored` matches in one rules text, collected in ONE pass over it. One `anchored`
 * scan per distinct reference was ~1 MB each, ~900 of them: about 1 s alone and a 5 s timeout under
 * tower load (#802). Same anchor, `^\s*`; a line's leading run of digits, letters and dots matches at
 * every dot inside it (`485.4.a` makes `485` and `485.4` match, as `anchored` does) and whole when
 * whitespace follows it. For a reference written in those characters, which is every token of REF,
 * `heads(text).has(ref)` is `anchored(ref).test(text)`.
 *
 * Not `paragraphs()` from scripts/rules-editions.mjs: it keys whole paragraph ids only. The 10-09
 * Tournament Rules print `702.13.d.2.a.` with no `702.13.d.2` heading, which `anchored` resolves and
 * `paragraphs()` does not (measured 2026-12-02, the one id-shaped key the two sets disagree on).
 */
const heads = (text: string): Set<string> => {
  const found = new Set<string>();
  for (const [, run, space] of text.matchAll(/^\s*([0-9a-z.]+)(\s?)/gm)) {
    for (let i = run!.indexOf("."); i >= 0; i = run!.indexOf(".", i + 1)) found.add(run!.slice(0, i));
    if (space) found.add(run!);
  }
  return found;
};
const index = new Map<string, Set<string>>();
const resolves = (ref: string, edition = OLD): boolean => {
  let found = index.get(edition);
  if (!found) {
    const t = TEXTS[edition];
    if (!t) throw new Error(`no rules text for edition ${edition}`);
    index.set(edition, (found = new Set([...heads(t.core), ...heads(t.tournament)])));
  }
  return found.has(ref);
};

/**
 * Deliberate non-references, each with the reason it is here. Kept as small as possible: an exclusion
 * that hides a real class is worse than a noisy test.
 */
// `NNN.x` is this project's idiomatic way of naming a whole block ("what a battlefield token is for
// 190.x"). CLAUDE.md writes it the same way. It is prose, not a citation, and cannot resolve.
const BLOCK_WILDCARD = /^\d{3}(\.[0-9a-z]+)*\.x$/;

// One entry quotes a Reddit commenter VERBATIM who cited `444.1.a.2` and "Rule 432" from an older
// numbering (in these rules 444 is Pay and has no .1.a.2; 432 is Doubling). The quote must stay
// verbatim and the entry carries a notable saying so. Scoped to the ENTRY, deliberately not to the
// rule number: if anyone writes 444.1.a.2 anywhere else, this test must still fire.
const OLD_NUMBERING_ENTRY = "jhin-fiora-facebreaker-recall";

type Hit = { ref: string; id: string; path: string; edition: string };
type Entry = { id: string; rulesVersion?: string; walkedVersion?: string };

function collect(file: string, entries: Entry[], fileEdition?: string): Hit[] {
  const hits: Hit[] = [];
  const walk = (node: unknown, id: string, path: string, edition: string) => {
    if (typeof node === "string") {
      for (const ref of node.match(REF) ?? []) hits.push({ ref, id, path, edition });
    } else if (Array.isArray(node)) node.forEach((v, i) => walk(v, id, `${path}[${i}]`, edition));
    else if (node && typeof node === "object")
      for (const [k, v] of Object.entries(node)) walk(v, id, `${path}.${k}`, edition);
  };
  for (const e of entries) walk(e, e.id, file, (fileEdition ?? e.rulesVersion) as string);
  return hits;
}

const combos = JSON.parse(readFileSync(new URL("data/combos.json", root), "utf8")) as { combos: Entry[] };
const synergies = JSON.parse(readFileSync(new URL("data/synergies.json", root), "utf8")) as {
  rulesVersion: string;
  synergies: Entry[];
};

const hits = [
  ...collect("combos.json", combos.combos),
  ...collect("synergies.json", synergies.synergies, synergies.rulesVersion),
];

describe("every rule paragraph the catalogue cites exists in a rules document we ship", () => {
  it("resolves every reference, and checks enough of them to be meaningful", () => {
    const distinct = [...new Set(hits.map((h) => h.ref))];
    // A floor, not a pin: the catalogue grows. This exists because a tokenizer that silently matches
    // nothing would otherwise pass green, which is how a check dies without anyone noticing.
    expect(distinct.length).toBeGreaterThan(800);

    const unresolved = hits.filter(
      (h) => !BLOCK_WILDCARD.test(h.ref) && h.id !== OLD_NUMBERING_ENTRY && !resolves(h.ref, h.edition),
    );
    // Name the offenders in the failure message: "3 unresolved" sends the next reader hunting.
    expect(
      unresolved.map((h) => `${h.ref} in ${h.id} at ${h.path}`),
      "rule references that resolve in neither rules document of the entry's edition",
    ).toEqual([]);
  });

  it("names a shipped edition on every entry", () => {
    expect(combos.combos.filter((e) => !(e.rulesVersion! in TEXTS)).map((e) => e.id)).toEqual([]);
    expect(synergies.rulesVersion).toBe(OLD);
  });

  it("uses an anchor that can see the headings after a form-feed page break", () => {
    // The regression guard for the anchor itself. These are real headings that a bare `^` cannot
    // reach, and all five are cited by the catalogue, so getting this wrong breaks live citations.
    for (const ref of ["143.4.a", "170.11.a", "190.6.b", "377.2.b", "416.3"]) {
      expect(new RegExp("^" + ref.replace(/\./g, "\\.") + "(\\.|\\s)", "m").test(core)).toBe(false);
      expect(resolves(ref)).toBe(true);
    }
    // 718 sits after a form feed too, and this project leans on it constantly (an attached
    // Equipment's printed Rules Text is Inactive).
    expect(resolves("718")).toBe(true);
  });

  it("reads the Tournament Rules as well as the Core Rules", () => {
    // 703.3.a.3 is the 3-copy deck rule and lives only in the Tournament Rules.
    expect(anchored("703.3.a.3").test(core)).toBe(false);
    expect(resolves("703.3.a.3")).toBe(true);
  });

  it("does not tokenize a filename tail as a paragraph number", () => {
    // `probe-500-899.md` must not read as the reference `899.md`.
    expect("docs/phase0/walks/probe-500-899.md".match(REF)).toBe(null);
    expect("cites 465.2.c.4 and 103.1.b".match(REF)).toEqual(["465.2.c.4", "103.1.b"]);
    // ...while a malformed reference still tokenizes, so that it can fail to resolve rather than
    // vanishing. `485.4a` is the missing dot the #137 audit found in two entries.
    expect("opened 485.4a and read it".match(REF)).toEqual(["485.4a"]);
    expect(resolves("485.4a")).toBe(false);
    expect(resolves("485.4.a")).toBe(true);
  });
});

/**
 * The #645 ledger. Per entry moved to 2026-10-09: the 07-16 numbers the move rewrote (`moved`) and,
 * per number the entry cites after it, [book, occurrences, hash of the 07-16 text it meant], and per
 * paragraph new in 10-09 it is declared to cite (`added`, CITE_NEW, #804), [book, hash of its 10-09 text].
 */
type Ledger = { from: string; to: string; entries: Record<string, { moved: string[]; refs: Record<string, [string, number, string]>; added?: Record<string, [string, string]> }> };
const ledger = JSON.parse(readFileSync(new URL("data/rules-remap-2026-10-09.json", root), "utf8")) as Ledger;

/**
 * Reworded paragraphs a re-read found to mean the same: per book and 07-16 number, the 10-09 number and
 * the hashes of both texts, or, for a paragraph Riot split, per 10-09 half its hash and the entries it holds (`into`).
 */
type Half = { as: string; ids: string[] };
type Row = { to?: string; from: string; as?: string; by: string; into?: Record<string, Half> };
type Rereads = Record<string, Record<string, Row>>;
type Leg = { id: string; to: string; from: string; as: string; by: string; ids?: string[] };
const REREADS = REREAD as Rereads;
const legsOf = legs as (rows: Record<string, Row>) => Leg[];
/** Whether a re-read reads the 07-16 text hashed `meant` as the 10-09 text hashed `now` at `num`, for the entry `who`. */
const heldAs = (rereads: Rereads, book: string, num: string, meant: string, now: string, who: string) =>
  legsOf(rereads[book] ?? {}).some((r) => r.to === num && r.from === meant && r.as === now && (!r.ids || r.ids.includes(who)));

/** Everything wrong with one moved entry against its ledger row; [] when it holds. */
function ledgerFaults(entry: Entry, row: Ledger["entries"][string], rereads: Rereads = REREADS): string[] {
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

describe("entries moved to the 2026-10-09 rules cite the paragraphs they meant (#645 ledger)", () => {
  const byId = new Map(combos.combos.map((e) => [e.id, e]));
  // An entry walked again by hand on 10-09 (#708) took its numbers from the walk, not from the remap,
  // and one written on 10-09 from the start (#733) was never on 07-16 for the remap to move.
  const born = bornOnNew(combos, ledger.entries);
  const onNew = combos.combos.filter((e) => e.rulesVersion === NEW && e.walkedVersion !== NEW && !born.has(e.id)).map((e) => e.id);

  it("leaves out only the entries written on 10-09 from the start, each a candidate no walk has read yet", () => {
    const walkedOrVerified = combos.combos.filter((e) => born.has(e.id) && ((e as { status?: string }).status !== "candidate" || e.walkedVersion));
    expect(walkedOrVerified.map((e) => e.id)).toEqual([]);
  });

  it("covers exactly the entries moved to 2026-10-09 by the remap", () => {
    expect([ledger.from, ledger.to]).toEqual([OLD, NEW]);
    expect(onNew.length).toBeGreaterThan(100);
    expect(Object.keys(ledger.entries).sort()).toEqual([...onNew].sort());
    for (const b of BOOKS) expect((paragraphs(NEW, b) as Map<string, string>).size).toBeGreaterThan(900);
  });

  it("finds every ledger number in the 10-09 book holding the text it meant, as often as the ledger counts", () => {
    const faults = onNew.flatMap((id) => ledgerFaults(byId.get(id)!, ledger.entries[id]!).map((f) => `${id}: ${f}`));
    expect(faults).toEqual([]);
  });

  it("goes red when a moved number is put back, whether or not 10-09 reused it", () => {
    // Two injections, each into a copy of a real moved entry: one 07-16 number that 10-09 gave to
    // another paragraph (resolves, so only the ledger can catch it), one that 10-09 no longer has.
    const oldIds = new Set([...BOOKS].flatMap((b) => [...(paragraphs(OLD, b) as Map<string, string>).keys()]));
    const newIds = new Set([...BOOKS].flatMap((b) => [...(paragraphs(NEW, b) as Map<string, string>).keys()]));
    const kinds = { reused: (n: string) => newIds.has(n), gone: (n: string) => !newIds.has(n) };
    for (const [kind, test] of Object.entries(kinds)) {
      const hit = onNew
        .flatMap((id) => ledger.entries[id]!.moved.filter((n) => n.includes(".") && oldIds.has(n) && test(n)).map((n) => ({ id, n })))
        .find(({ id, n }) => {
          // The number it became, so the revert can be written into the entry.
          const to = Object.keys(ledger.entries[id]!.refs).find((k) => k !== n && JSON.stringify(byId.get(id)).includes(k));
          return to !== undefined;
        });
      expect(hit, `a moved entry with a ${kind} old number`).toBeDefined();
      const { id, n } = hit!;
      const row = ledger.entries[id]!;
      const entry = byId.get(id)!;
      expect(ledgerFaults(entry, row)).toEqual([]);
      // Revert one occurrence of each number the old one could have become.
      const json = JSON.stringify(entry);
      const reverted = Object.keys(row.refs).some((to) => {
        const at = json.search(new RegExp(`(?<![0-9.])${to.replace(/\./g, "\\.")}(?![0-9a-z]|\\.[0-9a-z])`));
        if (at < 0) return false;
        const bad = JSON.parse(json.slice(0, at) + n + json.slice(at + to.length)) as Entry;
        // The rewrite check itself, not the occurrence floor the revert also lowers.
        return ledgerFaults(bad, row).some((f) => f.startsWith(`${n} at `) && f.endsWith("the move rewrote"));
      });
      expect(reverted, `${kind}: putting ${n} back into ${id} is caught`).toBe(true);
      if (kind === "reused") expect(resolves(n, NEW)).toBe(true);
      else expect(resolves(n, NEW)).toBe(false);
    }
  });
});

/** Paragraphs new in 10-09 a moved entry may cite, per book and number: the hash of the 10-09 text, the issue, the entries (#804). */
type CiteNew = Record<string, Record<string, { as: string; by: string; ids: string[] }>>;
const CITES_NEW = CITE_NEW as CiteNew;

describe("a moved entry cites a paragraph new in 2026-10-09 only where it is declared (CITE_NEW, #804)", () => {
  const byId = new Map(combos.combos.map((e) => [e.id, e]));
  const decl = CITES_NEW.core!["381.1"]!;
  const id = decl.ids[0]!;
  const entry = byId.get(id)!;
  const row = ledger.entries[id]!;
  const cites = (e: Entry, n: string) => (citations(e) as { tok: string }[]).some((c) => c.tok === n);
  /** The entry with one more note that cites `n`. */
  const citing = (n: string) => ({ ...entry, notes: `${(entry as { notes?: string }).notes ?? ""} See ${n}.` }) as Entry;

  it("writes every declaration into the ledger rows it names and no other, each entry citing it", () => {
    const want: Record<string, Record<string, [string, string]>> = {};
    for (const b of BOOKS) for (const [n, d] of Object.entries(CITES_NEW[b] ?? {})) for (const who of d.ids) (want[who] ??= {})[n] = [b, d.as];
    const got = Object.fromEntries(Object.entries(ledger.entries).filter(([, r]) => r.added).map(([who, r]) => [who, r.added!]));
    expect(got).toEqual(want);
    expect(Object.keys(want).filter((who) => !Object.keys(want[who]!).every((n) => cites(byId.get(who)!, n)))).toEqual([]);
  });

  it("passes a declared new paragraph: 381.1 in the seven entries that conclude your-turn from 381", () => {
    expect(decl.ids).toHaveLength(7);
    expect(row.added?.["381.1"]).toEqual(["core", decl.as]);
    expect(cites(entry, "381.1")).toBe(true);
    expect(ledgerFaults(entry, row)).toEqual([]);
  });

  it("goes red when the declared hash is not the 10-09 text", () => {
    expect(ledgerFaults(entry, { ...row, added: { "381.1": ["core", "0".repeat(16)] } })).toContain(`381.1 in the ${NEW} core rules is not the text declared new`);
  });

  it("goes red when the number declared new has a paragraph in 07-16", () => {
    const old = paragraphs(OLD, "core") as Map<string, string>;
    const now = paragraphs(NEW, "core") as Map<string, string>;
    const n = [...now.keys()].find((k) => k.includes(".") && old.has(k) && !row.refs[k] && !row.moved.includes(k) && !JSON.stringify(entry).includes(k))!;
    expect(n).toBeDefined();
    const faults = ledgerFaults(citing(n), { ...row, added: { ...row.added, [n]: ["core", hash(now.get(n)!)] } });
    expect(faults).toContain(`${n} is a ${OLD} core paragraph, not one new in ${NEW}`);
  });

  it("keeps an undeclared new paragraph red (#698): no ledger row", () => {
    const { "381.1": _, ...rest } = row.added ?? {};
    expect(ledgerFaults(entry, { ...row, added: rest }).some((f) => f.startsWith("381.1 at ") && f.endsWith("has no ledger row"))).toBe(true);
    const old = paragraphs(OLD, "core") as Map<string, string>;
    const fresh = [...(paragraphs(NEW, "core") as Map<string, string>).keys()].find((k) => k.includes(".") && !old.has(k) && !row.added?.[k])!;
    expect(ledgerFaults(citing(fresh), row).some((f) => f.startsWith(`${fresh} at `) && f.endsWith("has no ledger row"))).toBe(true);
  });
});

describe("reworded paragraphs re-read and held let their citations move (REREAD)", () => {
  const onNew = combos.combos.filter((e) => e.rulesVersion === NEW);
  const born = bornOnNew(combos, ledger.entries);
  const remapped = onNew.filter((e) => e.walkedVersion !== NEW && !born.has(e.id));

  it("names the two shipped texts each verdict was read on, and an issue that holds it", () => {
    const rows = [...BOOKS].flatMap((b: string) => legsOf(REREADS[b] ?? {}).map((r) => ({ b, ...r })));
    expect(rows.length).toBeGreaterThan(0);
    for (const r of rows) {
      const was = (paragraphs(OLD, r.b) as Map<string, string>).get(r.id);
      const now = (paragraphs(NEW, r.b) as Map<string, string>).get(r.to);
      expect([was && hash(was), now && hash(now)], `${r.b} ${r.id} (${r.by})`).toEqual([r.from, r.as]);
      expect(r.from, `${r.b} ${r.id} kept its text and needs no re-read`).not.toBe(r.as);
      expect(r.by).toMatch(/^#\d+$/);
    }
  });

  it("is what clears an entry that cites one, and only for the texts it was read on", () => {
    // By id, not by order: an integer-like key ("348", #659) comes first in an object's entries.
    const id = "164.2.a";
    const r = REREADS.core![id]! as Leg;
    const citer = remapped.find((e) => ledger.entries[e.id]!.refs[r.to]?.[2] === r.from);
    expect(citer, `a moved entry citing core ${id}`).toBeDefined();
    const row = ledger.entries[citer!.id]!;
    expect(ledgerFaults(citer!, row)).toEqual([]);
    const meant = `${r.to} in the ${NEW} core rules is not the paragraph the entry meant`;
    expect(ledgerFaults(citer!, row, { core: {}, tournament: {} })).toContain(meant);
    expect(ledgerFaults(citer!, row, { core: { [id]: { ...r, as: "0".repeat(16) } }, tournament: {} })).toContain(meant);
  });

  it("moves a deleted paragraph's citation to the 10-09 paragraph that now says what it said (#653)", () => {
    // 07-16 429.3.a was deleted; 10-09 430.2 holds its rule. 07-16 430.2 is a Channel rule and 10-09
    // 429.3.a a Kill rule, so only the row says which text a moved entry's 430.2 stands for. 429.2's
    // row reads into 430.2 too, from another text, and does not clear a citation of 429.3.a.
    const r = REREADS.core!["429.3.a"]! as Leg;
    expect(r.to).toBe("430.2");
    const citer = remapped.find((e) => ledger.entries[e.id]!.refs[r.to]?.[2] === r.from);
    expect(citer, "a moved entry citing core 429.3.a").toBeDefined();
    const row = ledger.entries[citer!.id]!;
    expect(row.moved).toContain("429.3.a");
    expect(ledgerFaults(citer!, row)).toEqual([]);
    const { "429.3.a": _, ...rest } = REREADS.core!;
    expect(ledgerFaults(citer!, row, { core: rest, tournament: {} })).toContain(`430.2 in the ${NEW} core rules is not the paragraph the entry meant`);
  });

  it("is in the remap record row for row, a re-read that moved nothing too (#654)", () => {
    const record = readFileSync(new URL("docs/rules-diff/remap-2026-10-09.md", root), "utf8");
    const table = record.split("\n## Reworded or deleted paragraphs re-read and held\n")[1]!.split("\n## ")[0]!;
    const listed = [...table.matchAll(/^\| (\w+) (\S+) \| (\S+) \| (#\d+) \|$/gm)].map((m) => m.slice(1).join(" "));
    const rows = [...BOOKS].flatMap((b: string) => legsOf(REREADS[b] ?? {}).map((r) => `${b} ${r.id} ${r.to} ${r.by}`));
    expect(listed.sort()).toEqual(rows.sort());
  });

  it("leaves no re-read paragraph's 07-16 words in an entry on 10-09, which prints none of them (#655)", () => {
    // 07-16 464.2.d "3. The Attacker gains Focus." went: 466.2.c.1.a, 07-16 464.2.c.1.a word for word,
    // gives the Attacker Focus. The one entry it moved quoted the task, and now quotes 466.2.c.1.a.
    const r = REREADS.core!["464.2.d"]! as Leg;
    expect([r.to, hash((paragraphs(OLD, "core") as Map<string, string>).get("464.2.c.1.a")!)]).toEqual(["466.2.c.1.a", r.as]);
    const citer = onNew.find((e) => e.id === "en-garde-hand-hammer-alone-versus-pair")!;
    expect(ledger.entries[citer.id]!.refs[r.to]?.[2]).toBe(r.from);
    expect(JSON.stringify(citer)).toContain(String.raw`466.2.c.1.a: \"If a showdown opens as part of combat, this player gains Focus as the showdown begins.\"`);
    const strings = (n: unknown): string[] => (typeof n === "string" ? [n] : n && typeof n === "object" ? Object.values(n).flatMap(strings) : []);
    const loose = (t: string, flags = "") =>
      new RegExp(t.replace(/\.$/, "").replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/[‐-―−-]/g, "[‐-―−-]").replace(/[’']/g, "[’']").replace(/ /g, "\\s+"), flags);
    for (const b of BOOKS)
      for (const id of Object.keys(REREADS[b] ?? {})) {
        const re = loose((paragraphs(OLD, b) as Map<string, string>).get(id)!);
        // 07-16 323.9 is 10-09 323.8 cut short before ", and that has no ongoing Combat.", so a quote of
        // the 10-09 words holds the 07-16 words: drop the 10-09 words of each `to` before looking (#714).
        const now = legsOf(REREADS[b]!).filter((r) => r.id === id).map((r) => loose((paragraphs(NEW, b) as Map<string, string>).get(r.to)!, "g"));
        expect(onNew.filter((e) => strings(e).some((s) => re.test(now.reduce((t, n) => t.replace(n, ""), s)))).map((e) => e.id), `${b} ${id} in its ${OLD} words`).toEqual([]);
      }
  });
  it("moves a deleted 07-16 323.4 citation to 383.2.c.3, which takes a death trigger before the zone change (#656)", () => {
    // 07-16 323.4, Cleanup step 3a, triggered Deathknell from units with lethal damage before 3b killed
    // them. 10-09 has no such step: a trigger on leaving the board is processed just before the zone
    // change (383.2.c.3, new in 10-09), Deathknell its first example.
    const r = REREADS.core!["323.4"]! as Leg;
    expect(r.to).toBe("383.2.c.3");
    expect((paragraphs(OLD, "core") as Map<string, string>).has("383.2.c.3")).toBe(false);
    const citer = onNew.find((e) => e.id === "ledros-bird-power-discount")!;
    const row = ledger.entries[citer.id]!;
    expect([row.moved.includes("323.4"), row.refs["383.2.c.3"]?.[2]]).toEqual([true, r.from]);
    expect(ledgerFaults(citer, row)).toEqual([]);
    const { "323.4": _, ...rest } = REREADS.core!;
    expect(ledgerFaults(citer, row, { core: rest, tournament: {} })).toContain(`383.2.c.3 in the ${NEW} core rules is not the paragraph the entry meant`);
  });

  it("moves a 07-16 323.7 citation to the 10-09 half its sentence became, per citer (#656)", () => {
    // 07-16 323.7, Cleanup step 5, recalled stray gear, runes and permanents and trashed hidden cards
    // in one paragraph. 10-09 323.6 keeps the recall and 323.6.a the hidden-card sentence word for word.
    const r = REREADS.core!["323.7"]!;
    const halves = legsOf({ "323.7": r });
    expect(halves.map((l) => l.to)).toEqual(["323.6", "323.6.a"]);
    const [recall, hidden] = halves as [Leg & Half, Leg & Half];
    expect(recall.ids.filter((id) => hidden.ids.includes(id))).toEqual([]);
    const citers = remapped.filter((e) => Object.values(ledger.entries[e.id]!.refs).some(([b, , h]) => b === "core" && h === r.from));
    for (const e of citers) {
      const nums = Object.entries(ledger.entries[e.id]!.refs).filter(([, [b, , h]]) => b === "core" && h === r.from).map(([n]) => n);
      expect(nums, e.id).toEqual([recall.ids.includes(e.id) ? "323.6" : hidden.ids.includes(e.id) ? "323.6.a" : "neither"]);
    }
    for (const half of halves) {
      const e = citers.find((x) => half.ids!.includes(x.id));
      expect(e, `a moved entry citing the ${half.to} half`).toBeDefined();
      const row = ledger.entries[e!.id]!;
      expect(ledgerFaults(e!, row)).toEqual([]);
      // Listed under neither half, the entry's citation names a text no re-read was made for.
      const into = Object.fromEntries(Object.entries(r.into!).map(([to, l]) => [to, { ...l, ids: l.ids.filter((id) => id !== e!.id) }]));
      expect(ledgerFaults(e!, row, { core: { ...REREADS.core!, "323.7": { ...r, into } }, tournament: {} })).toContain(`${half.to} in the ${NEW} core rules is not the paragraph the entry meant`);
    }
  });

  it("moves a 355.7 citation and puts a Riot quote of its 07-16 words in its 10-09 words (#658)", () => {
    // 10-09 355.7 names Players and Zones, which 355.9.a and 355.10 make Targets in both editions, and
    // says that what a card Picks is not Targeted; Show Off (832.1.c, new in 10-09) is the card that picks.
    const r = REREADS.core!["355.7"]! as Leg;
    const citer = onNew.find((e) => e.id === "jae-medarda-dragon-form-flow-double-draw")!;
    const row = ledger.entries[citer.id]!;
    expect(row.refs["355.7"]?.[2]).toBe(r.from);
    expect(JSON.stringify(citer)).toContain(`355.7: '${(paragraphs(NEW, "core") as Map<string, string>).get("355.7")}'`);
    expect(ledgerFaults(citer, row)).toEqual([]);
    const { "355.7": _, ...rest } = REREADS.core!;
    expect(ledgerFaults(citer, row, { core: rest, tournament: {} })).toContain(`355.7 in the ${NEW} core rules is not the paragraph the entry meant`);
  });

  it("keeps on 07-16 an entry that prints 355.7 in its 07-16 words next to the number (#658)", () => {
    const near = new RegExp(String.raw`355\.7(?![0-9a-z]|\.[0-9a-z])[^]{0,120}?(?:${REREAD.core["355.7"].was})`);
    const strings = (n: unknown): string[] => (typeof n === "string" ? [n] : n && typeof n === "object" ? Object.values(n).flatMap(strings) : []);
    for (const id of ["blade-dancer-caitlyn-choose-ready", "jae-medarda-repulse-counter-that-pays-for-itself"]) {
      const e = combos.combos.find((x) => x.id === id)!;
      expect([e.rulesVersion, id in ledger.entries, strings(e).some((s) => near.test(s))], id).toEqual([OLD, false, true]);
    }
  });

  it("keeps on 07-16 an entry that quotes an issue's 07-16 number, which the move would renumber (#658)", () => {
    // Issue #89 wrote 415.3.a; 10-09 prints that text as 416.3.a and gives 415.3.a to other words, so a
    // move would put 416.3.a in the issue's mouth.
    const core = (v: string) => paragraphs(v, "core") as Map<string, string>;
    expect(core(NEW).get("416.3.a")).toBe(core(OLD).get("415.3.a"));
    expect(core(NEW).get("415.3.a")).not.toBe(core(OLD).get("415.3.a"));
    const e = combos.combos.find((x) => x.id === "blade-dancer-irelia-defiant-dance")!;
    expect([e.rulesVersion, e.id in ledger.entries]).toEqual([OLD, false]);
    expect(JSON.stringify(e)).toContain("it says '415.3.a gives Blade Dancer one free readying per turn'");
  });

  it("moves a 355.10.d citation, whose two legend examples went to new 355.10.g with the same answers (#658)", () => {
    const r = REREADS.core!["355.10.d"]! as Leg;
    const now = (paragraphs(NEW, "core") as Map<string, string>).get("355.10.d");
    expect((paragraphs(OLD, "core") as Map<string, string>).get("355.10.d")!.replace(/ e\.g\., “Ready your legend” .*? legends\./, "")).toBe(now);
    const g = (paragraphs(NEW, "core") as Map<string, string>).get("355.10.g")!;
    expect([(paragraphs(OLD, "core") as Map<string, string>).has("355.10.g"), g]).toEqual([false, expect.stringContaining("“Ready your legend.” doesn’t target any legend.")]);
    expect(g).toContain("“Ready a friendly legend.” targets the friendly legend.");
    const citer = onNew.find((e) => e.id === "firestorm-walking-roost-deflect-is-a-tax")!;
    const row = ledger.entries[citer.id]!;
    expect(row.refs["355.10.d"]?.[2]).toBe(r.from);
    expect(ledgerFaults(citer, row)).toEqual([]);
    const { "355.10.d": _, ...rest } = REREADS.core!;
    expect(ledgerFaults(citer, row, { core: rest, tournament: {} })).toContain(`355.10.d in the ${NEW} core rules is not the paragraph the entry meant`);
  });

  it("moves a 465.2.c.3 citation to 467.2.c.3, whose example lost only its 'at least' (#657)", () => {
    // 465.2.c.4 (467.2.c.4, word for word) caps a unit at lethal while other units remain, so the 07-16
    // example's "at least 3 damage to one" already meant 3.
    const core = (v: string) => paragraphs(v, "core") as Map<string, string>;
    expect(core(OLD).get("465.2.c.3")!.replace("at least 3 damage to one", "3 damage to one")).toBe(core(NEW).get("467.2.c.3"));
    expect(core(NEW).get("467.2.c.4")).toBe(core(OLD).get("465.2.c.4"));
    const r = REREADS.core!["465.2.c.3"]! as Leg;
    const citer = onNew.find((e) => e.id === "brambleback-trinity-skyfall-conquer")!;
    const row = ledger.entries[citer.id]!;
    expect(row.refs["467.2.c.3"]?.[2]).toBe(r.from);
    expect(JSON.stringify(citer)).toContain(`467.2.c.3: '${core(NEW).get("467.2.c.3")}'`);
    expect(ledgerFaults(citer, row)).toEqual([]);
    const { "465.2.c.3": _, ...rest } = REREADS.core!;
    expect(ledgerFaults(citer, row, { core: rest, tournament: {} })).toContain(`467.2.c.3 in the ${NEW} core rules is not the paragraph the entry meant`);
  });

  it("reads 467.2.c.5's added 'passive abilities' as a kind 368.1 already made a replacement effect (#657)", () => {
    const core = (v: string) => paragraphs(v, "core") as Map<string, string>;
    expect(core(OLD).get("465.2.c.5")!.replace("this way, replacement effects", "this way, passive abilities and replacement effects")).toBe(core(NEW).get("467.2.c.5"));
    expect([core(OLD).get("368.1"), core(NEW).get("368.1")]).toEqual(["Passive Abilities can be Replacement Effects.", "Passive Abilities can be Replacement Effects."]);
    // Its one citer stays on 07-16, pinned by 811.1.d.2 and a non-Riot quote, not by 465.2.c.5.
    const e = combos.combos.find((x) => x.id === "lotus-trap-morgana-excess-damage")!;
    expect([e.rulesVersion, e.id in ledger.entries]).toEqual([OLD, false]);
  });

  it("moves 347.1.b and 347.2.b citations, whose 'Focus passes to the next Player' is 346's 'the next Player gains' (#659)", () => {
    const core = (v: string) => paragraphs(v, "core") as Map<string, string>;
    for (const id of ["347.1.b", "347.2.b"])
      expect(core(OLD).get(id)!.replace("Focus passes to the next Player in Turn Order", "the next Player in Turn Order gains Focus"), id).toBe(core(NEW).get(id));
    // One event under both names, in both editions.
    expect([core(OLD).get("346"), core(NEW).get("346")]).toEqual([expect.stringContaining("Focus passes, and the next Player gains both Focus and Priority"), core(OLD).get("346")]);
    const citer = onNew.find((e) => e.id === "darius-trifarian-thrill")!;
    const row = ledger.entries[citer.id]!;
    expect([row.refs["347.1.b"]?.[2], row.refs["347.2.b"]?.[2]]).toEqual([REREADS.core!["347.1.b"]!.from, REREADS.core!["347.2.b"]!.from]);
    expect(JSON.stringify(citer)).toContain(`347.1.b, '${core(NEW).get("347.1.b")}'`);
    expect(ledgerFaults(citer, row)).toEqual([]);
    for (const id of ["347.1.b", "347.2.b"]) {
      const { [id]: _, ...rest } = REREADS.core!;
      expect(ledgerFaults(citer, row, { core: rest, tournament: {} }), id).toContain(`${id} in the ${NEW} core rules is not the paragraph the entry meant`);
    }
  });

  it("reads 348's 'a card' as what 347.1 and 347.2.a already said, and keeps its five citers where they were (#659)", () => {
    const core = (v: string) => paragraphs(v, "core") as Map<string, string>;
    expect(core(OLD).get("348")!.replace("without playing a spell", "without playing a card")).toBe(core(NEW).get("348"));
    expect([core(OLD).get("347.1"), core(OLD).get("347.2.a")]).toEqual([core(NEW).get("347.1"), core(NEW).get("347.2.a")]);
    expect(core(NEW).get("347.1")).toBe("Play a Card or Activated Ability that is legally timed.");
    // Each was pinned by another paragraph: none of the five moved in #659. isolate-deckhand moved when
    // #713 re-read 190.3.a and 190.3.a.1, and amateur-recital when #716 re-read Tournament Rules 402.1,
    // their bare 348 citations with them.
    for (const id of ["charm-evacuate-conquer", "bard-mercurial-mass-relocation", "possession-action-defender-flip"]) {
      const e = combos.combos.find((x) => x.id === id)!;
      expect([e.rulesVersion, e.id in ledger.entries], id).toEqual([OLD, false]);
    }
    for (const id of ["isolate-deckhand-open-conquer", "amateur-recital-free-evacuation"]) {
      const e = combos.combos.find((x) => x.id === id)!;
      expect([e.rulesVersion, e.id in ledger.entries], id).toEqual([NEW, true]);
    }
  });

  it("keeps on 07-16 every entry that states 464.2.d's task, before the number or after it (#659)", () => {
    const record = readFileSync(new URL("docs/rules-diff/remap-2026-10-09.md", root), "utf8");
    const form = record.split("\n## Pinned entries")[1]!.split("\n").filter((l) => l.includes("prints core 464.2.d in its 2026-07-16 form"));
    expect(form.map((l) => /^- `([^`]+)`/.exec(l)![1]).sort()).toEqual(["leona-zealot-stun-lethal-spread", "possession-action-defender-flip", "radiant-dawn-stun-buff-free-glory"]);
    const e = combos.combos.find((x) => x.id === "radiant-dawn-stun-buff-free-glory")! as Entry & { steps: string[] };
    expect([e.rulesVersion, e.id in ledger.entries]).toEqual([OLD, false]);
    expect(e.steps[1]).toContain("the Attacker takes Focus at 464.2.d");
    expect(form.find((l) => l.startsWith("- `radiant-dawn-stun-buff-free-glory`"))).toContain(".steps[1] prints core 464.2.d in its 2026-07-16 form");
  });

  it("moves 190.3.a and 190.3.a.1 citations, whose only change is an article and a capital (#713)", () => {
    const core = (v: string) => paragraphs(v, "core") as Map<string, string>;
    expect(core(OLD).get("190.3.a")!.replace("applied to the battlefield", "applied to a Battlefield")).toBe(core(NEW).get("190.3.a"));
    expect(core(OLD).get("190.3.a.1")!.replace("if that battlefield is", "if that Battlefield is")).toBe(core(NEW).get("190.3.a.1"));
    // A capital means nothing in these rules: the same 10-09 sentence keeps two lower-case battlefields.
    expect(core(NEW).get("190.3.a.1")).toContain("being played to a battlefield");
    expect(core(NEW).get("190.3.a.1")).toContain("does not already control that battlefield");
    // 190.3.a.2 (a controller change) is new in 10-09, another paragraph, and no 07-16 text cites it.
    expect([core(OLD).has("190.3.a.2"), core(NEW).has("190.3.a.2")]).toEqual([false, true]);
    const citer = onNew.find((e) => e.id === "isolate-deckhand-open-conquer")!;
    const row = ledger.entries[citer.id]!;
    expect([row.refs["190.3.a"]?.[2], row.refs["190.3.a.1"]?.[2]]).toEqual([REREADS.core!["190.3.a"]!.from, REREADS.core!["190.3.a.1"]!.from]);
    expect(ledgerFaults(citer, row)).toEqual([]);
    for (const id of ["190.3.a", "190.3.a.1"]) {
      const { [id]: _, ...rest } = REREADS.core!;
      expect(ledgerFaults(citer, row, { core: rest, tournament: {} }), id).toContain(`${id} in the ${NEW} core rules is not the paragraph the entry meant`);
    }
  });

  it("puts a whole quote of 190.3.a.1 in its 10-09 words whichever apostrophe it prints, and keeps that apostrophe (#713)", () => {
    const now = (paragraphs(NEW, "core") as Map<string, string>).get("190.3.a.1")!.replace(/\.$/, "");
    expect(now).toContain("Unit’s");
    const ascii = JSON.stringify(onNew.find((e) => e.id === "isolate-deckhand-open-conquer")!);
    const curly = JSON.stringify(onNew.find((e) => e.id === "yasuo-ride-the-wind-hold-curve-turn-five")!);
    expect(ascii).toContain(now.replace(/’/g, "'"));
    expect(curly).toContain(now);
  });

  it("keeps on 07-16 an entry that prints part of 190.3.a.1 in its 07-16 words (#713)", () => {
    const e = combos.combos.find((x) => x.id === "on-the-hunt-yasuo-triple-third-move")!;
    expect([e.rulesVersion, e.id in ledger.entries]).toEqual([OLD, false]);
    expect(JSON.stringify(e)).toContain("190.3.a.1 applies Contested only 'if that battlefield is not already Contested");
  });

  it("reads 204.1, 204.2 and 204.2.a's 'card or ability' as costs 07-16 already paid for every card, and moves no citer (#714)", () => {
    const core = (v: string) => paragraphs(v, "core") as Map<string, string>;
    for (const id of ["204.1", "204.2", "204.2.a"]) expect(core(OLD).get(id)!.replace("spell or ability", "card or ability"), id).toBe(core(NEW).get(id));
    // 07-16 replaced "the card’s Base Costs" and made a unit pay an additional cost; 10-09 says the same.
    for (const id of ["356.1.a", "356.2.a.1"]) expect(core(NEW).get(id), id).toBe(core(OLD).get(id));
    expect(core(OLD).get("356.1.a")).toContain("replace the card’s Base Costs");
    expect(core(OLD).get("356.2.a.1")).toContain(`Example: A unit has the passive ability "As an additional cost to play me, kill a friendly unit."`);
    // #714 moved neither citer: each was held by another paragraph. 811.1.d.2 still holds katarina;
    // #717 re-read 359.3.f.2, academy's other pin, and moved it.
    const katarina = combos.combos.find((x) => x.id === "katarina-pyke-dockside-additional-cost-survives")!;
    expect([katarina.rulesVersion, katarina.id in ledger.entries]).toEqual([OLD, false]);
    const academy = onNew.find((x) => x.id === "academy-ruthless-strike-cost-once-effect-twice")!;
    expect([academy.rulesVersion, ledger.entries[academy.id]?.refs["359.3.f.2"]?.[0]]).toEqual([NEW, "core"]);
  });

  it("moves 204.3.a citations to 204.1.c, where 10-09 put its rule, and 204.3.b's to 204.3.a, which 10-09 gave its words (#714)", () => {
    const core = (v: string) => paragraphs(v, "core") as Map<string, string>;
    expect(core(NEW).get("204.3.a")).toBe(core(OLD).get("204.3.b"));
    const example = (t: string) => t.slice(t.indexOf("Example: "));
    expect(example(core(NEW).get("204.1.c")!)).toBe(example(core(OLD).get("204.3.a")!));
    // The trigger's cost is paid to put it on the chain, in both editions.
    for (const id of ["740.4.a.2", "383.3.b.1"]) expect(core(NEW).get(id), id).toBe(core(OLD).get(id));
    const citer = onNew.find((e) => e.id === "blood-rose-insightful-investigator-cost-at-resolution")!;
    const row = ledger.entries[citer.id]!;
    expect([row.refs["204.1.c"]?.[2], row.refs["204.3.a"]?.[2]]).toEqual([REREADS.core!["204.3.a"]!.from, hash(core(OLD).get("204.3.b")!)]);
    expect(ledgerFaults(citer, row)).toEqual([]);
    const { "204.3.a": _, ...rest } = REREADS.core!;
    expect(ledgerFaults(citer, row, { core: rest, tournament: {} })).toContain(`204.1.c in the ${NEW} core rules is not the paragraph the entry meant`);
  });

  it("counts the 204.3 that 204.1.c's own words cite when a whole quote of 07-16 204.3.a turns into them (#714)", () => {
    const core = (v: string) => paragraphs(v, "core") as Map<string, string>;
    const see = "See rule 204.3. Costs within Instructions for more information.";
    expect([core(OLD).get("204.3.a"), core(NEW).get("204.1.c")]).toEqual([expect.not.stringContaining(see), expect.stringContaining(see)]);
    expect(core(NEW).get("204.3")).toBe(core(OLD).get("204.3"));
    const citer = onNew.find((e) => e.id === "blood-rose-insightful-investigator-cost-at-resolution")!;
    expect(JSON.stringify(citer)).toContain(see);
    expect(ledger.entries[citer.id]!.refs["204.3"]).toEqual(["core", 2, hash(core(OLD).get("204.3")!)]);
    expect(ledgerFaults(citer, ledger.entries[citer.id]!)).toEqual([]);
  });

  it("puts a quote of 204.3.a's or 206's rule sentence alone in its 10-09 words, the row's `part` (#714)", () => {
    const core = (v: string) => paragraphs(v, "core") as Map<string, string>;
    const part = (id: string) => (REREADS.core![id]! as Row & { part: Record<string, string> }).part;
    for (const id of ["204.3.a", "206"])
      for (const [was, now] of Object.entries(part(id))) {
        expect(core(OLD).get(id), id).toContain(was);
        expect(core(NEW).get(REREADS.core![id]!.to!), id).toContain(now);
      }
    // tryndamere quoted 204.3.a's rule without its example; lux quotes 206's rule with a straight apostrophe, and keeps it.
    const tryndamere = JSON.stringify(onNew.find((e) => e.id === "tryndamere-hextech-gauntlets-enforcer")!);
    expect(tryndamere).toContain(Object.values(part("204.3.a"))[0]!);
    expect(tryndamere).not.toContain("taken to be the base cost");
    const lux = JSON.stringify(onNew.find((e) => e.id === "lux-illuminated-singularity-printed-cost")!);
    expect(lux).toContain(Object.values(part("206"))[0]!.replace(/’/g, "'"));
    expect(lux).not.toContain("even if that cost has been altered");
  });

  it("reads 206's 'card or token’s' and copied cost as 185.3.a.1 and its own Reflection example already said (#714)", () => {
    const core = (v: string) => paragraphs(v, "core") as Map<string, string>;
    expect(core(OLD).get("206")!.replace("a card’s cost", "a card or token’s cost").replace("its printed or copied cost", "its printed—or if a copy effect is applied, copied—cost")).toBe(core(NEW).get("206"));
    expect(core(NEW).get("185.3.a.1")).toBe(core(OLD).get("185.3.a.1"));
    expect(core(OLD).get("185.3.a.1")).toBe("Although tokens do not have costs, their cost is treated as being 0 for all purposes.");
    expect(core(OLD).get("206")).toContain("a Reflection token that is currently a copy of Noxus Hopeful");
  });

  it("keeps on 07-16 an entry that prints 206 or 204.2 in its 07-16 words (#714)", () => {
    const record = readFileSync(new URL("docs/rules-diff/remap-2026-10-09.md", root), "utf8").split("\n## Pinned entries")[1]!.split("\n");
    for (const [id, path, num] of [["helm-empowered-spell-tax", ".prerequisites.notable[2]", "206"], ["katarina-pyke-dockside-additional-cost-survives", ".sources[1].quote", "204.2"]]) {
      const e = combos.combos.find((x) => x.id === id)!;
      expect([e.rulesVersion, e.id in ledger.entries], id).toEqual([OLD, false]);
      expect(record.find((l) => l.startsWith("- `" + id + "`")), id).toContain(`${path} prints core ${num} in its ${OLD} form`);
    }
  });

  it("does not read a whole quote of 10-09 323.8 as 07-16 323.9, which is its first words (#714)", () => {
    const core = (v: string) => paragraphs(v, "core") as Map<string, string>;
    expect(core(NEW).get("323.8")!.startsWith(core(OLD).get("323.9")!.replace(/\.$/, ""))).toBe(true);
    expect(JSON.stringify(onNew.find((e) => e.id === "ride-the-wind-overzealous-fan-non-combat-showdown-conversion")!)).toContain(core(NEW).get("323.8"));
  });

  it("moves a theft entry of #796 only with a walk of its steal step against 10-09 190.3.a.2 (#714)", () => {
    const core = paragraphs(NEW, "core") as Map<string, string>;
    const theft = ["possession-action-defender-flip", "ava-achiever-hostile-takeover-conquer", "conscription-signpost-empty-garrison", "conscription-forge-of-the-fluft-equipment-outlives-the-theft", "mystic-reversal-defy-counter-tiers", "mystic-reversal-charm-free-reaim", "rebuttal-mel-souls-reflection-offset-empower"];
    const moved = theft.map((id) => combos.combos.find((x) => x.id === id)! as Entry & { sources: { kind: string; title: string }[] }).filter((e) => e.rulesVersion === NEW);
    expect(moved.map((e) => e.id)).toEqual(["mystic-reversal-defy-counter-tiers", "rebuttal-mel-souls-reflection-offset-empower"]);
    for (const e of moved) {
      const walks = e.sources.filter((s) => s.kind === "manual-walk").map((s) => /(docs\/phase0\/walks\/[\w.-]+\.md)/.exec(s.title)?.[1]).filter((p) => p !== undefined);
      const quotes = (p: string) => ["190.3.a.2", "190.3.b.1", "344.2"].every((id) => readFileSync(new URL(p, root), "utf8").includes(`${id}: *"${core.get(id)}"*`));
      expect(walks.some(quotes), e.id).toBe(true);
    }
  });

  it("reads 378, 381, 383.2.c, 383.4.d.2.b and 395 as 07-16 meant them, and repoints their citers (#715)", () => {
    const core = (v: string) => paragraphs(v, "core") as Map<string, string>;
    // 381's turn is 381.1's Main Phase, which 145.2 and 151.2 already gave in both books.
    expect(core(OLD).get("381")!.replace("Controlling Player's Turn", "appropriate Player's Turn")).toBe(core(NEW).get("381"));
    expect(core(NEW).get("381.1")).toBe("If the source of the Activated Ability is controlled by a player, that is the controller’s Main Phase during an Open State.");
    for (const id of ["145.2", "151.2"]) {
      expect(core(NEW).get(id), id).toBe(core(OLD).get(id));
      expect(core(OLD).get(id), id).toContain("during the controlling player's Main Phase during an Open State");
    }
    // 378, 381: the new sub-paragraphs answer cases 07-16 did not name.
    for (const id of ["378.1", "378.2", "381.1", "381.2", "381.3"]) expect([core(OLD).has(id), core(NEW).has(id)], id).toEqual([false, true]);
    expect(core(OLD).get("378")).toBe("The controlling player chooses when and whether to activate an Activated Ability.");
    expect(core(NEW).get("378")).toBe("The player who controls the source of the Activated Ability decides when and whether to activate the ability.");
    // 383.2.c adds only the leaves-the-board case, 383.2.c.3, which #656 read as 07-16 323.4.
    expect(core(NEW).get("383.2.c")).toBe(core(OLD).get("383.2.c")!.replace(/\.$/, ", unless the event the Condition checks is the source of the triggered ability leaving the board."));
    expect(REREADS.core!["323.4"]!.to).toBe("383.2.c.3");
    // 383.4.d.2.b drops the point that 383.4.d.2.c already did not need.
    expect(core(OLD).get("383.4.d.2.b")!.replace("is put on the Chain as a Pending Item", "are put on the Chain as Pending Items").replace(" and gained 1 Victory Point", "")).toBe(core(NEW).get("383.4.d.2.b"));
    for (const id of ["383.4.d", "383.4.d.2.c"]) expect(core(NEW).get(id), id).toBe(core(OLD).get(id));
    // 395 moved to 396 with a capital; 10-09 395 is 07-16 394's words.
    expect(core(OLD).get("395")!.replace("granted deathknell", "granted Deathknell")).toBe(core(NEW).get("396"));
    expect(core(NEW).get("395")).toBe(core(OLD).get("394"));
    expect(REREADS.core!["395"]!.to).toBe("396");
    for (const id of ["378", "381", "383.2.c", "383.4.d.2.b", "395"]) {
      const row = REREADS.core![id]!;
      expect([row.by, row.from, row.as], id).toEqual(["#715", hash(core(OLD).get(id)!), hash(core(NEW).get(row.to!)!)]);
    }
    // The Rebuttal entry quoted 07-16 381 whole and now quotes 10-09 381.
    const rebuttal = JSON.stringify(onNew.find((e) => e.id === "rebuttal-mel-souls-reflection-offset-empower")!);
    expect(rebuttal).toContain(core(NEW).get("381")!.replace(/’/g, "'"));
    expect(rebuttal).not.toContain("Controlling Player's Turn");
  });

  it("leaves 383.4.b.2 with no row while R37 is open (#803), and its one citer on 07-16 (#715)", () => {
    expect("383.4.b.2" in REREADS.core!).toBe(false);
    const e = combos.combos.find((x) => x.id === "jae-medarda-marching-orders-repeat-two-draws")!;
    expect([e.rulesVersion, e.id in ledger.entries]).toEqual([OLD, false]);
  });

  it("rewrites a quote of 381's clause alone in its 10-09 words, the row's `part`, and moves the entry (#715)", () => {
    const core = (v: string) => paragraphs(v, "core") as Map<string, string>;
    const [was, now] = Object.entries((REREADS.core!["381"]! as Row & { part: Record<string, string> }).part)[0]!;
    expect([core(OLD).get("381"), core(NEW).get("381")]).toEqual([expect.stringContaining(was), expect.stringContaining(now)]);
    for (const id of ["eclipse-herald-thwonk-repeat-two-stuns", "vex-mocking-shadow-gloomist-relay", "solari-shrine-vi-peacekeeper-attack-draw", "seal-of-rage-baccai-reaper-finalization-power"]) {
      const e = onNew.find((x) => x.id === id);
      expect(e && JSON.stringify(e), id).toContain(`381 ${id === "eclipse-herald-thwonk-repeat-two-stuns" ? "pins" : "confines"} Activated Abilities to '${now}'`);
      expect(JSON.stringify(e), id).not.toContain("Controlling Player's Turn");
    }
  });

  it("reads Tournament 402.1 as 07-16 meant it, and repoints its citers (#716)", () => {
    const tr = (v: string) => paragraphs(v, "tournament") as Map<string, string>;
    // One verb: the deck it describes is word for word, and registering it is 401.1 in both books.
    expect(tr(OLD).get("402.1")!.replace("must register a Main Deck", "must use a Main Deck")).toBe(tr(NEW).get("402.1"));
    expect(tr(NEW).get("401.1")).toBe(tr(OLD).get("401.1"));
    expect(tr(OLD).get("401.1")).toContain("required to register their decks");
    const row = REREADS.tournament!["402.1"]!;
    expect([row.to, row.by, row.from, row.as]).toEqual(["402.1", "#716", hash(tr(OLD).get("402.1")!), hash(tr(NEW).get("402.1")!)]);
    // gromp-arena-svellsongur-xp had 402.1 as its only pin; it moves with a tournament ledger row.
    expect(ledger.entries["gromp-arena-svellsongur-xp"]!.refs["402.1"]?.[0]).toBe("tournament");
  });

  it("leaves Tournament 505.2 with no row, its meaning changed, and its 14 citers on 07-16 (#716)", () => {
    const tr = (v: string) => paragraphs(v, "tournament") as Map<string, string>;
    expect("505.2" in REREADS.tournament!).toBe(false);
    expect(tr(OLD).get("505.2")).toBe("Players performing a loop must have each iteration of the loop be identical with no conditional actions.");
    // 10-09 asks more of a loop than 07-16 did: the same set of cards, and every step known, not the outcome.
    expect(tr(NEW).get("505.2")).toContain("performed on the same set of cards");
    expect(tr(NEW).get("505.2")).toContain("not just the outcome");
    expect(tr(NEW).get("505.2.a")).toContain("Loops must be fully deterministic");
    const citers = ["lux-infinite-energy", "lux-infinite-power", "renata-mastermind-points", "pursuer-herald-recruits", "renata-bubble-bot-ready", "jayce-mesmerize-renata", "jhin-fiora-facebreaker-recall", "garen-fiora-malzahar-facebreaker-recruits", "jhin-virtuoso-ekko-malzahar-vi", "gemdragon-henge-vi-blind-fury", "twilight-reveler-eye-facebreaker-recruits", "lady-luminosity-loop-comet", "threshold-reveler-infinite-energy", "reveler-svellsongur-jhin-infinite-power"];
    for (const id of citers) {
      const e = combos.combos.find((x) => x.id === id)!;
      expect([e.rulesVersion, e.id in ledger.entries, JSON.stringify(e).includes("**505.2**")], id).toEqual([OLD, false, true]);
    }
  });

  it("keeps on 07-16 an entry whose hand-walk quote prints a re-read paragraph's 07-16 words (#716)", () => {
    // The walk is quoted as written, so its "that battlefield" cannot become 10-09 190.3.a.1's "that Battlefield".
    const e = combos.combos.find((x) => x.id === "karthus-machine-evangel-renata-plaza")! as Entry & { sources: { kind: string; quote?: string }[] };
    expect([e.rulesVersion, e.id in ledger.entries]).toEqual([OLD, false]);
    expect(e.sources.some((s) => s.kind === "manual-walk" && s.quote?.includes("if that battlefield is not already Contested"))).toBe(true);
    const record = readFileSync(new URL("docs/rules-diff/remap-2026-10-09.md", root), "utf8");
    expect(record).toContain("- `karthus-machine-evangel-renata-plaza` [verified]: .sources[2].quote quotes core 190.3.a.1 in its 2026-07-16 words");
  });

  it("re-reads thirteen of the fourteen 351 to 359 paragraphs as 07-16 meant them, each row hashed on both texts (#717)", () => {
    const core = (v: string) => paragraphs(v, "core") as Map<string, string>;
    const rows = Object.entries(REREADS.core!).filter(([, r]) => r.by === "#717");
    expect(rows.map(([id]) => id)).toEqual(["351.2", "356.4.c.1", "358.3", "358.5", "359.3.e.6", "359.3.e.9", "359.3.e.9.a", "359.3.e.11", "359.3.e.12", "359.3.e.14.a", "359.3.e.14.b", "359.3.e.16", "359.3.f.2"]);
    for (const [id, r] of rows) expect([r.to, r.from, r.as], id).toEqual([id, hash(core(OLD).get(id)!), hash(core(NEW).get(id)!)]);
    // The card goes to the trash after its effects either way: 359.3.d says so in both books.
    expect(core(OLD).get("351.2")!.replace("when Played", "after resolving")).toBe(core(NEW).get("351.2"));
    expect(core(NEW).get("359.3.d")).toBe(core(OLD).get("359.3.d"));
    // A null check switches off what is built on it; 10-09 names that Ignored, and its examples are the same.
    expect(core(OLD).get("359.3.e.12")!.replace("all calculations based on it are ignored", "all instructions based on it are Ignored")).toBe(core(NEW).get("359.3.e.12"));
    // The clause 10-09 adds lets an effect say otherwise; the examples change only hidden to facedown.
    expect(core(OLD).get("359.3.f.2")!.replace("execution of the instruction.", "execution of the instruction, unless specified otherwise by the effect.").replace("from hidden", "from facedown")).toBe(core(NEW).get("359.3.f.2"));
  });

  it("puts the moved quotes of 359.3.f.2 and 359.3.e.14 in their 10-09 words (#717)", () => {
    const f2 = combos.combos.filter((e) => JSON.stringify(e).includes("will be checked on execution of the instruction"));
    const tenNine = (e: Entry) => JSON.stringify(e).includes("checked on execution of the instruction, unless specified otherwise by the effect");
    // morgana quotes a non-Riot source verbatim, which keeps it and its 07-16 words on 07-16.
    expect(f2.filter((e) => e.rulesVersion === NEW).filter((e) => !tenNine(e)).map((e) => e.id)).toEqual([]);
    expect(f2.filter((e) => e.rulesVersion === NEW).length).toBe(11);
    expect(f2.filter((e) => e.rulesVersion === OLD).map((e) => [e.id, tenNine(e)])).toEqual([["morgana-apothecary-hextech-ray-doubling-ladder", false]]);
    const blade = JSON.stringify(onNew.find((e) => e.id === "hidden-blade-tactical-retreat-linked-instruction-draw")!);
    for (const id of ["359.3.e.14.a", "359.3.e.14.b"]) {
      for (const [was, now] of Object.entries((REREADS.core![id]! as Row & { part: Record<string, string> }).part)) expect([blade.includes(was), blade.includes(now)], id).toEqual([false, true]);
    }
  });

  it("leaves 358.3.a with no row while R38 is open (#815), and its three citers on 07-16 (#717)", () => {
    const core = (v: string) => paragraphs(v, "core") as Map<string, string>;
    expect("358.3.a" in REREADS.core!).toBe(false);
    // 10-09 drops the skipped-as-impossible sentence and the Here to Help example, and new 355.17 reads such a play anew.
    expect(core(OLD).get("358.3.a")).toContain("On resolution, that game action will be skipped as it is an impossible instruction.");
    expect(core(NEW).get("358.3.a")).not.toContain("impossible instruction");
    expect(core(NEW).get("358.3.a")).toContain("the move instruction will be negated");
    for (const id of ["here-to-help-warden-fizzle-still-played", "rell-magnetic-recurve-bow-per-attack", "karthus-glasc-mixologist-double-reanimate"]) {
      const e = combos.combos.find((x) => x.id === id)!;
      expect([e.rulesVersion, e.id in ledger.entries, JSON.stringify(e).includes("358.3.a")], id).toEqual([OLD, false, true]);
    }
  });

  it("keeps on 07-16 an entry whose own words print 359.3.e.11 in its 07-16 form, the row's `was` (#717)", () => {
    const e = combos.combos.find((x) => x.id === "undercover-agent-karthus-empty-hand-draw")! as Entry & { name: string };
    expect([e.rulesVersion, e.id in ledger.entries]).toEqual([OLD, false]);
    expect(new RegExp((REREADS.core!["359.3.e.11"]! as Row & { was: string }).was).test(e.name)).toBe(true);
    const record = readFileSync(new URL("docs/rules-diff/remap-2026-10-09.md", root), "utf8");
    expect(record).toContain("- `undercover-agent-karthus-empty-hand-draw` [verified]: core 422.4 reworded in 2026-10-09; .name prints core 359.3.e.11 in its 2026-07-16 form");
  });
});

describe("a slash shorthand cites its members too (#652)", () => {
  const toks = (notes: string) => (citations({ id: "x", notes } as Entry) as { kind: string; tok: string }[]).filter((c) => c.kind === "ref").map((c) => c.tok);

  it("reads the members after a dotted number, and nothing that only looks like one", () => {
    expect(toks("435.1.f/g/h")).toEqual(["435.1.f", "435.1.g", "435.1.h"]);
    expect(toks("369.3/370")).toEqual(["369.3"]);
    expect(toks("164.2.a/or 164.2.b")).toEqual(["164.2.a", "164.2.b"]);
  });

  it("moves a member with its head: 07-16 434.1.h is 10-09 435.1.i, printed as 435.1.f/g/i", () => {
    const id = "unsung-hero-sacrifice-double-draw";
    const entry = combos.combos.find((e) => e.id === id)!;
    const row = ledger.entries[id]!;
    expect(JSON.stringify(entry)).toContain("435.1.f/g/i");
    expect(row.refs["435.1.i"]).toEqual(["core", expect.any(Number), hash((paragraphs(OLD, "core") as Map<string, string>).get("434.1.h")!)]);
    expect(row.refs["435.1.h"]).toBeUndefined();
    expect(ledgerFaults(entry, row)).toEqual([]);
  });

  it("goes red on a member left behind its head, as #645 left 435.1.g/h (#698)", () => {
    const id = "azir-aphelios-attach";
    const entry = combos.combos.find((e) => e.id === id)!;
    const row = ledger.entries[id]!;
    expect(ledgerFaults(entry, row)).toEqual([]);
    const json = JSON.stringify(entry);
    expect(json).toContain("435.1.g/i");
    const bad = JSON.parse(json.replace("435.1.g/i", "435.1.g/h")) as Entry;
    expect(ledgerFaults(bad, row)).toContain("435.1.h at .notes has no ledger row");
  });

  // A member with a dot in it is not read: one has the shape of its head's last segment, so after
  // 359.3.f.1 the f.2 of 359.3.f.1/f.2 gives no number, and after 356.4.a the c.1 of 356.4.a/c/c.1
  // reads as a second c. Its paragraph is then invisible to the remap and to this file, which is how
  // zed-clone-eye-recruits lost its pin on reworded 359.3.f.2 (#701). A whole number after a slash
  // (355.2/355.2.a) is read on its own and is not one.
  const DOTTED = String.raw`(?:\/[0-9a-z]+)*?\/(?!\d{3})[0-9a-z]+\.[0-9a-z]`;
  const dotted = (entry: Entry) =>
    (citations(entry) as { kind: string; tok: string; path: string; str: string; at: number; sib?: object }[])
      .filter((c) => c.kind === "ref" && !c.sib && new RegExp(DOTTED, "y").test(c.str.slice(c.at + c.tok.length)))
      .map((c) => `${entry.id} ${c.path}: ${/^[0-9a-z.]+(?:\/[0-9a-z.]*[0-9a-z])+/.exec(c.str.slice(c.at))![0]} has a dotted member after a slash, which nothing reads: write each number out`);

  it("goes red on a dotted member after a slash, which it cannot read: write the numbers out (#701)", () => {
    expect(combos.combos.flatMap(dotted)).toEqual([]);
    expect(toks("359.3.f.1/f.2")).toEqual(["359.3.f.1"]);
    expect(dotted({ id: "x", notes: "and 359.3.f.1/f.2 read 'here' at execution" } as Entry)).toEqual([
      "x .notes: 359.3.f.1/f.2 has a dotted member after a slash, which nothing reads: write each number out",
    ]);
    expect(dotted({ id: "x", steps: ["805.2.b, 356.4.a/c/c.1/f/f.1, 356.6"] } as Entry)).toEqual([
      "x .steps[0]: 356.4.a/c/c.1/f/f.1 has a dotted member after a slash, which nothing reads: write each number out",
    ]);
    expect(dotted({ id: "x", notes: "435.1.f/g/h. 355.2/355.2.a, 369.3/370 and 164.2.a/or 164.2.b." } as Entry)).toEqual([]);
  });

  it("reads zed-clone-eye-recruits' 359.3.f.2, once cited only as 359.3.f.1/f.2 (#701), and lifts its pin when #717 re-reads it", () => {
    const entry = combos.combos.find((e) => e.id === "zed-clone-eye-recruits")!;
    expect(JSON.stringify(entry)).toContain("359.3.f.1 and 359.3.f.2 read 'here' at execution");
    expect((citations(entry) as { kind: string; tok: string }[]).some((c) => c.kind === "ref" && c.tok === "359.3.f.2")).toBe(true);
    // 359.3.f.2 has a row now, so only 420.1 holds the entry on 07-16.
    expect("359.3.f.2" in REREADS.core!).toBe(true);
    const record = readFileSync(new URL("docs/rules-diff/remap-2026-10-09.md", root), "utf8");
    const row = record.split("\n## Pinned entries")[1]!.split("\n").find((l) => l.startsWith("- `zed-clone-eye-recruits`"));
    expect(row).toBe("- `zed-clone-eye-recruits` [verified]: 420.1 is in both books, its sentence names neither, and the two readings move differently");
    expect(entry.rulesVersion).toBe(OLD);
  });

  it("goes back to 07-16 with its head in the catalogue text the notes readers count", () => {
    const text = catalogueText();
    // 07-16 has no 434.1.i, so a member still printed in its 10-09 form shows up as one.
    expect(text).not.toMatch(/434\.1\.[a-z](\/[a-z])*\/i(?![0-9a-z])/);
    expect(text).toContain("434.1.f/g/h");
    expect(text).toContain("434.1.c/d/f/g/h");
  });
});

describe("entries held on 2026-07-16 by id stay there, pinned in the remap record with their reason (#707)", () => {
  const held = Object.entries(HELD_ON_OLD as Record<string, string>);
  const record = readFileSync(new URL("docs/rules-diff/remap-2026-10-09.md", root), "utf8");
  const pinned = record.split("\n## Pinned entries")[1]!.split("\n").filter((l) => l.startsWith("- `"));

  // R36 = B lifted every hold: #725 re-walked the last twelve, so the list is empty and these pass
  // vacuously until a new hold is added.
  it("keeps each one on 07-16 and out of the ledger, whatever its citations", () => {
    const faults = held.flatMap(([id]) => {
      const e = combos.combos.find((x) => x.id === id);
      if (!e) return [`${id} is not in the catalogue`];
      return [...(e.rulesVersion === OLD ? [] : [`${id} names ${e.rulesVersion}`]), ...(id in ledger.entries ? [`${id} has a ledger row`] : [])];
    });
    expect(faults).toEqual([]);
  });

  it("lists each one under Pinned entries with its reason", () => {
    for (const [id, why] of held) {
      const line = pinned.find((l) => l.startsWith(`- \`${id}\` [`));
      expect(line, id).toBeDefined();
      expect(line!.slice(line!.indexOf("]: ") + 3).split("; "), id).toContain(why);
    }
  });
});

describe("entries re-walked by hand on 2026-10-09 stand on that walk, outside the remap (#708)", () => {
  type Walked = Entry & { status: string; sources: { kind: string; title: string }[] };
  const rewalked = (combos.combos as Walked[]).filter((e) => e.walkedVersion === NEW);
  const record = readFileSync(new URL("docs/rules-diff/remap-2026-10-09.md", root), "utf8");
  const listed = (head: string) => (record.split(`\n## ${head}`)[1] ?? "").split("\n## ")[0]!.split("\n").filter((l) => l.startsWith("- `"));
  const strings = (n: unknown): string[] => (typeof n === "string" ? [n] : n && typeof n === "object" ? Object.values(n).flatMap(strings) : []);

  it("names each one's walk, numbers it on 10-09, and keeps it out of the ledger", () => {
    expect(rewalked.length).toBeGreaterThanOrEqual(6);
    const faults = rewalked.flatMap((e) => {
      const walks = e.sources.filter((s) => s.kind === "manual-walk").map((s) => /docs\/phase0\/walks\/[^ )]+\.md/.exec(s.title)?.[0]).filter((f): f is string => !!f);
      return [
        ...(e.status === "verified" ? [] : [`${e.id} is ${e.status}`]),
        ...(e.rulesVersion === NEW ? [] : [`${e.id} is numbered on ${e.rulesVersion}`]),
        ...(walks.some((f) => readFileSync(new URL(f, root), "utf8").includes(`\`${e.id}\``)) ? [] : [`${e.id}: no walk document names it`]),
        ...(e.id in ledger.entries ? [`${e.id} has a ledger row`] : []),
        ...(e.sources.some((s) => s.kind === "riot" && s.title.includes(OLD)) ? [`${e.id} cites a ${OLD} Riot source`] : []),
      ];
    });
    expect(faults).toEqual([]);
  });

  it("is listed under Re-walked in the remap record and not under Pinned", () => {
    const rw = listed("Re-walked on").map((l) => /^- `([^`]+)`/.exec(l)![1]);
    const pinned = listed("Pinned entries").map((l) => /^- `([^`]+)`/.exec(l)![1]);
    expect(rw.sort()).toEqual(rewalked.map((e) => e.id).sort());
    expect(rewalked.filter((e) => pinned.includes(e.id)).map((e) => e.id)).toEqual([]);
  });

  it("no entry on 10-09 says a copy keeps its own Might, which was R27's reading of 07-16 only", () => {
    const r27 = /Might is not (a )?copyable|R27 (leaves|keeps|keeping)|copy at 0|not copy the Might/i;
    const onNew = combos.combos.filter((e) => e.rulesVersion === NEW);
    expect(onNew.filter((e) => strings(e).some((s) => r27.test(s))).map((e) => e.id)).toEqual([]);
  });
});

describe("the nine Svellsongur BURSTs re-walked at v + 1 under R36 = B (#722)", () => {
  type Walked = Entry & { status: string; class: string; notes?: string; sources: { kind: string; title: string }[] };
  const WALK = "docs/phase0/walks/2026-11-26-r36-rewalk-1.md";
  // Where docs/phase0/walks/2026-11-26-r36-rewalk-1.md put each one, and the open re-read issue that
  // keeps an entry on 2026-07-16 (#703 is the programme for a pin with no issue of its own).
  const BATCH: Record<string, { status: string; class: string; on: string; pins: string[] }> = {
    "svellsongur-copy-hold": { status: "verified", class: "BURST", on: NEW, pins: [] },
    "ahri-blue-sentinel-hold": { status: "verified", class: "BURST", on: NEW, pins: [] },
    "shen-kinkou-svellsongur-hold": { status: "candidate", class: "ENGINE", on: NEW, pins: [] },
    "ivern-svellsongur-four-tags-hold": { status: "candidate", class: "ENGINE", on: NEW, pins: [] },
    "ahri-trinity-svellsongur-hold": { status: "candidate", class: "BURST", on: OLD, pins: ["#720"] },
    "nasus-svellsongur-conquer-burst": { status: "candidate", class: "ENGINE", on: OLD, pins: ["#715"] },
    "swain-svellsongur-conquer-burst": { status: "candidate", class: "ENGINE", on: OLD, pins: ["#719"] },
    "tryndamere-svellsongur-excess-burst": { status: "candidate", class: "ENGINE", on: OLD, pins: ["#703"] },
    "draven-svellsongur-bloodless-combat-burst": { status: "candidate", class: "ENGINE", on: OLD, pins: ["#720", "#715"] },
  };
  const batch = Object.keys(BATCH).map((id) => (combos.combos as Walked[]).find((e) => e.id === id));
  const strings = (n: unknown): string[] => (typeof n === "string" ? [n] : n && typeof n === "object" ? Object.values(n).flatMap(strings) : []);

  it("are all in the catalogue and named by the walk", () => {
    const walk = readFileSync(new URL(WALK, root), "utf8");
    expect(batch.map((e, i) => (e ? null : Object.keys(BATCH)[i])).filter(Boolean)).toEqual([]);
    expect(Object.keys(BATCH).filter((id) => !walk.includes(`\`${id}\``))).toEqual([]);
  });

  it("no longer state the 2^v count of the 2026-07-16 layers", () => {
    expect(batch.flatMap((e) => strings(e).filter((s) => /2\^[0-9]|2\^v/.test(s)).map((s) => `${e!.id}: ${s.slice(0, 80)}`))).toEqual([]);
  });

  it("each lands where the walk put it, a candidate with no walkedVersion", () => {
    const faults = batch.flatMap((e) => {
      const want = BATCH[e!.id]!;
      const walked = want.status === "verified" ? NEW : "";
      return [
        ...(e!.status === want.status ? [] : [`${e!.id} is ${e!.status}`]),
        ...(e!.class === want.class ? [] : [`${e!.id} is ${e!.class}`]),
        ...(e!.rulesVersion === want.on ? [] : [`${e!.id} is numbered on ${e!.rulesVersion}`]),
        ...((e!.walkedVersion ?? "") === walked ? [] : [`${e!.id} has walkedVersion ${JSON.stringify(e!.walkedVersion)}`]),
        ...(e!.sources.some((s) => s.kind === "manual-walk" && s.title.includes(WALK)) ? [] : [`${e!.id} cites no ${WALK}`]),
      ];
    });
    expect(faults).toEqual([]);
  });

  it("a demoted entry says why in its notes, and one left on 2026-07-16 names the issue that pins it", () => {
    const faults = batch.flatMap((e) => {
      const { status, pins } = BATCH[e!.id]!;
      const notes = e!.notes ?? "";
      return [
        ...(status === "candidate" && !notes.includes("[2026-11-26, #722 (") ? [`${e!.id}: no #722 reason in its notes`] : []),
        ...pins.filter((n) => !new RegExp(`${n}\\b`).test(notes)).map((n) => `${e!.id}: notes do not name ${n}`),
      ];
    });
    expect(faults).toEqual([]);
  });

  it("none of the nine is held on 2026-07-16 by id any more", () => {
    expect(Object.keys(HELD_ON_OLD as Record<string, string>).filter((id) => id in BATCH)).toEqual([]);
  });
});

describe("the four Svellsongur ALT_WINs and one INFINITE re-walked at v + 1 under R36 = B (#723)", () => {
  type Walked = Entry & { status: string; class: string; notes?: string; sources: { kind: string; title: string }[] };
  const WALK = "docs/phase0/walks/2026-11-26-r36-rewalk-2.md";
  // Where docs/phase0/walks/2026-11-26-r36-rewalk-2.md put each one. Four stayed on 2026-07-16, each on
  // the open re-read issues of the paragraphs it cites; a verified one keeps the walk it was promoted on.
  // desert-call moved when #716 re-read Tournament Rules 402.1, its last pin, and stays walked on 07-16;
  // corina and noxian-drummer moved when #717 re-read 359.3.f.2, theirs, and corina stays walked on 07-16.
  const BATCH: Record<string, { status: string; class: string; on?: string; pins: string[] }> = {
    "corina-svellsongur-plaza": { status: "verified", class: "ALT_WIN", on: NEW, pins: ["#713", "#716", "#717"] },
    "reveler-svellsongur-jhin-infinite-power": { status: "verified", class: "INFINITE", pins: ["#713", "#716", "#718"] },
    "desert-call-vi-sand-soldier-plaza": { status: "verified", class: "ALT_WIN", on: NEW, pins: ["#715", "#716"] },
    "noxian-drummer-eye-svellsongur-plaza": { status: "candidate", class: "ALT_WIN", on: NEW, pins: ["#713", "#715", "#716", "#717"] },
    "svellsongur-trevor-leblanc-plaza": { status: "candidate", class: "ALT_WIN", pins: ["#713", "#715", "#716", "#654"] },
  };
  const batch = Object.keys(BATCH).map((id) => (combos.combos as Walked[]).find((e) => e.id === id));
  const strings = (n: unknown): string[] => (typeof n === "string" ? [n] : n && typeof n === "object" ? Object.values(n).flatMap(strings) : []);

  it("are all in the catalogue and named by the walk", () => {
    const walk = readFileSync(new URL(WALK, root), "utf8");
    expect(batch.map((e, i) => (e ? null : Object.keys(BATCH)[i])).filter(Boolean)).toEqual([]);
    expect(Object.keys(BATCH).filter((id) => !walk.includes(`\`${id}\``))).toEqual([]);
  });

  it("no longer state the 2^v count of the 2026-07-16 layers", () => {
    expect(batch.flatMap((e) => strings(e).filter((s) => /2\^[0-9]|2\^v/.test(s)).map((s) => `${e!.id}: ${s.slice(0, 80)}`))).toEqual([]);
  });

  it("each lands where the walk put it, a candidate with no walkedVersion", () => {
    const faults = batch.flatMap((e) => {
      const want = BATCH[e!.id]!;
      const walked = want.status === "verified" ? OLD : "";
      return [
        ...(e!.status === want.status ? [] : [`${e!.id} is ${e!.status}`]),
        ...(e!.class === want.class ? [] : [`${e!.id} is ${e!.class}`]),
        ...(e!.rulesVersion === (want.on ?? OLD) ? [] : [`${e!.id} is numbered on ${e!.rulesVersion}`]),
        ...((e!.walkedVersion ?? "") === walked ? [] : [`${e!.id} has walkedVersion ${JSON.stringify(e!.walkedVersion)}`]),
        ...(e!.sources.some((s) => s.kind === "manual-walk" && s.title.includes(WALK)) ? [] : [`${e!.id} cites no ${WALK}`]),
      ];
    });
    expect(faults).toEqual([]);
  });

  it("each says in its notes what R36 changed and names the issues that pin it", () => {
    const faults = batch.flatMap((e) => {
      const notes = e!.notes ?? "";
      return [
        ...(notes.includes("[2026-11-27, #723 (") ? [] : [`${e!.id}: no #723 bracket in its notes`]),
        ...BATCH[e!.id]!.pins.filter((n) => !new RegExp(`${n}\\b`).test(notes)).map((n) => `${e!.id}: notes do not name ${n}`),
      ];
    });
    expect(faults).toEqual([]);
  });

  it("a demoted entry is no longer the basis of a synergy rule", () => {
    const demoted = Object.keys(BATCH).filter((id) => BATCH[id]!.status === "candidate");
    const cites = (synergies.synergies as (Entry & { basis?: { combos?: string[] } })[]).flatMap((s) => (s.basis?.combos ?? []).filter((id) => demoted.includes(id)).map((id) => `${s.id}: ${id}`));
    expect(cites).toEqual([]);
  });

  it("none of the five is held on 2026-07-16 by id any more", () => {
    expect(Object.keys(HELD_ON_OLD as Record<string, string>).filter((id) => id in BATCH)).toEqual([]);
  });
});

describe("the eleven Svellsongur ENGINEs re-walked at v + 1 under R36 = B (#724)", () => {
  type Walked = Entry & { status: string; class: string; notes?: string; sources: { kind: string; title: string }[] };
  const WALK = "docs/phase0/walks/2026-11-26-r36-rewalk-3.md";
  // Where docs/phase0/walks/2026-11-26-r36-rewalk-3.md put each one. The two with no other pin moved to
  // 2026-10-09 and stand on the walk; the rest stay on 2026-07-16 on the open re-read issues of the
  // paragraphs they cite, a verified one on the walk it was promoted on, a demoted one with none.
  const BATCH: Record<string, { status: string; on: string; walked?: string; pins: string[] }> = {
    "steel-paws-svellsongur-might": { status: "verified", on: NEW, pins: [] },
    "forge-of-fluft-free-svellsongur": { status: "verified", on: NEW, pins: [] },
    // The #716 re-read of Tournament Rules 402.1 moved it; it stays walked on the rules of its walk (#716).
    "gromp-arena-svellsongur-xp": { status: "verified", on: NEW, walked: OLD, pins: ["#716"] },
    "anivia-svellsongur-double-burn": { status: "verified", on: OLD, pins: ["#717", "#718"] },
    "svellsongur-apprentice-smith-gear-dig": { status: "candidate", on: OLD, pins: ["#718"] },
    "svellsongur-ava-achiever-hidden-flood": { status: "candidate", on: OLD, pins: ["#718"] },
    // The #713 re-read of 190.3.a.1 moved the three it alone pinned; a candidate stays one (#713).
    "svellsongur-corrupt-enforcer-trash-fill": { status: "candidate", on: NEW, pins: [] },
    // The #717 re-read of 359.3.f.2 moved it; a candidate stays one (#717).
    "svellsongur-fae-porter-relay": { status: "candidate", on: NEW, pins: ["#717"] },
    "svellsongur-faefolk-mass-evacuation": { status: "candidate", on: NEW, pins: [] },
    "svellsongur-imposing-challenger-unstage": { status: "candidate", on: NEW, pins: [] },
    "svellsongur-ivern-nurturer-optional-draw": { status: "candidate", on: OLD, pins: ["#719", "#718"] },
  };
  const batch = Object.keys(BATCH).map((id) => (combos.combos as Walked[]).find((e) => e.id === id));
  const strings = (n: unknown): string[] => (typeof n === "string" ? [n] : n && typeof n === "object" ? Object.values(n).flatMap(strings) : []);

  it("are all in the catalogue and named by the walk", () => {
    const walk = readFileSync(new URL(WALK, root), "utf8");
    expect(batch.map((e, i) => (e ? null : Object.keys(BATCH)[i])).filter(Boolean)).toEqual([]);
    expect(Object.keys(BATCH).filter((id) => !walk.includes(`\`${id}\``))).toEqual([]);
  });

  it("no longer state the 2^v count of the 2026-07-16 layers", () => {
    expect(batch.flatMap((e) => strings(e).filter((s) => /2\^[0-9]|2\^v/.test(s)).map((s) => `${e!.id}: ${s.slice(0, 80)}`))).toEqual([]);
  });

  it("each lands where the walk put it, ENGINE still, a candidate with no walkedVersion", () => {
    const faults = batch.flatMap((e) => {
      const want = BATCH[e!.id]!;
      const walked = want.status === "verified" ? (want.walked ?? want.on) : "";
      return [
        ...(e!.status === want.status ? [] : [`${e!.id} is ${e!.status}`]),
        ...(e!.class === "ENGINE" ? [] : [`${e!.id} is ${e!.class}`]),
        ...(e!.rulesVersion === want.on ? [] : [`${e!.id} is numbered on ${e!.rulesVersion}`]),
        ...((e!.walkedVersion ?? "") === walked ? [] : [`${e!.id} has walkedVersion ${JSON.stringify(e!.walkedVersion)}`]),
        ...(e!.sources.some((s) => s.kind === "manual-walk" && s.title.includes(WALK)) ? [] : [`${e!.id} cites no ${WALK}`]),
      ];
    });
    expect(faults).toEqual([]);
  });

  it("each says in its notes what R36 changed and names the issues that pin it", () => {
    const faults = batch.flatMap((e) => {
      const notes = e!.notes ?? "";
      return [
        ...(notes.includes("[2026-11-27, #724 (") ? [] : [`${e!.id}: no #724 bracket in its notes`]),
        ...BATCH[e!.id]!.pins.filter((n) => !new RegExp(`${n}\\b`).test(notes)).map((n) => `${e!.id}: notes do not name ${n}`),
      ];
    });
    expect(faults).toEqual([]);
  });

  it("a demoted entry is no longer the basis of a synergy rule", () => {
    const demoted = Object.keys(BATCH).filter((id) => BATCH[id]!.status === "candidate");
    const cites = (synergies.synergies as (Entry & { basis?: { combos?: string[] } })[]).flatMap((s) => (s.basis?.combos ?? []).filter((id) => demoted.includes(id)).map((id) => `${s.id}: ${id}`));
    expect(cites).toEqual([]);
  });

  it("none of the eleven is held on 2026-07-16 by id any more", () => {
    expect(Object.keys(HELD_ON_OLD as Record<string, string>).filter((id) => id in BATCH)).toEqual([]);
  });
});

describe("the last twelve Svellsongur ENGINEs re-walked at v + 1 under R36 = B (#725)", () => {
  type Walked = Entry & { status: string; class: string; notes?: string; sources: { kind: string; title: string }[] };
  const WALK = "docs/phase0/walks/2026-11-26-r36-rewalk-4.md";
  // Where docs/phase0/walks/2026-11-26-r36-rewalk-4.md put each one. The five with no other pin moved to
  // 2026-10-09 and stand on the walk; the rest stay on 2026-07-16 on the open re-read issues of the
  // paragraphs they cite, a verified one on the walk it was promoted on, a demoted one with none.
  const BATCH: Record<string, { status: string; on: string; walked?: string; pins: string[] }> = {
    "svellsongur-qiyana-victorious-modal": { status: "verified", on: NEW, pins: [] },
    "svellsongur-eminent-benefactor-gold": { status: "verified", on: NEW, pins: [] },
    "svellsongur-ribbon-dancer-fiora-mass-ready": { status: "verified", on: NEW, pins: [] },
    "svellsongur-rumble-scrapper-mechs": { status: "verified", on: NEW, pins: [] },
    "svellsongur-traveling-merchant-discard": { status: "verified", on: NEW, pins: [] },
    "twilight-reveler-svellsongur-stellacorn-draw": { status: "verified", on: OLD, pins: ["#719"] },
    // The #717 re-read of 359.3.f.2 moved these three; the verified one stays walked on the rules of its walk (#717).
    "yasuo-remorseful-svellsongur-nasus-conquer": { status: "verified", on: NEW, walked: OLD, pins: ["#717"] },
    // The #715 re-read of 381 moved it; it stays walked on the rules of its walk (#715).
    "yasuo-stellacorn-svellsongur-draw": { status: "verified", on: NEW, walked: OLD, pins: [] },
    "svellsongur-kato-the-arm-keyword-spread": { status: "candidate", on: NEW, pins: ["#717"] },
    "svellsongur-teemo-strategist-defend-burst": { status: "candidate", on: OLD, pins: ["#719", "#718"] },
    // The #713 re-read of 190.3.a.1 moved the one it alone pinned; a candidate stays one (#713).
    "svellsongur-treasure-hunter-gold": { status: "candidate", on: NEW, pins: [] },
    "svellsongur-yasuo-remorseful-sweep": { status: "candidate", on: NEW, pins: ["#717"] },
  };
  const batch = Object.keys(BATCH).map((id) => (combos.combos as Walked[]).find((e) => e.id === id));
  const strings = (n: unknown): string[] => (typeof n === "string" ? [n] : n && typeof n === "object" ? Object.values(n).flatMap(strings) : []);

  it("are all in the catalogue and named by the walk", () => {
    const walk = readFileSync(new URL(WALK, root), "utf8");
    expect(batch.map((e, i) => (e ? null : Object.keys(BATCH)[i])).filter(Boolean)).toEqual([]);
    expect(Object.keys(BATCH).filter((id) => !walk.includes(`\`${id}\``))).toEqual([]);
  });

  it("no longer state the 2^v count of the 2026-07-16 layers", () => {
    expect(batch.flatMap((e) => strings(e).filter((s) => /2\^[0-9]|2\^v/.test(s)).map((s) => `${e!.id}: ${s.slice(0, 80)}`))).toEqual([]);
  });

  it("each lands where the walk put it, ENGINE still, a candidate with no walkedVersion", () => {
    const faults = batch.flatMap((e) => {
      const want = BATCH[e!.id]!;
      const walked = want.status === "verified" ? (want.walked ?? want.on) : "";
      return [
        ...(e!.status === want.status ? [] : [`${e!.id} is ${e!.status}`]),
        ...(e!.class === "ENGINE" ? [] : [`${e!.id} is ${e!.class}`]),
        ...(e!.rulesVersion === want.on ? [] : [`${e!.id} is numbered on ${e!.rulesVersion}`]),
        ...((e!.walkedVersion ?? "") === walked ? [] : [`${e!.id} has walkedVersion ${JSON.stringify(e!.walkedVersion)}`]),
        ...(e!.sources.some((s) => s.kind === "manual-walk" && s.title.includes(WALK)) ? [] : [`${e!.id} cites no ${WALK}`]),
      ];
    });
    expect(faults).toEqual([]);
  });

  it("each says in its notes what R36 changed and names the issues that pin it", () => {
    const faults = batch.flatMap((e) => {
      const notes = e!.notes ?? "";
      return [
        ...(notes.includes("[2026-11-27, #725 (") ? [] : [`${e!.id}: no #725 bracket in its notes`]),
        ...BATCH[e!.id]!.pins.filter((n) => !new RegExp(`${n}\\b`).test(notes)).map((n) => `${e!.id}: notes do not name ${n}`),
      ];
    });
    expect(faults).toEqual([]);
  });

  it("a demoted entry is no longer the basis of a synergy rule", () => {
    const demoted = Object.keys(BATCH).filter((id) => BATCH[id]!.status === "candidate");
    const cites = (synergies.synergies as (Entry & { basis?: { combos?: string[] } })[]).flatMap((s) => (s.basis?.combos ?? []).filter((id) => demoted.includes(id)).map((id) => `${s.id}: ${id}`));
    expect(cites).toEqual([]);
  });

  it("none of the twelve is held on 2026-07-16 by id any more", () => {
    expect(Object.keys(HELD_ON_OLD as Record<string, string>).filter((id) => id in BATCH)).toEqual([]);
  });
});
