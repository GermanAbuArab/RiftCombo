#!/usr/bin/env node
// Build data/cards.json from Riot's public gallery content API, then apply
// data/errata.json (text changes Riot announced but has not reprinted) and
// resolve data/legality.src.json (names) to data/legality.json (card codes).
//
//   node scripts/build-cards.mjs            # fetch live
//   node scripts/build-cards.mjs --from DIR # reuse saved api_page_*.json in DIR
//
// The API is the same one playriftbound.com/en-us/card-gallery uses for SSR.
// It carries a separate `effect` field for Equipment (the text granted to the
// equipped unit), which the RiftScribe mirror drops entirely — that omission
// hid the Eye of the Herald engine from the Phase 0 hunt.

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join, dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
// RIFTCOMBO_DATA_DIR (#735) points the build at another copy of data/: scripts/refresh-check.mjs
// --dry-run rebuilds into a temp copy so the working tree stays clean.
const DATA = process.env.RIFTCOMBO_DATA_DIR ? resolve(process.env.RIFTCOMBO_DATA_DIR) : join(ROOT, "data");
const API =
  "https://content.publishing.riotgames.com/publishing-content/v2.0/public/channel/riftbound_website/list/riftbound_gallery_cards";
const UA = "RiftCombo/0.1 (personal fan project; +https://github.com/GermanAbuArab)";
// One page holds the whole gallery (#881). Riot pages by offset over an order that is not stable
// between requests: read 2026-12-10 at 200 a page, three of five full reads carried a printing on
// two pages and lost another, while a single request at 2000 or 5000 returned all 1408 every time.
// The loop below still pages if the gallery ever outgrows this.
export const PAGE = 5000;

const args = process.argv.slice(2);
const fromDir = args.includes("--from") ? args[args.indexOf("--from") + 1] : null;

async function fetchPage(from) {
  if (fromDir) {
    return JSON.parse(readFileSync(join(fromDir, `api_page_${from}.json`), "utf8"));
  }
  const url = `${API}?locale=en_US&from=${from}&limit=${PAGE}`;
  const res = await fetch(url, { headers: { "User-Agent": UA, Accept: "application/json" } });
  if (!res.ok) throw new Error(`${url} -> HTTP ${res.status}`);
  return res.json();
}

export async function fetchAll() {
  const first = await fetchPage(0);
  const total = first.metadata.totalItems;
  const items = [...first.data];
  // Step by the limit the page was read at (the API echoes it), so a --from directory saved at
  // another page size is still read whole.
  const step = first.metadata.limit;
  if (!Number.isInteger(step) || step <= 0) throw new Error(`gallery: page 0 echoes limit ${JSON.stringify(step)}, cannot page`);
  for (let from = step; from < total; from += step) {
    const page = await fetchPage(from);
    items.push(...page.data);
  }
  return { items, updatedAt: first.metadata.resultsUpdatedAt };
}

// --- normalization ----------------------------------------------------------

const stripHtml = (html) =>
  html
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/p>\s*<p>/gi, "\n")
    // Modal abilities ship as <ul><li>; stripping the tags bare glues the modes into one
    // clause ("...this turn —Ready 2 runes.Channel 1 rune exhausted."). Keep the bullets.
    .replace(/<li>/gi, "\n\u2022 ")
    .replace(/<[^>]+>/g, "")
    // Riot's only entities are &gt; and &quot;; the rest are decoded because they are cheap
    // to cover. &quot; must run before &amp; so a literal "&amp;quot;" is not double-decoded.
    .replace(/&quot;/g, '"')
    .replace(/&gt;/g, ">")
    .replace(/&lt;/g, "<")
    .replace(/&amp;/g, "&")
    .replace(/&nbsp;/g, " ")
    .replace(/[ \t]+\n/g, "\n")
    .trim();

const rich = (field) => (field?.richText?.body ? stripHtml(field.richText.body) : null);
const val = (field) => (field?.value && typeof field.value === "object" ? field.value.id : field?.value ?? null);
const num = (field) => {
  const v = val(field);
  return v === null || v === undefined ? null : Number(v);
};

