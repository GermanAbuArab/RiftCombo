import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { banDay, CardIndex } from "../src/cards.js";
import { loadDeck } from "../src/deck.js";
import { loadCardIndex, loadCombos, loadSynergies } from "../src/load.js";
import type { LegalityEntry } from "../src/types.js";
import { FIXTURE_DAY } from "./fixture-day.js";
import { fingerprintOf, isRetired, matchSynergies, partnersOf, planSynergies, validateSynergies } from "../src/synergies.js";

const cards = loadCardIndex(FIXTURE_DAY);
const synergies = loadSynergies();
const { combos } = loadCombos();
const catalogued = new Set(combos.filter((c) => c.status === "verified").flatMap((c) => c.uses.map((u) => u.card)));
const fixture = (n: string) => readFileSync(new URL(`./fixtures/${n}`, import.meta.url), "utf8");
const constructed = { format: "constructed" as const };

describe("synergy rules", () => {
  it("passes its own validation", () => {
    expect(validateSynergies(synergies, cards)).toEqual([]);
  });

  it("fails when a rule's match list has drifted since somebody read it", () => {
    // The whole guarantee is that a human read the list. A new set silently widening a predicate is
    // the one way that decays without anyone noticing, so the stamped count has to be load-bearing.
    const drifted = synergies.map((s, i) => (i === 0 ? { ...s, reviewedCount: s.reviewedCount + 6 } : s));
    const errors = validateSynergies(drifted, cards);
    expect(errors).toHaveLength(1);
    expect(errors[0]).toContain(synergies[0]!.id);
    expect(errors[0]).toContain("-6");
    // The review tool has to be able to run on exactly that file, or the list stays unread.
    expect(validateSynergies(drifted, cards, { skipReviewCount: true })).toEqual([]);
  });

  it("stamped every rule with the size of the list that was read", () => {
    for (const s of synergies) expect(s.reviewedCount, s.id).toBe(partnersOf(s, cards).length);
  });

  /**
   * #219: `reviewedCount` pins a reviewed list by SIZE and is blind to a SWAP. `reviewedSet` pins it
   * by IDENTITY. Measured before the field existed: 220 rules, 5,475 reviewed partners, and nothing
   * in `src/`, `test/` or `scripts/` stored the set — so a predicate edit that dropped one member
   * and admitted another left the count correct, `reviewed` untouched and every check green.
   *
   * The two together CLASSIFY the drift rather than merely detecting it, which is what the author
   * reading the failure needs: a different SIZE is a widening or a shrink, which a new set
   * legitimately causes; the SAME size with a different fingerprint is a swap, which a new set
   * cannot cause and which is always a predicate change.
   */
  it("stamped every rule with the IDENTITY of the list, not only its size", () => {
    for (const s of synergies) {
      expect(s.reviewedSet, s.id).toMatch(/^[0-9a-f]{8}$/);
      expect(s.reviewedSet, s.id).toBe(fingerprintOf(partnersOf(s, cards)));
    }
    // 29 fingerprints are shared by rules whose match sets are genuinely IDENTICAL - different
    // anchors, same partners - and ZERO are shared by rules with different sets. Measured, and it
    // would not matter either way, since a rule's fingerprint is only ever compared with its own.
    const bySet = new Map<string, Set<string>>();
    for (const s of synergies) {
      const set = partnersOf(s, cards).map((c) => c.base).sort().join(",");
      (bySet.get(s.reviewedSet) ?? bySet.set(s.reviewedSet, new Set()).get(s.reviewedSet)!).add(set);
    }
    expect([...bySet.entries()].filter(([, sets]) => sets.size > 1).map(([fp]) => fp)).toEqual([]);
  });

  it("CATCHES A GENUINE SWAP: the same number of cards, and not the same cards", () => {
    // Built rather than simulated, over the REAL pool. Two predicates that each match exactly TWO
    // printing families and share no member - "Spiderling|Baron Pit" is VEN-097 and UNL-147, and
    // "you win the game" is UNL-088 and OGN-293 - so replacing one with the other holds the SIZE at
    // two and changes every MEMBER. That is exactly what `reviewedCount` cannot see.
    // Note the families, not the base codes: `partnersOf` folds reprints onto one row, which is why
    // the first attempt at this test picked a predicate matching three bases and two families.
    const base = {
      ...synergies[0]!, id: "probe-swap",
      partner: { textMatches: "Spiderling|Baron Pit" },
    };
    const before = partnersOf(base, cards);
    const stamped = { ...base, reviewedCount: before.length, reviewedSet: fingerprintOf(before) };
    expect(validateSynergies([stamped], cards)).toEqual([]);

    const swapped = { ...stamped, partner: { textMatches: "you win the game" } };
    const after = partnersOf(swapped, cards);
    // The premise of the test, asserted rather than assumed: a real swap with no change of size.
    expect(after.length).toBe(before.length);
    expect(after.map((c) => c.base).sort()).not.toEqual(before.map((c) => c.base).sort());

    const errors = validateSynergies([swapped], cards);
    expect(errors).toHaveLength(1);
    expect(errors[0]).toContain("NOT THE SAME");
    expect(errors[0]).toContain("a predicate change, never a new set");
    // And the OLD check is blind to it, which is the whole reason this field exists.
    expect(partnersOf(swapped, cards).length).toBe(stamped.reviewedCount);
  });

  it("classifies a size change as a size change, not as a swap", () => {
    // A new set widens lists legitimately and an author often accepts that after re-reading. The
    // two failures must not read alike, or the message stops telling them apart.
    const s = synergies[0]!;
    const widened = { ...s, reviewedCount: s.reviewedCount - 6 };
    const errors = validateSynergies([widened], cards);
    expect(errors).toHaveLength(1);
    expect(errors[0]).toContain("+6");
    expect(errors[0]).not.toContain("NOT THE SAME");
    // The size message carries the fingerprint to paste, because the review tool is read-only and
    // an author restamping the count alone would just meet the swap error on the next run.
    expect(errors[0]).toMatch(/reviewedSet \(now [0-9a-f]{8}\)/);
  });

  it("refuses a key no interface declares, at every level (#202 class, from the combo catalogue)", () => {
    // combos[].notable proved this on the other file: seven values at the wrong level, byte-identical
    // to the right level, in no interface, read by nothing, invisible for days. 220 rules here are
    // authored by hand as JSON and read through the same unchecked cast.
    const s = synergies[0]!;
    expect(validateSynergies([{ ...s, notable: ["x"] } as typeof s], cards))
      .toEqual([`${s.id}: unknown field notable`]);
    // THE NESTED LISTS EARN THEIR KEEP MORE THAN THE TOP-LEVEL ONE: a typo here is silent AND
    // consequential - textExclude would exclude nothing, the list would be wider than intended, and
    // a rule stamped in the same edit would carry that as its reviewed baseline.
    const typo = { ...s, partner: { ...s.partner, textExclude: "x" } } as typeof s;
    expect(validateSynergies([typo], cards, { skipReviewCount: true }))
      .toEqual([`${s.id}: unknown field partner.textExclude`]);
    expect(validateSynergies([{ ...s, basis: { ...s.basis, combo: [] } } as typeof s], cards))
      .toEqual([`${s.id}: unknown field basis.combo`]);
  });

  it("holds each rule to a rules edition and a walked edition, as an entry is (#847)", () => {
    const s = synergies[0]!;
    expect(validateSynergies([{ ...s, rulesVersion: "10-09" }], cards)).toEqual([`${s.id}: rulesVersion must be a rules edition date`]);
    const { walkedVersion: _, ...noWalk } = s;
    expect(validateSynergies([noWalk as typeof s], cards)).toEqual([`${s.id}: walkedVersion must be a rules edition date`]);
  });

  it("refuses a card type that is not one, which nothing validated before", () => {
    // `partner.types` is read straight into a filter (src/synergies.ts), so a mistyped type matched
    // NOTHING rather than failing - and the rule's own count would have been stamped around it.
    const s = synergies[0]!;
    const bad = { ...s, partner: { ...s.partner, types: ["unit", "creature"] } } as unknown as typeof s;
    expect(validateSynergies([bad], cards, { skipReviewCount: true }))
      .toContain(`${s.id}: unknown card type creature in partner.types`);
    // And every type the file actually uses is legal, so the check costs the catalogue nothing.
    expect(validateSynergies(synergies, cards)).toEqual([]);
  });

  it("refuses a rule with no fingerprint at all, rather than treating it as reviewed", () => {
    const { reviewedSet: _drop, ...naked } = synergies[0]!;
    const errors = validateSynergies([naked as typeof synergies[0]], cards);
    expect(errors).toHaveLength(1);
    expect(errors[0]).toContain("no reviewedSet");
  });

  it("cites combos that exist, and only verified ones", () => {
    const byId = new Map(combos.map((c) => [c.id, c]));
    for (const s of synergies) {
      for (const id of s.basis.combos) {
        expect(byId.get(id), `${s.id} cites ${id}`).toBeDefined();
        expect(byId.get(id)!.status, `${s.id} cites ${id}`).toBe("verified");
      }
    }
  });

  it("never pairs a card with itself, and never names a token", () => {
    for (const s of synergies) {
      const anchorNames = new Set(cards.equivalents(s.anchor));
      for (const p of partnersOf(s, cards)) {
        expect(anchorNames.has(p.base), `${s.id} matched its own anchor`).toBe(false);
        // Tokens and the two helper cards carry no domain and are not battlefields; a decklist
        // can never hold one, so surfacing one would be a dead recommendation.
        expect(p.domains.length > 0 || p.type.includes("battlefield"), `${s.id} matched token ${p.base}`).toBe(true);
      }
    }
  });

  it("lets a tribal rule stand on tags alone, and pairs only cards carrying the tag", () => {
    // Mega-Mech is a Mech with no rules text at all, so a tribe has no text signature to match on.
    const mech = synergies.find((s) => s.id === "rumble-scrapper-mech")!;
    expect(mech.partner.textMatches).toBeUndefined();
    const partners = partnersOf(mech, cards);
    expect(partners.map((c) => c.base)).toContain("OGN-088");
    for (const c of partners) expect(c.tags, c.base).toContain("Mech");
  });

  it("rejects a partner predicate that narrows on nothing", () => {
    const wide = synergies.map((s, i) => (i === 0 ? { ...s, partner: { excludes: [] } } : s));
    const errors = validateSynergies(wide, cards, { skipReviewCount: true });
    expect(errors.some((e) => e.includes("needs textMatches or tags"))).toBe(true);
  });

  it("reads the PRINTED cost, and a card that prints none never clears a floor", () => {
    // 206 makes a "costs N or more" clause read the printed cost, so minEnergy/minPower read
    // cards.json and nothing else. Three cards, one per case: Overt Operation is E5 P2, Get
    // Excited! is E2 P1, and Pit Crew is E3 with no Power printed at all.
    const base = { id: "cost-probe", name: "cost probe", anchor: "UNL-087", why: "",
      basis: { rules: ["206"], combos: [] }, status: "rule-verified" as const,
      reviewed: "2026-09-06", reviewedCount: 0 };
    const codes = (partner: object) => partnersOf({ ...base, partner } as never, cards).map((c) => c.base);

    const twoPower = codes({ textMatches: ".", minPower: 2 });
    expect(twoPower).toContain("OGN-153");
    expect(twoPower).not.toContain("OGN-008");
    expect(twoPower).not.toContain("OGN-091");

    const onePower = codes({ textMatches: ".", minPower: 1 });
    expect(onePower).toContain("OGN-153");
    expect(onePower).toContain("OGN-008");
    // A card with no Power cost reads as absent, not as 0, so it fails even the floor of 1.
    expect(onePower).not.toContain("OGN-091");

    const fiveEnergy = codes({ textMatches: ".", minEnergy: 5 });
    expect(fiveEnergy).toContain("OGN-153");
    expect(fiveEnergy).not.toContain("OGN-008");
  });

  it("every rule matches something and no rule matches the whole pool", () => {
    for (const s of synergies) {
      const n = partnersOf(s, cards).length;
      expect(n, s.id).toBeGreaterThan(0);
      // A predicate this wide is not a pattern, it is a fact about the card pool. The review tool
      // exists so a human can read a rule's whole list; keep the lists readable.
      expect(n, s.id).toBeLessThan(150);
    }
  });
});

