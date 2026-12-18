import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { loadCardIndex, loadCombos } from "../src/load.js";
import { FIXTURE_DAY } from "./fixture-day.js";
import { generateVariants, validateCombos } from "../src/combos.js";
import { loadDeck } from "../src/deck.js";
import { matchDeck } from "../src/matcher.js";

const cards = loadCardIndex(FIXTURE_DAY);
const { combos, features } = loadCombos();
const variants = generateVariants(combos, cards);
const fixture = (n: string) => readFileSync(new URL(`./fixtures/${n}`, import.meta.url), "utf8");
const ids = (hits: { variant: { id: string } }[]) => hits.map((h) => h.variant.id).sort();

describe("authored combos", () => {
  /**
   * EMPTY, AND IT WAS NOT FOR ONE COMMIT. `spinning-axe-factory-recall-inactive-temporary` carried a
   * TOP-LEVEL `notable` of seven values, byte-identical to its own `prerequisites.notable`, in no
   * interface and read by nothing — inert, which is exactly why it survived, since an EXTRA key is
   * the one shape an unchecked JSON cast cannot notice at all. `COMBO_KEYS` in `src/types.ts` is
   * what made it visible and this array is what stopped it shipping red while the data was held by
   * another lane.
   *
   * The assertion stays an EQUALITY rather than a subset, which is what coupled the repair to the
   * exception in BOTH directions: deleting the key without emptying this turned the suite red, and
   * emptying it without deleting the key did too. AN EXCEPTION THAT CAN BE LEFT BEHIND BECOMES
   * PERMANENT, so the next one should be written the same way and die the same way.
   */
  const KNOWN_DATA_DEFECTS: string[] = [];

  it("validate against the card index and feature vocabulary", () => {
    expect(validateCombos(combos, features, cards)).toEqual(KNOWN_DATA_DEFECTS);
  });

  it("flatten the needs/produces DAG into variants with merged card multisets", () => {
    const power = variants.find((v) => v.id === "lux-infinite-power+lux-infinite-energy")!;
    expect(power).toBeDefined();
    expect(power.cards).toEqual({
      "OGN-212": 1, "OGN-104": 1, "OGN-087": 1, "OGN-110": 1, "UNL-165": 2, "UNL-173": 2,
    });
    expect(power.produces).toContain("infinite-energy");
    expect(power.produces).toContain("infinite-power");
    expect(power.domains.sort()).toEqual(["mind", "order"]);
    const kill = variants.find((v) => v.comboIds.includes("renata-mastermind-points") && v.comboIds.includes("lux-infinite-power"))!;
    expect(kill).toBeDefined();
    expect(kill.comboIds).toContain("lux-infinite-energy");
    expect(kill.class).toBe("INFINITE");
    // A composed variant takes its weakest member's status: lux-infinite-power went back to
    // candidate on 2026-12-02 (#810, Tournament Rules 505.2 at 2026-10-09), and so does the kill.
    expect(kill.status).toBe("candidate");
    // The #828 hunt found one other Mind/Order power route, empyrean-retreat-infinite-power, and it
    // entered as candidate too, so no Renata Mastermind line is verified until one is hand-walked.
    const renata = variants.filter((v) => v.comboIds.includes("renata-mastermind-points") && v.comboIds.length > 1);
    expect(renata.some((v) => v.comboIds.includes("empyrean-retreat-infinite-power"))).toBe(true);
    expect(renata.filter((v) => v.status === "verified").map((v) => v.id)).toEqual([]);
  });

  it("never compose a variant no legend could run, so the matcher's guard cuts nothing (#64)", () => {
    // Domain Identity, 103.1.b: every legend has exactly two domains, and 103.1.b.4 only lets a
    // card into an identity that holds all of its own. Measured on the 2026-09-06 catalogue of
    // 135 entries, generateVariants used to emit 280 variants and matchDeck threw away the 134
    // whose card pool spanned three or more domains, leaving 146. The filter now runs while the
    // variants are being composed, so the guard at src/matcher.ts:55 fires on nothing — that is
    // what this asserts, and it is why the guard may stay as a cheap safety net.
    expect(variants.filter((v) => v.domains.length > 2).map((v) => v.id)).toEqual([]);
  });

  /**
   * MOVED OUT OF THE TEST ABOVE, 2026-09-13, and not otherwise changed. The assertion has guarded
   * the catalogue since #64 but it lived as a second line inside a test named for how variants are
   * COMPOSED, so a third domain folded into a single authored entry would have failed under the
   * message "never compose a variant no legend could run", and nobody looking for this invariant
   * could find it — rc-manager7 and rc-gap both measured it as unguarded on the day it was in fact
   * being guarded here.
   *
   * Deliberately NOT duplicated with a non-legend variant of the same predicate, which was proposed
   * the same day. It would be strictly weaker: a legend's own two domains define the identity
   * rather than consume it, so dropping legend rows can only ever lower the union. Measured over
   * the 766 live entries and 1,898 `uses` rows (115 of them legends), both predicates return 0, and
   * the one below is the superset.
   */
  it("keeps every authored entry inside one legend's two domains (103.1.b)", () => {
    // 103.1.b.4 only admits a card into an identity that holds all of that card's domains, and
    // every legend in the pool has exactly two — so a pool spanning three is one no deck can build.
    expect(combos.filter((c) => c.status !== "refuted")
      .filter((c) => new Set(c.uses.flatMap((u) => cards.domainsOf(u.card))).size > 2)).toEqual([]);
    // A probe that silently reads nothing passes. Assert the population it walked.
    expect(combos.flatMap((c) => c.uses).length).toBeGreaterThan(1800);
  });

  it("does not emit a variant for a combo whose needs cannot be satisfied", () => {
    const orphan = generateVariants(
      [{ ...combos.find((c) => c.id === "lux-infinite-power")! }],
      cards,
    );
    expect(orphan).toEqual([]);
  });
});

