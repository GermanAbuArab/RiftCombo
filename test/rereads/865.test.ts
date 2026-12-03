import { describe, expect, it } from "vitest";
import { NEW, OLD, type Entry, byId, core, ledger, pinsOf, read } from "./shared.js";

const ID = "warden-saboteur-hidden-lock";
const WALK = "docs/phase0/walks/2026-12-03-warden-saboteur-811-5-a.md";

describe("warden-saboteur-hidden-lock re-walked against 10-09 Core 811.5.a: a new reading, held on 07-16 (#865)", () => {
  it("stays verified on 07-16, out of the ledger, held by 811.5.a's no-row record", () => {
    const e = byId(ID) as Entry & { status: string };
    expect([e.status, e.rulesVersion, e.walkedVersion]).toEqual(["verified", OLD, OLD]);
    expect(ID in ledger.entries).toBe(false);
    expect(pinsOf(ID)).toEqual([`core 811.5.a deleted in ${NEW}`]);
  });

  it("cites 811.5.a in the R33 notable, in both editions' words, and names the walk", () => {
    const e = byId(ID) as Entry & { prerequisites: { notable: string[] }; sources: { kind: string; title: string }[] };
    const r33 = e.prerequisites.notable.find((n) => n.startsWith("IT STANDS ON R33 = A"))!;
    expect(r33).toContain("[2026-12-02, #865:");
    expect(r33).toContain(core(OLD).get("811.5.a")!);
    expect(r33).toContain(core(NEW).get("811.5.a")!);
    expect(r33).toContain(WALK);
    expect(e.sources.filter((s) => s.kind === "manual-walk").at(-1)!.title).toContain(WALK);
  });

  it("rests on a reveal of a card still facedown, and on 'Hidden cards' naming facedown cards in both editions", () => {
    expect(core(NEW).get("422.4")).toBe(core(OLD).get("421.4"));
    expect(core(NEW).get("422.4")).toContain("If a facedown card would change zones");
    expect(core(NEW).get("468.5.c")).toContain("Remove all Hidden cards from this Battlefield");
    expect(core(NEW).get("468.5.c")).toBe(core(OLD).get("466.5.c"));
    expect(core(NEW).get("323.6.a")).toContain("Remove all Hidden cards from all Battlefields");
    // The Warden half and R33's own paragraphs did not change.
    for (const n of ["811.1.d.1", "811.1.b", "811.5", "054.1", "054.2", "055", "002"]) {
      expect(core(NEW).get(n), n).toBeTypeOf("string");
      expect(core(NEW).get(n), n).toBe(core(OLD).get(n));
    }
  });

  it("walks the Warden half on 07-16 only: 10-09 split the play step's constraints into mandatory requirements and restrictions", () => {
    // 354 moves the card to the Chain (422.4 reveals it) before 355.2 chooses where the unit enters.
    for (const n of ["354", "355.2", "422.3", "422.4"]) {
      expect(core(NEW).get(n), n).toBeTypeOf("string");
      expect(core(NEW).get(n), n).toBe(core(OLD).get(n.replace(/^422/, "421")));
    }
    expect(core(NEW).get("354")).toContain("Move the card from its current zone to the Chain.");
    expect(core(NEW).get("355.17")).not.toBe(core(OLD).get("355.17"));
    expect(core(NEW).get("355.17")).toContain("must be followed if possible");
    expect(core(NEW).get("355.17.b")).toContain("will fail to finalize");
    expect(core(NEW).get("355.17.a")).toContain("There are two competing mandatory requirements here: playing Dune Drake to Targon’s Peak");
    for (const n of ["355.17.a", "355.17.b", "811.1.d.5"]) expect(core(OLD).get(n), n).toBeUndefined();
    // The restriction reading's words, in both editions; the mandatory-requirement reading's "must" sibling, new in 10-09.
    for (const v of [OLD, NEW]) expect(core(v).get("811.1.d"), v).toContain("restricted to the battlefield where it was hidden");
    expect(core(NEW).get("811.1.d.5")).toContain("you must choose to play that unit at that battlefield");
    expect(core(NEW).get("811.1.d.5")).toBe(core(OLD).get("811.1.d.3"));
    expect(core(NEW).get("355.18")).toBe(core(OLD).get("355.17"));
    // 355.17.b names the Warden: his "only" is a restriction, and a restriction overrides a mandatory requirement.
    expect(core(NEW).get("355.17.b")).toContain("Mageseeker Warden is a unit that reads in part");
    expect(core(NEW).get("355.17.b")).toContain("restriction on being played overrides it");
    // The walk pastes every 10-09 paragraph the Warden half's question rests on, whole.
    for (const n of ["355.17", "355.17.a", "355.17.b", "811.1.d.5"]) expect(read(WALK), n).toContain(`> ${core(NEW).get(n)}
`);
    expect(read(WALK)).toContain(`> ${core(OLD).get("355.17")}
`);
    expect(read(WALK)).toContain("The Warden half is walked on 07-16 only.");
  });

  it("names the entry and its verdict in the walk", () => {
    const w = read(WALK);
    expect(w).toContain(ID);
    expect(w).toContain("Verdict: needs a reading");
  });

  it("leaves Teemo and Diana uncited: no step of theirs reads [Hidden] on a facedown card", () => {
    for (const id of ["teemo-strategist-swift-scout-hidden-flood", "diana-lunari-showdown-scry"]) {
      expect(JSON.stringify(byId(id)), id).not.toContain("811.5.a");
    }
  });
});