describe("matching a deck", () => {
  it("finds the token engine in the Recruits deck and nothing outside Chaos + Order", () => {
    const deck = loadDeck(fixture("recruits.txt"), cards);
    const hits = matchSynergies(deck, synergies, cards, constructed);
    const ids = hits.map((h) => h.synergy.id);

    expect(ids).toContain("grand-plaza-unit-tokens");
    expect(ids).toContain("renata-industrialist-tokens");

    const domains = cards.domainsOf(deck.legend!);
    for (const h of hits) {
      expect(cards.domainsOf(h.synergy.anchor).every((d) => domains.includes(d)), h.synergy.id).toBe(true);
      for (const p of h.partners) {
        expect(cards.domainsOf(p.card).every((d) => domains.includes(d)), `${h.synergy.id} -> ${p.card}`).toBe(true);
        expect(p.copies).toBeGreaterThan(0);
      }
    }
  });

  it("names Eye of the Herald among the Plaza's token makers", () => {
    const deck = loadDeck(fixture("recruits.txt"), cards);
    const hits = matchSynergies(deck, synergies, cards, constructed);
    const plaza = hits.find((h) => h.synergy.id === "grand-plaza-unit-tokens")!;
    expect(plaza.partners.map((p) => p.card)).toContain("SFD-153");
    // Stealthy Pursuer is in this list and banned in constructed, so nothing may name it.
    for (const h of hits) expect(h.partners.map((p) => p.card)).not.toContain("OGN-177");
  });

  /**
   * #139: this originally asserted the mono-Fury list matched no rule at all. Issue #156 gave the
   * pool a real one: 3x Brazen Buccaneer and 3x Chemtech Enforcer both discard a card as they play,
   * and 3x Flame Chompers is the anchor of flame-chompers-discard-family, so the list now matches
   * for real — a live copy of Flame Chompers sitting behind two genuine discard sources. The
   * assertion is now the exact hit rather than an empty list, so a second rule reaching this fixture
   * unnoticed still fails the test.
   */
  it("matches only the flame-chompers-discard-family rule against the mono-Fury list", () => {
    const deck = loadDeck(fixture("fury.txt"), cards);
    const hits = matchSynergies(deck, synergies, cards, constructed);
    expect(hits.map((h) => h.synergy.id)).toEqual(["flame-chompers-discard-family"]);
    expect(hits[0]!.anchorCopies).toBe(3);
    expect(hits[0]!.partners.map((p) => p.card).sort()).toEqual(["OGN-002", "OGN-003"]);
  });

  it("never surfaces a partner outside the legend's domains, on the lists that do match", () => {
    let partners = 0;
    for (const f of ["lux.txt", "recruits.txt"]) {
      const deck = loadDeck(fixture(f), cards);
      const identity = cards.domainsOf(deck.legend!);
      const hits = matchSynergies(deck, synergies, cards, constructed);
      expect(hits.length, f).toBeGreaterThan(0);
      for (const h of hits) {
        for (const p of h.partners) {
          partners++;
          expect(cards.domainsOf(p.card).every((d) => identity.includes(d)), `${h.synergy.id} -> ${p.card}`).toBe(true);
        }
      }
    }
    // The loop above is the test; this is what says it ran.
    expect(partners).toBeGreaterThan(0);
  });

  it("reports nothing for a list with no legend", () => {
    const deck = loadDeck("3 Blue Sentinel\n3 Ahri, Alluring", cards);
    expect(deck.legend).toBeNull();
    expect(matchSynergies(deck, synergies, cards, constructed)).toEqual([]);
  });
});

