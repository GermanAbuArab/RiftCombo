// Move catalogue entries from the 2026-07-16 rules to the 2026-10-09 rules BY TEXT IDENTITY (#645).
//
//   node scripts/remap-rules.mjs --dry     print what would move and why the rest stays, write nothing
//   node scripts/remap-rules.mjs           rewrite the moved entries' files, the ledger and the report
//   node scripts/remap-rules.mjs --run '#<issue>'   the same, with the run's issue named in the report
//
// The ruling on #645 (orch-meta-34, comment 6925629383, narrowed on 6925697815): only citations whose
// paragraph text is identical in both editions (renumbered) or differs only in a moved cross-reference
// (xref) are remapped, and never by number. A cluster follow-up of #645 that re-reads a reworded
// paragraph and finds its meaning held, or finds a deleted paragraph's rule at another 10-09 number,
// adds a file under data/rereads/<book>/ (read into `REREAD` by scripts/rules-editions.mjs; #807), and its
// citations then move the same way. The data marks the edition per ENTRY (`rulesVersion`), so
// the pin is per entry: an entry that cites any paragraph Riot reworded or deleted keeps every number
// and `rulesVersion: "2026-07-16"`, and an entry whose every citation kept its text moves whole.
// data/synergies.json marks the edition per RULE the same way since #847, and the remap reads each
// rule still on 07-16 as it reads an entry, by the id `synergy:<id>` (synergyWho in scripts/lib/remap.mjs)
// for the per-id lists, and rewrites the file with the rules it moves.
//
// An entry also stays pinned when moving it cannot be done by text identity alone:
//   - several numbers hold the cited text in 10-09 (`to` has a " | ") and none of them is the only one
//     under where the old parent paragraph went, so there is no single target;
//   - a number exists in both books, its sentence names neither, the entry names the Tournament Rules
//     somewhere, and the two readings move differently (an entry that never names them cites Core);
//   - a string names the 07-16 edition next to a number that would change (a walk title, a note);
//   - a quotation would stop matching the 10-09 text (listed in QUOTE_PINS, found by
//     test/source-quotes.test.ts on the first run: a rule number INSIDE Riot's own words);
//   - a dotted number resolves in neither 07-16 book (the old-numbering quote in OLD_NUMBERING);
//   - a string quotes an issue's words, translated, with a 07-16 number in them that would change
//     (ISSUE_QUOTES): the number is the issue's and stays as the issue wrote it;
//   - a string in the entry's own words holds a quotation, between "…" or “…”, with a 07-16 number in
//     it that would change (#873): whoever is quoted, the number is theirs and stays as written;
//   - its id is held on 07-16 with a reason (HELD_ON_OLD in scripts/rules-editions.mjs): a walk made
//     on the 07-16 rules that the same words in 10-09 do not settle (#707: R36, #706).
//
// An entry walked again BY HAND on the 10-09 rules (`walkedVersion: "2026-10-09"`, #708) is outside
// the remap: its numbers come from the walk, not from text identity, so it has no ledger row (a row
// an earlier run wrote for it is dropped) and the report lists it under its own heading with the walk
// that moved it. Those are the entries a pin by a reworded paragraph can only leave through.
//
// Output, one file per unit so two batches touch only their own entries (#807): each moved entry's
// data/combos/<id>.json; data/rules-remap-2026-10-09/<id>.json, the ledger row test/rule-refs.test.ts
// reads (per remapped entry or synergy rule, a synergy rule's under synergies/<id>.json, the old numbers it moved and, per cited number, the book and a hash of
// the 07-16 text it meant, and per declared paragraph new in 10-09 (CITE_NEW, #804) the book and a
// hash of its 10-09 text), with the ledger's note in _meta.json; and `RECORD` below, a
// gitignored report of every entry moved or pinned and why. A file whose text would not change is
// not written, and a ledger row whose entry left the ledger is deleted.
import fs from "node:fs";
import { hash, legs, readLedger, BOOKS, REREAD, CITE_NEW } from "./rules-editions.mjs";
import { FROM, TO, plan, apply, withWalk, oldText, newText, readSynergies, synergyWho, SYNERGIES } from "./lib/remap.mjs";
import { comboPath, loadCombos, serialize, writeIfChanged } from "./lib/combos.mjs";

