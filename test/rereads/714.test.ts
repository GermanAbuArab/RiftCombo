import { describe, expect, it } from "vitest";
// @ts-expect-error plain .mjs shared with scripts/remap-rules.mjs, which cannot import TypeScript.
import { hash } from "../../scripts/rules-editions.mjs";
import { NEW, OLD, REREADS, type Entry, type Row, byId, citersOn07, combos, core, ledger, ledgerFaults, onNew, pinsOf, read } from "./shared.js";

// Moved out of test/rule-refs.test.ts by #807, as written by #714.
describe("204.1 to 204.3.b and 206, re-read (#714)", () => {
  it("reads 204.1, 204.2 and 204.2.a's 'card or ability' as costs 07-16 already paid for every card, and moves no citer (#714)", () => {
    for (const id of ["204.1", "204.2", "204.2.a"]) expect(core(OLD).get(id)!.replace("spell or ability", "card or ability"), id).toBe(core(NEW).get(id));
    // 07-16 replaced "the card’s Base Costs" and made a unit pay an additional cost; 10-09 says the same.
    for (const id of ["356.1.a", "356.2.a.1"]) expect(core(NEW).get(id), id).toBe(core(OLD).get(id));
    expect(core(OLD).get("356.1.a")).toContain("replace the card’s Base Costs");
    expect(core(OLD).get("356.2.a.1")).toContain(`Example: A unit has the passive ability "As an additional cost to play me, kill a friendly unit."`);
    // #714 moved neither of the two citers: each was held by another paragraph. One still held stays on
    // 07-16 with its reasons; one a later re-read freed carries these numbers in its ledger row
    // (academy, when #717 re-read 359.3.f.2; katarina, when #861 put its 204.2 quote in the 10-09 words).
    // Which is which is read from the data (#807).
    const nums = ["204.1", "204.2", "204.2.a"];
    const held = [...new Set(nums.flatMap((n) => citersOn07(`core ${n}`)))];
    const moved = Object.keys(ledger.entries).filter((id) => nums.some((n) => ledger.entries[id]!.refs[n]));
    expect([...held, ...moved].sort()).toEqual(["academy-ruthless-strike-cost-once-effect-twice", "katarina-pyke-dockside-additional-cost-survives"]);
    for (const id of held) expect(pinsOf(id), id).toBeDefined();
    for (const id of moved) expect(ledgerFaults(byId(id), ledger.entries[id]!), id).toEqual([]);
  });

  it("moves 204.3.a citations to 204.1.c, where 10-09 put its rule, and 204.3.b's to 204.3.a, which 10-09 gave its words (#714)", () => {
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
    const see = "See rule 204.3. Costs within Instructions for more information.";
    expect([core(OLD).get("204.3.a"), core(NEW).get("204.1.c")]).toEqual([expect.not.stringContaining(see), expect.stringContaining(see)]);
    expect(core(NEW).get("204.3")).toBe(core(OLD).get("204.3"));
    const citer = onNew.find((e) => e.id === "blood-rose-insightful-investigator-cost-at-resolution")!;
    expect(JSON.stringify(citer)).toContain(see);
    expect(ledger.entries[citer.id]!.refs["204.3"]).toEqual(["core", 2, hash(core(OLD).get("204.3")!)]);
    expect(ledgerFaults(citer, ledger.entries[citer.id]!)).toEqual([]);
  });

  it("puts a quote of 204.3.a's or 206's rule sentence alone in its 10-09 words, the row's `part` (#714)", () => {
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
    expect(core(OLD).get("206")!.replace("a card’s cost", "a card or token’s cost").replace("its printed or copied cost", "its printed—or if a copy effect is applied, copied—cost")).toBe(core(NEW).get("206"));
    expect(core(NEW).get("185.3.a.1")).toBe(core(OLD).get("185.3.a.1"));
    expect(core(OLD).get("185.3.a.1")).toBe("Although tokens do not have costs, their cost is treated as being 0 for all purposes.");
    expect(core(OLD).get("206")).toContain("a Reflection token that is currently a copy of Noxus Hopeful");
  });

  it("moves the entries that printed 206 or 204.2 in its 07-16 words once their words were 10-09's (#714, #859, #861)", () => {
    // katarina-pyke-dockside-additional-cost-survives quoted 204.2's "spell or ability" in its Riot source; #861 put it in
    // 10-09's "card or ability", and the remap moved it.
    const kat = byId("katarina-pyke-dockside-additional-cost-survives") as Entry & { sources: { quote?: string }[] };
    expect([kat.rulesVersion, kat.id in ledger.entries]).toEqual([NEW, true]);
    expect(kat.sources[1]!.quote).toContain("the base cost of the card or ability");
    expect(core(NEW).get("204.2")).toContain("the base cost of the card or ability");
    expect(ledgerFaults(kat, ledger.entries[kat.id]!)).toEqual([]);
    // helm-empowered-spell-tax printed 206 in its 07-16 words too; #859 put its notable in 206's 10-09 words, and the remap moved it.
    const helm = byId("helm-empowered-spell-tax") as Entry & { prerequisites: { notable: string[] } };
    expect([helm.rulesVersion, helm.id in ledger.entries]).toEqual([NEW, true]);
    expect(helm.prerequisites.notable[2]).toContain("its printed—or if a copy effect is applied, copied—cost, even if that cost is increased");
  });

  it("does not read a whole quote of 10-09 323.8 as 07-16 323.9, which is its first words (#714)", () => {
    expect(core(NEW).get("323.8")!.startsWith(core(OLD).get("323.9")!.replace(/\.$/, ""))).toBe(true);
    expect(JSON.stringify(onNew.find((e) => e.id === "ride-the-wind-overzealous-fan-non-combat-showdown-conversion")!)).toContain(core(NEW).get("323.8"));
  });

  it("moves a theft entry of #796 only with a walk of its steal step against 10-09 190.3.a.2 (#714)", () => {
    const theft = ["possession-action-defender-flip", "ava-achiever-hostile-takeover-conquer", "conscription-signpost-empty-garrison", "conscription-forge-of-the-fluft-equipment-outlives-the-theft", "mystic-reversal-defy-counter-tiers", "mystic-reversal-charm-free-reaim", "rebuttal-mel-souls-reflection-offset-empower"];
    const moved = theft.map((id) => combos.combos.find((x) => x.id === id)! as Entry & { sources: { kind: string; title: string }[] }).filter((e) => e.rulesVersion === NEW);
    // Two had that walk at #714; a later batch may move another with its own (#807), never one without.
    expect(moved.map((e) => e.id)).toEqual(expect.arrayContaining(["mystic-reversal-defy-counter-tiers", "rebuttal-mel-souls-reflection-offset-empower"]));
    for (const e of moved) {
      const walks = e.sources.filter((s) => s.kind === "manual-walk").map((s) => /(docs\/phase0\/walks\/[\w.-]+\.md)/.exec(s.title)?.[1]).filter((p) => p !== undefined);
      const quotes = (p: string) => ["190.3.a.2", "190.3.b.1", "344.2"].every((id) => read(p).includes(`${id}: *"${core(NEW).get(id)}"*`));
      expect(walks.some(quotes), e.id).toBe(true);
    }
  });
});