describe("one card away", () => {
  const plan = (text: string, format: "constructed" | "2v2" = "constructed") =>
    planSynergies(loadDeck(text, cards), synergies, cards, { format, catalogued });

  it("answers the Fury deck that the matcher had nothing to say to about Red Brambleback", () => {
    // The list holds 2x Red Brambleback and no Fury or Body conquer effect, so matchSynergies is
    // silent on that rule specifically (it does match flame-chompers-discard-family, unrelated to
    // the gap this test is about). That silence is the whole issue: the deck is one card from the rule.
    const deck = loadDeck(fixture("fury.txt"), cards);
    expect(matchSynergies(deck, synergies, cards, constructed).map((h) => h.synergy.id)).not.toContain(
      "red-brambleback-conquer",
    );

    const gaps = plan(fixture("fury.txt"));
    expect(gaps.length).toBeGreaterThan(0);
    const brambleback = gaps.find((g) => g.synergy.id === "red-brambleback-conquer")!;
    expect(brambleback).toBeDefined();
    expect(brambleback.missing).toBe("partner");
    expect(brambleback.anchorCopies).toBe(2);
    expect(brambleback.add.length).toBeGreaterThan(0);
  });

  it("never names a card outside the legend's two domains", () => {
    // Domain Identity, 103.1.b — the same bar test/plan.test.ts holds planDeck to.
    for (const f of ["fury.txt", "lux.txt", "recruits.txt"]) {
      const deck = loadDeck(fixture(f), cards);
      const domains = cards.domainsOf(deck.legend!);
      expect(plan(fixture(f)).length, `${f} plans nothing — this test would assert nothing`).toBeGreaterThan(0);
      for (const g of plan(fixture(f))) {
        for (const a of g.add) {
          expect(cards.domainsOf(a.card).every((d) => domains.includes(d)), `${g.synergy.id} -> ${a.card}`).toBe(true);
        }
        expect(cards.domainsOf(g.synergy.anchor).every((d) => domains.includes(d)), g.synergy.id).toBe(true);
      }
    }
  });

  it("never suggests a card that cannot be played in the format being matched", () => {
    // Stealthy Pursuer (OGN-177) is banned in constructed and this list runs three of it.
    expect(plan(fixture("recruits.txt")).length).toBeGreaterThan(0);
    for (const g of plan(fixture("recruits.txt"))) {
      for (const a of g.add) expect(cards.legality(a.card, "constructed"), a.card).toBeUndefined();
      expect(g.add.map((a) => a.card)).not.toContain("OGN-177");
      expect(g.partners.map((p) => p.card)).not.toContain("OGN-177");
    }
  });

  it("reports a gap only when exactly one half is missing", () => {
    const deck = loadDeck(fixture("lux.txt"), cards);
    const hits = matchSynergies(deck, synergies, cards, constructed).map((h) => h.synergy.id);
    const gaps = plan(fixture("lux.txt"));

    expect(gaps.length).toBeGreaterThan(0);
    // A rule the list already runs is a hit, not a gap: the two lists never name the same rule.
    for (const g of gaps) expect(hits, g.synergy.id).not.toContain(g.synergy.id);
    for (const g of gaps) {
      if (g.missing === "anchor") {
        expect(g.anchorCopies, g.synergy.id).toBe(0);
        expect(g.partners.length, g.synergy.id).toBeGreaterThan(0);
      } else {
        expect(g.anchorCopies, g.synergy.id).toBeGreaterThan(0);
        expect(g.partners, g.synergy.id).toEqual([]);
      }
    }
  });

  it("puts a missing anchor first, then the rule that switches on the most cards held", () => {
    const gaps = plan(fixture("lux.txt"));
    const rank = (m: string) => (m === "anchor" ? 0 : 1);
    for (let i = 1; i < gaps.length; i++) {
      const prev = gaps[i - 1]!, cur = gaps[i]!;
      expect(rank(prev.missing)).toBeLessThanOrEqual(rank(cur.missing));
      if (prev.missing === cur.missing && prev.missing === "anchor") {
        expect(prev.partners.length).toBeGreaterThanOrEqual(cur.partners.length);
      }
    }
  });

  it("names at most three partners, cheapest first and every battlefield behind every card", () => {
    for (const f of ["fury.txt", "lux.txt", "recruits.txt"]) {
      expect(plan(fixture(f)).length, f).toBeGreaterThan(0);
      for (const g of plan(fixture(f))) {
        expect(g.add.length, g.synergy.id).toBeLessThanOrEqual(3);
        if (g.missing === "anchor") expect(g.add.map((a) => a.card)).toEqual([g.synergy.anchor]);
        for (let i = 1; i < g.add.length; i++) {
          const prev = g.add[i - 1]!, cur = g.add[i]!;
          expect(Number(prev.battlefield), `${g.synergy.id} -> ${cur.card}`).toBeLessThanOrEqual(Number(cur.battlefield));
          if (prev.battlefield === cur.battlefield) expect(prev.cost).toBeLessThanOrEqual(cur.cost);
        }
      }
    }
  });

  it("marks a suggestion the verified catalogue already uses, and leaves the rest unmarked", () => {
    const gaps = plan(fixture("fury.txt"));
    const wallop = gaps.find((g) => g.synergy.id === "wallop-buff-spend")!;
    // OGN-146 Wallop is an ingredient of verified combos, so the mark is not decoration.
    expect(wallop.add[0]!.card).toBe("OGN-146");
    expect(wallop.add[0]!.catalogued).toBe(true);
    // Without the set nothing is marked: the flag is data, not a guess about the card.
    const unmarked = planSynergies(loadDeck(fixture("fury.txt"), cards), synergies, cards, constructed);
    for (const g of unmarked) for (const a of g.add) expect(a.catalogued, a.card).toBe(false);
  });

  it("says nothing when the list names no legend, because identity is unknown", () => {
    expect(plan("Main\n3 Red Brambleback\n2 Wallop")).toEqual([]);
  });
});