// "OGN-002/298" -> "OGN-002"; "UNL-079a/219" -> "UNL-079a"; "VEN-R01" -> "VEN-R01"
const shortCode = (publicCode) => publicCode.split("/")[0];
// "UNL-079a" -> { base: "UNL-079", variant: "a" }; "SFD-227*" (alt-art) -> variant "*";
// "VEN-SP3", "UNL-T01", "VEN-R04" (special / token / rune prefixes) -> no variant.
const splitVariant = (code) => {
  const m = code.match(/^([A-Z]{3}-(?:[A-Z]*\d+))([a-z*]?)$/);
  if (!m) throw new Error(`unparseable code ${code}`);
  return { base: m[1], variant: m[2] || "" };
};

// #660: since 2026-11 the gallery ships the epithet as a separate `subtitle` ("Draven" +
// "Vanquisher"), where it used to ship one `name` ("Draven, Vanquisher"). Every name in the pool,
// errata, legality, signature and every saved deck uses the joined form, so it is rebuilt here:
// - a Signature card's subtitle is the champion it belongs to ("Tibbers" + "Annie"), not part of
//   its name, which stays bare as it always was;
// - a legend's subtitle ("Dark Child" + "Starter") is joined with " - ", the gallery's old spelling
//   of the four Proving Grounds legends (normalizeName in src/cards.ts accepts ", Starter" too);
// - any other subtitle is joined with ", ".
// Measured over the 1189 printings built before the change: this reproduces 1186 names exactly;
// the other three are Riot's renames (OGS-004/009 "Yi" -> "Master Yi", VEN-T04 "Recruit (NX)" ->
// "Recruit"), listed on #660.
const isSignature = (item) => (item.cardType.superType ?? []).some((t) => t.id === "signature");
// #695: a token is what the gallery's `superType` says, not a card with no domain. Read 2026-11-26 it
// marks 14 items "token" (12 units, gear and typeless helpers, 2 battlefields), and RAD-167 Neeko,
// Blending In ("Neutral cards can go in decks of any Domain") is the one domainless card besides
// the battlefields that it does not mark.
const isToken = (item) => (item.cardType.superType ?? []).some((t) => t.id === "token");
export function displayName(item) {
  if (!item.subtitle || isSignature(item)) return item.name;
  const sep = item.cardType.type.some((t) => t.id === "legend") ? " - " : ", ";
  return `${item.name}${sep}${item.subtitle}`;
}

// #660: since 2026-11 the gallery also fills `might` on Equipment with the same number as
// `mightBonus` (all 40 Equipment printings, read 2026-11-16; `might` was null on every gear until
// then). A gear has no Might of its own, and `might` is what the corpus prints as `M` and the web
// shows as a unit's Might, so a gear keeps `might: null` and the bonus stays in `mightBonus`. A gear
// whose two numbers differ would be a new shape, so it fails the build instead of being guessed.
// It reads the normalized card after applyGalleryFixes (#664), because the gallery types some
// Radiance units as gear (RAD-120 Meticulous Restorationist: gear with Might 2 and no bonus).
// A card that is a unit and a gear (VEN-058 Patched Porobot prints UNIT GEAR, Might 2, no bonus;
// #692) keeps its Might: it is a unit's own.
export function gearMight(card) {
  if (card.might === null || !card.type.includes("gear") || card.type.includes("unit")) return card.might;
  if (card.might !== card.mightBonus) throw new Error(`${card.publicCode}: gear might ${card.might} differs from mightBonus ${card.mightBonus}`);
  return null;
}

function normalize(item) {
  const code = shortCode(item.publicCode);
  const { base, variant } = splitVariant(code);
  return {
    id: item.id,
    code,
    base,
    variant,
    publicCode: item.publicCode,
    name: displayName(item),
    set: item.set.value.id,
    collectorNumber: item.collectorNumber,
    type: item.cardType.type.map((t) => t.id),
    token: isToken(item),
    rarity: val(item.rarity),
    // Riot lists domainless cards (battlefields, tokens) as "colorless"; we model that as no domain,
    // which is what Domain Identity's subset rule needs.
    domains: (item.domain?.values ?? []).map((d) => d.id).filter((d) => d !== "colorless"),
    energy: num(item.energy),
    power: num(item.power),
    might: num(item.might),
    mightBonus: num(item.mightBonus),
    text: rich(item.text),
    effect: rich(item.effect),
    tags: item.tags?.tags ?? [],
    orientation: item.orientation,
    artist: (item.illustrator?.values ?? []).map((a) => a.label).join(", ") || null,
    image: item.cardImage?.url ?? null,
  };
}

