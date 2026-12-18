import { describe, expect, it } from "vitest";
// @ts-expect-error plain .mjs shared with scripts/remap-rules.mjs, which cannot import TypeScript.
import { hash } from "../../scripts/rules-editions.mjs";
import { NEW, OLD, REREADS, type Entry, type Row, byId, citersOn07, core, ledger, onNew, pinsOf } from "./shared.js";

// The ten paragraphs of #719, each at its 10-09 number: 441.1.c.1 goes to 442.1.c.1, not to the
// diff's nearest match 427.1.b.2, which is Buff's sentence.
const TO: Record<string, string> = { "411.1": "412.1", "419.3": "420.3", "419.3.b": "420.3.b", "419.4.b": "420.4.b", "422.4": "423.4", "431.1.c.1": "432.1.c.1", "431.3.c": "432.3.c", "437.2": "438.2", "441.1.c.1": "442.1.c.1", "444.2": "445.2" };
// The 25 citers the ten held alone, by the paragraph they cite.
const MOVED: Record<string, string[]> = {
  "411.1": ["kings-edict-sandshifter-targeted-and-untargeted-order-removal"],
  "419.3": ["portal-rescue-trove-golem-industrialist"],
  "419.4.b": ["acceptable-losses-ravenbloom-prefect-gearless-gear-hate", "curator-steel-paws-activated-ability-seven", "virtuoso-banish-channel"],
  "422.4": ["jinx-rebel-discard-event-ready", "undercover-agent-heedless-chompers"],
  "431.1.c.1": ["baited-hook-sprite-queen-free-unit", "gemcraft-seer-flurry-of-feathers-bird-dig", "karma-ravenbloom-defend-buff", "lightning-rush-heart-of-the-tempest-flow-fires-its-own-legend", "rhasa-shadowblade-trash-discount", "teemo-strategist-undertitan-mind-order-reveal"],
  "431.3.c": ["twilight-reveler-svellsongur-stellacorn-draw"],
  "437.2": ["carnivorous-snapvine-rampage-tank-bypass", "counter-strike-tianna-crownguard-in-place-save", "esteemed-hierophant-tomb-raider-seven-runes", "jae-medarda-ki-barrier", "ki-barrier-shen-kinkou-prevent-pool", "papertree-esteemed-hierophant-rune-count", "unyielding-spirit-challenge-unit-damage", "vilemaw-counter-strike-ambush-undo-is-free", "void-gate-ki-barrier-prevent-counts-bonus-damage"],
  "441.1.c.1": ["kayle-justified-aurok-general-triple-empower"],
  "444.2": ["shakedown-immortal-phoenix-reaction-add-at-finalization"],
};