describe("a rule whose partner is a legend", () => {
  // Three rules of the 2026-09-06 batch (#60) ready your legend, so their partner list is the 24
  // legends carrying an ability with exhaust in its cost. A deck holds exactly one legend and it is
  // the one that fixes the identity, so the matcher must never present a second legend as a card
  // the list "runs" — two legends with the same domain pair would otherwise read as a pairing.
  const legendRules = synergies.filter((s) => s.partner.types?.length === 1 && s.partner.types[0] === "legend");

  it("exists, and only ever names the deck's own legend as the partner it holds", () => {
    expect(legendRules.length).toBeGreaterThan(0);
    // VEN-155 Heart of the Tempest carries "Disempower me, exhaust: ...", and SFD-210 Hall of
    // Legends is colourless, so this list is the smallest one that actually fires such a rule.
    const decks = [
      loadDeck("Legend: Heart of the Tempest\nBattlefields: Hall of Legends\nMain\n3 Gust", cards),
      loadDeck(fixture("fury.txt"), cards),
      loadDeck(fixture("lux.txt"), cards),
      loadDeck(fixture("recruits.txt"), cards),
    ];
    let fired = 0;
    for (const deck of decks) {
      for (const h of matchSynergies(deck, synergies, cards, constructed)) {
        if (!legendRules.some((s) => s.id === h.synergy.id)) continue;
        fired++;
        expect(h.partners.map((p) => p.card), h.synergy.id).toEqual([deck.legend]);
      }
    }
    expect(fired).toBeGreaterThan(0);
  });

  it("only ever pairs with a legend that has an ability costing its own exhaust", () => {
    for (const s of legendRules) {
      for (const c of partnersOf(s, cards)) {
        expect(c.type, `${s.id} -> ${c.base}`).toContain("legend");
        expect([c.text ?? "", c.effect ?? ""].join("\n"), `${s.id} -> ${c.base}`).toContain(":rb_exhaust::");
      }
    }
  });
});

