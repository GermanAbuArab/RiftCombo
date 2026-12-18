import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
// @ts-expect-error plain .mjs shared with scripts/remap-rules.mjs, which cannot import TypeScript.
import { BOOKS, CITE_NEW, EDITIONS, HELD_ON_OLD, bornOnNew, catalogueText, citations, hash, paragraphs, synergyWho } from "../scripts/rules-editions.mjs";
// @ts-expect-error plain .mjs, the remap's own reading of each entry (scripts/remap-rules.mjs).
import { apply, plan, synergyRows } from "../scripts/lib/remap.mjs";
import { NEW, OLD, REREADS, citersOn07, combos, ledger, ledgerFaults, legsOf, onNew, pinsOf, remapped, type Entry, type Half, type Leg, type Row } from "./rereads/shared.js";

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
 *    the 57 are cited by the catalogue (`data/combos/`), among them `143.4.a`, `170.11.a`, `190.6.b`, `377.2.b`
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
 * (data/rules-remap-2026-10-09/, one file per entry) by the TEXT each number meant, with the helpers in
 * test/rereads/shared.ts; each re-read batch's own pins are in test/rereads/<issue>.test.ts (#807).
 */
const root = new URL("..", import.meta.url);
type Edition = { core: string; tournament: string };
const TEXTS: Record<string, Edition> = Object.fromEntries(
  Object.entries(EDITIONS as Record<string, Edition>).map(([v, f]) => [
    v,
    { core: readFileSync(new URL(f.core, root), "utf8"), tournament: readFileSync(new URL(f.tournament, root), "utf8") },
  ]),
);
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

function collect(file: string, entries: Entry[]): Hit[] {
  const hits: Hit[] = [];
  const walk = (node: unknown, id: string, path: string, edition: string) => {
    if (typeof node === "string") {
      for (const ref of node.match(REF) ?? []) hits.push({ ref, id, path, edition });
    } else if (Array.isArray(node)) node.forEach((v, i) => walk(v, id, `${path}[${i}]`, edition));
    else if (node && typeof node === "object")
      for (const [k, v] of Object.entries(node)) walk(v, id, `${path}.${k}`, edition);
  };
  for (const e of entries) walk(e, e.id, file, e.rulesVersion as string);
  return hits;
}

// Each synergy rule names its own edition since #847, as an entry does.
const synergies = JSON.parse(readFileSync(new URL("data/synergies.json", root), "utf8")) as {
  rulesVersion?: string;
  synergies: Entry[];
};

const hits = [
  ...collect("combos", combos.combos),
  ...collect("synergies.json", synergies.synergies),
];

/** Paragraphs new in 10-09 an entry may cite, per book and number: the hash of the 10-09 text, the issue, the entries (#804, #816). */
type CiteNew = Record<string, Record<string, { as: string; by: string; ids: string[] }>>;
const CITES_NEW = CITE_NEW as CiteNew;
/**
 * A number an entry still on 2026-07-16 cites ahead of its move (CITE_NEW, #816): new in 10-09 and
 * declared for that entry by id, so it resolves in the 10-09 book. The same number in any other
 * 07-16 entry stays red.
 */
const citedAhead = (h: Pick<Hit, "ref" | "id" | "edition">) =>
  h.edition === OLD && BOOKS.some((b: string) => CITES_NEW[b]?.[h.ref]?.ids.includes(h.id)) && resolves(h.ref, NEW);

