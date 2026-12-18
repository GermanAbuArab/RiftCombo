import { describe, expect, it } from "vitest";
// @ts-expect-error plain .mjs shared with scripts/remap-rules.mjs, which cannot import TypeScript.
import { hash } from "../../scripts/rules-editions.mjs";
import { NEW, OLD, REREADS, type Entry, type Row, byId, combos, core, ledger, onNew, pinsOf } from "./shared.js";

// Moved out of test/rule-refs.test.ts by #807, as written by #717.
describe("351 to 359: thirteen re-read, 358.3.a left open (#717)", () => {
  it("re-reads thirteen of the fourteen 351 to 359 paragraphs as 07-16 meant them, each row hashed on both texts (#717)", () => {
    const rows = Object.entries(REREADS.core!).filter(([, r]) => r.by === "#717");
    expect(rows.map(([id]) => id)).toEqual(["351.2", "356.4.c.1", "358.3", "358.5", "359.3.e.6", "359.3.e.9", "359.3.e.9.a", "359.3.e.11", "359.3.e.12", "359.3.e.14.a", "359.3.e.14.b", "359.3.e.16", "359.3.f.2"]);
    for (const [id, r] of rows) expect([r.to, r.from, r.as], id).toEqual([id, hash(core(OLD).get(id)!), hash(core(NEW).get(id)!)]);
    // The card goes to the trash after its effects either way: 359.3.d says so in both books.
    expect(core(OLD).get("351.2")!.replace("when Played", "after resolving")).toBe(core(NEW).get("351.2"));
    expect(core(NEW).get("359.3.d")).toBe(core(OLD).get("359.3.d"));
    // A null check switches off what is built on it; 10-09 names that Ignored, and its examples are the same.
    expect(core(OLD).get("359.3.e.12")!.replace("all calculations based on it are ignored", "all instructions based on it are Ignored")).toBe(core(NEW).get("359.3.e.12"));
    // The clause 10-09 adds lets an effect say otherwise; the examples change only hidden to facedown.
    expect(core(OLD).get("359.3.f.2")!.replace("execution of the instruction.", "execution of the instruction, unless specified otherwise by the effect.").replace("from hidden", "from facedown")).toBe(core(NEW).get("359.3.f.2"));
  });

  it("puts the moved quotes of 359.3.f.2 and 359.3.e.14 in their 10-09 words (#717)", () => {
    const f2 = combos.combos.filter((e) => JSON.stringify(e).includes("will be checked on execution of the instruction"));
    const tenNine = (e: Entry) => JSON.stringify(e).includes("checked on execution of the instruction, unless specified otherwise by the effect");
    // morgana quotes a non-Riot source verbatim, which keeps it and its 07-16 words on 07-16.
    expect(f2.filter((e) => e.rulesVersion === NEW).filter((e) => !tenNine(e)).map((e) => e.id)).toEqual([]);
    expect(f2.filter((e) => e.rulesVersion === NEW).length).toBe(12);
    expect(f2.filter((e) => e.rulesVersion === OLD).map((e) => [e.id, tenNine(e)])).toEqual([["morgana-apothecary-hextech-ray-doubling-ladder", false]]);
    const blade = JSON.stringify(onNew.find((e) => e.id === "hidden-blade-tactical-retreat-linked-instruction-draw")!);
    for (const id of ["359.3.e.14.a", "359.3.e.14.b"]) {
      for (const [was, now] of Object.entries((REREADS.core![id]! as Row & { part: Record<string, string> }).part)) expect([blade.includes(was), blade.includes(now)], id).toEqual([false, true]);
    }
  });

  it("leaves 358.3.a with no row; #818 and #1157 re-walked its three citers by hand at 10-09 (#717, #815, #818, #1157)", () => {
    expect("358.3.a" in REREADS.core!).toBe(false);
    // 10-09 drops the skipped-as-impossible sentence and the Here to Help example, and new 355.17 reads such a play anew.
    expect(core(OLD).get("358.3.a")).toContain("On resolution, that game action will be skipped as it is an impossible instruction.");
    expect(core(NEW).get("358.3.a")).not.toContain("impossible instruction");
    expect(core(NEW).get("358.3.a")).toContain("the move instruction will be negated");
    // R38 = A (#815): 355.17 sends the unit to base, so no row; #818 re-walked here-to-help-warden-fizzle-still-played by hand at 10-09,
    // and #1157 the other two, which now say 10-09 358.3.a no longer carries the Here to Help example.
    for (const id of ["rell-magnetic-recurve-bow-per-attack", "karthus-glasc-mixologist-double-reanimate"]) {
      const e = byId(id);
      expect([e.rulesVersion, e.walkedVersion, e.id in ledger.entries, JSON.stringify(e).includes("358.3.a")], id).toEqual([NEW, NEW, false, true]);
    }
  });

  it("moves an entry whose own words printed 359.3.e.11 in its 07-16 form once #861 said negated, the 10-09 word (#717, #861)", () => {
    const e = byId("undercover-agent-karthus-empty-hand-draw") as Entry & { name: string };
    expect([e.rulesVersion, e.id in ledger.entries]).toEqual([NEW, true]);
    const was = new RegExp((REREADS.core!["359.3.e.11"]! as Row & { was: string }).was);
    expect([was.test(e.name), e.name]).toEqual([false, expect.stringContaining("an empty hand negates it")]);
    expect([was.test(core(OLD).get("359.3.e.11")!), was.test(core(NEW).get("359.3.e.11")!)]).toEqual([true, false]);
  });
});