describe("a battlefield never pairs with another battlefield", () => {
  // 485.4.a: "Each player provides three (3) Battlefields, included in their deck during deck
  // building. Only 1 will be used, chosen during setup." (486.4.a, 487.4.a for the other formats.)
  // A deck holds three, so two of them are legal together in a list and impossible together on a
  // board. `grand-plaza-unit-tokens` used to offer Altar to Unity, Emperor's Dais and Trapping
  // Grounds; `shadow-temple-trash-fuel` used to offer Hallowed Tomb. Four pairs that never fire.
  const isBattlefield = (base: string) => !!cards.get(base)?.type.includes("battlefield");

  it("holds for every rule in the file, including the ones written after this test", () => {
    const anchored = synergies.filter((s) => isBattlefield(s.anchor));
    // If this ever reads 0 the assertion below is vacuous and the guard has stopped being tested.
    expect(anchored.length).toBeGreaterThan(0);
    for (const s of anchored) {
      const offenders = partnersOf(s, cards).filter((c) => c.type.includes("battlefield"));
      expect(offenders.map((c) => `${s.id} -> ${c.base} ${c.name}`)).toEqual([]);
    }
  });

  it("leaves the rules anchored on anything else untouched", () => {
    // The guard keys on the anchor, so a unit or gear rule may still name a battlefield partner —
    // you do get one battlefield, and pairing a card with it is a real pairing.
    const others = synergies.filter((s) => !isBattlefield(s.anchor));
    const withBattlefieldPartner = others.filter((s) => partnersOf(s, cards).some((c) => c.type.includes("battlefield")));
    expect(withBattlefieldPartner.length).toBeGreaterThan(0);
  });
});

