import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { BUDGET_MS } from "../budget.js";
// @ts-expect-error plain .mjs shared with scripts/remap-rules.mjs, which cannot import TypeScript.
import { pinnedEntries } from "../../scripts/lib/remap.mjs";
import { NEW, OLD, REREADS, type Entry, type Row, byId, core, ledger, ledgerFaults, read, root, strings, tr } from "./shared.js";

// Four verified entries text pins alone kept on 07-16, moved by the remap once the text was fixed (#1158).
const MOVED = ["heimerdinger-ultrasoft-poro-plaza", "power-nexus-atlas-sentinel-gold", "power-nexus-rune-recycle-any-identity", "sprite-mother-burst-leblanc-plaza"];
// The fifth, whose pin was 811.6's 10-09 grant: re-walked by hand on the 10-09 book.
const VORTEX = "mystic-vortex-overt-operation-taxes-the-answer";
const WALK = "docs/phase0/walks/2026-12-18-issue-1158-rewalk-10-09.md";
// The vortex's 07-16 numbers and the 10-09 paragraph each one is, the same text in both books but 323.9.
const RENUM: Record<string, string> = { "103.1.b": "103.2.b", "103.2.b": "103.3.b", "103.4.c": "103.5.c", "485.4.a": "487.4.a", "485.5": "487.5", "464.2.c.1": "466.2.c.1", "464.2.c.1.a": "466.2.c.1.a", "464.2.c.1.b": "466.2.c.1.b", "465.2.c": "467.2.c", "323.14": "323.13", "323.9": "323.8" };
type Full = Entry & { status: string; notes?: string; steps: string[]; uses: { note: string }[]; prerequisites: { notable: string[] }; sources: { kind: string; title: string; quote?: string }[] };
const cites = (text: string, n: string) => new RegExp(String.raw`(?<![0-9.])${n.replace(/\./g, "\\.")}(?![0-9a-z]|\.[0-9a-z])`).test(text);

