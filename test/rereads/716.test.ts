import { describe, expect, it } from "vitest";
import { BUDGET_MS } from "../budget.js";
// @ts-expect-error plain .mjs shared with scripts/remap-rules.mjs, which cannot import TypeScript.
import { hash } from "../../scripts/rules-editions.mjs";
import { OLD, NEW, REREADS, type Entry, byId, ledger, pinsOf, tr } from "./shared.js";

// Moved out of test/rule-refs.test.ts by #807, as written by #716.
describe("Tournament 402.1, re-read, and 505.2, left open (#716)", () => {
  it("reads Tournament 402.1 as 07-16 meant it, and repoints its citers (#716)", () => {
    // One verb: the deck it describes is word for word, and registering it is 401.1 in both books.
    expect(tr(OLD).get("402.1")!.replace("must register a Main Deck", "must use a Main Deck")).toBe(tr(NEW).get("402.1"));
    expect(tr(NEW).get("401.1")).toBe(tr(OLD).get("401.1"));
    expect(tr(OLD).get("401.1")).toContain("required to register their decks");
    const row = REREADS.tournament!["402.1"]!;
    expect([row.to, row.by, row.from, row.as]).toEqual(["402.1", "#716", hash(tr(OLD).get("402.1")!), hash(tr(NEW).get("402.1")!)]);
    // gromp-arena-svellsongur-xp had 402.1 as its only pin; it moves with a tournament ledger row.
    expect(ledger.entries["gromp-arena-svellsongur-xp"]!.refs["402.1"]?.[0]).toBe("tournament");
  });

  it("leaves Tournament 505.2 with no row, its meaning changed, and its 14 citers on 07-16 (#716)", () => {
    expect("505.2" in REREADS.tournament!).toBe(false);
    expect(tr(OLD).get("505.2")).toBe("Players performing a loop must have each iteration of the loop be identical with no conditional actions.");
    // 10-09 asks more of a loop than 07-16 did: the same set of cards, and every step known, not the outcome.
    expect(tr(NEW).get("505.2")).toContain("performed on the same set of cards");
    expect(tr(NEW).get("505.2")).toContain("not just the outcome");
    expect(tr(NEW).get("505.2.a")).toContain("Loops must be fully deterministic");
    const citers = ["lux-infinite-energy", "lux-infinite-power", "renata-mastermind-points", "pursuer-herald-recruits", "renata-bubble-bot-ready", "jayce-mesmerize-renata", "jhin-fiora-facebreaker-recall", "garen-fiora-malzahar-facebreaker-recruits", "jhin-virtuoso-ekko-malzahar-vi", "gemdragon-henge-vi-blind-fury", "twilight-reveler-eye-facebreaker-recruits", "lady-luminosity-loop-comet", "threshold-reveler-infinite-energy", "reveler-svellsongur-jhin-infinite-power"];
    for (const id of citers) {
      const e = byId(id);
      expect([e.rulesVersion, e.id in ledger.entries, JSON.stringify(e).includes("**505.2**")], id).toEqual([OLD, false, true]);
    }
  });

  it("keeps on 07-16 an entry whose hand-walk quote prints a re-read paragraph's 07-16 words (#716)", () => {
    // The walk is quoted as written, so its "that battlefield" cannot become 10-09 190.3.a.1's "that Battlefield".
    const e = byId("karthus-machine-evangel-renata-plaza") as Entry & { sources: { kind: string; quote?: string }[] };
    expect([e.rulesVersion, e.id in ledger.entries]).toEqual([OLD, false]);
    expect(e.sources.some((s) => s.kind === "manual-walk" && s.quote?.includes("if that battlefield is not already Contested"))).toBe(true);
    expect(pinsOf(e.id)).toContain(".sources[2].quote quotes core 190.3.a.1 in its 2026-07-16 words");
  }, BUDGET_MS); // the first remap read (remapRows, ~2.4 s CPU alone) timed out at vitest's 5 s default at load 49 on the tower (#719)
});