const DRY = process.argv.includes("--dry");
const RUN = process.argv.includes("--run") ? process.argv[process.argv.indexOf("--run") + 1] : null;
if (RUN !== null && !/^#\d+$/.test(RUN)) throw new Error(`--run takes the run's issue, '#<issue>', not ${RUN}`);

const db = loadCombos();
const rows = [];
const LEDGER_DIR = `data/rules-remap-${TO}`;
// A rerun considers only the entries still on FROM, so the rows of the entries an earlier run moved
// are carried over rather than dropped.
const kept = readLedger();
const LEDGER = { note: "", from: FROM, to: TO, entries: Object.fromEntries(Object.entries(kept.entries).filter(([id]) => db.combos.some((e) => e.id === id && e.rulesVersion === TO && e.walkedVersion !== TO))) };
let movedN = 0;
db.combos = db.combos.map((e0) => {
  const e = withWalk(e0);
  if (e.rulesVersion !== FROM) return e;
  const p = plan(e);
  rows.push({ id: e.id, status: e.status, ...p });
  if (p.pins.length) return e;
  movedN++;
  LEDGER.entries[e.id] = {
    moved: [...p.moved].sort(),
    refs: Object.fromEntries([...p.ledger].sort(([a], [b]) => a.localeCompare(b, "en", { numeric: true }))),
  };
  return apply(e, p);
});

// The synergy rules (#847): the same reading and the same ledger, one row per moved rule under
// synergies/, so a rule and a catalogue entry that share an id keep their own rows.
const syn = readSynergies();
const synRows = [];
const SYN_LEDGER = Object.fromEntries(Object.entries(kept.synergies).filter(([id]) => syn.synergies.some((s) => s.id === id && s.rulesVersion === TO && s.walkedVersion !== TO)));
syn.synergies = syn.synergies.map((s) => {
  if (s.rulesVersion !== FROM) return s;
  const p = plan(s, synergyWho(s.id));
  synRows.push({ id: s.id, ...p });
  if (p.pins.length) return s;
  SYN_LEDGER[s.id] = {
    moved: [...p.moved].sort(),
    refs: Object.fromEntries([...p.ledger].sort(([a], [b]) => a.localeCompare(b, "en", { numeric: true }))),
  };
  return apply(s, p);
});

// Paragraphs new in 10-09 that a moved entry may cite (CITE_NEW, #804): their own field of the row,
// rebuilt on every run, never in `refs`, whose hashes are 07-16 text. An entry still on FROM that
// cites one ahead of its move (#816) has no row yet: its row gets it when it moves.
for (const row of [...Object.values(LEDGER.entries), ...Object.values(SYN_LEDGER)]) delete row.added;
for (const book of BOOKS)
  for (const [num, { as, by, ids }] of Object.entries(CITE_NEW[book])) {
    if (oldText[book].has(num)) throw new Error(`CITE_NEW ${book} ${num} (${by}) is a ${FROM} paragraph, not one new in ${TO}`);
    if (!newText[book].has(num) || hash(newText[book].get(num)) !== as) throw new Error(`CITE_NEW ${book} ${num} (${by}) was read on another text than ${TO} ${num}`);
    for (const id of ids) {
      const rule = syn.synergies.find((s) => synergyWho(s.id) === id);
      const row = rule ? SYN_LEDGER[rule.id] : LEDGER.entries[id];
      if (!row && (rule ? rule.rulesVersion === FROM : db.combos.some((e) => e.id === id && e.rulesVersion === FROM))) continue;
      if (!row) throw new Error(`CITE_NEW ${book} ${num} (${by}) names ${id}, which has no ledger row`);
      (row.added ??= {})[num] = [book, as];
    }
  }

const pinned = rows.filter((r) => r.pins.length);
const reasons = new Map();
for (const r of pinned) for (const x of r.pins) {
  const k = x.replace(/^(core|tournament) \S+ (reworded|deleted).*/, "$1 paragraph $2 in " + TO).replace(/^\S+ is in both books.*/, "number in both books, sentence names neither, readings differ").replace(/^\S+ names .* a number that .*/, "a string names 07-16 next to a changing number").replace(/^\S+ names .* a quote that .*/, "a string names 07-16 next to a re-read quote").replace(/^\S+ prints .* form$/, "a string prints a re-read paragraph in its 07-16 form").replace(/^\S+ quotes a non-Riot source.*/, "a non-Riot quotation carries a number that would change").replace(/^\S+ quotes text with \S+ in it, .*/, "a quotation in the entry's own words carries a number that would change").replace(/^\S+ quotes (?:core|tournament) \S+ in its \S+ words$/, "a non-Riot quotation prints a re-read paragraph in its 07-16 words").replace(/^\S+\.x: core \S+ (reworded|deleted).*/, "a block citation (NNN.x) covers a paragraph $1 in " + TO).replace(/^(core|tournament) \S+: its text sits at.*/, "text at several numbers in " + TO).replace(/^\S+, in the shorthand after .* and leaves it$/, "a slash shorthand member moves away from its head").replace(/^(core|tournament) \S+ split in .*/, "$1 paragraph split in " + TO + ", the entry listed under neither half").replace(/^(core|tournament) \S+ re-read for the entries its row lists.*/, "$1 paragraph re-read for the entries its row lists, the entry not listed");
  reasons.set(k, (reasons.get(k) || new Set()).add(r.id));
}
for (const [k, ids] of reasons) reasons.set(k, ids.size);
const guessed = rows.filter((r) => !r.pins.length).flatMap((r) => r.edits.filter((e) => e.guessed).map((e) => `${r.id}: ${e.from} -> ${e.to}`));
const bare = rows.filter((r) => !r.pins.length).flatMap((r) => r.edits.filter((e) => /^\d{3}$/.test(e.from)).map((e) => ({ id: r.id, ...e })));
console.log(JSON.stringify({ considered: rows.length, moved: movedN, movedVerified: rows.filter((r) => !r.pins.length && r.status === "verified").length, pinned: pinned.length, pinnedVerified: pinned.filter((r) => r.status === "verified").length, edits: rows.filter((r) => !r.pins.length).reduce((n, r) => n + r.edits.length, 0), bareEdits: bare.length, guessedCore: guessed.length }));
console.log([...reasons].sort((a, b) => b[1] - a[1]).map(([k, v]) => `  ${v}  ${k}`).join("\n"));
// The synergy rules it could not move, each with what stopped it (#847).
const synPinned = synRows.filter((r) => r.pins.length);
console.log(JSON.stringify({ synergiesConsidered: synRows.length, synergiesMoved: synRows.length - synPinned.length, synergiesPinned: synPinned.length }));
console.log(synPinned.map((r) => `  synergy ${r.id}: ${r.pins.join("; ")}`).join("\n"));

if (DRY && process.argv.includes("--why")) { const c = new Map(); for (const r of pinned) for (const x of r.pins) c.set(x, (c.get(x) || 0) + 1); console.log([...c].sort((a, b) => b[1] - a[1]).slice(0, 40).map(([k, v]) => v + "  " + k).join("\n")); }
if (DRY) {
  if (process.argv.includes("--bare")) {
    const s = loadCombos().combos;
    for (const b of bare) {
      const e = s.find((x) => x.id === b.id);
      const str = b.path.split(/\.|\[|\]/).filter(Boolean).reduce((n, k) => n?.[k], e);
      console.log(`${b.from}->${b.to} | ${str.slice(Math.max(0, b.at - 40), b.at + 12).replace(/\n/g, " ")}`);
    }
  }
  process.exit(0);
}

LEDGER.note =
  "Generated by scripts/remap-rules.mjs (#645). One file per catalogue entry moved from the 2026-07-16 rules to the 2026-10-09 rules by text identity, or across a reworded paragraph a re-read found to mean the same (`REREAD` in scripts/rules-editions.mjs, read from data/rereads/), named for the entry's id; this note is _meta.json (#807). `moved`: the 07-16 numbers the move rewrote. `refs`: per number the entry cites after the move, [book, occurrences, hash of the 07-16 paragraph text it meant (`hash` in scripts/rules-editions.mjs: rule numbers replaced, quote characters, dashes and spacing folded)]. test/rule-refs.test.ts re-hashes each number in the 10-09 book and fails on a mismatch that no REREAD row reads from this hash to that text, fails when the entry cites a number fewer times than `occurrences` (a floor: an edit may add citations, and one that drops a citation lowers its count here), and fails on a `moved` number with no row, so a 07-16 number left in a moved entry goes red even where 10-09 reused it for other text. `added` (#804): per paragraph new in 10-09 that `CITE_NEW` in scripts/rules-editions.mjs lets the entry cite, [book, hash of its 10-09 text]; the test accepts it only while that hash holds and 07-16 has no paragraph at that number. Rerunning the script considers only entries still on 2026-07-16 and keeps these rows. A data/synergies.json rule moved the same way has its row, of the same shape, in synergies/<id>.json (#847).";

// Write only what changed (#807): an entry's file, a ledger row, the note; a row whose entry left the
// ledger (walked again by hand on TO) is deleted.
let written = 0;
for (const e of db.combos) written += writeIfChanged(comboPath(e.id), serialize(e));
for (const [id, row] of Object.entries(LEDGER.entries)) written += writeIfChanged(`${LEDGER_DIR}/${id}.json`, serialize(row, 1));
written += writeIfChanged(`${LEDGER_DIR}/_meta.json`, serialize({ note: LEDGER.note, from: FROM, to: TO }, 1));
written += writeIfChanged(SYNERGIES, serialize(syn));
fs.mkdirSync(`${LEDGER_DIR}/synergies`, { recursive: true });
for (const [id, row] of Object.entries(SYN_LEDGER)) written += writeIfChanged(`${LEDGER_DIR}/synergies/${id}.json`, serialize(row, 1));
for (const [dir, rows] of [[LEDGER_DIR, LEDGER.entries], [`${LEDGER_DIR}/synergies`, SYN_LEDGER]])
  for (const f of fs.readdirSync(dir)) {
    if (f.startsWith("_") || !f.endsWith(".json") || rows[f.slice(0, -".json".length)]) continue;
    fs.unlinkSync(`${dir}/${f}`);
    written++;
  }
console.log(`${written} files written or deleted`);

// The report is rebuilt from the data on every run and is not tracked (#807): an entry moved by an
// earlier run is listed with the 07-16 numbers its ledger row says it moved; the from -> to pairs and
// the numbers read as Core by default are known only to the run that makes a move, so they are printed
// for this run's moves only.
const RECORD = "docs/rules-diff/remap-2026-10-09.md";
const label = RUN ?? "this run";
const movedNow = rows.filter((r) => !r.pins.length);
const earlier = Object.keys(LEDGER.entries).filter((id) => !movedNow.some((r) => r.id === id));
const status = new Map(db.combos.map((e) => [e.id, e.status]));
const verified = (ids) => ids.filter((id) => status.get(id) === "verified").length;
const onTo = Object.keys(LEDGER.entries);
const rewalked = db.combos.filter((e) => e.walkedVersion === TO);
const walkOf = (e) => e.sources.filter((s) => s.kind === "manual-walk").at(-1)?.title ?? "no manual-walk source";
const rereadRows = BOOKS.flatMap((b) => legs(REREAD[b]).map((r) => `| ${b} ${r.id} | ${r.to} | ${r.by} |`));

const md = [
  `# Catalogue entries moved to the ${TO} rules, and the ones pinned to ${FROM}`,
  "",
  `Generated by \`node scripts/remap-rules.mjs\` (#645), rebuilt from the data on every run and not tracked (#807). Paragraph fates: [2026-07-16-to-2026-10-09.md](2026-07-16-to-2026-10-09.md).`,
  "",
  `- On ${TO}: ${onTo.length} (${verified(onTo)} verified); their numbers name ${TO} paragraphs with the same text, or with a reworded text a re-read found to mean the same, or with the text a re-read found to say what a deleted paragraph said`,
  `- Re-walked on ${TO}: ${rewalked.length} (${rewalked.filter((e) => e.status === "verified").length} verified); walked by hand on the ${TO} text, outside the ledger`,
  `- Pinned to ${FROM}: ${pinned.length} (${pinned.filter((r) => r.status === "verified").length} verified); their numbers still name ${FROM} paragraphs, and the site shows them as written`,
  `- ${label === "this run" ? "This run" : `This run (${label})`}: considered ${rows.length} on ${FROM}, moved ${movedN} (${movedNow.filter((r) => r.status === "verified").length} verified)`,
  "",
  "## Reworded or deleted paragraphs re-read and held",
  "",
  `A citation of one moves as a renumbered paragraph does; a deleted one's ${TO} number is the paragraph that now says what it said. data/rereads/ holds both texts' reading, and the issue the reasoning.`,
  "",
  ...(rereadRows.length ? ["| " + FROM + " | " + TO + " | read on |", "|---|---|---|", ...rereadRows] : ["none"]),
  "",
  "## Why entries stay pinned (an entry can have several reasons)",
  "",
  "| entries | reason |",
  "|---:|---|",
  ...[...reasons].sort((a, b) => b[1] - a[1]).map(([k, v]) => `| ${v} | ${k} |`),
  "",
  "## Numbers read as Core Rules by default in this run",
  "",
  "These numbers exist in both books, their sentence names neither, and both readings move to the same number, so the reading does not change the result.",
  "",
  ...(guessed.length ? guessed.map((g) => `- ${g}`) : ["none"]),
  "",
  `## Moved entries (${onTo.length})`,
  "",
  ...earlier.map((id) => `- \`${id}\` [${status.get(id)}]: moved ${LEDGER.entries[id].moved.join(", ") || "no numbers"}`),
  ...movedNow.map((r) => `- \`${r.id}\` [${r.status}]: ${r.edits.length ? [...new Map(r.edits.map((e) => [e.from, e.to]))].map(([a, b]) => `${a} -> ${b}`).join(", ") : "no number changes"}${r.rereads.size ? `; re-read: ${[...r.rereads].join(", ")} (${label})` : ""}`),
  "",
  `## Re-walked on ${TO} (${rewalked.length})`,
  "",
  ...(rewalked.length ? rewalked.map((e) => `- \`${e.id}\` [${e.status}]: ${walkOf(e)}`) : ["none"]),
  "",
  `## Pinned entries (${pinned.length})`,
  "",
  ...pinned.map((r) => `- \`${r.id}\` [${r.status}]: ${r.pins.join("; ")}`),
  "",
  `## Synergy rules (data/synergies.json, #847)`,
  "",
  `- On ${TO}: ${Object.keys(SYN_LEDGER).length}; this run moved ${synRows.length - synPinned.length} of the ${synRows.length} it considered on ${FROM}`,
  `- Pinned to ${FROM}: ${synPinned.length}`,
  "",
  ...synPinned.map((r) => `- \`${r.id}\`: ${r.pins.join("; ")}`),
  "",
];
fs.writeFileSync(RECORD, md.join("\n"));