describe("an exclude reaches every printing of the card it names", () => {
  // An exclude names one base code, but a card reprinted under a second one is the same card, and
  // partnersOf collapses reprints onto the earliest printing. Banning only the named code let the
  // reprint through and then relabelled it with the excluded base, so the list showed the very card
  // the author had ruled out. Six shipped excludes were silently dead this way — Yone and Swain in
  // `skyfall-hold-conquer-bridge` and `reckoners-arena-conquer-on-hold`, Vayne and Zed in
  // `svellsongur-copy` — while every exclude on a single-printing card kept working, which is why
  // nothing looked wrong. Fixed 2026-09-06 by expanding the ban over cards.equivalents.
  it("drops Yone under Reckoner's Arena, whose SFD-233 reprint used to slip back in", () => {
    const rule = synergies.find((s) => s.id === "reckoners-arena-conquer-on-hold")!;
    // Guard the fixture itself: the bug only exists for a card with two printings.
    expect(cards.equivalents("SFD-116")).toEqual(expect.arrayContaining(["SFD-116", "SFD-233"]));
    expect(rule.partner.excludes?.map((x) => x.card)).toContain("SFD-116");
    const named = partnersOf(rule, cards).flatMap((c) => cards.equivalents(c.base));
    expect(named).not.toContain("SFD-116");
    expect(named).not.toContain("SFD-233");
  });

  it("holds for every exclude in the file, on every printing", () => {
    const withReprintedExclude = synergies.filter((s) =>
      (s.partner.excludes ?? []).some((x) => cards.equivalents(x.card).length > 1));
    // If this reads 0 the assertion below stops testing the bug it was written for.
    expect(withReprintedExclude.length).toBeGreaterThan(0);
    for (const s of synergies) {
      const named = new Set(partnersOf(s, cards).flatMap((c) => cards.equivalents(c.base)));
      for (const x of s.partner.excludes ?? []) {
        for (const printing of cards.equivalents(x.card)) {
          expect(named, `${s.id} excludes ${x.card} but lists ${printing}`).not.toContain(printing);
        }
      }
    }
  });
});

