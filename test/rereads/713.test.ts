import { describe, expect, it } from "vitest";
import { NEW, OLD, REREADS, byId, core, ledger, ledgerFaults, onNew } from "./shared.js";

// Moved out of test/rule-refs.test.ts by #807, as written by #713.
describe("190.3.a and 190.3.a.1, re-read (#713)", () => {
  it("moves 190.3.a and 190.3.a.1 citations, whose only change is an article and a capital (#713)", () => {
    expect(core(OLD).get("190.3.a")!.replace("applied to the battlefield", "applied to a Battlefield")).toBe(core(NEW).get("190.3.a"));
    expect(core(OLD).get("190.3.a.1")!.replace("if that battlefield is", "if that Battlefield is")).toBe(core(NEW).get("190.3.a.1"));
    // A capital means nothing in these rules: the same 10-09 sentence keeps two lower-case battlefields.
    expect(core(NEW).get("190.3.a.1")).toContain("being played to a battlefield");
    expect(core(NEW).get("190.3.a.1")).toContain("does not already control that battlefield");
    // 190.3.a.2 (a controller change) is new in 10-09, another paragraph, and no 07-16 text cites it.
    expect([core(OLD).has("190.3.a.2"), core(NEW).has("190.3.a.2")]).toEqual([false, true]);
    const citer = onNew.find((e) => e.id === "isolate-deckhand-open-conquer")!;
    const row = ledger.entries[citer.id]!;
    expect([row.refs["190.3.a"]?.[2], row.refs["190.3.a.1"]?.[2]]).toEqual([REREADS.core!["190.3.a"]!.from, REREADS.core!["190.3.a.1"]!.from]);
    expect(ledgerFaults(citer, row)).toEqual([]);
    for (const id of ["190.3.a", "190.3.a.1"]) {
      const { [id]: _, ...rest } = REREADS.core!;
      expect(ledgerFaults(citer, row, { core: rest, tournament: {} }), id).toContain(`${id} in the ${NEW} core rules is not the paragraph the entry meant`);
    }
  });

  it("puts a whole quote of 190.3.a.1 in its 10-09 words whichever apostrophe it prints, and keeps that apostrophe (#713)", () => {
    const now = core(NEW).get("190.3.a.1")!.replace(/\.$/, "");
    expect(now).toContain("Unit’s");
    const ascii = JSON.stringify(onNew.find((e) => e.id === "isolate-deckhand-open-conquer")!);
    const curly = JSON.stringify(onNew.find((e) => e.id === "yasuo-ride-the-wind-hold-curve-turn-five")!);
    expect(ascii).toContain(now.replace(/’/g, "'"));
    expect(curly).toContain(now);
  });

  it("moves an entry that printed part of 190.3.a.1 in its 07-16 words once #861 put them in the 10-09 words (#713, #861)", () => {
    // It printed "that battlefield", which held it on 07-16; 10-09 capitalises "that Battlefield".
    const e = byId("on-the-hunt-yasuo-triple-third-move");
    expect([e.rulesVersion, e.id in ledger.entries]).toEqual([NEW, true]);
    expect(JSON.stringify(e)).toContain("190.3.a.1 applies Contested only 'if that Battlefield is not already Contested");
    expect(core(NEW).get("190.3.a.1")).toContain("if that Battlefield is not already Contested");
    expect(ledgerFaults(e, ledger.entries[e.id]!)).toEqual([]);
  });
});
