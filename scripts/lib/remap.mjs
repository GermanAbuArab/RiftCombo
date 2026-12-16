// The remap's per-entry reading (#645), shared by scripts/remap-rules.mjs, which writes what it decides,
// and by the readers that need its verdicts without writing anything (#807): `pinnedEntries()` for the
// tests that used to read the pinned list out of the remap record, and scripts/citers.mjs. The rules
// and reasons are in scripts/remap-rules.mjs's header.
import { citations, fates, hash, legs, parseText, synergyWho, EDITIONS, BOOKS, REF, REREAD, HELD_ON_OLD, CITE_NEW } from "../rules-editions.mjs";
import { loadCombos } from "./combos.mjs";
import fs from "node:fs";

export const FROM = "2026-07-16";
export const TO = "2026-10-09";
const OLD_NUMBERING = new Set(["jhin-fiora-facebreaker-recall"]);
// #658: its notes say issue #89 "says '415.3.a gives Blade Dancer one free readying per turn'"; 10-09
// numbers that paragraph 416.3.a, and the issue still reads 415.3.a.
const ISSUE_QUOTES = new Set(["blade-dancer-irelia-defiant-dance"]);

const read = (v, b) => parseText(fs.readFileSync(EDITIONS[v][b], "utf8"));
const F = {};
export const oldText = {}, newText = {};
const first = (paras) => {
  const m = new Map();
  for (const p of paras) if (!m.has(p.id)) m.set(p.id, p.norm);
  return m;
};
for (const b of BOOKS) {
  const [A, B] = [read(FROM, b), read(TO, b)];
  [oldText[b], newText[b]] = [first(A), first(B)];
  F[b] = new Map();
  for (const r of fates(A, B).rows) if (!F[b].has(r.id)) F[b].set(r.id, r);
}

/** Where an old number goes in one book, cited by the entry `who`: { to } or { pin: reason }. */
function target(book, id, who) {
  const r = F[book].get(id);
  if (!r) return { pin: `${id} is not a ${book} paragraph` };
  if (r.fate === "same") return { to: id };
  if (r.fate === "renumbered" && r.to.includes(" | ")) {
    // Riot prints the same sentence under several numbers (each Mode of Play's "Battlefield Count").
    // The one that sits under where the old parent went is the same paragraph; anything else is a guess.
    const parent = id.replace(/\.[^.]+$/, "");
    const pt = parent !== id ? target(book, parent, who) : {};
    const under = pt.to ? r.to.split(" | ").filter((x) => x.replace(/\.[^.]+$/, "") === pt.to) : [];
    if (under.length === 1) return { to: under[0] };
    return { pin: `${book} ${id}: its text sits at ${r.to} in ${TO}` };
  }
  if (r.fate === "renumbered" || r.fate === "xref") return { to: r.to };
  // A deleted paragraph has no 10-09 counterpart of its own: its row names the paragraph that now
  // says what it said (#653: 429.3.a is 430.2). A reworded one's row may name another number than
  // the diff's nearest match, which pairs 07-16 477.2 "2. Ability-Altering Effects" with 10-09 479.2
  // "2. Trait-Altering Effects" on the shared ordinal (#654: the layer is 479.3). A split one's row
  // names the half each citer's sentence went to (#656: 323.7 is 323.6 and 323.6.a).
  const held = legs(REREAD[book]).filter((l) => l.id === id);
  if ((r.fate === "reworded" || r.fate === "deleted") && held.length) {
    for (const l of held) {
      const as = newText[book].get(l.to);
      if (l.from !== hash(r.old) || as === undefined || l.as !== hash(as)) throw new Error(`REREAD ${book} ${id} (${l.by}) was read on other texts than ${FROM} ${id} and ${TO} ${l.to}`);
    }
    const leg = held.find((l) => !l.ids || l.ids.includes(who));
    if (!leg && REREAD[book][id].into) return { pin: `${book} ${id} split in ${TO} into ${held.map((l) => l.to).join(" and ")}, and its row lists ${who} under neither` };
    // A row that is not a split but holds for some citers only lists them in `ids` (#820: 505.2).
    if (!leg) return { pin: `${book} ${id} re-read for the entries its row lists, and it does not list ${who}` };
    return { to: leg.to, reread: `${book} ${id}` };
  }
  return { pin: `${book} ${id} ${r.fate} in ${TO}` };
}