describe("a synergy rule can be domain-dead", () => {
  /**
   * A rule can be DOMAIN-DEAD: every partner its predicate finds forms three domains with the anchor,
   * so 103.1.b forbids every pairing and the rule can never fire in a legal deck. That is the one
   * failure the "regla verificada, instancias por texto" split is supposed to make impossible - the
   * RULE is right and every INSTANCE it can offer is illegal.
   *
   * This is the exact sibling of validateSynergies' existing "anchor is banned in every format" check,
   * whose comment says such a rule "can never fire, so it is dead weight in the UI". Its natural home
   * is beside that one in src/synergies.ts; it lives here because the check is over authored DATA and
   * was written at a moment when that file had an owner and this one did not.
   *
   * Found by pointing 222 registered lists at the layer (#221): `highlander-kill-cost-shield` anchored
   * on the calm/body OGS-020 while EVERY card in the pool whose cost kills a friendly unit is order,
   * mind or chaos. Re-anchored to its word-for-word Order twin UNL-175, 0 of 8 legal pairings became
   * 8 of 8. The control below re-creates the dead state, so this cannot pass by matching nothing.
   */
  it("has no DOMAIN-DEAD rule: every rule has a partner the anchor can legally sit beside (103.1.b)", () => {
    const dead: string[] = [];
    let assessed = 0;
    for (const s of synergies) {
      const anchor = cards.get(s.anchor);
      if (!anchor) continue;
      const partners = partnersOf(s, cards);
      if (partners.length === 0) continue;
      assessed++;
      const legal = partners.filter(
        (p) => new Set([...(anchor.domains ?? []), ...(p.domains ?? [])]).size <= 2,
      );
      if (legal.length === 0) dead.push(`${s.id} (anchor ${s.anchor}, ${partners.length} partners, 0 legal)`);
    }
    // Non-vacuity: every rule must actually be reachable by this check, or a silent zero-match
    // reads exactly like a pass.
    expect(assessed).toBe(synergies.length);
    expect(dead).toEqual([]);
  });

  it("CONTROL: the domain-dead check fires when a rule is re-anchored back onto the card it came from", () => {
    // OGS-020 Highlander is Tactical Retreat's word-for-word twin and is calm/body, so re-anchoring
    // there makes all eight kill-cost partners three domains. If this stops failing, the check above
    // has stopped looking rather than stopped finding.
    const rule = synergies.find((s) => s.id === "highlander-kill-cost-shield")!;
    const highlander = cards.get("OGS-020")!;
    expect(highlander.domains).toEqual(["calm", "body"]);
    const partners = partnersOf(rule, cards);
    expect(partners.length).toBeGreaterThan(0);
    const legal = partners.filter(
      (p) => new Set([...highlander.domains, ...(p.domains ?? [])]).size <= 2,
    );
    expect(legal).toEqual([]);
  });
});

