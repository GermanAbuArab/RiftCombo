// The rules editions this repo ships, and the one paragraph parser every reader of them shares (#645).
//
// A combo entry names the edition its rule numbers belong to in `rulesVersion`, and so does each
// synergies.json rule since #847. Since #645 two editions are live: 2026-07-16 (every entry that cites a
// paragraph Riot reworded or deleted in 10-09, kept pinned to the text it was walked against) and
// 2026-10-09 (entries whose every cited paragraph kept its text, remapped by text identity, or was
// reworded and re-read to mean the same, or deleted and re-read at the 10-09 paragraph that now says
// what it said, `REREAD` below).
//
// A paragraph is a line whose first token is a paragraph number, plus every following line up to the
// next one. The anchor is `^\s*` after stripping `\f`, for the reason test/rule-refs.test.ts gives
// (89 headings sit right after a form feed), and U+200B is stripped because the 07-16 Core Rules
// carry eleven of them.
import crypto from "node:crypto";
import fs from "node:fs";
import { loadCombos } from "./lib/combos.mjs";

export const EDITIONS = {
  "2026-07-16": {
    core: "data/Riftbound-Core-Rules-2026-07-16.txt",
    tournament: "data/Riftbound-Tournament-Rules-2026-07-16.txt",
  },
  "2026-10-09": {
    core: "data/Riftbound-Core-Rules-2026-10-09.txt",
    tournament: "data/Riftbound-Tournament-Rules-2026-10-09.txt",
  },
};
export const BOOKS = ["core", "tournament"];

export const ID = String.raw`\d{3}(?:\.(?:\d+[a-z]?|[a-z]))*`;
const HEAD = new RegExp(String.raw`^\s*(${ID})\.?(?=\s|$)`);
/** The tokenizer of test/rule-refs.test.ts: a dotted paragraph number. */
export const REF = /\b\d{3}\.(?:\d+[a-z]?|[a-z])(?:\.(?:\d+[a-z]?|[a-z]))*\b/g;

