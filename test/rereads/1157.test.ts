import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { BUDGET_MS } from "../budget.js";
// @ts-expect-error plain .mjs shared with scripts/remap-rules.mjs, which cannot import TypeScript.
import { citations, CITE_NEW } from "../../scripts/rules-editions.mjs";
// @ts-expect-error plain .mjs shared with scripts/remap-rules.mjs, which cannot import TypeScript.
import { pinnedEntries } from "../../scripts/lib/remap.mjs";
import { NEW, type Entry, byId, core, ledger, read, root, strings, tr } from "./shared.js";

// Five verified entries the remap could not move off 2026-07-16, walked again by hand on 2026-10-09 (#1157).
const WALK = "docs/phase0/walks/2026-12-18-issue-1157-rewalk-10-09.md";
const IDS = [
  "blade-dancer-irelia-defiant-dance",
  "jhin-fiora-facebreaker-recall",
  "karthus-glasc-mixologist-double-reanimate",
  "lotus-trap-morgana-excess-damage",
  "rell-magnetic-recurve-bow-per-attack",
];
// The one entry that quotes a commenter's older numbering verbatim (OLD_NUMBERING in scripts/lib/remap.mjs).
const OLD_NUMBERING = "jhin-fiora-facebreaker-recall";
type Walked = Entry & { status: string; notes: string; sources: { title: string; kind: string; date?: string; quote?: string }[] };

describe("Five verified entries held on 2026-07-16 by pins only a hand walk clears, re-walked on 2026-10-09 (#1157)", () => {
  const verdicts = new Map([...read(WALK).split("\n## Verdicts\n")[1]!.matchAll(/^\| `([a-z0-9-]+)` \| ([^|]+) \|/gm)].map((m) => [m[1]!, m[2]!.trim()]));

  it("gives each a verdict in the walk, and each entry the walk's verdict: verified and walked on 10-09, with no ledger row", () => {
    expect([...verdicts.keys()].sort()).toEqual(IDS);
    for (const id of IDS) {
      const e = byId(id) as Walked;
      expect(verdicts.get(id), id).toBe("holds");
      expect([e.status, e.rulesVersion, e.walkedVersion, id in ledger.entries], id).toEqual(["verified", NEW, NEW, false]);
      expect(existsSync(new URL(`data/rules-remap-${NEW}/${id}.json`, root)), id).toBe(false);
      expect(e.notes, id).toContain(WALK);
      expect(read(WALK), id).toContain(`## \`${id}\``);
    }
  });

  it("leaves none of them to the remap, and no CITE_NEW declaration names one", () => {
    const pinned = new Set((pinnedEntries() as { id: string }[]).map((r) => r.id));
    expect(IDS.filter((id) => pinned.has(id))).toEqual([]);
    const declared = Object.values(CITE_NEW as Record<string, Record<string, { ids: string[] }>>).flatMap((b) => Object.values(b).flatMap((d) => d.ids));
    expect(IDS.filter((id) => declared.includes(id))).toEqual([]);
  }, BUDGET_MS); // pinnedEntries runs the whole remap plan (~2.4 s CPU, #719)

  it("cites the 2026-10-09 Core Rules as its Riot source, and every dotted rule number resolves in a 10-09 book", () => {
    for (const id of IDS) {
      const e = byId(id) as Walked;
      const riot = e.sources.filter((s) => s.kind === "riot");
      expect(riot.length, id).toBeGreaterThan(0);
      for (const s of riot) expect([s.title.includes("2026-07-16"), s.date], id).toEqual([false, NEW]);
      if (id === OLD_NUMBERING) continue;
      const missing = (citations(e) as { kind: string; tok: string }[]).filter((c) => c.kind === "ref" && !core(NEW).has(c.tok) && !tr(NEW).has(c.tok)).map((c) => c.tok);
      expect(missing, id).toEqual([]);
    }
  });

  it("keeps issue #89's '415.3.a' in its own words, and names the paragraph it meant at its 10-09 number, Core 416.3.a", () => {
    expect(core(NEW).get("416.3.a")).toBe("A player Readies all non-spell Game Objects they Control during the Awakening Phase on their turn.");
    const text = strings(byId("blade-dancer-irelia-defiant-dance")).join("\n");
    expect(text).toContain("it says '415.3.a gives Blade Dancer one free readying per turn'");
    expect(text).toContain("the Awakening Phase rule (Core 416.3.a in the 2026-10-09 rules)");
  });

  it("quotes Lotus Trap's walk at the 10-09 numbers, word for word from this walk, and 467.2.c.3 in its 10-09 words", () => {
    const e = byId("lotus-trap-morgana-excess-damage") as Walked;
    const quoted = e.sources.filter((s) => s.kind === "manual-walk" && s.quote);
    expect(quoted.length).toBe(1);
    expect(quoted[0]!.title).toContain(WALK);
    expect(read(WALK)).toContain(quoted[0]!.quote!);
    expect(JSON.stringify(e)).toContain(core(NEW).get("467.2.c.3"));
    expect(JSON.stringify(e)).not.toContain("at least 3 damage to one");
  });
});
