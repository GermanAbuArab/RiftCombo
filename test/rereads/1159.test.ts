import { describe, expect, it } from "vitest";
import { NEW, type Entry, byId, core, ledger, pinsOf, read } from "./shared.js";

const WALK = "docs/phase0/walks/2026-12-18-issue-1159-rewalk-10-09.md";
// The seven verified entries a non-Riot quote field held on 07-16 after #820 and #1156, re-walked by hand at 10-09.
const IDS = [
  "ava-achiever-hostile-takeover-conquer",
  "ava-achiever-temporal-breach-trove-golem",
  "covert-informant-signpost-move-draw",
  "draven-glorious-executioner-point",
  "draven-yasuo-battle-mistress-contested-chain",
  "gemcraft-seer-nocturne-vision-replacement-deploy",
  "gutter-palace",
];
type Walked = Entry & { status: string; sources: { kind: string; title: string; quote?: string }[]; prerequisites: { notable: string[] } };
const entry = (id: string) => byId(id) as Walked;

describe("Seven verified entries re-walked by hand on the 2026-10-09 rules (#1159)", () => {
  it("lists exactly the seven in the walk's verdict table, each one holding", () => {
    const table = read(WALK).split("\n## Verdicts\n")[1]!;
    const verdicts = new Map([...table.matchAll(/^\| `([a-z0-9-]+)` \| ([^|]+) \|/gm)].map((m) => [m[1]!, m[2]!.trim()]));
    expect([...verdicts.keys()].sort()).toEqual(IDS);
    expect([...verdicts.values()]).toEqual(IDS.map(() => "holds"));
  });

  it("moves each one to 10-09 as a hand walk, with no ledger row and no pin, naming the walk", () => {
    for (const id of IDS) {
      const e = entry(id);
      expect([e.status, e.rulesVersion, e.walkedVersion], id).toEqual(["verified", NEW, NEW]);
      expect([pinsOf(id), id in ledger.entries], id).toEqual([undefined, false]);
      expect(e.sources.some((s) => s.kind === "manual-walk" && s.title.includes(WALK)), id).toBe(true);
      expect(read(WALK), id).toContain(`\`${id}\``);
    }
  });

  it("prints the paragraphs whose words changed in their 10-09 words", () => {
    const spellHalf = "chosen from among options at the battlefield it was played from";
    expect(core(NEW).get("811.1.d.2")).toContain(spellHalf);
    expect(entry("ava-achiever-hostile-takeover-conquer").prerequisites.notable[1]).toContain(spellHalf);
    expect(entry("ava-achiever-temporal-breach-trove-golem").prerequisites.notable[3]).toContain("choices made while playing a card from facedown");
    const staged = core(NEW).get("323.8")!.replace(/^7\. /, "");
    expect(staged.endsWith("and that has no ongoing Combat.")).toBe(true);
    expect(entry("draven-yasuo-battle-mistress-contested-chain").sources[0]!.quote).toContain(`323.8: '${staged}'`);
    expect(entry("draven-yasuo-battle-mistress-contested-chain").sources[0]!.quote).toContain(`468.3.c: '${core(NEW).get("468.3.c")}'`);
    // This source's title names the 07-16 file, whose 466.3.c has no closing period: it quotes the words both editions share.
    expect(entry("draven-glorious-executioner-point").sources[2]!.quote).toContain(`468.3.c: '${core(NEW).get("468.3.c")!.replace(/\.$/, "")}'.`);
    // 470.2 and 381.1 are new in 10-09; the entries cite them in their own words.
    expect(entry("draven-glorious-executioner-point").prerequisites.notable[3]).toContain("The “score” in this text does not refer to the process of Scoring.");
    expect(core(NEW).get("470.2")).toContain("The “score” in this text does not refer to the process of Scoring.");
    const palace = entry("gutter-palace").prerequisites.notable[5]!;
    expect(palace).toContain(core(NEW).get("381")!.replace(/\.$/, ""));
    expect(palace).toContain(core(NEW).get("381.1")!.replace(/\.$/, ""));
  });

  it("keeps gutter-palace's transcript as spoken: its 444 is the four-and-four win, not a rule", () => {
    expect(entry("gutter-palace").sources[0]!.quote).toContain("if you do the 444 you win");
  });
});