const LABEL = /\b(Core|CR|Tournament|TR)\b/g;
/** The book a token names: the last book label earlier in its sentence, else its source's title, else the one book that has it. */
function bookOf(c, entry, who) {
  const inB = BOOKS.filter((b) => oldText[b].has(c.tok));
  const start = Math.max(0, ...[". ", "; ", "\n"].map((d) => c.str.lastIndexOf(d, c.at) + 1));
  const labels = [...c.str.slice(start, c.at).matchAll(LABEL)].map((m) => (/^(Core|CR)$/.test(m[1]) ? "core" : "tournament"));
  const said = labels.at(-1);
  if (said && inB.includes(said)) return { book: said };
  const src = /^\.sources\[(\d+)\]/.exec(c.path);
  const title = src ? entry.sources[+src[1]]?.title ?? "" : "";
  const titled = /Tournament Rules/.test(title) && !/Core Rules/.test(title) ? "tournament" : /Core Rules/.test(title) && !/Tournament Rules/.test(title) ? "core" : null;
  if (titled && inB.includes(titled)) return { book: titled };
  if (inB.length === 1) return { book: inB[0] };
  if (!inB.length) return { book: null };
  // Measured at #645: of 41 Tournament-only numbers the catalogue cites, 32 carry a Tournament label
  // within 300 characters and the other 9 sit in entries that name the Tournament Rules elsewhere. An
  // entry that never names them cites the Core Rules.
  if (!/Tournament|\bTR\b/.test(JSON.stringify(entry))) return { book: "core" };
  const [a, b] = [target("core", c.tok, who), target("tournament", c.tok, who)];
  if (a.to !== undefined && a.to === b.to) return { book: "core", guessed: true };
  return { book: "core", pin: `${c.tok} is in both books, its sentence names neither, and the two readings move differently` };
}

const RIOT_TITLE = {
  core: [`Riftbound Core Rules, Last Updated ${FROM} (data/Riftbound-Core-Rules-${FROM}.txt)`, `Riftbound Core Rules, Last Updated ${TO} (data/Riftbound-Core-Rules-${TO}.txt)`],
  tournament: [`(data/Riftbound-Tournament-Rules-${FROM}.txt)`, `(data/Riftbound-Tournament-Rules-${TO}.txt)`],
};

/**
 * A re-read paragraph's 07-16 words, as a quote may print them (any dash, any spacing, either apostrophe,
 * no final period), and the 10-09 words at its `to`, then the same for each 07-16 sentence its row pairs
 * with 10-09 words (`part`, for a quote that stops before the examples); none for a split one, whose
 * whole words no one 10-09 paragraph holds. A quote of 190.3.a.1 prints "Unit's" for the rules' "Unit’s"
 * in 29 of the 32 the catalogue held at #713, and `hash` folds the two already.
 */
