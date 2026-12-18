import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { BUDGET_MS } from "../budget.js";
// @ts-expect-error plain .mjs shared with scripts/remap-rules.mjs, which cannot import TypeScript.
import { pinnedEntries } from "../../scripts/lib/remap.mjs";
import { NEW, OLD, REREADS, type Entry, type Row, byId, core, ledger, ledgerFaults, root, strings, tr } from "./shared.js";

// Six verified INFINITEs Tournament 505.2's re-read (#820) listed and text pins alone kept on 07-16 (#1156).
const IDS = [
  "gemdragon-henge-vi-blind-fury",
  "jhin-virtuoso-ekko-malzahar-vi",
  "lady-luminosity-loop-comet",
  "renata-mastermind-points",
  "threshold-reveler-infinite-energy",
  "twilight-reveler-eye-facebreaker-recruits",
];
// The number each entry cited with no book in its sentence, which Core and Tournament both print, and where Core put it in 10-09.
const LABELLED: Record<string, [string, string]> = {
  "gemdragon-henge-vi-blind-fury": ["416.5", "417.5"],
  "jhin-virtuoso-ekko-malzahar-vi": ["416.5", "417.5"],
  "lady-luminosity-loop-comet": ["416.5", "417.5"],
  "renata-mastermind-points": ["416.1", "417.1"],
  "twilight-reveler-eye-facebreaker-recruits": ["423", "424"],
};
type Uses = Entry & { status: string; notes: string; uses: { note: string }[] };

describe("Six verified INFINITEs held on 07-16 by text pins after the 505.2 re-read, moved by the remap (#1156)", () => {
  it("pins none of the six, and moves each to 10-09 verified, its walk still 07-16, with a clean ledger row in its own file", () => {
    const pinned = new Map((pinnedEntries() as { id: string; pins: string[] }[]).map((r) => [r.id, r.pins]));
    for (const id of IDS) {
      const e = byId(id) as Uses;
      expect([pinned.get(id), e.status, e.rulesVersion, e.walkedVersion], id).toEqual([undefined, "verified", NEW, OLD]);
      expect(existsSync(new URL(`data/rules-remap-${NEW}/${id}.json`, root)), id).toBe(true);
      expect(ledgerFaults(e, ledger.entries[id]!), id).toEqual([]);
      // Tournament 505.2 moved by its #820 row, which lists all six.
      expect(ledger.entries[id]!.refs["505.2"]?.[0], id).toBe("tournament");
    }
    expect(IDS.filter((id) => !(REREADS.tournament!["505.2"]! as Row & { ids: string[] }).ids.includes(id))).toEqual([]);
  }, BUDGET_MS); // pinnedEntries runs the whole remap plan (~2.4 s CPU, #719)

  it("reads the unlabelled number as Core, which renumbered it with the same text, and says Core next to it", () => {
    for (const [id, [was, now]] of Object.entries(LABELLED)) {
      expect(core(OLD).get(was), id).toBeTypeOf("string");
      expect(core(NEW).get(now), id).toBe(core(OLD).get(was));
      expect(tr(OLD).has(was), id).toBe(true);
      const row = ledger.entries[id]!;
      expect([row.moved.includes(was), row.refs[now]?.[0]], id).toEqual([true, "core"]);
      const cites = strings(byId(id)).flatMap((s) => [...s.matchAll(new RegExp(String.raw`(?<![0-9.])${now.replace(/\./g, "\\.")}(?![0-9a-z]|\.[0-9a-z])`, "g"))].map((m) => s.slice(0, m.index)));
      expect(cites.length, id).toBeGreaterThan(0);
      // The last sentence break before each citation is followed by a Core label.
      for (const before of cites) expect(before.slice(Math.max(0, ...[". ", "; ", "\n"].map((d) => before.lastIndexOf(d) + 1))), id).toMatch(/\bCore\b/);
    }
  });

  it("prints Threshold's Core 466.2.b in its 10-09 words, which still put a start-of-combat trigger at task 1", () => {
    expect(core(OLD).get("464.2.b")).toBe("1. Start of combat or showdown effects happen now.");
    expect(core(NEW).get("466.2.b")).toBe("1. Start of combat effects happen now. If the Combat opened with a Combat Showdown, start of showdown effects happen simultaneously.");
    expect(REREADS.core!["464.2.b"]!.to).toBe("466.2.b");
    const e = byId("threshold-reveler-infinite-energy") as Uses;
    expect(e.uses[0]!.note).toContain("'When combat starts here, the attacker and defender each [Add] 1 Energy.' It fires in the Combat Showdown Step (466.2.b, 'Start of combat effects happen now')");
    expect(strings(e).join("\n")).not.toContain("combat or showdown");
  });

  it("names 07-16 nowhere but in walkedVersion", () => {
    for (const id of IDS) {
      const { walkedVersion, ...rest } = byId(id);
      expect([walkedVersion, strings(rest).filter((s) => s.includes(OLD) || /July 16/.test(s))], id).toEqual([OLD, []]);
    }
    expect((byId("renata-mastermind-points") as Uses).notes).toContain("Walked against the Core Rules paragraphs the entry pins:");
    expect((byId("threshold-reveler-infinite-energy") as Uses).notes).toContain("every rule number opened in the Core Rules file");
  });
});