describe("Five verified entries pinned to the 07-16 rules: four moved by the remap, one re-walked on 10-09 (#1158)", () => {
  it("pins none of the five, moves four to 10-09 verified with their walk still 07-16 and a clean ledger row, and the fifth walked on 10-09 with none", () => {
    const pinned = new Map((pinnedEntries() as { id: string; pins: string[] }[]).map((r) => [r.id, r.pins]));
    for (const id of [...MOVED, VORTEX]) expect(pinned.get(id), id).toBeUndefined();
    for (const id of MOVED) {
      const e = byId(id) as Full;
      expect([e.status, e.rulesVersion, e.walkedVersion], id).toEqual(["verified", NEW, OLD]);
      expect(existsSync(new URL(`data/rules-remap-${NEW}/${id}.json`, root)), id).toBe(true);
      expect(ledgerFaults(e, ledger.entries[id]!), id).toEqual([]);
    }
    const v = byId(VORTEX) as Full;
    expect([v.status, v.rulesVersion, v.walkedVersion, VORTEX in ledger.entries]).toEqual(["verified", NEW, NEW, false]);
    expect(existsSync(new URL(`data/rules-remap-${NEW}/${VORTEX}.json`, root))).toBe(false);
  }, BUDGET_MS); // pinnedEntries runs the whole remap plan (~2.4 s CPU, #719)

  it("names 07-16 nowhere in the four but walkedVersion", () => {
    for (const id of MOVED) {
      const { walkedVersion, ...rest } = byId(id);
      expect([walkedVersion, strings(rest).filter((s) => s.includes(OLD) || /July 16/.test(s))], id).toEqual([OLD, []]);
    }
  });

  it("prints Add abilities and the Basic Runes in their 10-09 words, and labels Sprite Mother's recycle Core", () => {
    // 07-16 429.3.a is 10-09 430.2, which adds 'when handling tasks'; the entry keeps the half it uses.
    expect(REREADS.core!["429.3.a"]!.to).toBe("430.2");
    expect(core(NEW).get("430.2")).toContain("finalize immediately when they are played, even when handling tasks or during the resolution of spells and abilities, and resolve as soon as they are finalized");
    const gold = (byId("power-nexus-atlas-sentinel-gold") as Full).prerequisites.notable[3]!;
    expect(gold).toContain("430.2 adds that Add abilities finalize immediately when they are played, even during the resolution of spells and abilities, and resolve as soon as they are finalized.");
    expect([cites(gold, "429.3.a"), /immediately finalizes and resolves/.test(gold)]).toEqual([false, false]);
    // 164.2.a and 164.2.b put [Reaction][>] before the cost in 10-09.
    expect([core(NEW).get("164.2.a"), core(NEW).get("164.2.b")]).toEqual(["[Reaction][>] [E]: Add [1].", "[Reaction][>] Recycle this: Add [C]."]);
    const runes = (byId("power-nexus-rune-recycle-any-identity") as Full).prerequisites.notable[1]!;
    expect(runes).toContain("164.2.a '[Reaction][>] :rb_exhaust:: Add :rb_energy_1:.' and 164.2.b '[Reaction][>] Recycle this: Add :rb_rune_colorless:.'");
    expect(runes).not.toMatch(/\[Reaction\] — Add/);
    // Core 416.1 is 10-09 Core 417.1, the same text; Tournament 416.1 is the notes rule.
    expect([core(NEW).get("417.1"), tr(OLD).get("416.1")!.startsWith("Players may take written notes")]).toEqual([core(OLD).get("416.1"), true]);
    const sprite = strings(byId("sprite-mother-burst-leblanc-plaza")).join("\n");
    expect([sprite.includes("(185 / Core 417.1)"), cites(sprite, "416.1")]).toEqual([true, false]);
  });

  it("re-walks the vortex on 10-09: verdict in the walk, 811.6 in its 10-09 grant, every number at its 10-09 paragraph", () => {
    const table = read(WALK).split("\n## Verdicts\n")[1]!;
    expect([...table.matchAll(/^\| `([a-z0-9-]+)` \| ([^|]+) \|/gm)].map((m) => [m[1], m[2]!.trim()])).toEqual([[VORTEX, "fixed"]]);
    const v = byId(VORTEX) as Full;
    const text = strings(v).join("\n");
    // The step the pin named no longer prints the 07-16 grant, and the walk quotes both 811.6s whole.
    const was = new RegExp((REREADS.core!["811.6"]! as Row & { was: string }).was);
    expect([was.test(v.steps[8]!), was.test(core(NEW).get("811.6")!)]).toEqual([false, false]);
    expect(v.steps[8]).toContain("811.6 gives a hidden card Reaction from the turn after it is hidden, the first turn 811.1.b lets you play it");
    const grant = core(NEW).get("811.6")!.split(", and may be played")[0]!;
    expect(grant).toBe("A card that is Hidden gains Reaction the turn after it is hidden while facedown or played from facedown");
    expect(v.prerequisites.notable[6]).toContain(`811.6 ('${grant}') in short`);
    for (const n of ["811.6", "811.1.b", "356.1.b.3", "144.1.c"]) expect(read(WALK), n).toContain(`${n}: *"${core(NEW).get(n)}"*`);
    expect(read(WALK)).toContain(`811.6: *"${core(OLD).get("811.6")}"*`);
    // The renumbered paragraphs: same text but 323.9, which 10-09 323.8 extends; cited at the 10-09 number only.
    const now10 = new Set(Object.values(RENUM));
    for (const [was07, now] of Object.entries(RENUM)) {
      if (was07 !== "323.9") expect(core(NEW).get(now), was07).toBe(core(OLD).get(was07));
      expect(cites(text, now), now).toBe(true);
      if (!now10.has(was07)) expect(cites(text, was07), was07).toBe(false);
    }
    expect(core(NEW).get("323.8")).toBe(`${core(OLD).get("323.9")!.replace(/\.$/, "")}, and that has no ongoing Combat.`);
    // The Standard Move limit is 144.1.c, and the false 'ONE card' and stale 'uncited' claims are gone.
    expect([core(NEW).get("144.1.c"), v.prerequisites.notable[4]!.includes("144.1.c forbids the Standard Move during a Showdown or Combat")]).toEqual(["This action cannot be performed during a Showdown or Combat.", true]);
    expect(text).not.toMatch(/ONE card in the pool|144\.1\.b|358\.4 is uncited|EVER BEEN CITED HERE/);
    // Every Core Rules source quotes the 10-09 file, and the walk is a source.
    const book = v.sources.filter((s) => s.title.startsWith("Riftbound Core Rules"));
    expect([book.length, book.filter((s) => !s.title.startsWith(`Riftbound Core Rules, Last Updated ${NEW}`))]).toEqual([6, []]);
    expect(v.sources.filter((s) => s.kind === "manual-walk").map((s) => s.title)).toContain(`Hand walk 2026-12-18 (${WALK})`);
    expect(v.notes).toMatch(/^RE-WALKED 2026-12-18 on the 2026-10-09 rules \(issue #1158/);
  });
});
