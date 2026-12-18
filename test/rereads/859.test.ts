import { describe, expect, it } from "vitest";
import { BUDGET_MS } from "../budget.js";
// @ts-expect-error plain .mjs shared with scripts/remap-rules.mjs, which cannot import TypeScript.
import { pinnedEntries } from "../../scripts/lib/remap.mjs";
import { NEW, OLD, type Entry, byId, core, ledger, ledgerFaults, read, strings } from "./shared.js";

// The 22 entries whose own prose named 2026-07-16 next to a number 10-09 moves, that date their last pin (#859).
const IDS = [
  "crumbling-sands-decree-of-focus-conditional-reactions",
  "darius-executioner-vanguard-captain-legion-clause-boundary",
  "empowered-deathknell-blade-ruined-king",
  "ezreal-marai-spire-free-repeat",
  "hallowed-tomb-leblanc-shadows-call",
  "helm-empowered-spell-tax",
  "ivern-arena-trinity-body-order-hold",
  "ivern-brambleback-conquer-burst",
  "ivern-ride-the-wind-double-conquer",
  "jinx-rebel-lunar-boon-reaction",
  "karthus-leblanc-fragmented-temporary-draw",
  "protective-sands-few-runes-fury",
  "shen-duo-mutual-hold",
  "sprite-fountain-shard-undoing-beginning-removal",
  "sprite-queen-dusk-rose-lab-shard-undoing",
  "sprite-queen-targon-peak-conquer-cycle",
  "stare-down-yone-blademaster-base-strike",
  "swain-svellsongur-conquer-burst",
  "trinity-force-yasuo-battle-mistress-hold-and-moves",
  "tryndamere-brambleback-conquer",
  "warden-tianna-base-lock",
  "whirlwind-cemetery-attendant-choose-last",
];
// A candidate, never walked: its walkedVersion is empty and stays so.
const CANDIDATE = "swain-svellsongur-conquer-burst";
const DATE = `names ${OLD} next to`;
const WALK = "docs/phase0/walks/2026-12-03-drop-07-16-date.md";
type Source = { kind: string; title: string; date: string };

describe("The 22 entries a 07-16 date in their own prose held on 07-16, moved by the remap (#859)", () => {
  it("pins none of the 22 on the date, nor on anything else, and the walk names each", () => {
    const pinned = new Map((pinnedEntries() as { id: string; pins: string[] }[]).map((r) => [r.id, r.pins]));
    const walk = read(WALK);
    for (const id of IDS) {
      expect((pinned.get(id) ?? []).filter((p) => p.includes(DATE)), id).toEqual([]);
      expect(pinned.has(id), id).toBe(false);
      expect(walk, id).toContain(`\`${id}\``);
    }
  }, BUDGET_MS); // pinnedEntries runs the whole remap plan (~2.4 s CPU, #719)

  it("moves the 22 to 10-09 by the remap, their walk unmoved, each with a clean ledger row", () => {
    for (const id of IDS) {
      const e: Entry = byId(id);
      expect([e.rulesVersion, e.walkedVersion], id).toEqual([NEW, id === CANDIDATE ? "" : OLD]);
      expect(ledgerFaults(e, ledger.entries[id]!), id).toEqual([]);
    }
  });

  it("names 07-16 nowhere in their prose; only a dated Riot source whose number 10-09 keeps still does", () => {
    for (const id of IDS) {
      const { walkedVersion: _, sources, ...rest } = byId(id) as Entry & { sources: Source[] };
      expect(strings(rest).filter((s) => s.includes(OLD) || /July 16/.test(s)), id).toEqual([]);
      // "Riftbound Core Rules 823.1.b (data/Riftbound-Core-Rules-2026-07-16.txt)": the number is the same in both books.
      for (const s of sources.filter((s) => strings(s).some((t) => t.includes(OLD)))) {
        const num = /^Riftbound Core Rules (\d{3}(?:\.[0-9a-z]+)*)\b/.exec(s.title)?.[1];
        const row = ledger.entries[id]!;
        expect([s.kind, s.date, num !== undefined && !row.moved.includes(num) && num in row.refs], `${id} ${s.title}`).toEqual(["riot", OLD, true]);
      }
    }
  });

  it("rewrites the three sentences the move would have made false, from the books' own words", () => {
    // The Vendetta FAQ prints "Relevant Rules: 419.4.b."; the remap would have renumbered it to 420.4.b inside a quote of Riot's.
    expect(read("data/Riftbound-FAQ-Vendetta-2026-08-14.txt")).toContain("Relevant Rules: 419.4.b.");
    const sands = JSON.stringify(byId("crumbling-sands-decree-of-focus-conditional-reactions"));
    expect(sands).not.toMatch(/Relevant Rules: \d/);
    expect(sands).toContain("names the Finalization rule, 420.4.b at this entry's rulesVersion");
    // Deathknell paraphrased 164.2.b's 07-16 words; it now prints 10-09's.
    expect(core(OLD).get("164.2.b")).toBe("Recycle this: [Reaction] — Add [C].");
    const deathknell = byId("empowered-deathknell-blade-ruined-king") as Entry & { prerequisites: { notable: string[] } };
    expect(deathknell.prerequisites.notable[4]).toContain(`'${core(NEW).get("164.2.b")!.replace(/\.$/, "")}'`);
    // Tryndamere's "zero occurrences" of excess damage holds in both books.
    for (const v of [OLD, NEW]) expect([...core(v).values()].filter((t) => /excess damage/i.test(t)), v).toEqual([]);
    expect(JSON.stringify(byId("tryndamere-brambleback-conquer"))).toContain("zero in the 2026-10-09 Core Rules file as well");
  });
});
