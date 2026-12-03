import { describe, expect, it } from "vitest";
import { NEW, OLD, REREADS, type Entry, byId, core, ledger, pinsOf, read } from "./shared.js";

const ID = "here-to-help-warden-fizzle-still-played";
const WALK = "docs/phase0/walks/2026-12-03-r38-here-to-help-warden.md";
type Walked = Entry & { status: string; name: string; steps: string[]; sources: { kind: string; title: string }[] };

describe("Here to Help into a Mageseeker Warden re-walked on 10-09 under R38 = A (#818)", () => {
  it("reads 10-09 the way R38 = A does: the skip sentence and its example are gone, and 355.17 binds a requirement only if possible (#815)", () => {
    expect(core(OLD).get("358.3.a")).toContain("On resolution, no unit will be played.");
    expect(core(NEW).get("358.3.a")).not.toContain("Here to Help");
    expect(core(NEW).get("355.17")).toContain("that mandatory requirement must be followed if possible");
    expect(core(NEW).get("355.17.b")).toContain("those restrictions must be followed");
    expect(core(NEW).get("811.1.d.5")).toBe("If a hidden spell or a play effect of a hidden permanent causes you to play a unit, you must choose to play that unit at that battlefield.");
    expect(core(NEW).get("420.3.b")).toContain("Treat all steps of Play as normal");
  });

  it("moves the entry to 10-09 by hand: verified, no ledger row, nothing pins it, and the walk names it", () => {
    const e = byId(ID) as Walked;
    expect([e.status, e.rulesVersion, e.walkedVersion, e.id in ledger.entries, pinsOf(ID)]).toEqual(["verified", NEW, NEW, false, undefined]);
    expect(e.sources.filter((s) => s.kind === "manual-walk" && s.title.includes(WALK)).length).toBe(1);
    expect(read(WALK)).toContain(`\`${ID}\``);
  });

  it("says the unit is played, to base under the Warden, on 355.17, and counts it for Battering Ram", () => {
    const e = byId(ID) as Walked;
    const said = [e.name, ...e.steps].join("\n");
    for (const gone of ["fizzle", "no unit is played", "358.3.a"]) expect(said, gone).not.toContain(gone);
    expect(e.name).toContain("355.17");
    expect(e.steps.find((s) => s.includes("Mageseeker Warden"))).toMatch(/355\.17 mandatory requirements.*355\.17\.b restriction.*base/);
    // The unit is a card played, so a copy that resolves with a unit is two; one that never resolves is one (355.18).
    expect(e.steps.find((s) => s.includes("420.4.b"))).toMatch(/unit is a card played \(420\.3, 420\.3\.b\).*two cards played this turn for each Here to Help whose controller chooses a unit.*355\.18.*countered.*is one card/);
    expect(e.steps.find((s) => s.includes("SFD-012 Battering Ram"))).toMatch(/one Here to Help with its unit takes it from 5 to 3, and two with their units take it from 5 to 1/);
  });

  it("keeps 358.3.a with no row, its stub naming the re-walk", () => {
    expect("358.3.a" in REREADS.core!).toBe(false);
    expect(read("data/rereads/core/358.3.a.json")).toContain(`#818 re-walked ${ID} by hand at 10-09`);
  });
});
