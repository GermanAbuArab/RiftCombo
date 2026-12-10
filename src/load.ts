// Node-only loaders. The browser bundle constructs the same classes from fetched JSON instead.
import { readdirSync, readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { CardIndex } from "./cards.js";
import type { Card, Combo, Feature, LegalityEntry, Synergy } from "./types.js";

const DATA = join(dirname(fileURLToPath(import.meta.url)), "..", "data");
const read = <T>(file: string): T => JSON.parse(readFileSync(join(DATA, file), "utf8")) as T;

/**
 * The combo catalogue, one file per entry in data/combos/ plus its notes in `_notes.json` (#807), sorted
 * by id. The TypeScript twin of `loadCombos` in scripts/lib/combos.mjs; test/combos-loader.test.ts pins
 * that the two return the same thing.
 */
export function loadCatalogue(): { notes: string[]; combos: Combo[] } {
  const combos = readdirSync(join(DATA, "combos"))
    .filter((f) => f.endsWith(".json") && !f.startsWith("_"))
    .map((f) => {
      const e = read<Combo>(join("combos", f));
      if (f !== `${e.id}.json`) throw new Error(`data/combos/${f} holds the entry ${e.id}`);
      return e;
    });
  return { notes: read<string[]>(join("combos", "_notes.json")), combos: combos.sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0)) };
}

/** `asOf` (YYYY-MM-DD) is the day the ban list is read for; default today, as in `CardIndex` (#647). */
export function loadCardIndex(asOf?: string): CardIndex {
  const cards = read<{ cards: Card[] }>("cards.json");
  const legality = read<{ entries: LegalityEntry[] }>("legality.json");
  return new CardIndex(cards.cards, legality.entries, asOf);
}

export function loadCombos(): { combos: Combo[]; features: Feature[] } {
  return {
    combos: loadCatalogue().combos,
    features: read<{ features: Feature[] }>("features.json").features,
  };
}

export function loadSynergies(): Synergy[] {
  return read<{ synergies: Synergy[] }>("synergies.json").synergies;
}