describe("a rule on a banned anchor is retired by date (#667)", () => {
  /**
   * `validateSynergies` holds a rule whose anchor is banned in every format to be an error, and
   * #667's ruling keeps that rule as it is. A ban is dated (`since` in data/legality.json, #647), so
   * the rule carries the day it stops being shown in `retired.since`, and the validator holds the two
   * together on every day it reads: retired on day D if and only if the anchor is banned everywhere
   * on D. Forgetting to retire is the old error; retiring on the wrong day is a new one. The rest of
   * the suite reads the ban list on FIXTURE_DAY (2026-09-17), before any of these bans, so this block
   * reads it on explicit days on both sides of each ban instead.
   */
  const retiredOn: Record<string, string[]> = {
    "2026-09-17": [],
    "2026-09-19": ["ekko-deathknell-runes"],
    "2026-11-22": ["ekko-deathknell-runes"],
    // zhonyas-hourglass-cost-still-paid is the fourth: #667 named three, and the every-ban-date test
    // below found Zhonya's Hourglass (OGN-077) in the same Radiance list.
    "2026-11-23": ["ekko-deathknell-runes", "nocturne-horrifying-deck-top-look", "rhasa-trash-counter", "zhonyas-hourglass-cost-still-paid"],
  };
  for (const [day, ids] of Object.entries(retiredOn)) {
    it(`on ${day} validates clean and retires exactly ${ids.length ? ids.join(", ") : "nothing"}`, () => {
      const onDay = loadCardIndex(day);
      expect(validateSynergies(synergies, onDay)).toEqual([]);
      expect(synergies.filter((s) => isRetired(s, day)).map((s) => s.id).sort()).toEqual(ids);
      // The UI hides a retired rule because its anchor is not playable, never by a second list.
      const anchors = new Set(synergies.filter((s) => isRetired(s, day)).map((s) => s.anchor));
      for (const s of synergies) {
        if (!anchors.has(s.anchor)) continue;
        for (const f of ["constructed", "2v2"] as const) expect(onDay.legality(s.anchor, f)?.status, `${s.id} ${f}`).toBe("banned");
      }
    });
  }

  // Today, and the day of and the day before every `since` the ban list holds, so a ban entered
  // ahead of its date fails here the day it is entered rather than the day it starts. One test per
  // day (#739, the #378 route): each day has its own budget, a red names its day, and the list
  // growing by a ban date adds a test instead of lengthening one. The ban list is parsed once and
  // each day's index is built from the parsed arrays.
  const legality = JSON.parse(readFileSync(new URL("../data/legality.json", import.meta.url), "utf8")) as { entries: LegalityEntry[] };
  const dayBefore = (d: string) => new Date(Date.parse(`${d}T12:00:00Z`) - 864e5).toISOString().slice(0, 10);
  const days = [...new Set([banDay(), ...legality.entries.flatMap((e) => [e.since, dayBefore(e.since)])])].sort();
  it.each(days)("validates clean on %s (today, or a ban-list date or the day before it)", (day) => {
    expect(validateSynergies(synergies, new CardIndex(cards.cards, legality.entries, day)), day).toEqual([]);
  });

  it("fails a rule retired before its anchor is banned, and one left standing after", () => {
    const ekko = synergies.find((s) => s.id === "ekko-deathknell-runes")!;
    // Retired a day early: on 2026-09-17 Ekko is still legal everywhere.
    const early = { ...ekko, retired: { ...ekko.retired!, since: "2026-09-17" } };
    expect(validateSynergies([early], loadCardIndex("2026-09-17"))).toEqual([
      "ekko-deathknell-runes: retired since 2026-09-17 but anchor OGN-110 is not banned in every format on 2026-09-17",
    ]);
    // Retired a day late: on 2026-09-18 Ekko is banned and the rule is still shown.
    const late = { ...ekko, retired: { ...ekko.retired!, since: "2026-09-19" } };
    expect(validateSynergies([late], loadCardIndex("2026-09-18"))).toEqual([
      "ekko-deathknell-runes: anchor OGN-110 is banned in every format",
    ]);
    const { retired: _gone, ...standing } = ekko;
    expect(validateSynergies([standing], loadCardIndex("2026-09-19"))).toEqual([
      "ekko-deathknell-runes: anchor OGN-110 is banned in every format",
    ]);
  });

  it("fails a retirement with no reason, a bad date or an unknown field", () => {
    const ekko = synergies.find((s) => s.id === "ekko-deathknell-runes")!;
    const day = loadCardIndex("2026-09-19");
    expect(validateSynergies([{ ...ekko, retired: { since: "2026-09-18", why: " " } }], day)).toEqual([
      "ekko-deathknell-runes: retired with no reason",
    ]);
    expect(validateSynergies([{ ...ekko, retired: { since: "18 Sep 2026", why: "banned" } }], day)).toContain(
      "ekko-deathknell-runes: retired.since must be a YYYY-MM-DD date",
    );
    expect(validateSynergies([{ ...ekko, retired: { ...ekko.retired!, on: "x" } as never }], day)).toEqual([
      "ekko-deathknell-runes: unknown field retired.on",
    ]);
    // A malformed date never counts as retired, so the banned anchor is still reported.
    expect(validateSynergies([{ ...ekko, retired: { since: "18 Sep 2026", why: "banned" } }], day)).toContain(
      "ekko-deathknell-runes: anchor OGN-110 is banned in every format",
    );
    expect(validateSynergies([{ ...ekko, retired: true as never }], day)).toContain(
      "ekko-deathknell-runes: retired must be an object with since and why",
    );
  });

  it("does not count a RESTRICTED anchor as dead: a restriction is a cap, not a ban", () => {
    const ekko = synergies.find((s) => s.id === "ekko-deathknell-runes")!;
    const { retired: _gone, ...live } = ekko;
    const restricted = (format: "constructed" | "2v2") =>
      ({ format, entity: "unit", name: "Ekko, Recurrent", codes: ["OGN-110"], bases: ["OGN-110"], status: "restricted", since: "2026-01-01", source: "test" });
    const both = new CardIndex(cards.cards, [restricted("constructed"), restricted("2v2")] as never, "2026-09-19");
    expect(validateSynergies([live], both)).toEqual([]);
  });
});