// --- gallery fixes (#664) ----------------------------------------------------
//
// Riot's gallery ships Radiance with the wrong type, domain or tags on most of its printings, while
// its text, cost, Might and name are right: read 2026-11-23, 111 of its 189 base cards disagree with
// Riot's own printed card image (Bushwhack Trap RAD-108 is a Chaos gear on the card and a Fury unit
// in the gallery). data/gallery-fixes.json names, per base, the value the gallery ships and the value
// the card prints, with the image it was read from. Like the errata overlay it only replaces what it
// names, and it fails the build the moment the gallery ships anything else, so an entry is deleted
// when Riot corrects the data instead of silently overriding a newer value. Card text is never
// touched here: that is the errata overlay's, with Riot's own announcement as the source.
//
// `image` joined the fixable fields with #893: the 2026-12-14 read ships 17 landscape battlefields as
// the card turned 90 degrees inside a 744x1039 portrait canvas, which every renderer keyed on
// `orientation` would draw on its side. Their entries pin the upright scan the gallery shipped before.

const FIXABLE = new Set(["type", "domains", "tags", "image"]);

export function applyGalleryFixes(cards, fixes) {
  const seen = new Set();
  for (const e of fixes) {
    if (seen.has(e.base)) throw new Error(`gallery-fixes: ${e.base} is listed twice`);
    seen.add(e.base);
    const fields = Object.keys(e.printed);
    if (fields.join() !== Object.keys(e.gallery).join()) throw new Error(`gallery-fixes: ${e.base} gallery and printed must name the same fields`);
    for (const f of fields) if (!FIXABLE.has(f)) throw new Error(`gallery-fixes: ${e.base} names field ${f}; only ${[...FIXABLE].join(", ")} are fixed here`);
    const targets = cards.filter((c) => c.base === e.base);
    if (targets.length === 0) throw new Error(`gallery-fixes: no printing of ${e.base}`);
    for (const c of targets) {
      for (const f of fields) {
        const now = JSON.stringify(c[f]);
        if (now === JSON.stringify(e.printed[f])) {
          throw new Error(`gallery-fixes: ${c.code} ${f}: the gallery now ships the printed value; delete the entry's ${f}`);
        }
        if (now !== JSON.stringify(e.gallery[f])) {
          throw new Error(`gallery-fixes: ${c.code} ${f} is ${now}, the entry expects ${JSON.stringify(e.gallery[f])}`);
        }
        c[f] = e.printed[f];
      }
      c.galleryFix = { fields, read: e.read, source: e.source };
    }
  }
}

// The web draws a card by its `orientation` and crops it by the WxH its image's filename carries
// (web/decks.ts), so the two must agree: a landscape card is wider than tall (#893).
export function checkImageOrientation(cards) {
  for (const c of cards) {
    if (c.image === null) continue;
    const size = /-(\d+)x(\d+)\.[a-z]+(\?|$)/i.exec(c.image);
    if (!size) throw new Error(`image: ${c.code} image URL carries no WxH size: ${c.image}`);
    const wide = Number(size[1]) > Number(size[2]);
    if (wide !== (c.orientation === "landscape")) {
      throw new Error(`image: ${c.code} is ${c.orientation} but its image is ${size[1]}x${size[2]}; pin an upright scan in data/gallery-fixes.json`);
    }
  }
}

// --- errata overlay ---------------------------------------------------------