const re = (t) => new RegExp(t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/[‐-―−-]/g, "[‐-―−-]").replace(/[’']/g, "[’']").replace(/ /g, "\\s+"), "g");
const wording = (book, id) => {
  const row = REREAD[book][id];
  if (!row.to) return [];
  const bare = (t) => t.replace(/\.$/, "");
  return [[re(bare(F[book].get(id).old)), bare(newText[book].get(row.to))], ...Object.entries(row.part ?? {}).map(([was, now]) => [re(was), now])];
};
/**
 * Whether the string at `path` speaks for itself about the `book` rules: the entry's own prose, or a
 * Riot quote whose title moves to 10-09 with the entry. A hand walk or a post is quoted as written.
 */
const ownWords = (entry, path, book) => {
  const src = /^\.sources\[(\d+)\]\.(\w+)/.exec(path);
  if (!src) return true;
  const s = entry.sources[+src[1]];
  return src[2] === "quote" && s?.kind === "riot" && typeof s.title === "string" && s.title.includes(RIOT_TITLE[book][0]);
};
/** Whether offset `at` of `s` sits inside a quotation: between two straight double quotes, or between “ and ” (#873). */
const quoted = (s, at) => [/"[^"]*"/g, /“[^”]*”/g].some((q) => [...s.matchAll(q)].some((m) => m.index < at && at < m.index + m[0].length));
/** `s` with each re-read paragraph's 07-16 words in its 10-09 words, where `path` speaks for itself. */
const reword = (entry, path, s, rereads) => {
  for (const rr of rereads) {
    const [book, id] = rr.split(" ");
    if (!ownWords(entry, path, book)) continue;
    for (const [re, now] of wording(book, id)) s = s.replace(re, (m) => (m.includes("'") ? now.replace(/’/g, "'") : now)); // the quote keeps its own apostrophe
  }
  return s;
};
/** The dotted numbers `t` cites more often than `s`, with how many more. */
const brought = (s, t) => {
  const n = new Map();
  for (const [x, k] of [[t, 1], [s, -1]]) for (const m of x.matchAll(REF)) n.set(m[0], (n.get(m[0]) ?? 0) + k);
  return [...n].filter(([, k]) => k > 0);
};

/**
 * What the remap decides for one catalogue entry or one synergy rule (#847). `who` is the id the
 * per-id lists (REREAD `ids`, CITE_NEW `ids`, HELD_ON_OLD) name it by: an entry's id, or
 * `synergyWho(id)` for a synergy rule.
 */
export function plan(entry, who = entry.id) {
  const pins = new Set();
  if (OLD_NUMBERING.has(who)) pins.add("quotes a commenter citing an older numbering verbatim");
  if (ISSUE_QUOTES.has(who)) pins.add("quotes an issue's words with a 07-16 number that would change");
  if (HELD_ON_OLD[who]) pins.add(HELD_ON_OLD[who]);
  const edits = []; // { path, at, len, from, to, put? (what is printed, when not `to`) }
  const ledger = new Map(); // new number -> [book, count, hash]
  const moved = new Set();
  const rereads = new Set(); // the REREAD paragraphs this entry cites
  const cites = new Set(); // "<book> <07-16 number>" for every paragraph it cites, a wildcard's block whole
  // A quotation is reproduced as written, whoever is quoted (#873): a number that would change inside
  // "…" or “…” in the entry's own words is never renumbered, and keeps the entry on 07-16 as
  // ISSUE_QUOTES does by id. A source's quote is read by its source's kind, below.
  const edit = (c, e) => {
    if (c.path.startsWith(".sources[") || !quoted(c.str, c.at)) edits.push(e);
    else pins.add(`${c.path} quotes text with ${c.kind === "wild" ? `${c.tok}.x` : c.tok} in it, a ${FROM} number that would change`);
  };
  for (const c of citations(entry)) {
    if (c.kind === "bare" && !BOOKS.some((b) => oldText[b].has(c.tok))) continue; // not a heading: not a citation
    let book, guessed, pin, to;
    if (c.kind === "wild") {
      // `190.x` cites the whole block, so every paragraph under it has to keep its text: 190.3.a.1 is
      // reworded in 10-09, and moving an entry that cites 190.x would claim otherwise. Wildcards name
      // Core blocks; one that is also a Tournament section in an entry that names the Tournament
      // Rules cannot say which.
      const sec = target("core", c.tok, who);
      const block = [...oldText.core.keys()].filter((id) => id === c.tok || id.startsWith(c.tok + "."));
      for (const id of block) cites.add(`core ${id}`);
      const bad = block.filter((id) => target("core", id, who).pin);
      if (oldText.tournament.has(c.tok) && /Tournament|\bTR\b/.test(JSON.stringify(entry))) pins.add(`${c.tok}.x names a block in both books`);
      if (bad.length) pins.add(`${c.tok}.x: core ${bad[0]} ${F.core.get(bad[0])?.fate ?? "is not a paragraph"} in ${TO}`);
      else if (sec.pin) pins.add(`${c.tok}.x: ${sec.pin}`);
      else if (sec.to !== c.tok) edit(c, { path: c.path, at: c.at, len: c.tok.length, from: c.tok, to: sec.to });
      continue;
    }
    // A paragraph new in 10-09 the entry is declared to cite ahead of its move (CITE_NEW, #816) is no
    // 07-16 citation: its ledger row gets it as `added` when the entry moves.
    if (c.kind === "ref" && BOOKS.some((b) => CITE_NEW[b][c.tok]?.ids.includes(who))) continue;
    ({ book, guessed, pin } = bookOf(c, entry, who));
    if (pin) pins.add(pin);
    if (!book) {
      if (c.kind === "ref") pins.add(`${c.tok} resolves in neither ${FROM} book`);
      continue;
    }
    cites.add(`${book} ${c.tok}`);
    const t = target(book, c.tok, who);
    if (t.pin) {
      pins.add(t.pin);
      continue;
    }
    if (t.reread) rereads.add(t.reread);
    to = t.to;
    if (to !== c.tok) {
      moved.add(c.tok);
      if (c.sib) {
        // A shorthand member prints only its last segment, so it can follow only to a number under the
        // prefix its head moves to: 434.1.f/g/h becomes 435.1.f/g/i.
        const head = target(book, c.sib.head, who).to;
        const under = (n) => n.replace(/\.[^.]+$/, "");
        if (head === undefined || under(to) !== under(head)) {
          pins.add(`${c.tok}, in the shorthand after ${c.sib.head}, moves to ${to} and leaves it`);
          continue;
        }
        edit(c, { path: c.path, at: c.at, len: c.sib.seg.length, from: c.tok, to, put: to.slice(under(to).length + 1), guessed });
      } else edit(c, { path: c.path, at: c.at, len: c.tok.length, from: c.tok, to, guessed });
    }
    if (c.kind === "ref" || to !== c.tok) {
      const row = ledger.get(to) ?? [book, 0, hash(oldText[book].get(c.tok))];
      if (row[0] !== book || row[2] !== hash(oldText[book].get(c.tok))) pins.add(`${to} would stand for two different paragraphs`);
      row[1]++;
      ledger.set(to, row);
    }
  }
  const walkPaths = (node, path) =>
    typeof node === "string" ? [[path, node]] : Array.isArray(node) ? node.flatMap((v, i) => walkPaths(v, `${path}[${i}]`)) : node && typeof node === "object" ? Object.entries(node).flatMap(([k, v]) => walkPaths(v, `${path}.${k}`)) : [];
  // A re-read paragraph keeps its number and changes its words, so where the entry prints its 07-16
  // words they become its 10-09 words (reword). A paraphrase that keeps the 07-16 form next to the
  // number cannot be rewritten by text, and would misquote the paragraph the number then names. Next to
  // is either side: "the Attacker takes Focus at 464.2.d" states the deleted task before its number (#659).
  const reworded = new Set();
  for (const [path, s] of walkPaths(entry, "")) {
    let t = s;
    for (const rr of rereads) {
      const u = reword(entry, path, t, [rr]);
      // The 10-09 words may cite a paragraph themselves (204.1.c's "See rule 204.3."): one that kept its
      // number and its text is one more citation for the ledger; any other would need a reading (#714).
      const [book] = rr.split(" ");
      for (const [tok, k] of brought(t, u)) {
        if (F[book].get(tok)?.fate !== "same") {
          pins.add(`${path}: the ${TO} words of ${rr} cite ${tok}, which is not the same paragraph in both editions`);
          continue;
        }
        const row = ledger.get(tok) ?? [book, 0, hash(oldText[book].get(tok))];
        if (row[0] !== book || row[2] !== hash(oldText[book].get(tok))) pins.add(`${tok} would stand for two different paragraphs`);
        row[1] += k;
        ledger.set(tok, row);
      }
      t = u;
    }
    if (t !== s) reworded.add(path);
    for (const rr of rereads) {
      const [book, id] = rr.split(" ");
      const was = REREAD[book][id].was;
      if (!ownWords(entry, path, book)) {
        // A hand walk or a post is quoted as written, so where it prints the 07-16 words of a re-read
        // paragraph they cannot become the 10-09 words, and the entry would print them on 10-09: a
        // walk of 190.3.a.1 with "that battlefield" for 10-09's "that Battlefield" (#716).
        const [[old, now] = []] = wording(book, id);
        if (old && new RegExp(old.source).test(t.replace(re(now), ""))) pins.add(`${path} quotes ${book} ${id} in its ${FROM} words`);
        continue;
      }
      if (!was) continue;
      const num = String.raw`(?<![0-9.])${id.replace(/\./g, "\\.")}(?![0-9a-z]|\.[0-9a-z])`;
      const near = new RegExp(String.raw`${num}[^]{0,120}?(?:${was})|(?:${was})[^]{0,120}?${num}`);
      if (near.test(t)) pins.add(`${path} prints ${book} ${id} in its ${FROM} form`);
    }
  }
  // A string that names the 07-16 edition next to a number that changes would then read wrong. The
  // standard Riot source title is the one exception: it is rewritten with the numbers.
  const numbered = new Set(edits.map((e) => e.path));
  const changedPaths = new Set([...numbered, ...reworded]);
  // A quote is verbatim. Inside a Riot quote the number moves with the text it quotes, which
  // test/source-quotes.test.ts checks against the 10-09 file; a hand walk or a post still prints the
  // 07-16 number, so rewriting it there would misquote the file (7 quotes in 5 entries at #645).
  for (const path of changedPaths) {
    const q = /^\.sources\[(\d+)\]\.quote$/.exec(path);
    if (q && entry.sources[+q[1]]?.kind !== "riot") pins.add(`${path} quotes a non-Riot source verbatim and carries a number that would change`);
  }
  for (const [path, s] of walkPaths(entry, "")) {
    if (!changedPaths.has(path)) continue;
    const rest = s.replace(RIOT_TITLE.core[0], "").replace(RIOT_TITLE.tournament[0], "");
    if (rest.includes(FROM) || /July 16/.test(rest)) pins.add(`${path} names ${FROM} next to ${numbered.has(path) ? "a number" : "a quote"} that would change`);
  }
  return { pins: [...pins], edits, ledger, moved, rereads, cites };
}


export function apply(entry, { edits, rereads }) {
  const byPath = new Map();
  for (const e of edits) (byPath.get(e.path) || byPath.set(e.path, []).get(e.path)).push(e);
  const walk = (node, path) => {
    if (typeof node === "string") {
      let s = node;
      for (const e of (byPath.get(path) || []).sort((a, b) => b.at - a.at)) s = s.slice(0, e.at) + (e.put ?? e.to) + s.slice(e.at + e.len);
      return reword(entry, path, s, rereads);
    }
    if (Array.isArray(node)) return node.map((v, i) => walk(v, `${path}[${i}]`));
    if (node && typeof node === "object") return Object.fromEntries(Object.entries(node).map(([k, v]) => [k, walk(v, `${path}.${k}`)]));
    return node;
  };
  const out = walk(entry, "");
  for (const s of out.sources ?? []) {
    if (s.kind !== "riot" || typeof s.title !== "string") continue;
    const t = s.title.replace(RIOT_TITLE.core[0], RIOT_TITLE.core[1]).replace(RIOT_TITLE.tournament[0], RIOT_TITLE.tournament[1]);
    if (t !== s.title) {
      s.title = t.replace(/Last Updated July 16, 2026/, "Last Updated October 9, 2026");
      if (s.date === FROM) s.date = TO;
    }
  }
  out.rulesVersion = TO;
  return out;
}

// Every entry before #645 was walked against FROM; the walk date is recorded once, apart from the
// numbering, and never moves with it (src/types.ts `walkedVersion`).
export const withWalk = (e) => ("walkedVersion" in e ? e : Object.fromEntries(Object.entries(e).flatMap(([k, v]) => (k === "rulesVersion" ? [[k, v], ["walkedVersion", FROM]] : [[k, v]]))));

/**
 * The entries the remap considers (on 2026-07-16) with what it decides for each, in id order:
 * `{ id, status, pins, cites }`, `pins` empty for an entry that would move. What the remap record's
 * "Pinned entries" list printed, computed from the data instead of read from the record (#807).
 */
export function remapRows(db = loadCombos()) {
  return db.combos.filter((e) => e.rulesVersion === FROM).map((e0) => {
    const e = withWalk(e0);
    const { pins, cites } = plan(e);
    return { id: e.id, status: e.status, pins, cites };
  });
}

/** The entries the remap keeps on 2026-07-16, each with its reasons: `{ id, status, pins }`. */
export const pinnedEntries = (db = loadCombos()) => remapRows(db).filter((r) => r.pins.length).map(({ id, status, pins }) => ({ id, status, pins }));

export { synergyWho };
export const SYNERGIES = "data/synergies.json";
export const readSynergies = () => JSON.parse(fs.readFileSync(new URL(`../../${SYNERGIES}`, import.meta.url), "utf8"));

/** The synergy rules still on 2026-07-16 with what the remap decides for each: `{ id, pins, cites }`. */
export const synergyRows = (file = readSynergies()) =>
  file.synergies.filter((s) => s.rulesVersion === FROM).map((s) => {
    const { pins, cites } = plan(s, synergyWho(s.id));
    return { id: s.id, pins, cites };
  });
