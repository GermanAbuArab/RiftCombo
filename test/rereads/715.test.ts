import { describe, expect, it } from "vitest";
// @ts-expect-error plain .mjs shared with scripts/remap-rules.mjs, which cannot import TypeScript.
import { hash } from "../../scripts/rules-editions.mjs";
import { NEW, OLD, REREADS, type Row, byId, core, ledger, onNew } from "./shared.js";

// Moved out of test/rule-refs.test.ts by #807, as written by #715.
describe("378, 381, 383.2.c, 383.4.d.2.b and 395, re-read, and 383.4.b.2, left open (#715)", () => {
  it("reads 378, 381, 383.2.c, 383.4.d.2.b and 395 as 07-16 meant them, and repoints their citers (#715)", () => {
    // 381's turn is 381.1's Main Phase, which 145.2 and 151.2 already gave in both books.
    expect(core(OLD).get("381")!.replace("Controlling Player's Turn", "appropriate Player's Turn")).toBe(core(NEW).get("381"));
    expect(core(NEW).get("381.1")).toBe("If the source of the Activated Ability is controlled by a player, that is the controller’s Main Phase during an Open State.");
    for (const id of ["145.2", "151.2"]) {
      expect(core(NEW).get(id), id).toBe(core(OLD).get(id));
      expect(core(OLD).get(id), id).toContain("during the controlling player's Main Phase during an Open State");
    }
    // 378, 381: the new sub-paragraphs answer cases 07-16 did not name.
    for (const id of ["378.1", "378.2", "381.1", "381.2", "381.3"]) expect([core(OLD).has(id), core(NEW).has(id)], id).toEqual([false, true]);
    expect(core(OLD).get("378")).toBe("The controlling player chooses when and whether to activate an Activated Ability.");
    expect(core(NEW).get("378")).toBe("The player who controls the source of the Activated Ability decides when and whether to activate the ability.");
    // 383.2.c adds only the leaves-the-board case, 383.2.c.3, which #656 read as 07-16 323.4.
    expect(core(NEW).get("383.2.c")).toBe(core(OLD).get("383.2.c")!.replace(/\.$/, ", unless the event the Condition checks is the source of the triggered ability leaving the board."));
    expect(REREADS.core!["323.4"]!.to).toBe("383.2.c.3");
    // 383.4.d.2.b drops the point that 383.4.d.2.c already did not need.
    expect(core(OLD).get("383.4.d.2.b")!.replace("is put on the Chain as a Pending Item", "are put on the Chain as Pending Items").replace(" and gained 1 Victory Point", "")).toBe(core(NEW).get("383.4.d.2.b"));
    for (const id of ["383.4.d", "383.4.d.2.c"]) expect(core(NEW).get(id), id).toBe(core(OLD).get(id));
    // 395 moved to 396 with a capital; 10-09 395 is 07-16 394's words.
    expect(core(OLD).get("395")!.replace("granted deathknell", "granted Deathknell")).toBe(core(NEW).get("396"));
    expect(core(NEW).get("395")).toBe(core(OLD).get("394"));
    expect(REREADS.core!["395"]!.to).toBe("396");
    for (const id of ["378", "381", "383.2.c", "383.4.d.2.b", "395"]) {
      const row = REREADS.core![id]!;
      expect([row.by, row.from, row.as], id).toEqual(["#715", hash(core(OLD).get(id)!), hash(core(NEW).get(row.to!)!)]);
    }
    // The Rebuttal entry quoted 07-16 381 whole and now quotes 10-09 381.
    const rebuttal = JSON.stringify(onNew.find((e) => e.id === "rebuttal-mel-souls-reflection-offset-empower")!);
    expect(rebuttal).toContain(core(NEW).get("381")!.replace(/’/g, "'"));
    expect(rebuttal).not.toContain("Controlling Player's Turn");
  });

  it("leaves 383.4.b.2 with no row while R37 is open (#803), and its one citer on 07-16 (#715)", () => {
    expect("383.4.b.2" in REREADS.core!).toBe(false);
    const e = byId("jae-medarda-marching-orders-repeat-two-draws");
    expect([e.rulesVersion, e.id in ledger.entries]).toEqual([OLD, false]);
  });

  it("rewrites a quote of 381's clause alone in its 10-09 words, the row's `part`, and moves the entry (#715)", () => {
    const [was, now] = Object.entries((REREADS.core!["381"]! as Row & { part: Record<string, string> }).part)[0]!;
    expect([core(OLD).get("381"), core(NEW).get("381")]).toEqual([expect.stringContaining(was), expect.stringContaining(now)]);
    for (const id of ["eclipse-herald-thwonk-repeat-two-stuns", "vex-mocking-shadow-gloomist-relay", "solari-shrine-vi-peacekeeper-attack-draw", "seal-of-rage-baccai-reaper-finalization-power"]) {
      const e = onNew.find((x) => x.id === id);
      expect(e && JSON.stringify(e), id).toContain(`381 ${id === "eclipse-herald-thwonk-repeat-two-stuns" ? "pins" : "confines"} Activated Abilities to '${now}'`);
      expect(JSON.stringify(e), id).not.toContain("Controlling Player's Turn");
    }
  });
});
