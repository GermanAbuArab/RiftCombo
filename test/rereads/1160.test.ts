import { describe, expect, it } from "vitest";
// @ts-expect-error plain .mjs shared with scripts/remap-rules.mjs, which cannot import TypeScript.
import { REF, hash } from "../../scripts/rules-editions.mjs";
import { NEW, OLD, type Entry, byId, core, ledger, pinsOf, read, strings } from "./shared.js";

const WALK = "docs/phase0/walks/2026-12-18-issue-1160-rewalk-10-09.md";
const IDS = [
  "heimerdinger-vanguard-armory-recruits",
  "hextech-disc-defender-mech-token",
  "karthus-sacred-shears-blade-draw",
  "matriarch-of-war-empower-ready",
  "miss-fortune-defender-hextech-double",
  "morgana-apothecary-hextech-ray-doubling-ladder",
];
// Each manual-walk quote field that printed a moved 07-16 number: the entry's own English summary of a
// 07-16 walk (its sentence is in no file outside data/combos/), re-cited at 10-09 numbers under the
// tower thinker's ruling on #1161 (comment 7842424436). 10-09 number -> 07-16 number.
const RECITED: [string, number, Record<string, string>][] = [
  ["heimerdinger-vanguard-armory-recruits", 3, { "103.2.b.4": "103.1.b.4" }],
  ["hextech-disc-defender-mech-token", 2, { "415.4": "414.4" }],
  ["hextech-disc-defender-mech-token", 3, { "416.1": "415.1" }],
  ["karthus-sacred-shears-blade-draw", 2, { "435.1.c": "434.1.c" }],
  ["matriarch-of-war-empower-ready", 2, { "442.1.b": "441.1.b" }],
  ["miss-fortune-defender-hextech-double", 2, { "416.1": "415.1" }],
  ["morgana-apothecary-hextech-ray-doubling-ladder", 1, { "467.3": "465.3", "468.1.a.1": "466.1.a.1" }],
];
type Walked = Entry & { status: string; notes: string; sources: { kind: string; title: string; quote?: string }[] };
const entry = (id: string) => byId(id) as Walked;
// Quote characters only, as scripts/check-walk-quotes.mjs folds them: 10-09 prints “Ready a legend”, the entry "Ready a legend".
const fold = (s: string) => s.replace(/[“”]/g, '"').replace(/[‘’]/g, "'");

describe("Six verified entries re-walked by hand on the 2026-10-09 Core Rules (#1160)", () => {
  it("moves each to 10-09 by hand: verified, no ledger row, nothing pins it, and the walk names it", () => {
    for (const id of IDS) {
      const e = entry(id);
      expect([e.status, e.rulesVersion, e.walkedVersion, e.id in ledger.entries, pinsOf(id)], id).toEqual(["verified", NEW, NEW, false, undefined]);
      expect(e.sources.filter((s) => s.kind === "manual-walk" && s.title.includes(WALK)).length, id).toBe(1);
      expect(read(WALK), id).toContain(`## \`${id}\``);
    }
  });

  it("holds all six in the walk's verdict table, and nothing else", () => {
    const table = read(WALK).split("\n## Verdicts\n")[1]!;
    const verdicts = [...table.matchAll(/^\| `([a-z0-9-]+)` \| ([^|]+) \|/gm)].map((m) => [m[1]!, m[2]!.trim()]);
    expect(verdicts).toEqual(IDS.map((id) => [id, "holds"]));
  });

  it("re-cites each summary quote at its 10-09 numbers, with Riot words both books print the same, and says so in notes", () => {
    const walk = read(WALK);
    for (const [id, k, moved] of RECITED) {
      const e = entry(id);
      const q = e.sources[k]!.quote!;
      expect(e.sources[k]!.kind, id).toBe("manual-walk");
      const refs: string[] = q.match(REF) ?? [];
      for (const [now, was] of Object.entries(moved)) {
        expect(hash(core(NEW).get(now)!), `${id} ${now}`).toBe(hash(core(OLD).get(was)!));
        expect([refs.includes(now), refs.includes(was)], `${id} ${now}`).toEqual([true, false]);
        expect(walk, `${id} ${now}`).toContain(`**${now}** (07-16 ${was})`);
        expect(walk.split("\n## Re-cite table\n")[1]!.split("\n## ")[0], `${id} ${now}`).toContain(`| \`${id}\` | \`sources[${k}].quote\` | ${was} | ${now} |`);
      }
      // Every number it prints is a 10-09 paragraph, and every phrase in single quotes is that paragraph's.
      expect(refs.filter((r) => !core(NEW).has(r)), id).toEqual([]);
      const said = [...q.matchAll(/(?<![A-Za-z0-9])'([^']+)'/g)].map((m) => m[1]!);
      expect(said.length, id).toBeGreaterThan(0);
      for (const s of said) expect(refs.some((r) => fold(core(NEW).get(r)!).includes(fold(s))), `${id}: ${s}`).toBe(true);
      expect(e.notes, id).toMatch(new RegExp(`(sources\\[\\d\\]\\.quote and )?sources\\[${k}\\]\\.quote( and sources\\[\\d\\]\\.quote)? (is|are) this entry's English summar`));
      for (const now of Object.keys(moved)) expect(e.notes, `${id} ${now}`).toContain(now);
    }
  });

  it("pastes both editions of the two reworded paragraphs, and Morgana quotes 359.3.f.2 in its 10-09 words", () => {
    const walk = read(WALK);
    for (const n of ["149.3", "359.3.f.2"]) expect([walk.includes(core(NEW).get(n)!), walk.includes(core(OLD).get(n)!)], n).toEqual([true, true]);
    const morgana = strings(byId("morgana-apothecary-hextech-ray-doubling-ladder")).join("\n");
    expect(morgana).toContain("checked on execution of the instruction, unless specified otherwise by the effect.");
    expect(morgana).not.toContain("checked on execution of the instruction.'");
  });

  it("finds no card granting a second Empower (10-09 442.1.c.1, 827.1.c.5), so a Hextech Disc still disempowers to recharge", () => {
    const cards = (JSON.parse(read("data/cards.json")) as { cards: { code: string; text?: string }[] }).cards;
    const empower = cards.filter((c) => /empower/i.test(c.text ?? ""));
    expect(empower.length).toBe(80);
    // A grant reads as a repeat ("multiple times", "again") or, as 827.1.c.5 words it, as ignoring the
    // "only if not Empowered" restriction. "ignoring its cost" (VEN-104, VEN-114) and "die while Empowered"
    // (VEN-078, VEN-128) are other rules and must not match.
    const grant = /multiple times|additional time|again|twice|more than once|any number|stack|even if (it'?s |i'?m |this is |already )?empowered|empowered while empowered|ignor\w*[^.]{0,40}(restriction|only if not empowered)/i;
    expect(empower.filter((c) => grant.test(c.text!)).map((c) => c.code)).toEqual([]);
    expect(grant.test("Ignore the “Play only if not Empowered.” restriction on Empower abilities.")).toBe(true);
    expect(["VEN-078", "VEN-104", "VEN-114", "VEN-128"].filter((code) => grant.test(empower.find((c) => c.code === code)!.text!))).toEqual([]);
    expect(core(NEW).get("442.1.c.1")).toContain("permission to be Empowered multiple times");
    expect(core(NEW).get("442.1.b")).toBe("An Empowered Game Object can not be Empowered.");
  });
});