describe("matcher", () => {
  it("finds the whole Lux line in the tournament deck, all legal", () => {
    const deck = loadDeck(fixture("lux.txt"), cards);
    const r = matchDeck(deck, variants, cards, { format: "constructed" });
    // The three verified Lux lines must all be found and composed through `needs`. Other combos
    // that ride the same loop (Ashe hand-strip, Promising Future, Ruination) are correct extra
    // hits, so assert containment, not the exact list.
    expect(ids(r.included)).toEqual(expect.arrayContaining([
      "lux-infinite-energy",
      "lux-infinite-power+lux-infinite-energy",
      "renata-mastermind-points+lux-infinite-energy+lux-infinite-power",
    ]));
    for (const h of r.included) expect(h.illegal).toEqual([]);
    expect(r.includedByChangingLegend).toEqual([]);
    // Grand Plaza is one of the three battlefields but the deck has no Recruit the Vanguard.
    const plaza = r.almostIncluded.find((h) => h.variant.comboIds.includes("grand-plaza-recruit-vanguard"));
    expect(plaza).toBeDefined();
    expect(plaza!.missing).toEqual([{ card: "OGS-015", quantity: 2 }]);
  });

  it("finds nothing in a mono-Fury deck except an in-domain near miss", () => {
    const deck = loadDeck(fixture("fury.txt"), cards);
    const r = matchDeck(deck, variants, cards, { format: "constructed" });
    expect(r.included).toEqual([]);
    expect(r.includedByChangingLegend).toEqual([]);
    // The fixture holds 2 Red Brambleback and its legend, Relentless Storm, is Fury/Body — so the
    // 2026-09-05 equipment walk put a second line in reach: boneshiver-brambleback-channel wants
    // those same 2 Bramblebacks plus 2 Boneshiver, which is exactly the default ceiling of 2.
    // Asserted by membership, not as the whole list: this fixture keeps acquiring near misses as
    // the catalogue grows (2026-09-07: relentless-storm-ambush-mighty-off-turn-channel, which the
    // fixture's own legend heads), and pinning the list makes every walk break an unrelated test.
    expect(ids(r.almostIncluded)).toContain("boneshiver-brambleback-channel");
    const bone = r.almostIncluded.find((h) => h.variant.id === "boneshiver-brambleback-channel")!;
    expect(bone.missing).toEqual([{ card: "SFD-118", quantity: 2 }]);
    // Tryndamere is 3 away: since the 2026-09-04 BURST audit corrected that line to 2 Tryndamere +
    // 3 Brambleback the shortfall is 3, outside the default ceiling — so widen it to see that one.
    const r3 = matchDeck(deck, variants, cards, { format: "constructed", maxMissing: 3 });
    expect(ids(r3.almostIncluded)).toContain("tryndamere-brambleback-conquer");
    const tryn = r3.almostIncluded.find((h) => h.variant.id === "tryndamere-brambleback-conquer")!;
    expect(tryn.missing).toEqual([{ card: "OGN-034", quantity: 2 }, { card: "UNL-029", quantity: 1 }]);
  });

  it("reports the banned Recruits loop as included but illegal in the format", () => {
    const deck = loadDeck(fixture("recruits.txt"), cards);
    const r = matchDeck(deck, variants, cards, { format: "constructed" });
    const hit = r.included.find((h) => h.variant.id === "pursuer-herald-recruits")!;
    expect(hit).toBeDefined();
    expect(hit.illegal.map((e) => e.name)).toEqual(["Stealthy Pursuer"]);
    expect(hit.illegal[0]!.since).toBe("2026-07-24");
    expect(ids(r.included)).toContain("grand-plaza-recruit-vanguard");
  });

  it("moves an off-domain combo to the changing-legend bucket", () => {
    const text = fixture("recruits.txt").replace("Legend: Heart of the Tempest", "Legend: Lady of Luminosity - Starter");
    const deck = loadDeck(text, cards);
    const r = matchDeck(deck, variants, cards, { format: "constructed" });
    expect(ids(r.included)).toEqual(["grand-plaza-recruit-vanguard"]);
    const hit = r.includedByChangingLegend.find((h) => h.variant.id === "pursuer-herald-recruits")!;
    expect(hit.offDomain).toEqual(["OGN-177"]); // Stealthy Pursuer is Chaos
  });

  it("respects the near-miss ceiling and counts copies as a multiset", () => {
    const deck = loadDeck("Legend\n1 Nine-Tailed Fox\nMain\n1 Ahri, Alluring\n1 Blue Sentinel", cards);
    // Assert on the one line this deck is built around, not on the whole near-miss list —
    // any other Calm/Mind combo that is two cards away is a correct answer too.
    const r3 = matchDeck(deck, variants, cards, { format: "constructed", maxMissing: 3 });
    const ahri = r3.almostIncluded.find((h) => h.variant.comboIds.includes("ahri-blue-sentinel-hold"));
    expect(ahri).toBeDefined();
    expect(ahri!.missingCount).toBe(3); // needs 3 Ahri + 2 Sentinel, has 1 + 1: a multiset shortfall of 3
    const r2 = matchDeck(deck, variants, cards, { format: "constructed", maxMissing: 2 });
    expect(ids(r2.almostIncluded)).not.toContain("ahri-blue-sentinel-hold");
  });

  it("treats alt-art printings as the same card", () => {
    const deck = loadDeck("Legend\n1 Nine-Tailed Fox\nMain\n3 Ahri, Alluring (OGN-066a)\n2 Blue Sentinel", cards);
    const r = matchDeck(deck, variants, cards, { format: "constructed" });
    expect(ids(r.included)).toEqual(["ahri-blue-sentinel-hold"]);
  });
});