export function applyErrata(cards, errata) {
  const byName = new Map();
  for (const c of cards) {
    if (!byName.has(c.name)) byName.set(c.name, []);
    byName.get(c.name).push(c);
  }
  for (const e of errata) {
    const targets = byName.get(e.name);
    if (!targets) throw new Error(`errata: no card named ${JSON.stringify(e.name)}`);
    // A reprint may already carry the errata'd text (Sona VEN-SP2, Void Burrower SFD-243). That is
    // named per printing in the entry's own `alreadyReprinted` list, never inferred from content —
    // a coincidental match of the replace-text must not be able to disguise a mistyped find-string.
    const alreadyReprinted = new Set(e.alreadyReprinted ?? []);
    for (const c of targets) {
      const field = e.field ?? "text";
      const cur = c[field] ?? "";
      if (alreadyReprinted.has(c.code)) {
        if (!cur.includes(e.replace)) {
          throw new Error(
            `errata: ${c.code} ${c.name} is listed in alreadyReprinted but its ${field} does not contain the replace-text\n  replace: ${e.replace}\n  text: ${cur}`,
          );
        }
        alreadyReprinted.delete(c.code);
        continue;
      }
      const n = cur.split(e.find).length - 1;
      if (n !== 1) {
        throw new Error(
          `errata: expected exactly 1 match of find-text in ${c.code} ${c.name}.${field}, got ${n}\n  find: ${e.find}\n  text: ${cur}`,
        );
      }
      c[field] = cur.replace(e.find, e.replace);
      c.errata = [...(c.errata ?? []), { effective: e.effective, source: e.source }];
    }
    if (alreadyReprinted.size > 0) {
      throw new Error(
        `errata: ${JSON.stringify(e.name)} alreadyReprinted names printings not found among its cards: ${[...alreadyReprinted].join(", ")}`,
      );
    }
  }
}

// --- legality ---------------------------------------------------------------

