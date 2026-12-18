import { describe, expect, it } from "vitest";
import { BUDGET_MS } from "../budget.js";
import { NEW, OLD, type Entry, core, ledger, pinsOf, read, strings } from "./shared.js";

const WALK = "docs/phase0/walks/2026-12-18-issue-1161-rewalk-10-09.md";
// Each entry's own summary quote, the remap's only pin on it, and the numbers it carried on 07-16 and carries on 10-09.
const QUOTE: Record<string, [number, [string, string][]]> = {
  "nasus-ascended-brambleback-conquer": [2, [["471.1.b.1", "473.1.b.1"]]],
  "sona-viktor-opponent-turn": [3, [["466.5", "468.5"], ["469.1", "471.1"]]],
  "spiderling-swarm-grand-plaza": [2, [["103.2.b", "103.3.b"]]],
  "vi-peacekeeper-ambush-stun": [2, [["464.2.c.3.a", "466.2.c.3.a"], ["465.2", "467.2"]]],
};
type Walked = Entry & {
  status: string;
  notes: string;
  prerequisites: { notable: string[] };
  sources: { title: string; kind: string; quote?: string }[];
};
const entry = (id: string) => JSON.parse(read(`data/combos/${id}.json`)) as Walked;
const cites = (s: string, n: string) => new RegExp(String.raw`(?<![0-9.])${n.replace(/\./g, "\\.")}(?![0-9a-z]|\.[0-9a-z])`).test(s);

describe("Four verified entries held on 07-16 by their own summary quotes, re-walked by hand on 10-09 (#1161)", () => {
  it("lists exactly the four in the walk's verdict table, and each holds", () => {
    const table = read(WALK).split("\n## Verdicts\n")[1]!;
    const verdicts = Object.fromEntries([...table.matchAll(/^\| `([a-z0-9-]+)` \| ([^|]+) \|/gm)].map((m) => [m[1]!, m[2]!.trim()]));
    expect(verdicts).toEqual(Object.fromEntries(Object.keys(QUOTE).map((id) => [id, "holds"])));
  });

  it("moves each to 10-09 verified, walked by hand there, with no ledger row and no pin", () => {
    for (const id of Object.keys(QUOTE)) {
      const e = entry(id);
      expect([e.status, e.rulesVersion, e.walkedVersion, id in ledger.entries, pinsOf(id)], id).toEqual(["verified", NEW, NEW, false, undefined]);
      expect(e.sources.filter((s) => s.kind === "manual-walk" && s.title.includes(WALK)).length, id).toBe(1);
      expect(e.notes, id).toMatch(/^RE-WALKED 2026-12-18 on the 2026-10-09 rules \(issue #1161, /);
      expect(read(WALK), id).toContain(`## \`${id}\``);
    }
  }, BUDGET_MS); // pinsOf runs the whole remap plan (~2.4 s CPU, #719)

  it("re-cites each quote at the 10-09 number of the same words, and the walk's table pairs it with its 07-16 number", () => {
    for (const [id, [k, pairs]] of Object.entries(QUOTE)) {
      const e = entry(id);
      const quote = e.sources[k]!.quote!;
      expect(e.notes, id).toContain(`sources[${k}].quote is this entry's own English summary`);
      for (const [was, now] of pairs) {
        expect(core(NEW).get(now), `${id} ${now}`).toBe(core(OLD).get(was));
        expect([cites(quote, now), strings(e).filter((s) => cites(s, was))], `${id} ${was} -> ${now}`).toEqual([true, []]);
        expect(read(WALK), id).toContain(`| \`${id}\` | \`sources[${k}].quote\` | ${was} | ${now} |`);
      }
    }
    // 07-16's 103.2.b still resolves on 10-09, to another paragraph, so it could not stay.
    expect(core(NEW).get("103.2.b")).toBe("This will dictate the Domain Identity of the deck.");
  });

  it("says in the past what Spiderling's R27 note said of the 07-16 walk, and gives Sona the 10-09 811.6", () => {
    const spider = entry("spiderling-swarm-grand-plaza").prerequisites.notable[3]!;
    expect(spider).toContain("on the 2026-07-16 rules that entry was first walked on, its Reflections sat at 0 Might (R27)");
    expect(spider).not.toContain("this entry is walked on");
    expect(core(NEW).get("811.6")).toContain("gains Reaction the turn after it is hidden while facedown");
    expect(entry("sona-viktor-opponent-turn").prerequisites.notable[2]).toContain("811.6 grants Reaction to a card played from facedown from the turn after it was hidden");
  });
});
