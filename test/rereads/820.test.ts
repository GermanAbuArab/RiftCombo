import { describe, expect, it } from "vitest";
// @ts-expect-error plain .mjs shared with scripts/remap-rules.mjs, which cannot import TypeScript.
import { hash } from "../../scripts/rules-editions.mjs";
import { NEW, OLD, REREADS, type Entry, type Row, byId, citersOn07, ledger, pinsOf, read, tr } from "./shared.js";

const row = REREADS.tournament!["505.2"]! as Row & { ids: string[] };
const WALKS = ["recycle-draw", "new-token", "fixed-cards"].map((w) => `docs/phase0/walks/2026-12-02-505-2-${w}.md`);
// The six the row moves, the six #1156 moved once their text pins were cleared, and the one it lists that a pin only a hand walk clears
// kept on 07-16 ("423.1 is in both books, its sentence names neither, and the two readings move differently"), which #1157 walked again on 10-09.
const MOVED = ["garen-fiora-malzahar-facebreaker-recruits", "jayce-mesmerize-renata", "lux-infinite-energy", "pursuer-herald-recruits", "renata-bubble-bot-ready", "reveler-svellsongur-jhin-infinite-power"];
const LATER = ["gemdragon-henge-vi-blind-fury", "jhin-virtuoso-ekko-malzahar-vi", "lady-luminosity-loop-comet", "renata-mastermind-points", "threshold-reveler-infinite-energy", "twilight-reveler-eye-facebreaker-recruits"];
const WALKED = ["jhin-fiora-facebreaker-recall"];

describe("Tournament 505.2 re-read for the 13 INFINITEs the #810-#812 walks found to hold (#820)", () => {
  it("lists exactly the ids the three walks' verdict tables say hold, and not the one they sent to candidate", () => {
    const verdicts = new Map<string, string>();
    for (const w of WALKS) {
      const table = read(w).split("\n## Verdicts\n")[1]!;
      for (const m of table.matchAll(/^\| `([a-z0-9-]+)` \| ([^|]+) \|/gm)) verdicts.set(m[1]!, m[2]!.trim());
    }
    expect(verdicts.size).toBe(14);
    expect([...verdicts].filter(([, v]) => v !== "holds")).toEqual([["lux-infinite-power", "candidate"]]);
    expect([...row.ids].sort()).toEqual([...verdicts.keys()].filter((id) => id !== "lux-infinite-power").sort());
    expect([...MOVED, ...LATER, ...WALKED].sort()).toEqual([...row.ids].sort());
    expect([row.to, row.from, row.as]).toEqual(["505.2", hash(tr(OLD).get("505.2")!), hash(tr(NEW).get("505.2")!)]);
  });

  it("moves the six nothing else pins, printing 505.2 in its 10-09 words, each with a ledger row for the 07-16 text", () => {
    const now = tr(NEW).get("505.2")!.replace(/\.$/, "");
    for (const id of MOVED) {
      const e = byId(id);
      expect([e.rulesVersion, pinsOf(id)], id).toEqual([NEW, undefined]);
      expect(ledger.entries[id]!.refs["505.2"]?.[0], id).toBe("tournament");
      expect(ledger.entries[id]!.refs["505.2"]?.[2], id).toBe(hash(tr(OLD).get("505.2")!));
      expect(JSON.stringify(e).includes(`**505.2** - *\\"${now}\\"*`), id).toBe(true);
      expect(JSON.stringify(e), id).not.toContain("identical with no conditional actions");
    }
  });

  it("keeps lux-infinite-power on 07-16 by this row alone; #1156 moved six and #1157 walked the last by hand on 10-09, printing 505.2 in its 10-09 words", () => {
    const now = tr(NEW).get("505.2")!.replace(/\.$/, "");
    for (const id of WALKED) {
      const e = byId(id);
      expect([e.rulesVersion, e.walkedVersion, id in ledger.entries, pinsOf(id)], id).toEqual([NEW, NEW, false, undefined]);
      expect(JSON.stringify(e), id).toContain(now);
    }
    const lux = byId("lux-infinite-power") as Entry & { status: string };
    expect([lux.rulesVersion, lux.status, pinsOf(lux.id)]).toEqual([OLD, "candidate", ["tournament 505.2 re-read for the entries its row lists, and it does not list lux-infinite-power"]]);
    expect(citersOn07("tournament 505.2")).toEqual(["lux-infinite-power"]);
    for (const id of LATER) expect([byId(id).rulesVersion, id in ledger.entries, pinsOf(id)], id).toEqual([NEW, true, undefined]);
  });
});