const normName = (s) => s.replace(/[’‘']/g, "'").replace(/\s+/g, " ").trim().toLowerCase();

export function resolveLegality(cards, src) {
  const byName = new Map();
  for (const c of cards) {
    const k = normName(c.name);
    if (!byName.has(k)) byName.set(k, []);
    byName.get(k).push(c);
  }
  const out = { source: src.source, retrieved: src.retrieved, entries: [] };
  for (const fmt of src.formats) {
    for (const ban of fmt.banned) {
      const matches = (byName.get(normName(ban.name)) ?? []).filter((c) => c.type.includes(ban.entity));
      if (matches.length === 0) throw new Error(`legality: ${ban.entity} ${JSON.stringify(ban.name)} not found`);
      out.entries.push({
        format: fmt.id,
        entity: ban.entity,
        name: matches[0].name,
        // Sorted so the result does not depend on the pool's order: the live build resolves before it
        // sorts cards.json, and --legality-only reads the sorted file (#647).
        codes: matches.map((c) => c.code).sort(),
        bases: [...new Set(matches.map((c) => c.base))].sort(),
        status: ban.status ?? "banned",
        since: ban.since ?? fmt.lastUpdated,
        source: ban.source ?? fmt.source,
      });
    }
  }
  return out;
}

// --- signature (#103) --------------------------------------------------------
//
// Until 2026-11 Riot's gallery shipped no Signature marker (Core Rules 133.7.b / 103.2.d), so two
// independent mirrors (Piltover Archive's `card.super`, dotgg's `supertype`) that agree on the same
// 51 names became data/signature.src.json, and this resolves each to exactly one base code — zero or
// two-or-more is a build failure. The gallery now ships `cardType.superType` "signature" (#660), and
// that is the source `Card.signature` is read from: read 2026-11-16 it marks exactly those 51 bases
// in the sets built then, plus nine Radiance bases that #664 added to the list once both mirrors
// named them (60 in all). The mirrors' list stays as a cross-check in both directions: the build
// fails if the gallery stops marking one of the 60, or marks a base the mirrors do not list, so a
// new Signature card needs a second source too.
//
// resolveLegality does NOT apply that discipline, and must not: 104 names in this pool already span
// two or more base codes (Vi, Destructive is OGN-036 + VEN-167; Ahri, Inquisitive is OGN-119 +
// SFD-227 + VEN-SP3), and a ban is on the CARD, so it has to reach every printing family of it.
// That is why it collects `bases` as a set instead of insisting on one. A 2026-09-06 review read the
// sentence that used to be here — "the same discipline resolveLegality already applies" — and
// proposed adding the throw; it would fail the build the first time a reprinted card is banned.
//
// The asymmetry is a live risk in the other direction: the day a Signature card is reprinted under a
// second base, this throws and the build stops until someone decides whether Signature is a property
// of the card (widen to a set, like legality) or of the printing (list both names). None of the 60
// spans two bases today.

function resolveSignature(cards, src) {
  const byName = new Map();
  for (const c of cards) {
    const k = normName(c.name);
    if (!byName.has(k)) byName.set(k, []);
    byName.get(k).push(c);
  }
  const bases = new Set();
  for (const name of src.names) {
    const matches = byName.get(normName(name)) ?? [];
    const distinctBases = [...new Set(matches.map((c) => c.base))];
    if (distinctBases.length === 0) throw new Error(`signature: no card named ${JSON.stringify(name)}`);
    if (distinctBases.length > 1) {
      throw new Error(`signature: ${JSON.stringify(name)} resolves to ${distinctBases.length} base cards: ${distinctBases.join(", ")}`);
    }
    bases.add(distinctBases[0]);
  }
  if (bases.size !== src.names.length) {
    throw new Error(`signature: ${src.names.length} names resolved to only ${bases.size} distinct base cards`);
  }
  return bases;
}

// --- main -------------------------------------------------------------------
//
// Gated on direct execution (never on import) so test/errata.test.ts can import applyErrata above
// without triggering a live fetch of Riot's gallery as a side effect of loading the module.

const isMain = import.meta.url === `file://${process.argv[1]}`;
// `--legality-only` (#647) re-resolves data/legality.src.json over the COMMITTED pool and writes only
// data/legality.json, for a ban-list update that must not wait on a gallery rebuild.
if (isMain && args.includes("--legality-only")) {
  const { cards } = JSON.parse(readFileSync(join(DATA, "cards.json"), "utf8"));
  const legality = resolveLegality(cards, JSON.parse(readFileSync(join(DATA, "legality.src.json"), "utf8")));
  writeFileSync(join(DATA, "legality.json"), JSON.stringify(legality, null, 1));
  console.log(`legality entries: ${legality.entries.length} (resolved over the committed data/cards.json, ${cards.length} printings)`);
} else if (isMain) {
  const { items, updatedAt } = await fetchAll();
  const cards = items.map(normalize);
  applyGalleryFixes(cards, JSON.parse(readFileSync(join(DATA, "gallery-fixes.json"), "utf8")).entries);
  checkImageOrientation(cards);
  for (const c of cards) c.might = gearMight(c);
  const signatureIds = new Set(items.filter(isSignature).map((i) => i.id));

  const ids = new Set(cards.map((c) => c.id));
  if (ids.size !== cards.length) throw new Error("duplicate ids in gallery payload");

  const errata = JSON.parse(readFileSync(join(DATA, "errata.json"), "utf8"));
  applyErrata(cards, errata.entries);

  const legalitySrc = JSON.parse(readFileSync(join(DATA, "legality.src.json"), "utf8"));
  const legality = resolveLegality(cards, legalitySrc);

  const signatureSrc = JSON.parse(readFileSync(join(DATA, "signature.src.json"), "utf8"));
  const mirrorBases = resolveSignature(cards, signatureSrc);
  const signatureBases = new Set(cards.filter((c) => signatureIds.has(c.id)).map((c) => c.base));
  const unmarked = [...mirrorBases].filter((b) => !signatureBases.has(b));
  if (unmarked.length > 0) throw new Error(`signature: the gallery does not mark ${unmarked.join(", ")} as Signature`);
  const unlisted = [...signatureBases].filter((b) => !mirrorBases.has(b));
  if (unlisted.length > 0) throw new Error(`signature: the gallery marks ${unlisted.join(", ")} as Signature; data/signature.src.json does not list them`);
  for (const c of cards) c.signature = signatureBases.has(c.base);

  cards.sort((a, b) => (a.set + a.code).localeCompare(b.set + b.code));
  mkdirSync(DATA, { recursive: true });
  writeFileSync(
    join(DATA, "cards.json"),
    JSON.stringify({ source: API, resultsUpdatedAt: updatedAt, built: new Date().toISOString(), count: cards.length, cards }, null, 1),
  );
  writeFileSync(join(DATA, "legality.json"), JSON.stringify(legality, null, 1));

  const withEffect = cards.filter((c) => c.effect).length;
  const errataApplied = cards.filter((c) => c.errata).length;
  console.log(`cards: ${cards.length} (${new Set(cards.map((c) => c.base)).size} unique printings ignoring alt-art)`);
  console.log(`equipment effects: ${withEffect}; errata applied to ${errataApplied} printings; legality entries: ${legality.entries.length}`);
  console.log(`signature: ${signatureBases.size} base cards`);
}