describe("every rule paragraph the catalogue cites exists in a rules document we ship", () => {
  it("resolves every reference, and checks enough of them to be meaningful", () => {
    const distinct = [...new Set(hits.map((h) => h.ref))];
    // A floor, not a pin: the catalogue grows. This exists because a tokenizer that silently matches
    // nothing would otherwise pass green, which is how a check dies without anyone noticing.
    expect(distinct.length).toBeGreaterThan(800);

    const unresolved = hits.filter(
      (h) => !BLOCK_WILDCARD.test(h.ref) && h.id !== OLD_NUMBERING_ENTRY && !resolves(h.ref, h.edition) && !citedAhead(h),
    );
    // Name the offenders in the failure message: "3 unresolved" sends the next reader hunting.
    expect(
      unresolved.map((h) => `${h.ref} in ${h.id} at ${h.path}`),
      "rule references that resolve in neither rules document of the entry's edition",
    ).toEqual([]);
  });

  it("resolves a 10-09-only number in an entry on 07-16 only where CITE_NEW names that entry (#816)", () => {
    const ahead = hits.filter((h) => !resolves(h.ref, h.edition) && citedAhead(h)).map((h) => `${h.ref} ${h.id}`);
    // Its two citers, rell-magnetic-recurve-bow-per-attack and karthus-glasc-mixologist-double-reanimate, were
    // walked again by hand on 10-09 (#1157), so no 07-16 entry cites ahead now and 355.17.a has no declaration.
    expect([...new Set(ahead)].sort()).toEqual([]);
    // A 10-09-only number in a 07-16 entry no row names, and an undeclared one in an entry on 07-16.
    const other = combos.combos.find((e) => e.rulesVersion === OLD)!;
    const red = collect("combos", [{ id: other.id, rulesVersion: OLD, notes: "See 10-09 Core 355.17.a." } as Entry]);
    expect(red.filter((h) => !resolves(h.ref, h.edition) && !citedAhead(h)).map((h) => `${h.ref} in ${h.id}`)).toEqual([`355.17.a in ${other.id}`]);
    expect(citedAhead({ ref: "355.17.a", id: "rell-magnetic-recurve-bow-per-attack", edition: OLD })).toBe(false);
  });

  it("names a shipped edition on every entry", () => {
    expect(combos.combos.filter((e) => !(e.rulesVersion! in TEXTS)).map((e) => e.id)).toEqual([]);
    expect(synergies.synergies.filter((s) => !(s.rulesVersion! in TEXTS) || !(s.walkedVersion! in TEXTS)).map((s) => s.id)).toEqual([]);
    expect("rulesVersion" in synergies, "the file-level edition is gone: each rule names its own (#847)").toBe(false);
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
    // An entry still on 07-16 has no row until it moves; the block below checks those (#816).
    for (const b of BOOKS) for (const [n, d] of Object.entries(CITES_NEW[b] ?? {})) for (const who of d.ids) if (who in ledger.entries) (want[who] ??= {})[n] = [b, d.as];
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

describe("a paragraph new in 2026-10-09 that an entry on 2026-07-16 cites ahead of its move (CITE_NEW, #816)", () => {
  const byId = new Map(combos.combos.map((e) => [e.id, e]));
  const cites = (e: Entry, n: string) => (citations(e) as { tok: string }[]).some((c) => c.tok === n);
  const WALKED = ["rell-magnetic-recurve-bow-per-attack", "karthus-glasc-mixologist-double-reanimate"];

  it("names no entry outside the ledger now: the two 355.17.a cited ahead were walked again by hand on 10-09 (#1157)", () => {
    const held = BOOKS.flatMap((b: string) => Object.entries(CITES_NEW[b] ?? {}).flatMap(([n, d]) => d.ids.filter((who) => !(who in ledger.entries)).map((who) => `${b} ${n} ${who}`)));
    expect(held).toEqual([]);
    expect("355.17.a" in CITES_NEW.core!).toBe(false);
    for (const who of WALKED) expect([byId.get(who)!.rulesVersion, byId.get(who)!.walkedVersion, who in ledger.entries, cites(byId.get(who)!, "355.17.a")], who).toEqual([NEW, NEW, false, true]);
  });

  it("holds every declaration to the 10-09 text it was read on, at a number 07-16 does not have", () => {
    for (const b of BOOKS)
      for (const [n, d] of Object.entries(CITES_NEW[b] ?? {}))
        expect([(paragraphs(OLD, b) as Map<string, string>).has(n), hash((paragraphs(NEW, b) as Map<string, string>).get(n) ?? "")], `${b} ${n}`).toEqual([false, d.as]);
  });

  it("pins an undeclared 10-09-only number in a 07-16 entry", () => {
    expect(plan({ id: "x", rulesVersion: OLD, notes: "See 10-09 Core 355.17.a." }).pins).toEqual([`355.17.a resolves in neither ${OLD} book`]);
  });

  it("is counted as no 07-16 rule by the notes readers", () => {
    const text = catalogueText();
    expect(text).toContain("=355.17.a");
    expect(text).not.toMatch(/(?<![=0-9.])355\.17\.a/);
  });
});

describe("reworded paragraphs re-read and held let their citations move (REREAD)", () => {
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
        const rows = legsOf(REREADS[b]!).filter((r) => r.id === id);
        const now = rows.map((r) => loose((paragraphs(NEW, b) as Map<string, string>).get(r.to)!, "g"));
        // A row that lists `ids` reads the paragraph for those entries only, so an entry walked by hand on
        // 10-09 outside that list may quote the 07-16 words it was walked against (#868: 811.5.a's row lists
        // the Warden-Saboteur entry, and #844's hand-walked Guerilla Warfare entry quotes both editions).
        // Every entry the remap moved is still checked.
        const reads = rows.every((r) => r.ids) ? new Set(rows.flatMap((r) => r.ids!)) : null;
        const walkedOutside = (e: Entry) => !!reads && !reads.has(e.id) && e.walkedVersion === NEW;
        expect(onNew.filter((e) => !walkedOutside(e) && strings(e).some((s) => re.test(now.reduce((t, n) => t.replace(n, ""), s)))).map((e) => e.id), `${b} ${id} in its ${OLD} words`).toEqual([]);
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
    const near = new RegExp(String.raw`355\.7(?![0-9a-z]|\.[0-9a-z])[^]{0,120}?(?:${(REREADS.core!["355.7"]! as Row & { was: string }).was})`);
    const strings = (n: unknown): string[] => (typeof n === "string" ? [n] : n && typeof n === "object" ? Object.values(n).flatMap(strings) : []);
    const old = "355.7: 'When a card Chooses one or more specific Game Objects to affect, it is Targeted'";
    expect(near.test(old)).toBe(true);
    expect(plan({ id: "x", rulesVersion: OLD, notes: old }).pins).toContain(`.notes prints core 355.7 in its ${OLD} form`);
    // The two entries that printed it so, blade-dancer-caitlyn-choose-ready and jae-medarda-repulse-counter-that-pays-for-itself,
    // print 10-09's "Game Objects, Players, or Zones to affect, they are Targeted" since #861, and moved.
    for (const id of ["blade-dancer-caitlyn-choose-ready", "jae-medarda-repulse-counter-that-pays-for-itself"]) {
      const e = combos.combos.find((x) => x.id === id)!;
      expect([e.rulesVersion, id in ledger.entries, strings(e).some((s) => near.test(s))], id).toEqual([NEW, true, false]);
      expect(JSON.stringify(e), id).toContain("Game Objects, Players, or Zones to affect, they are Targeted");
    }
  });

  it("left the remap an entry that quotes an issue's 07-16 number, which the move would renumber: hand re-walked on 10-09 with the quote kept (#658, #1157)", () => {
    // Issue #89 wrote 415.3.a; 10-09 prints that text as 416.3.a and gives 415.3.a to other words, so a
    // move would put 416.3.a in the issue's mouth.
    const core = (v: string) => paragraphs(v, "core") as Map<string, string>;
    expect(core(NEW).get("416.3.a")).toBe(core(OLD).get("415.3.a"));
    expect(core(NEW).get("415.3.a")).not.toBe(core(OLD).get("415.3.a"));
    // #1157 walked it again on 10-09 by hand: its own words cite Core 416.3.a, the issue's keep 415.3.a.
    const e = combos.combos.find((x) => x.id === "blade-dancer-irelia-defiant-dance")!;
    expect([e.rulesVersion, e.walkedVersion, e.id in ledger.entries]).toEqual([NEW, NEW, false]);
    expect(JSON.stringify(e)).toContain("the Awakening Phase rule (Core 416.3.a in the 2026-10-09 rules)");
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
    // Its one citer was pinned by 811.1.d.2 and a walk quote, not by 465.2.c.5; #1157 walked it again on 10-09 by hand.
    const e = combos.combos.find((x) => x.id === "lotus-trap-morgana-excess-damage")!;
    expect([e.rulesVersion, e.walkedVersion, e.id in ledger.entries]).toEqual([NEW, NEW, false]);
    expect(JSON.stringify(e)).toContain(core(NEW).get("467.2.c.3"));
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

  it("reads 348's 'a card' as what 347.1 and 347.2.a already said, and moves none of its citers for it (#659)", () => {
    const core = (v: string) => paragraphs(v, "core") as Map<string, string>;
    expect(core(OLD).get("348")!.replace("without playing a spell", "without playing a card")).toBe(core(NEW).get("348"));
    expect([core(OLD).get("347.1"), core(OLD).get("347.2.a")]).toEqual([core(NEW).get("347.1"), core(NEW).get("347.2.a")]);
    expect(core(NEW).get("347.1")).toBe("Play a Card or Activated Ability that is legally timed.");
    // Each was pinned by another paragraph: none of the five #659 saw moved in it. A re-read of that
    // paragraph moves one with its bare 348 (isolate-deckhand when #713 re-read 190.3.a and 190.3.a.1,
    // amateur-recital when #716 re-read Tournament Rules 402.1), so which edition each is on is read
    // from the data, not listed here (#807). drag-under cites it only as the end of 341-348, which no
    // tokenizer read until #843; #801 had moved it already, past a 348 its re-read holds.
    const held = citersOn07("core 348");
    const moved = remapped.filter((e) => (citations(e) as { kind: string; tok: string }[]).some((c) => c.kind === "bare" && c.tok === "348")).map((e) => e.id);
    expect([...held, ...moved].sort()).toEqual(["amateur-recital-free-evacuation", "bard-mercurial-mass-relocation", "charm-evacuate-conquer", "drag-under-attacker-focus-first-conquer", "isolate-deckhand-open-conquer", "possession-action-defender-flip"]);
    for (const id of held) expect((pinsOf(id) ?? []).filter((p) => !p.startsWith("core 348 ")), id).not.toEqual([]);
    for (const id of moved) expect(ledgerFaults(combos.combos.find((x) => x.id === id)!, ledger.entries[id]!), id).toEqual([]);
  });

  it("keeps on 07-16 every entry that states 464.2.d's task, before the number or after it (#659)", () => {
    for (const notes of ["the Attacker takes Focus at 464.2.d.", "464.2.d giving the Attacker Focus."])
      expect(plan({ id: "x", rulesVersion: OLD, notes }).pins, notes).toContain(`.notes prints core 464.2.d in its ${OLD} form`);
    expect(combos.combos.filter((e) => pinsOf(e.id)?.some((p) => p.endsWith(`prints core 464.2.d in its ${OLD} form`)))).toEqual([]);
    // The three that stated it, leona-zealot-stun-lethal-spread, possession-action-defender-flip and
    // radiant-dawn-stun-buff-free-glory, say since #861 that the attacking player gains Focus as the showdown
    // begins, which is 466.2.c.1.a, the paragraph the row moves 464.2.d to.
    const e = combos.combos.find((x) => x.id === "radiant-dawn-stun-buff-free-glory")! as Entry & { steps: string[] };
    expect([e.rulesVersion, e.id in ledger.entries]).toEqual([NEW, true]);
    expect(e.steps[1]).toContain("the attacking player, who gained Focus as the showdown began (466.2.c.1.a), passes it to you");
    for (const id of ["leona-zealot-stun-lethal-spread", "possession-action-defender-flip"]) expect(combos.combos.find((x) => x.id === id)!.rulesVersion, id).toBe(NEW);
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
    // 359.3.f.2 has a row now, so no reason the remap gives for holding the entry on 07-16 names it
    // (at #717 only 420.1 did); a re-read that lifts the rest moves it with 359.3.f.2 in its ledger row.
    expect("359.3.f.2" in REREADS.core!).toBe(true);
    if (entry.rulesVersion === OLD) expect(pinsOf(entry.id)!.filter((p) => p.includes("359.3.f.2"))).toEqual([]);
    else expect(ledger.entries[entry.id]!.refs["359.3.f.2"]?.[0]).toBe("core");
  });

  it("goes back to 07-16 with its head in the catalogue text the notes readers count", () => {
    const text = catalogueText();
    // 07-16 has no 434.1.i, so a member still printed in its 10-09 form shows up as one.
    expect(text).not.toMatch(/434\.1\.[a-z](\/[a-z])*\/i(?![0-9a-z])/);
    expect(text).toContain("434.1.f/g/h");
    expect(text).toContain("434.1.c/d/f/g/h");
  });
});

describe("a bare range cites its end too (#843)", () => {
  const bare = (notes: string) => (citations({ id: "x", notes } as Entry) as { kind: string; tok: string }[]).filter((c) => c.kind === "bare").map((c) => c.tok);

  it("reads both ends of 386-388, and no number after a card code, an issue path or a line label", () => {
    expect(bare("rules 386-388 are cited")).toEqual(["386", "388"]);
    expect(bare("OGN-304 Blind Monk")).toEqual([]);
    expect(bare("issues/115")).toEqual([]);
    expect(bare("Vendetta FAQ 2026-08-14, lines 452-455")).toEqual([]);
    expect(bare("line 519")).toEqual([]);
  });

  it("moves both ends: 07-16 386-388 prints 387-389, where 10-09 puts 'Reflexive Triggers use the Chain.'", () => {
    const core = (v: string) => paragraphs(v, "core") as Map<string, string>;
    expect([core(OLD).get("388"), core(NEW).get("389")]).toEqual(["Reflexive Triggers use the Chain.", "Reflexive Triggers use the Chain."]);
    const entry = { id: "x", rulesVersion: OLD, notes: "rules 386-388 are cited" };
    const p = plan(entry);
    expect(p.pins).toEqual([]);
    expect(apply(entry, p).notes).toBe("rules 387-389 are cited");
  });
});

describe("a quotation in an entry's own words keeps the number its author printed (#873)", () => {
  // #859's near miss: crumbling-sands-decree-of-focus-conditional-reactions quoted the Vendetta FAQ's
  // "Relevant Rules: 419.4.b." in its notable and its uses note until #872 rewrote both as prose. 10-09
  // numbers that paragraph 420.4.b, and the FAQ still prints 419.4.b.
  const notable = (s: string) => ({ id: "x", rulesVersion: OLD, prerequisites: { easy: [], notable: [s] } });
  const pin = (path: string, tok: string) => `${path} quotes text with ${tok} in it, a ${OLD} number that would change`;

  it("pins an entry that quotes a 07-16 number that would change, between straight or curly quotes, and edits nothing inside the quote", () => {
    for (const s of ['the FAQ says "Relevant Rules: 419.4.b."', "the FAQ says “Relevant Rules: 419.4.b.”"]) {
      const p = plan(notable(s));
      expect(p.pins, s).toEqual([pin(".prerequisites.notable[0]", "419.4.b")]);
      expect(p.edits, s).toEqual([]);
    }
  });

  it("renumbers the same number outside a quote as before, after a closed quote too", () => {
    for (const s of ["the FAQ points at 419.4.b.", 'the FAQ says "Relevant Rules" and means 419.4.b.']) {
      const e = notable(s);
      const p = plan(e);
      expect(p.pins, s).toEqual([]);
      expect(p.edits.map((x: { from: string; to: string }) => [x.from, x.to]), s).toEqual([["419.4.b", "420.4.b"]]);
      expect(apply(e, p).prerequisites.notable[0], s).toBe(s.replace("419.4.b", "420.4.b"));
    }
  });

  it("reads every prose path, a uses note and a step as well, and leaves alone a quoted number that keeps its paragraph", () => {
    const quote = 'the FAQ says "Relevant Rules: 419.4.b."';
    expect(plan({ id: "x", rulesVersion: OLD, uses: [{ note: quote }] }).pins).toEqual([pin(".uses[0].note", "419.4.b")]);
    expect(plan({ id: "x", rulesVersion: OLD, steps: ["Play it.", quote] }).pins).toEqual([pin(".steps[1]", "419.4.b")]);
    // 107.1.a is "Each player has their own Base." in both editions.
    const kept = plan(notable('the FAQ says "Relevant Rules: 107.1.a."'));
    expect([kept.pins, kept.edits]).toEqual([[], []]);
  });
});

describe("entries held on 2026-07-16 by id stay there, pinned by the remap with their reason (#707)", () => {
  const held = Object.entries(HELD_ON_OLD as Record<string, string>);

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

  it("gives each one its reason among the remap's reasons for holding it", () => {
    for (const [id, why] of held) expect(pinsOf(id), id).toContain(why);
  });
});

describe("entries re-walked by hand on 2026-10-09 stand on that walk, outside the remap (#708)", () => {
  type Walked = Entry & { status: string; sources: { kind: string; title: string }[] };
  const rewalked = (combos.combos as Walked[]).filter((e) => e.walkedVersion === NEW);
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

  it("is not one the remap reads, so it is never pinned", () => {
    expect(rewalked.filter((e) => pinsOf(e.id)).map((e) => e.id)).toEqual([]);
  });

  it("no entry on 10-09 says a copy keeps its own Might, which was R27's reading of 07-16 only", () => {
    const r27 = /Might is not (a )?copyable|R27 (leaves|keeps|keeping)|copy at 0|not copy the Might/i;
    const onNew = combos.combos.filter((e) => e.rulesVersion === NEW);
    expect(onNew.filter((e) => strings(e).some((s) => r27.test(s))).map((e) => e.id)).toEqual([]);
  });
});

/**
 * Whether an entry a re-walk below left on 2026-07-16, for the open re-read of a paragraph it cites, has
 * been moved since by the remap: numbered on 10-09 with a ledger row. A move keeps `walkedVersion`. Read
 * from the data so a re-read batch does not edit these tables (#807), as #713 to #717 had to.
 */
const movedSince = (e: Entry, on: string) => on === OLD && e.rulesVersion === NEW && e.id in ledger.entries;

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
    "ahri-trinity-svellsongur-hold": { status: "candidate", class: "BURST", on: NEW, pins: [] },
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
        ...(e!.rulesVersion === want.on || movedSince(e!, want.on) ? [] : [`${e!.id} is numbered on ${e!.rulesVersion}`]),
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
        ...(e!.rulesVersion === (want.on ?? OLD) || movedSince(e!, want.on ?? OLD) ? [] : [`${e!.id} is numbered on ${e!.rulesVersion}`]),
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
        ...(e!.rulesVersion === want.on || movedSince(e!, want.on) ? [] : [`${e!.id} is numbered on ${e!.rulesVersion}`]),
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
        ...(e!.rulesVersion === want.on || movedSince(e!, want.on) ? [] : [`${e!.id} is numbered on ${e!.rulesVersion}`]),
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

describe("data/synergies.json follows the catalogue to 2026-10-09 rule by rule (#847)", () => {
  const rules = synergies.synergies;
  const onNewRules = rules.filter((s) => s.rulesVersion === NEW);

  it("moves a rule only with a ledger row its numbers hold to, read by its synergy: id", () => {
    // Floor, not a pin: 163 is the issue's count of rules citing no reworded or deleted paragraph.
    expect(onNewRules.length).toBeGreaterThanOrEqual(163);
    const faults = onNewRules.flatMap((s) => {
      if (s.walkedVersion === NEW) return [];
      const row = ledger.synergies[s.id];
      if (!row) return [`${s.id} is on ${NEW} with no row in data/rules-remap-${NEW}/synergies/`];
      // The synergy: id, so a REREAD row that lists a catalogue entry of the same id does not hold for the rule.
      return ledgerFaults({ ...s, id: synergyWho(s.id) }, row).map((f) => `${s.id}: ${f}`);
    });
    expect(faults).toEqual([]);
    expect(Object.keys(ledger.synergies).filter((id) => !onNewRules.some((s) => s.id === id && s.walkedVersion !== NEW))).toEqual([]);
  });

  it("keeps on 2026-07-16 only the rules the remap cannot move, each with the paragraph that stopped it", () => {
    const rows = synergyRows() as { id: string; pins: string[] }[];
    // A rule a re-read has since cleared would show here with no pins: rerun scripts/remap-rules.mjs.
    expect(rows.filter((r) => !r.pins.length).map((r) => r.id)).toEqual([]);
    expect(rows.map((r) => r.id).sort()).toEqual([
      "blade-dancer-choose-relocate", // 811.1.d.2 split, its row lists neither half for the rule
      "ezreal-prodigy-accelerate", // 805.1 deleted
      "hidden-blade-would-die-shield", // .why prints 359.3.e.14.a in its 07-16 form
      "shard-of-undoing-temporary-death", // 477.1.b.1.a deleted
      "svellsongur-copy", // 477.1 reworded, no re-read row
      "temporal-breach-replays-in-place", // 811.1.d.2 split
      "treasure-hoard-temporary-garrison-cycle", // 323.7 split
    ]);
  });

  it("goes back to its 07-16 numbers in the catalogue text the notes readers count", () => {
    const text = catalogueText();
    const back = JSON.parse(text.slice(text.lastIndexOf('{\n  "note": "AUTHORED RULES'))) as { synergies: { id: string; basis: { rules: string[] } }[] };
    const sentinel = (f: { synergies: { id: string; basis: { rules: string[] } }[] }) => f.synergies.find((s) => s.id === "blue-sentinel-hold")!.basis.rules;
    // 07-16 471.2.b ("When you hold") is 10-09 473.2.b, text unchanged.
    expect(sentinel(synergies as never)).toContain("473.2.b");
    expect(sentinel(back)).toContain("471.2.b");
    expect(sentinel(back)).not.toContain("473.2.b");
  });
});
