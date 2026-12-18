import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { BUDGET_MS } from "../budget.js";
// @ts-expect-error plain .mjs shared with scripts/remap-rules.mjs, which cannot import TypeScript.
import { pinnedEntries } from "../../scripts/lib/remap.mjs";
import { NEW, OLD, type Entry, byId, ledger, ledgerFaults, read, root, strings } from "./shared.js";

// 28 entries held on 07-16 because a number both books print stood in a sentence that named neither (#858).
const MOVED = [
  "altar-unity-industrialist-recruit-faucet",
  "awaken-ready-body-triple-trigger",
  "bard-mercurial-mass-relocation",
  "black-market-broker-bandle-tree-gold",
  "bullet-time-seals-scaling-sweep",
  "faefolk-challenger-forced-attacker",
  "ferrous-forerunner-karthus-mech-plaza",
  "gardens-becoming-wuju-xp-faucet",
  "hall-of-legends-bloodharbor-double-ripper",
  "heimerdinger-herald-legend-recruits",
  "herald-heimerdinger-armory-plaza",
  "kayn-back-alley-bar-double-move",
  "last-rites-stack-arena-reanimator",
  "plaza-armory-miss-fortune",
  "power-nexus-atlas-sentinel-time-warp",
  "power-nexus-sentinel",
  "power-nexus-sentinel-renata-mastermind",
  "ready-recruits-grand-plaza",
  "shadow-temple-sentinel-burn",
  "spirit-wheel-fortified-position-defend-draw",
  "swain-shurelya-double-conquer",
  "tryndamere-call-to-glory-trapping-grounds",
  "vanguard-captain-manufactor-plaza",
  "zed-clone-eye-recruits",
];
// Still held by a pin this issue does not touch, which the walk names.
const HELD: Record<string, string[]> = {
  "heimerdinger-ultrasoft-poro-plaza": [`.notes names ${OLD} next to a number that would change`],
  "power-nexus-atlas-sentinel-gold": [`.prerequisites.notable[3] prints core 429.3.a in its ${OLD} form`],
  "power-nexus-rune-recycle-any-identity": [`.prerequisites.notable[1] prints core 164.2.a in its ${OLD} form`, `.prerequisites.notable[1] prints core 164.2.b in its ${OLD} form`],
};
// Held by ".sources[2].quote quotes a non-Riot source verbatim and carries a number that would change"
// until #1161 re-walked it by hand on 10-09; the remap does not read a re-walked entry.
const REWALKED = ["spiderling-swarm-grand-plaza"];
const WALK = "docs/phase0/walks/2026-12-03-both-books-label.md";
const BOTH = /is in both books, its sentence names neither|names a block in both books/;

describe("Name the book next to a number both 07-16 books print: 28 entries (#858)", () => {
  it("pins none of the 28 on a number in both books, moves 24, holds 3 only by the pins the walk names, and 1 is re-walked (#1161)", () => {
    const pinned = new Map((pinnedEntries() as { id: string; pins: string[] }[]).map((r) => [r.id, r.pins]));
    const ids = [...MOVED, ...Object.keys(HELD), ...REWALKED];
    expect(new Set(ids).size).toBe(28);
    for (const id of ids) expect((pinned.get(id) ?? []).filter((p) => BOTH.test(p)), id).toEqual([]);
    for (const id of MOVED) expect(pinned.has(id), id).toBe(false);
    const walk = read(WALK);
    for (const id of ids) expect(walk, id).toContain(`\`${id}\``);
    for (const [id, pins] of Object.entries(HELD)) {
      expect([[...pinned.get(id)!].sort(), byId(id).rulesVersion], id).toEqual([[...pins].sort(), OLD]);
      for (const p of pins) expect(walk, id).toContain(p);
    }
    for (const id of REWALKED) expect([pinned.has(id), byId(id).rulesVersion, byId(id).walkedVersion], id).toEqual([false, NEW, NEW]);
  }, BUDGET_MS); // pinnedEntries runs the whole remap plan (~2.4 s CPU, #719)

  it("moves 24 to 10-09 by the remap, their walk still 07-16, each with a clean ledger row in its own file", () => {
    for (const id of MOVED) {
      const e: Entry = byId(id);
      expect([e.rulesVersion, e.walkedVersion], id).toEqual([NEW, OLD]);
      expect(existsSync(new URL(`data/rules-remap-${NEW}/${id}.json`, root)), id).toBe(true);
      expect(ledgerFaults(e, ledger.entries[id]!), id).toEqual([]);
    }
  });

  it("says Core next to the numbers: 07-16 204.3.b is 10-09 Core 204.3.a in Bullet Time's name, and 702.x is Core 702", () => {
    expect((byId("bullet-time-seals-scaling-sweep") as Entry & { name: string }).name).toMatch(/^Core 204\.3\.a names Bullet Time/);
    const tryn = strings(byId("tryndamere-call-to-glory-trapping-grounds")).join("\n");
    expect(tryn).toContain("rather than the Core 702 usually cited");
    expect(tryn).not.toMatch(/\b702\.x\b/);
    // The held three keep their labels on 07-16 numbers; the re-walked one keeps its label on its 10-09 number.
    expect(strings(byId("power-nexus-atlas-sentinel-gold")).join("\n")).toContain("Core 204.3.a IS THE FIRST AND CLEANER SOURCE");
    expect(strings(byId("spiderling-swarm-grand-plaza")).join("\n")).toContain("Main Deck of at least 40 cards (Core 103.3)");
  });
});
