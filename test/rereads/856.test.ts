import { describe, expect, it } from "vitest";
import { BUDGET_MS } from "../budget.js";
// @ts-expect-error plain .mjs shared with scripts/remap-rules.mjs, which cannot import TypeScript.
import { pinnedEntries } from "../../scripts/lib/remap.mjs";
import { NEW, OLD, type Entry, byId, ledger, ledgerFaults, read, strings } from "./shared.js";

// The seven entries the deleted 07-16 copy layer (477.1.a, 477.1.a.1, 477.1.b.1.a) held on 07-16 (#856).
const MOVED = [
  "deceiver-viktor-reflection-keeps-non-play-trigger",
  "gutter-palace-keeper-time-warp",
  "keeper-of-masks-flurry-plaza-window",
  "mirror-image-reflection-atakhan-printed-cost",
  "petal-pixie-keeper-of-masks-might-wall",
];
// Still held by a pin this issue does not touch, which the walk names.
const HELD = ["svellsongur-trevor-leblanc-plaza"];
// Held by the same 416.1 pin until #1158 named its book, and then moved by the remap.
const LATER = ["sprite-mother-burst-leblanc-plaza"];
const PIN_416 = "416.1 is in both books, its sentence names neither, and the two readings move differently";
const WALK = "docs/phase0/walks/2026-12-03-477-1-b-1-a-deleted.md";
const LAYER = [`core 477.1.b.1.a deleted in ${NEW}`, `core 477.1.a reworded in ${NEW}`, `core 477.1.a.1 deleted in ${NEW}`];

describe("The seven entries the deleted 07-16 list of copyable traits held, re-walked for the remap (#856)", () => {
  it("pins none of the seven on the old copy layer, the one still held only on 416.1 and the one #1158 moved named in the walk", () => {
    const pinned = new Map((pinnedEntries() as { id: string; pins: string[] }[]).map((r) => [r.id, r.pins]));
    for (const id of [...MOVED, ...HELD, ...LATER]) expect((pinned.get(id) ?? []).filter((p) => LAYER.includes(p)), id).toEqual([]);
    for (const id of [...MOVED, ...LATER]) expect(pinned.has(id), id).toBe(false);
    const walk = read(WALK);
    for (const id of LATER) expect(walk, id).toContain(`\`${id}\``);
    for (const id of HELD) {
      expect([pinned.get(id), byId(id).rulesVersion], id).toEqual([[PIN_416], OLD]);
      expect(walk, id).toContain(`\`${id}\``);
    }
    expect(walk).toContain(PIN_416);
  }, BUDGET_MS); // pinnedEntries runs the whole remap plan (~2.4 s CPU, #719)

  it("moves five to 10-09 by the remap, their walk still 07-16, each with a clean ledger row", () => {
    for (const id of MOVED) {
      const e: Entry = byId(id);
      expect([e.rulesVersion, e.walkedVersion], id).toEqual([NEW, OLD]);
      expect(ledgerFaults(e, ledger.entries[id]!), id).toEqual([]);
      expect(ledger.entries[id]!.moved, id).toContain("477.1.b.1.b");
    }
    for (const id of LATER) {
      const e: Entry = byId(id);
      expect([e.rulesVersion, e.walkedVersion], id).toEqual([NEW, OLD]);
      expect(ledgerFaults(e, ledger.entries[id]!), id).toEqual([]);
    }
  });

  it("states the 10-09 copy: no 0-Might reading of R27 and no deleted paragraph left in any of the seven", () => {
    for (const id of [...MOVED, ...HELD, ...LATER]) {
      const text = strings(byId(id)).join("\n");
      expect(text, id).not.toMatch(/Might is not (a )?copyable|R27 (leaves|keeps|keeping)|R27 = A|copy at 0|not copy the Might/i);
      expect(text.match(/\b477\.1\.(a|a\.1|b\.1\.a)\b/g), id).toBeNull();
    }
    // The copy step cites the 10-09 rule that a copy naming no trait takes them all.
    for (const id of MOVED) expect(strings(byId(id)).join("\n"), id).toMatch(/\b479\.1\.b\b/);
    // Petal Pixie's walls: summed Might rises with Might 1 Reflections, the damage to clear does not.
    const pixie = strings(byId("petal-pixie-keeper-of-masks-might-wall")).join("\n");
    for (const s of ["summed Might 8, clear for 8", "summed Might 12, clear for 12", "summed Might 24, clear for 24"]) expect(pixie).toContain(s);
  });
});
