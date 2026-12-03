import { describe, expect, it } from "vitest";
// @ts-expect-error plain .mjs shared with scripts/remap-rules.mjs, which cannot import TypeScript.
import { hash } from "../../scripts/rules-editions.mjs";
import { OLD, NEW, REREADS, type Entry, type Row, byId, ledger, pinsOf, tr } from "./shared.js";

// Moved out of test/rule-refs.test.ts by #807, as written by #716.
describe("Tournament 402.1, re-read, and 505.2, re-read once each loop was re-walked (#716, #820)", () => {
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

  it("re-reads Tournament 505.2, its meaning changed, only for the citers whose loop a re-walk found to hold (#716, #820)", () => {
    expect(tr(OLD).get("505.2")).toBe("Players performing a loop must have each iteration of the loop be identical with no conditional actions.");
    // 10-09 asks more of a loop than 07-16 did: the same set of cards, and every step known, not the outcome.
    expect(tr(NEW).get("505.2")).toContain("performed on the same set of cards");
    expect(tr(NEW).get("505.2")).toContain("not just the outcome");
    expect(tr(NEW).get("505.2.a")).toContain("Loops must be fully deterministic");
    // #716 gave it no row and kept its 14 citers on 07-16 until each loop was re-walked; #820 lists the 13 that hold.
    const citers = ["lux-infinite-energy", "lux-infinite-power", "renata-mastermind-points", "pursuer-herald-recruits", "renata-bubble-bot-ready", "jayce-mesmerize-renata", "jhin-fiora-facebreaker-recall", "garen-fiora-malzahar-facebreaker-recruits", "jhin-virtuoso-ekko-malzahar-vi", "gemdragon-henge-vi-blind-fury", "twilight-reveler-eye-facebreaker-recruits", "lady-luminosity-loop-comet", "threshold-reveler-infinite-energy", "reveler-svellsongur-jhin-infinite-power"];
    const row = REREADS.tournament!["505.2"]! as Row & { ids: string[] };
    expect([row.to, row.by, row.from, row.as]).toEqual(["505.2", "#716", hash(tr(OLD).get("505.2")!), hash(tr(NEW).get("505.2")!)]);
    expect([...row.ids, "lux-infinite-power"].sort()).toEqual([...citers].sort());
  });

  it("moves an entry whose hand-walk quote printed a re-read paragraph's 07-16 words once the rule left the walk's quote (#716, #861)", () => {
    // The walk is quoted as written, so its "that battlefield" could not become 10-09 190.3.a.1's "that Battlefield".
    // #861 moved the rule sentence to the entry's Riot source, which the remap rewords, and left the walk its own sentence.
    const e = byId("karthus-machine-evangel-renata-plaza") as Entry & { sources: { kind: string; quote?: string }[] };
    expect([e.rulesVersion, e.id in ledger.entries]).toEqual([NEW, true]);
    expect(e.sources.filter((s) => s.quote?.includes("not already Contested")).map((s) => s.kind)).toEqual(["riot"]);
    expect(e.sources.find((s) => s.kind === "riot")!.quote).toContain("if that Battlefield is not already Contested");
    expect(e.sources.find((s) => s.kind === "manual-walk")!.quote).toBe("With the Plaza already yours the nine Recruits walk in without opening a Showdown.");
  });
});
