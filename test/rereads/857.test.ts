import { describe, expect, it } from "vitest";
import { BUDGET_MS } from "../budget.js";
// @ts-expect-error plain .mjs shared with scripts/remap-rules.mjs, which cannot import TypeScript.
import { pinnedEntries } from "../../scripts/lib/remap.mjs";
import { NEW, OLD, type Entry, byId, ledger, ledgerFaults, read, strings } from "./shared.js";

// The three entries pinned by a 07-16 heading whose text 10-09 prints at two places (#857).
const MOVED = ["risen-altar-ambessa-empower-power-rebate", "souls-reflection-questionable-tome-disempower-cycle"];
// Still held by a pin this issue does not touch, which the walk names.
const HELD = "tryndamere-svellsongur-excess-burst";
const PIN_NOTES = `.notes names ${OLD} next to a number that would change`;
const WALK = "docs/phase0/walks/2026-12-03-441-459-split-places.md";
const SPLIT = /^core (441|459): its text sits at /;

describe("Core 441 and 459 sit at two places in 2026-10-09: three entries re-cited for the remap (#857)", () => {
  it("pins none of the three on 441 or 459, moves two, and the third keeps only its notes pin, named in the walk", () => {
    const pinned = new Map((pinnedEntries() as { id: string; pins: string[] }[]).map((r) => [r.id, r.pins]));
    for (const id of [...MOVED, HELD]) expect((pinned.get(id) ?? []).filter((p) => SPLIT.test(p)), id).toEqual([]);
    for (const id of MOVED) expect(pinned.has(id), id).toBe(false);
    expect([pinned.get(HELD), byId(HELD).rulesVersion]).toEqual([[PIN_NOTES], OLD]);
    const walk = read(WALK);
    for (const id of [...MOVED, HELD]) expect(walk, id).toContain(`\`${id}\``);
    expect(walk).toContain(PIN_NOTES);
  }, BUDGET_MS); // pinnedEntries runs the whole remap plan (~2.4 s CPU, #719)

  it("moves two to 10-09 by the remap, their walk still 07-16, each on 442 with a clean ledger row", () => {
    for (const id of MOVED) {
      const e: Entry = byId(id);
      expect([e.rulesVersion, e.walkedVersion], id).toEqual([NEW, OLD]);
      expect(ledgerFaults(e, ledger.entries[id]!), id).toEqual([]);
      const text = strings(e).join("\n");
      expect(text, id).toMatch(/\b442\.1\.b\b/);
      expect(text.match(/(?<![0-9.-])(441|827)(?![0-9-]|\.[0-9])/g), id).toBeNull();
    }
  });

  it("quotes 807.1.d without its cross-reference to the Combat heading in the held entry", () => {
    const text = strings(byId(HELD)).join("\n");
    expect(text).toContain("807.1.d: 'Being an attacker means the Unit has gained the Attacker designation during Combat.')");
    expect(text.match(/(?<![0-9.-])459(?![0-9-]|\.[0-9])/g)).toBeNull();
  });
});