// Moved out of test/rule-refs.test.ts by #807, as written by #719.
describe("Ten reworded Core paragraphs, 411.1 to 444.2, re-read (#719)", () => {
  it("re-reads the ten as 07-16 meant them, each row hashed on both texts (#719)", () => {
    const rows = Object.entries(REREADS.core!).filter(([, r]) => r.by === "#719");
    expect(rows.map(([id]) => id).sort()).toEqual(Object.keys(TO).sort());
    for (const [id, r] of rows) expect([r.to, r.from, r.as], id).toEqual([TO[id], hash(core(OLD).get(id)!), hash(core(NEW).get(TO[id]!)!)]);
    const was = (id: string) => core(OLD).get(id)!;
    const now = (id: string) => core(NEW).get(TO[id]!);
    expect(was("411.1").replace("each player chooses a unit", "each player picks a unit")).toBe(now("411.1"));
    expect(was("419.3").replace("being played", "being Played")).toBe(now("419.3"));
    expect(was("419.3.b").replace("effect creating this", "effect instructing this")).toBe(now("419.3.b"));
    expect(was("419.4.b").replace("Non-triggered abilities that", "Non-triggered abilities and conditional clauses that")).toBe(now("419.4.b"));
    expect(was("422.4").replaceAll(" is ignored.", " is negated.").replace("are ignored.", "are negated.")).toBe(now("422.4"));
    expect(was("431.1.c.1").replace("instructions are ignored.", "instructions are negated.")).toBe(now("431.1.c.1"));
    // Only the rule's sentence changes; its example still says "more than any opponent".
    expect(was("431.3.c").replace("more points than any opponent", "more points than every opponent")).toBe(now("431.3.c"));
    expect(now("431.3.c")).toContain("and more than any opponent will cause them to win");
    expect(was("437.2").replace("an event where it deals", "an event where the source of the damage deals")).toBe(now("437.2"));
    expect(`${was("441.1.c.1")} For these Game Objects, Empowered is not a binary state but a stacking status.`).toBe(now("441.1.c.1"));
    expect([core(OLD).has("442.1.c.1"), core(NEW).has("441.1.c.1"), core(NEW).get("427.1.b.2")]).toEqual([false, false, "Some effects may grant a Game Object permission to be Buffed multiple times. Such an effect ignores this restriction."]);
    expect(was("444.2").replace(/ Example: .*$/, "").replace("is ignored.", "is negated.")).toBe(now("444.2"));
    // 10-09 splits 07-16's "ignored": what fails for no illegal target and no missing information is Negated.
    expect(core(NEW).get("359.3.e.6")).toContain("can’t be followed for any other reason are Negated.");
    expect(now("422.4")).toMatch(/Regardless of how many cards they discard, they then draw 2\.$/);
  });

  it("moves the 25 citers the ten held alone, walkedVersion unmoved, each with its 10-09 citation in the ledger (#719)", () => {
    for (const [id, ids] of Object.entries(MOVED))
      for (const e of ids.map(byId)) {
        const row = ledger.entries[e.id]!;
        expect([e.rulesVersion, e.walkedVersion, row.moved.includes(id), row.refs[TO[id]!]?.[0], row.refs[TO[id]!]?.[2]], e.id).toEqual([NEW, OLD, true, "core", hash(core(OLD).get(id)!)]);
      }
    expect(Object.values(MOVED).flat().length).toBe(25);
  });

  it("puts the moved quotes in their 10-09 words, the rows' `part` (#719)", () => {
    const parts = Object.values(REREADS.core!).filter((r) => r.by === "#719").flatMap((r) => Object.entries((r as Row & { part?: Record<string, string> }).part ?? {}));
    expect(parts.length).toBe(5);
    const moved = Object.values(MOVED).flat().map((id) => JSON.stringify(byId(id)));
    for (const [was] of parts) expect(onNew.filter((e) => JSON.stringify(e).includes(was)).map((e) => e.id), was).toEqual([]);
    for (const now of ["the entire discard instruction is negated", "further discard instructions are negated", "Non-triggered abilities and conditional clauses that check", "If they choose not to, the instruction is negated", "Empowered is not a binary state but a stacking status"])
      expect(moved.some((s) => s.includes(now)), now).toBe(true);
  });

  it("keeps on 07-16 the 3 citers that other paragraphs or their own 07-16 words still pin, none by the ten (#719)", () => {
    // 21 at #719; #718 moved eight of them, whose last pins were its own paragraphs (811.x, 805.2.b, 817.1.b),
    // and #845 one more, katarina-lotus-trap-sudden-storm-board-cap, re-cited to 811.1.d.2's spell half.
    // #859 moved two more, crumbling-sands-decree-of-focus-conditional-reactions and swain-svellsongur-conquer-burst,
    // whose last pin was a 07-16 date in their prose. #858 moved gardens-becoming-wuju-xp-faucet, whose
    // last pin was 411.1 in a sentence that named neither book: it is Core 411.1 now. #861 moved five whose
    // own words printed a paragraph in its 07-16 form: dark-child-abandon-guaranteed-counter (164.2.a),
    // dazzling-aurora-elder-dragon and teemo-strategist-swift-scout-hidden-flood (431.1.c.1),
    // minah-ride-the-wind-mutual-discard and undercover-agent-karthus-empty-hand-draw (422.4).
    // #818 re-walked here-to-help-warden-fizzle-still-played by hand at 10-09 under R38 = A (#815).
    const left = [...new Set(Object.keys(TO).flatMap((id) => citersOn07(`core ${id}`)))].sort();
    expect(left).toEqual(["rell-magnetic-recurve-bow-per-attack"]); // #1159 re-walked ava-achiever-temporal-breach-trove-golem and gemcraft-seer-nocturne-vision-replacement-deploy by hand at 10-09.
    for (const id of left) {
      const e: Entry = byId(id);
      expect([e.rulesVersion, e.id in ledger.entries], id).toEqual([OLD, false]);
      expect(pinsOf(id)!.filter((p) => Object.keys(TO).some((n) => p === `core ${n} reworded in ${NEW}`)), id).toEqual([]);
    }
    // A paraphrase that calls the instruction ignored next to the number is the rows' `was`: on 10-09 it is Negated,
    // the word #861 gave the four that said it.
    for (const [id, path, to] of [
      ["minah-ride-the-wind-mutual-discard", ["prerequisites", "notable", 4], "423.4"],
      ["dazzling-aurora-elder-dragon", ["prerequisites", "notable", 2], "432.1.c.1"],
      ["teemo-strategist-swift-scout-hidden-flood", ["prerequisites", "notable", 2], "432.1.c.1"],
      ["undercover-agent-karthus-empty-hand-draw", ["steps", 3], "423.4"],
    ] as const) {
      const e: Entry = byId(id);
      const s = path.reduce((o: any, k) => o[k], e) as string;
      expect([e.rulesVersion, s.includes(to), /\bignor/.test(s), /\bnegat/.test(s)], id).toEqual([NEW, true, false, true]);
    }
  });
});