/** Paragraphs of one extraction, in file order: { id, text, norm, toks }. */
export function parseText(raw) {
  const paras = [];
  let cur = null;
  for (const line of raw.split("\n")) {
    const l = line.replace(/[\f​]/g, "");
    const m = HEAD.exec(l);
    if (m) paras.push((cur = { id: m[1], text: l.trim() }));
    // A compound Riot hyphenates across a line ("Top-" / "Most Card") is one word: six lines in the
    // 10-09 Core Rules, none in 07-16. Joined with a space, 718.3 read "Top- Most" and a verbatim quote
    // of it failed.
    else if (cur) cur.text += (/[A-Za-z]-$/.test(cur.text) && /^\s*[A-Za-z]/.test(l) ? "" : " ") + l.trim();
  }
  for (const q of paras) {
    q.norm = q.text.replace(/\s+/g, " ").trim().replace(new RegExp(String.raw`^${ID}\.?\s*`), "");
    q.toks = new Set(q.norm.toLowerCase().match(/[a-z0-9']+/g) || []);
  }
  return paras;
}

/**
 * A paragraph's text with every rule number replaced, and quote characters, dashes and whitespace
 * folded: equal across a moved cross-reference and nothing else. Case and brackets are NOT folded:
 * an earlier version dropped all punctuation and case and called 11 Core paragraphs cross-reference
 * moves that Riot had in fact reworded ("predict." became "[Predict].", "played" became "Played").
 */
export const skeleton = (s) =>
  s
    .replace(new RegExp(String.raw`\b${ID}\b`, "g"), "#")
    .replace(/[“”"‘’']/g, '"')
    .replace(/[‐-―−]/g, "-")
    .replace(/\s+/g, " ")
    .trim();

/** What the #645 ledger (data/rules-remap-2026-10-09/) stores per cited paragraph: 16 hex of sha256 of its skeleton. */
export const hash = (s) => crypto.createHash("sha256").update(skeleton(s)).digest("hex").slice(0, 16);

/**
 * Paragraphs Riot reworded in 2026-10-09 that a re-read found to mean what they meant in 2026-07-16,
 * and paragraphs it deleted whose rule a re-read found at another 10-09 number, one cluster follow-up
 * of #645 at a time. Per book and 07-16 number: the 10-09 number (`to`: the reworded paragraph, or the
 * one that now says what the deleted one said), the hash of each text the verdict was read on (`from`,
 * `as`; a changed extraction voids the verdict), and the issue that quotes both texts and gives the
 * reasoning (`by`). scripts/remap-rules.mjs moves a citation of one as it moves a renumbered paragraph
 * and rewrites the 07-16 words where a moved entry prints them; `was`, a regex source, is the 07-16 form a
 * paraphrase can keep, which pins an entry that prints it next to the number; `part` pairs a 07-16
 * sentence a quote prints without the rest of the paragraph with the 10-09 words for it (#714). Two
 * rows may share a `to` (429.2 and 429.3.a both read into 430.2): `from` tells them apart, and an entry
 * that cites both stays pinned. A paragraph Riot split in two has `into` in place of `to` and `as`: per 10-09 half, its hash
 * and the entries whose citation that half holds (`ids`); an entry neither lists stays pinned (#656).
 * A row with `to` may list `ids` too, when its re-read holds for some citers only; an entry it does not
 * list stays pinned (#820: 505.2, which a re-walk of each loop found to hold for 13 of its 14).
 * test/rule-refs.test.ts accepts the 10-09 text at `to` for the 07-16 hash the ledger keeps.
 *
 * Each row is a file, data/rereads/<book>/<07-16 number>.json, with its reasoning in `why` (#807), so a
 * re-read adds files and edits no code. A split row names a shared id list below by name (`"ids":
 * "RECALL"`). A file with neither `to` nor `into` records a paragraph re-read and given NO row (`by`,
 * `why`): its citers stay on 07-16, and it is not in REREAD. A book with no directory has no rows.
 */
// The 34 entries that cite 07-16 323.7, by the sentence they cite: its recall of stray gear, runes and
// permanents, or its trashing of hidden cards at a battlefield another player controls (#656).
const RECALL = ["charm-evacuate-conquer", "dauntless-vanguard-repair-specialist-gear-assault", "draven-svellsongur-bloodless-combat-burst", "dunebreaker-trinity-force-hold", "legion-quartermaster-cloth-armor-bounce-value", "pack-of-wonders-treasure-trove", "pakaa-cub-determined-sentry-hidden-anchor", "rell-magnetic-recurve-bow-per-attack"];
const HIDDEN = ["ahri-foxfire-might-threshold", "black-market-broker-bandle-tree-gold", "black-market-broker-spiderling-hidden-gold", "chemtech-cask-broker-double-gold", "frigid-jewel-mushroom-pouch-second-card", "guards-industrialist-ready-soldiers", "gutter-palace-keeper-time-warp", "hwei-move-draw-ready-runes", "jhin-emperors-divide-hidden", "katarina-reckless-hidden-burn", "kharox-tornado-warrior-pack", "leblanc-temporary-plaza", "leona-zealot-stun-lethal-spread", "lillia-smoke-mirrors-sprite-relay", "petal-pixie-keeper-of-masks-might-wall", "radiant-dawn-stun-buff-free-glory", "renata-time-warp-ekko-refresh", "solari-chief-facebreaker-shrine-kill", "sona-viktor-opponent-turn", "spiderling-swarm-grand-plaza", "swift-scout-guerilla-hide-cycle", "teemo-strategist-rabadons-deathcrown-bonus-kill", "teemo-strategist-swift-scout-hidden-flood", "teemo-strategist-undertitan-mind-order-reveal", "tideturner-mega-mech-swap", "tornado-warrior-matriarch-recursion"];
const IDS = { RECALL, HIDDEN };
const byNumber = (a, b) => a.localeCompare(b, "en", { numeric: true });
function readRereads(book) {
  const dir = new URL(`../data/rereads/${book}/`, import.meta.url);
  if (!fs.existsSync(dir)) return {};
  const rows = {};
  for (const key of fs.readdirSync(dir).filter((f) => f.endsWith(".json")).map((f) => f.slice(0, -".json".length)).sort(byNumber)) {
    const f = `${key}.json`;
    const { why, ...row } = JSON.parse(fs.readFileSync(new URL(f, dir), "utf8"));
    const at = `data/rereads/${book}/${f}`;
    if (typeof why !== "string" || typeof row.by !== "string") throw new Error(`${at}: a re-read names its issue in \`by\` and its reasoning in \`why\``);
    if (!row.to && !row.into) continue;
    for (const [half, leg] of Object.entries(row.into ?? {})) {
      if (typeof leg.ids !== "string") continue;
      if (!IDS[leg.ids]) throw new Error(`${at}: ${half} names the id list ${leg.ids}, which scripts/rules-editions.mjs does not define`);
      leg.ids = IDS[leg.ids];
    }
    rows[key] = row;
  }
  return rows;
}
export const REREAD = Object.fromEntries(BOOKS.map((b) => [b, readRereads(b)]));

/**
 * Paragraphs new in 2026-10-09 that an entry moved by the remap may cite (#804). A moved entry's
 * numbers each carry the hash of the 07-16 text they meant (the ledger's `refs`), and a new paragraph
 * has none, so a citation of one is red by design (#698). A row here declares it, per book and 10-09
 * number: the hash of its 10-09 text (`as`; a changed extraction voids it), the issue that reads it
 * (`by`) and the entries allowed to cite it (`ids`): moved ones, or ones still on 07-16 that cite it
 * ahead of their move (#816). scripts/remap-rules.mjs writes each into those entries' ledger rows as
 * `added`, apart from `refs`, an entry still on 07-16 getting it when it moves; test/rule-refs.test.ts
 * accepts the citation only when the hash holds and the number has no paragraph in 07-16.
 */
export const CITE_NEW = {
  core: {
    // 381's "the appropriate Player's Turn" is defined by 381.1 for a controlled source: "that is the
    // controller's Main Phase during an Open State". These seven conclude from 381 that the ability is
    // your-turn only, which in 10-09 is 381.1's half (#715, #804).
    "381.1": {
      as: "cba02da566257806",
      by: "#804",
      ids: ["gutter-palace-reaction-dials", "jinx-rebel-unlicensed-armory-repeatable-shield", "vex-mocking-blast-cone-drag-and-tank", "master-yi-unstoppable-gardens-level-ladder", "udyr-wildman-pit-rookie-modes", "void-drone-sarcophagus-zone-discount", "flash-gem-jammer-move-both-ways"],
    },
    // 355.17.a's two examples finalize a Dune Drake, a unit with no [Reaction], as Here to Help
    // resolves, which carries the point 07-16 358.3.a's deleted Here to Help example made for these
    // two. Both are still on 07-16 (358.3.a), so they cite it ahead of their move (#816).
    "355.17.a": {
      as: "0615f688c46b6d88",
      by: "#816",
      ids: ["rell-magnetic-recurve-bow-per-attack", "karthus-glasc-mixologist-double-reanimate"],
    },
    // 355.17.b makes a play restriction binding at Finalization and takes Perched Grimwyrm as its own
    // example; 07-16 has no such paragraph. The Grimwyrm entry plays it only to a battlefield conquered
    // this turn by it (#809). The Warden-Saboteur entry's Warden half stands on it through R40 (#868):
    // 811.1.d.1 is a restriction, so a face-down unit the Warden also restricts fails to finalize.
    "355.17.b": {
      as: "89d6484cd68a4214",
      by: "#809",
      ids: ["relentless-storm-grimwyrm-mighty-ramp", "warden-saboteur-hidden-lock"],
    },
    // 10-09 rewords the definition of Scoring and deletes "Every instance of Scoring is also an
    // instance of Gaining points": 470.1 makes the two distinct processes and 470.2 says card text's
    // "Score X points" is not Scoring. The Ahri entry concludes that one of its eight points is scored
    // from holding, and the Baron Pit entry that each Hold still gains a point (473.1) (#832).
    "470.1": {
      as: "41c9daa02e180bd1",
      by: "#832",
      ids: ["ahri-trinity-svellsongur-hold", "baron-pit-illaoi-third-battlefield-holds"],
    },
    "470.2": {
      as: "74f51a38c8185732",
      by: "#832",
      ids: ["ahri-trinity-svellsongur-hold"],
    },
    // 103.2.b.5 permits a card with no Domain in any Domain Identity; 07-16's 103.1.b has no such
    // paragraph. The Danger Zone entry stands on it for The Academy, a battlefield with no domain,
    // as a legal [Repeat] granter under the Fury/Mind Mechanized Menace legend (#1002).
    "103.2.b.5": {
      as: "9f0d5671cca7f163",
      by: "#1002",
      ids: ["danger-zone-dangerous-duo-mech-reaction-pump"],
    },
  },
  tournament: {},
};

/** One book's REREAD rows as the 10-09 paragraphs they read into: a row, or each half of a split row with the entries it holds (`ids`). */
/**
 * The id a data/synergies.json rule goes by wherever an id list names entries (REREAD `ids`, CITE_NEW
 * `ids`, HELD_ON_OLD) and in the remap's messages (#847): `synergy:<id>`, the label
 * scripts/rules-diff.mjs gives its citers, so a rule and a catalogue entry that share an id
 * (`leona-zealot-stun-might-collapse` is both) are never read as one.
 */
export const synergyWho = (id) => `synergy:${id}`;

export const legs = (rows) =>
  Object.entries(rows).flatMap(([id, { into, ...r }]) => (into ? Object.entries(into).map(([to, half]) => ({ id, ...r, to, ...half })) : [{ id, ...r }]));

/**
 * Entries that stay on 2026-07-16 whatever their citations, by id, with the reason the remap record
 * prints. scripts/remap-rules.mjs pins each one; test/rule-refs.test.ts fails on one that names another
 * edition. A re-read that clears an entry's last reworded paragraph leaves it here.
 */
// R36 (#706): these entries state the Svellsongur stack count (2^v instances with v Svellsongur) as
// the #45 walk derived it on the 07-16 layers, the Effect Text append (477.2.c) in Layer 2. 10-09
// prints that sentence as 479.3.c in Layer 3 and names Svellsongur's a copy effect of Layer 1
// (479.1.d); what the count is there is R36. The first six had moved by text identity (#645) and
// went back by their ledger rows (#707). R36 = B (2026-11-26: v Svellsongur give v + 1 instances) lifted
// the nine Svellsongur BURSTs of #722, re-walked in docs/phase0/walks/2026-11-26-r36-rewalk-1.md, and the four ALT_WINs and one INFINITE of #723,
// re-walked in docs/phase0/walks/2026-11-26-r36-rewalk-2.md, and the eleven ENGINEs of #724, re-walked in
// docs/phase0/walks/2026-11-26-r36-rewalk-3.md, and the twelve ENGINEs of #725, re-walked in
// docs/phase0/walks/2026-11-26-r36-rewalk-4.md, which leaves none held.
const R36 = "waits on R36 (#706): the Svellsongur stack count was walked on the 2026-07-16 layers";
export const HELD_ON_OLD = Object.fromEntries(
  [
  ].map((id) => [id, R36]),
);

const root = new URL("../", import.meta.url);

/**
 * The #645 ledger as one object, `{ note, from, to, entries, synergies }` with `entries` by id: one file
 * per entry the remap moved in data/rules-remap-2026-10-09/, and the rest in its `_meta.json` (#807);
 * `synergies` by rule id, one file per data/synergies.json rule it moved, in its synergies/ (#847).
 * Written by scripts/remap-rules.mjs.
 */
export function readLedger() {
  const [, NEW] = Object.keys(EDITIONS);
  const dir = new URL(`data/rules-remap-${NEW}/`, root);
  const rows = (d) => {
    if (!fs.existsSync(d)) return {};
    const ids = fs.readdirSync(d).filter((f) => f.endsWith(".json") && !f.startsWith("_")).map((f) => f.slice(0, -".json".length)).sort();
    return Object.fromEntries(ids.map((id) => [id, JSON.parse(fs.readFileSync(new URL(`${id}.json`, d), "utf8"))]));
  };
  return { ...JSON.parse(fs.readFileSync(new URL("_meta.json", dir), "utf8")), entries: rows(dir), synergies: rows(new URL("synergies/", dir)) };
}

const cache = new Map();
/** Paragraphs of one book of one edition, as a Map id -> normalised text (first occurrence wins). */
export function paragraphs(version, book) {
  const key = version + "/" + book;
  if (!cache.has(key)) {
    const path = EDITIONS[version]?.[book];
    if (!path) throw new Error(`no ${book} rules for edition ${version}`);
    const m = new Map();
    for (const p of parseText(fs.readFileSync(new URL(path, root), "utf8"))) if (!m.has(p.id)) m.set(p.id, p.norm);
    cache.set(key, m);
  }
  return cache.get(key);
}

const jac = (x, y) => {
  let i = 0;
  for (const t of x) if (y.has(t)) i++;
  return i / (x.size + y.size - i || 1);
};

/**
 * The fate of every old paragraph in the new edition:
 *   same        same number, same text
 *   renumbered  same text, found under another number (`to` lists every number holding it, " | ")
 *   xref        best fuzzy match differs only in rule numbers, quote characters, dashes or spacing
 *   reworded    best fuzzy match (token Jaccard >= 0.5) differs in words
 *   deleted     no new paragraph matches at >= 0.5
 */
export function fates(A, B) {
  const bById = new Map(B.map((p) => [p.id, p]));
  const bByText = new Map();
  for (const p of B) (bByText.get(p.norm) || bByText.set(p.norm, []).get(p.norm)).push(p.id);
  const used = new Set();
  const out = [];
  for (const p of A) {
    const same = bById.get(p.id);
    if (same && same.norm === p.norm) {
      used.add(p.id);
      out.push({ id: p.id, fate: "same", to: p.id });
      continue;
    }
    const exact = bByText.get(p.norm);
    if (exact) {
      exact.forEach((x) => used.add(x));
      out.push({ id: p.id, fate: "renumbered", to: exact.join(" | "), old: p.norm });
      continue;
    }
    let best = null;
    let bs = 0;
    for (const q of B) {
      if (Math.abs(q.toks.size - p.toks.size) > Math.max(p.toks.size, q.toks.size) * 0.6) continue;
      const s = jac(p.toks, q.toks);
      if (s > bs) [bs, best] = [s, q];
    }
    const sim = +bs.toFixed(2);
    if (best && bs >= 0.5) {
      used.add(best.id);
      out.push({ id: p.id, fate: skeleton(p.norm) === skeleton(best.norm) ? "xref" : "reworded", to: best.id, sim, old: p.norm, new: best.norm });
    } else out.push({ id: p.id, fate: "deleted", to: null, sim, nearest: best?.id ?? null, old: p.norm });
  }
  const added = B.filter((q) => !used.has(q.id)).map((q) => ({ id: q.id, new: q.norm }));
  return { rows: out, added, newIds: new Set(B.map((q) => q.id)), newText: new Map(B.map((q) => [q.id, q.norm])) };
}

/** Fields that hold no rule citation: a URL, a date, a card code. */
const NOT_PROSE = new Set(["url", "date", "accessed", "rulesVersion", "card"]);
/**
 * A bare section number (`470`, `rule 416`), in the citation form of scripts/citation-form.mjs: no
 * preceding hyphen (OGN-304), "#" (issue numbers), letter, digit or dot, no slash after two letters
 * (issues/115), and no following letter, digit or sub-part. It is a citation only when it names a
 * heading, which the caller decides.
 */
const BARE = /(?<![-#=_0-9.A-Za-z$])(?<![A-Za-z]{2}\/)\d{3}(?![0-9a-z%]|\.[0-9a-z])/g;
/**
 * Three-digit numbers that are not rules, measured on the #645 remap: an HTTP status ("returns HTTP
 * 403", "RELAYING the 403") and a count ("cites 702.3 **488 times**"); and a line number in a file
 * ("2026-08-14, lines 452-455", 8 entry files at #843), whose range end is then skipped with it.
 */
const NOT_A_RULE = (s, at, len) =>
  /HTTP/.test(s.slice(Math.max(0, at - 40), at)) || /^\*{0,2}\s*times\b/.test(s.slice(at + len)) || /\blines?\s+$/i.test(s.slice(Math.max(0, at - 10), at));
/**
 * The end of a bare range (`386-388`), which BARE's no-hyphen lookbehind never sees, so a remap moved
 * 386 and left 388 (#843). Read only after a bare start, so a card code (OGN-304) stays out.
 */
const RANGE_END = /-(\d{3})(?![0-9a-z%]|\.[0-9a-z])/y;
/** `190.x`, this project's way of naming a whole block. */
const WILD = /\b(\d{3})((?:\.(?:\d+[a-z]?|[a-z]))*)\.x\b/g;

/**
 * The members a slash shorthand adds after a dotted number, as { seg, at }: `435.1.f/g/h` cites 435.1.g
 * and 435.1.h too, which REF does not see. A member has the shape of the number's last segment, so
 * `369.3/370` stays two numbers and `164.2.a/or` is not a shorthand.
 */
const shorthand = (s, head, end) => {
  const seg = /\.[a-z]$/.test(head) ? "[a-z]" : String.raw`\d{1,2}[a-z]?`;
  const re = new RegExp(String.raw`\/(${seg})(?![0-9a-z])`, "y");
  const out = [];
  re.lastIndex = end;
  for (let m; (m = re.exec(s)); ) out.push({ seg: m[1], at: m.index + 1 });
  return out;
};

/**
 * Every rule-number token in one catalogue entry: { kind: "ref" | "bare" | "wild", tok, path, str, at }.
 * `ref` is the dotted tokenizer above, and each member of a slash shorthand after one, which carries
 * `sib: { head, seg }` and prints only `seg` at `at` (#652: 07-16 434.1.f/g/h is 10-09 435.1.f/g/i);
 * `wild` is `NNN.x`; `bare` is a three-digit section number, the end of a bare range included.
 */
export function citations(entry) {
  const out = [];
  const walk = (node, path, key) => {
    if (typeof node === "string") {
      if (NOT_PROSE.has(key)) return;
      const wild = new Set();
      for (const m of node.matchAll(WILD)) {
        out.push({ kind: "wild", tok: m[1] + m[2], path, str: node, at: m.index });
        wild.add(m.index);
      }
      for (const m of node.matchAll(REF)) {
        if (wild.has(m.index) || /\.x$/.test(m[0])) continue;
        out.push({ kind: "ref", tok: m[0], path, str: node, at: m.index });
        for (const x of shorthand(node, m[0], m.index + m[0].length)) out.push({ kind: "ref", tok: m[0].replace(/[^.]+$/, x.seg), path, str: node, at: x.at, sib: { head: m[0], seg: x.seg } });
      }
      for (const m of node.matchAll(BARE)) {
        if (wild.has(m.index) || NOT_A_RULE(node, m.index, m[0].length)) continue;
        out.push({ kind: "bare", tok: m[0], path, str: node, at: m.index });
        RANGE_END.lastIndex = m.index + m[0].length;
        const end = RANGE_END.exec(node);
        if (end && !NOT_A_RULE(node, end.index + 1, 3)) out.push({ kind: "bare", tok: end[1], path, str: node, at: end.index + 1 });
      }
    } else if (Array.isArray(node)) node.forEach((v, i) => walk(v, `${path}[${i}]`, key));
    else if (node && typeof node === "object") for (const [k, v] of Object.entries(node)) walk(v, `${path}.${k}`, k);
  };
  walk(entry, "", "");
  return out;
}

/**
 * The entries written on the newer rules from the start (#733): on 2026-10-09, walked on neither edition
 * (a candidate's `walkedVersion` is empty), and with no ledger row. They were read on the 10-09 text, so
 * their numbers are 10-09 numbers, as a re-walked entry's are. An entry walked on 07-16 that is on 10-09
 * with no ledger row is not born here, and still fails for want of one: the remap did not move it.
 * Until #807 an entry was also not born when the remap record named it; the record is a generated report
 * now, so a candidate the remap pinned and someone raised to 10-09 by hand reads as born.
 */
export function bornOnNew(db, ledger) {
  const [OLD, NEW] = Object.keys(EDITIONS);
  return new Set(db.combos.filter((e) => e.rulesVersion === NEW && e.walkedVersion !== NEW && e.walkedVersion !== OLD && !ledger[e.id]).map((e) => e.id));
}

/**
 * The combo catalogue (data/combos/) plus data/synergies.json as one text, every rule number in the 2026-07-16 numbering
 * that CLAUDE.md, docs/rules-notes and the walks are written in (#645). The readers that count the
 * catalogue's citations against those (scripts/claude-md-gap.mjs, scripts/uncited-examples.mjs) read
 * this, not the raw file: an entry moved to 2026-10-09 says 103.2.b.1 where 07-16 says another number
 * for the same text, and counting it raw found 15 "rules the notes never carry" that were only that.
 * Each number an entry cites goes back to the one 07-16 paragraph its ledger hash names: one the move
 * rewrote, or else the number itself. An entry walked again by hand on 10-09 (`walkedVersion`, #708)
 * has no ledger row: each of its numbers goes back to the one 07-16 paragraph whose text it holds
 * (the paragraph fates and the REREAD rows, inverted; the same number when it is among several), and
 * a number with no single such paragraph is written `=NNN.x`, which no counter reads as a rule,
 * because counting it would credit a 07-16 paragraph that says something else.
 */
export function catalogueText() {
  const read = (p) => fs.readFileSync(new URL(p, root), "utf8");
  const [OLD, NEW] = Object.keys(EDITIONS);
  const db = loadCombos();
  const { entries: ledger, synergies: synLedger } = readLedger();
  const byHash = {};
  for (const b of BOOKS) {
    byHash[b] = new Map();
    for (const [id, t] of paragraphs(OLD, b)) (byHash[b].get(hash(t)) || byHash[b].set(hash(t), []).get(hash(t))).push(id);
  }
  const TOKEN = /(?<![-#=_0-9.A-Za-z$])\d{3}(?:\.(?:\d+[a-z]?|[a-z]))*(?![0-9a-z])/g;
  // A shorthand member goes back with its head: 435.1.f/g/i is 434.1.f/g/h.
  const backStr = (s, map) => {
    let out = "", last = 0;
    for (const { 0: t, index: at } of s.matchAll(TOKEN)) {
      if (NOT_A_RULE(s, at, t.length)) continue;
      out += s.slice(last, at) + (map.get(t) ?? t);
      last = at + t.length;
      for (const x of shorthand(s, t, last)) {
        const n = t.replace(/[^.]+$/, x.seg), was = map.get(n) ?? n;
        out += s.slice(last, x.at) + was.slice(was.lastIndexOf(".") + 1);
        last = x.at + x.seg.length;
      }
    }
    return out + s.slice(last);
  };
  const back = (node, map, key) =>
    typeof node === "string"
      ? NOT_PROSE.has(key) ? node : backStr(node, map)
      : Array.isArray(node) ? node.map((v) => back(v, map, key))
      : node && typeof node === "object" ? Object.fromEntries(Object.entries(node).map(([k, v]) => [k, back(v, map, k)]))
      : node;
  // The 07-16 numbers each 10-09 number holds the text of: the paragraph fates (same, renumbered,
  // moved cross-reference) and the REREAD rows, inverted. Built only when an entry needs it.
  let inv = null;
  const invert = () => {
    inv = {};
    for (const b of BOOKS) {
      const m = (inv[b] = new Map());
      const add = (to, id) => (m.get(to) || m.set(to, []).get(to)).push(id);
      const ed = (v) => parseText(read(EDITIONS[v][b]));
      for (const r of fates(ed(OLD), ed(NEW)).rows) if (["same", "renumbered", "xref"].includes(r.fate)) for (const to of r.to.split(" | ")) add(to, r.id);
      for (const l of legs(REREAD[b])) add(l.to, l.id);
    }
  };
  const rewalked = (e) => {
    inv ??= (invert(), inv);
    const map = new Map();
    for (const { 0: t, index: at } of JSON.stringify(e).matchAll(TOKEN)) {
      const book = BOOKS.find((b) => inv[b].has(t));
      if (map.has(t) || NOT_A_RULE(JSON.stringify(e), at, t.length)) continue;
      const ids = book ? [...new Set(inv[book].get(t))] : [];
      map.set(t, ids.includes(t) ? t : ids.length === 1 ? ids[0] : `=${t}`);
    }
    return back(e, map, "");
  };
  // One entry or synergy rule, read by `who` (its id, or synergyWho for a rule) with its ledger row;
  // `born` when it was written on the newer rules from the start (bornOnNew).
  const toOld = (e, who, row, born) => {
    if (e.rulesVersion === OLD) {
      // A paragraph new in 10-09 it cites ahead of its move (CITE_NEW, #816) is no 07-16 rule.
      const ahead = BOOKS.flatMap((b) => Object.entries(CITE_NEW[b]).filter(([, d]) => d.ids.includes(who)).map(([num]) => [num, `=${num}`]));
      return ahead.length ? back(e, new Map(ahead), "") : e;
    }
    if (e.walkedVersion === NEW || born) return rewalked(e);
    if (!row) throw new Error(`${who} is on ${e.rulesVersion} with no row in the ledger`);
    const map = new Map();
    for (const [num, [book, , h]] of Object.entries(row.refs)) {
      // 07-16 prints some sentences at several numbers (485.4.a and 487.4.a are one Battlefield-count
      // line), so a number the move rewrote wins, and the number itself only when none did.
      const same = byHash[book].get(h) || [];
      const rewrote = same.filter((id) => row.moved.includes(id));
      const ids = rewrote.length ? rewrote : same.filter((id) => id === num);
      if (ids.length !== 1) throw new Error(`${who}: ${num} has ${ids.length} ${OLD} paragraphs with its text (${ids.join(", ")})`);
      map.set(num, ids[0]);
    }
    // A paragraph new in 10-09 (CITE_NEW, #804) has no 07-16 paragraph to go back to.
    for (const num of Object.keys(row.added ?? {})) map.set(num, `=${num}`);
    return back(e, map, "");
  };
  const born = bornOnNew(db, ledger);
  db.combos = db.combos.map((e) => toOld(e, e.id, ledger[e.id], born.has(e.id)));
  // Each synergy rule by its own edition (#847), the way an entry goes back.
  const syn = JSON.parse(read("data/synergies.json"));
  syn.synergies = syn.synergies.map((s) =>
    toOld(s, synergyWho(s.id), synLedger[s.id], s.rulesVersion === NEW && s.walkedVersion !== NEW && s.walkedVersion !== OLD && !synLedger[s.id]),
  );
  return JSON.stringify(db, null, 2) + "\n" + JSON.stringify(syn, null, 2) + "\n";
}
