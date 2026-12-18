import { describe, expect, it } from "vitest";
// @ts-expect-error plain .mjs shared with scripts/remap-rules.mjs, which cannot import TypeScript.
import { hash } from "../../scripts/rules-editions.mjs";
import { NEW, OLD, REREADS, type Entry, type Row, byId, combos, core, ledger, onNew, pinsOf, read } from "./shared.js";

const byNumber = (a: string, b: string) => a.localeCompare(b, "en", { numeric: true });

describe("466.3.c, 472, 457.1, 489.8.b, 468, 468.1 and 476: five re-read, 468 and 468.1 changed (#720)", () => {
  it("re-reads five of the seven as 07-16 meant them, each row hashed on both texts (#720)", () => {
    // Integer-like keys ("472", "476") come first in an object's own order, so the ids are sorted.
    const rows = Object.entries(REREADS.core!).filter(([, r]) => r.by === "#720").sort(([a], [b]) => byNumber(a, b));
    const to: Record<string, string> = { "457.1": "459.1", "466.3.c": "468.3.c", "472": "474", "476": "478", "489.8.b": "491.8.b.1" };
    expect(rows.map(([id]) => id)).toEqual(Object.keys(to).sort(byNumber));
    for (const [id, r] of rows) expect([r.to, r.from, r.as], id).toEqual([to[id], hash(core(OLD).get(id)!), hash(core(NEW).get(to[id]!)!)]);
    expect(core(OLD).get("466.3.c")! + ".").toBe(core(NEW).get("468.3.c"));
    // "any opponent" meant every opponent: the cleanup step that applies it changed the same way.
    for (const [a, b] of [["472", "474"], ["323.1", "323.1"]] as const) expect(core(OLD).get(a)!.replace("any opponent", "every opponent"), a).toBe(core(NEW).get(b));
    // "without deploy" names a keyword new in 10-09, and no Equipment has it.
    expect(core(OLD).get("457.1")!.replace("non-Unit Gear is", "non-Unit Gear without deploy is")).toBe(core(NEW).get("459.1"));
    expect([...core(OLD).values()].some((t) => /\bdeploy\b/i.test(t))).toBe(false);
    const cards = (JSON.parse(read("data/cards.json")) as { cards: { base: string; tags?: string[]; text?: string }[] }).cards;
    const equipment = cards.filter((c) => c.tags?.includes("Equipment"));
    expect([equipment.length, equipment.filter((c) => /deploy/i.test(c.text ?? "")).map((c) => c.base)]).toEqual([43, []]);
    // 07-16 already put the teammate check at the Scoring Step (469.1.a, 471.1.a in 10-09).
    expect(core(OLD).get("489.8.b")!.replace("during the Beginning Phase", "during the Scoring Step in the Beginning Phase")).toBe(core(NEW).get("491.8.b.1"));
    expect(core(OLD).get("469.1.a")).toContain("during the scoring step of the Beginning Phase");
    expect(core(NEW).get("471.1.a")).toBe(core(OLD).get("469.1.a"));
    expect(core(OLD).get("476")!.replace("operating on objects", "operating on an object")).toBe(core(NEW).get("478"));
    for (const [a, b] of [["476.1", "478.2"], ["476.2", "478.3"], ["476.3", "478.4"]] as const) expect(core(NEW).get(b), a).toBe(core(OLD).get(a));
  });

  it("puts the moved quotes of 472 and 457.1 in their 10-09 words (#720)", () => {
    const anyOpponent = combos.combos.filter((e) => JSON.stringify(e).includes("more points than any opponent"));
    expect(anyOpponent.filter((e) => e.rulesVersion === NEW).map((e) => e.id)).toEqual([]);
    const blade = JSON.stringify(onNew.find((e) => e.id === "blade-ruined-king-detach-recovery")!);
    for (const [was, now] of Object.entries((REREADS.core!["457.1"]! as Row & { part: Record<string, string> }).part)) expect([blade.includes(was), blade.includes(now)]).toEqual([false, true]);
  });

  it("leaves 468 and 468.1 with no row; their one citer each moved once #832 re-cited it", () => {
    for (const id of ["468", "468.1"]) {
      expect(id in REREADS.core!, id).toBe(false);
      expect(JSON.parse(read(`data/rereads/core/${id}.json`)).by, id).toBe("#720");
    }
    // 07-16 made every Scoring a gain of a point; 10-09 makes them distinct processes.
    expect(core(OLD).get("468")).toContain("gaining a point");
    expect(core(NEW).get("470")).not.toContain("gaining a point");
    expect(core(NEW).get("470.1")).toContain("the two are not intrinsically linked");
    expect(core(OLD).get("468.1")).toBe("Every instance of Scoring is also an instance of Gaining points");
    expect(core(NEW).get("473.1")).toBe(core(OLD).get("471.1"));
    // #832 swapped each citation for the 10-09 text that makes the same point (470.1 and 470.2 for
    // Ahri, 473.1 for Baron Pit), so neither cites the two any more and both moved to 10-09.
    for (const [id, added] of [["ahri-trinity-svellsongur-hold", ["470.1", "470.2"]], ["baron-pit-illaoi-third-battlefield-holds", ["470.1"]]] as const) {
      const e = byId(id);
      expect([e.rulesVersion, e.id in ledger.entries], id).toEqual([NEW, true]);
      expect(pinsOf(id), id).toBeUndefined();
      expect(Object.keys(ledger.entries[id]!.added ?? {}), id).toEqual(added);
      expect(JSON.stringify(e), id).not.toMatch(/(?<![0-9.])468(?![0-9])/);
    }
    expect((byId("baron-pit-illaoi-third-battlefield-holds") as Entry & { sources: { quote?: string }[] }).sources.map((s) => s.quote)).toContain(core(NEW).get("473.1"));
  });

  it("moves the entries whose own words printed 457.1 or 489.8.b in its 07-16 form, the rows' `was`, once #861 put them in the 10-09 words (#720, #861)", () => {
    const was = (id: string) => new RegExp((REREADS.core![id]! as Row & { was: string }).was);
    for (const [id, num, to, at] of [
      ["card-sharp-renata-industrialist-gold-asymmetry", "457.1", "459.1", 5],
      ["conscription-signpost-empty-garrison", "489.8.b", "491.8.b.1", 5],
      ["vex-apathetic-gloomist-play-tax", "489.8.b", "491.8.b.1", 5],
      ["renata-time-warp-ekko-refresh", "489.8.b", "491.8.b.1", 11],
    ] as const) {
      const e = byId(id) as Entry & { prerequisites: { notable: string[] } };
      expect([e.rulesVersion, e.id in ledger.entries], id).toEqual([NEW, true]);
      expect([was(num).test(e.prerequisites.notable[at]!), e.prerequisites.notable[at]!.includes(to)], id).toEqual([false, true]);
    }
    // The 10-09 words do not match it, so a quote reworded by the move does not pin.
    expect(was("457.1").test(core(NEW).get("459.1")!)).toBe(false);
    expect(was("489.8.b").test(core(NEW).get("491.8.b.1")!)).toBe(false);
  });

  it("moves the theft entry conscription-forge with its walk against 10-09 190.3.a.2, status and walk kept (#720, #796)", () => {
    const e = byId("conscription-forge-of-the-fluft-equipment-outlives-the-theft") as Entry & { status: string; sources: { kind: string; title: string }[] };
    expect([e.rulesVersion, e.walkedVersion, e.status, e.id in ledger.entries]).toEqual([NEW, OLD, "verified", true]);
    const walk = "docs/phase0/walks/2026-12-02-theft-contested-190-3-a-2-conscription-forge.md";
    expect(e.sources.some((s) => s.kind === "manual-walk" && s.title.includes(walk))).toBe(true);
    expect(read(walk)).toContain("**Verdict: the steal step survives at 2026-10-09.**");
  });
});
