import { describe, expect, it } from "vitest";
import { BUDGET_MS } from "../budget.js";
// @ts-expect-error plain .mjs shared with scripts/remap-rules.mjs, which cannot import TypeScript.
import { hash } from "../../scripts/rules-editions.mjs";
import { NEW, OLD, REREADS, type Entry, type Row, byId, citersOn07, core, ledger, pinsOf, read, strings } from "./shared.js";

// The ten of #721's twelve that kept their meaning, each at its own number in 10-09.
const SAME = ["124.2", "149.3", "158.2", "317.1.a", "328", "337.4", "753.1", "754", "755", "755.1"];
// The two whose meaning changed, given no row by #721. 751.1 still has none, and its one citer was re-walked on 10-09 by #839;
// 763.1's one citer was restated on the 10-09 list and the paragraph given a row by #840 (test/rereads/840.test.ts).
const CHANGED = ["751.1", "763.1"];
// The five citers the ten held alone, by the paragraph they cite.
const MOVED: Record<string, string[]> = {
  "124.2": ["jax-grandmaster-warmogs-buff", "sett-first-mate-windswept-hillock"],
  "317.1.a": ["mel-defiant-soul-sanction-banish-cycle"],
  "328": ["jaull-fish-garen-rugged-mighty-discount"],
  "337.4": ["dragons-rage-discipline-reflexive-double-kill"],
};
const tags = (v: string) => core(v).get("763.1")!.replace("The following tags exist in Riftbound: ", "").replace(/\.$/, "").split(", ");

describe("Twelve reworded or deleted Core paragraphs, 124.2 to 763.1, re-read (#721)", () => {
  it("re-reads ten as 07-16 meant them, each row hashed on both texts (#721)", () => {
    const rows = Object.entries(REREADS.core!).filter(([, r]) => r.by === "#721");
    expect(rows.map(([id]) => id).sort()).toEqual([...SAME].sort());
    for (const [id, r] of rows) expect([r.to, r.from, r.as], id).toEqual([id, hash(core(OLD).get(id)!), hash(core(NEW).get(id)!)]);
    const was = (id: string) => core(OLD).get(id)!;
    const now = (id: string) => core(NEW).get(id);
    expect(was("337.4").replace("Move to step 2", "Move to Step 2")).toBe(now("337.4"));
    expect(was("124.2").replace("Layer alternations.", "Layer effects.")).toBe(now("124.2"));
    // 10-09 adds a case and follows the Recalls heading to its new number; the Battlefield case is word for word.
    expect(was("149.3").replace("at a Battlefield for", "at a Battlefield or in another player’s base for").replace("See rule 454.", "See rule 456.")).toBe(now("149.3"));
    expect([core(OLD).get("454"), core(NEW).get("456")]).toEqual(["Recalls", "Recalls"]);
    expect(was("158.2").replace(" (Get the effect if you've played another card this turn.)", "").replace("takes damage is ignored", "takes damage is negated")).toBe(now("158.2"));
    // A replaced instruction is no illegal target and no unavailable information: 10-09 names it Negated.
    expect(core(NEW).get("359.3.e.6")).toContain("Instructions that can’t be followed for any other reason are Negated.");
    expect(was("317.1.a").replace("At the end of the turn", "At the end of this turn and at the end of turn")).toBe(now("317.1.a"));
    // The 'this turn' expiry the one citer orders it against is word for word.
    expect(now("317.2.c")).toBe(was("317.2.c"));
    // 328.1 already said "played" of abilities on 07-16.
    expect(was("328").replace("a card is played or an ability is activated", "a card or ability is played")).toBe(now("328"));
    expect([was("328.1"), now("328.1")].map((t) => t?.startsWith("Cards, abilities, and tokens are placed here as part of the process of being played."))).toEqual([true, true]);
    expect(was("753.1").replace("make new choices", "make choices")).toBe(now("753.1"));
    expect(was("754").replace("the spell or ability targets a Game Object it previously did not target,", "the chain item targets a Game Object, even if it previously targeted the same Game Object,").replace("as appropriate at that time.", "as appropriate.")).toBe(now("754"));
    expect(was("755").replace("the spell or ability", "the chain item")).toBe(now("755"));
    expect(was("755.1").replace("The spell or ability", "The chain item")).toBe(now("755.1"));
  });

  it("gives 751.1 no row, 10-09 reversing it, and reads the ten tags 10-09 adds to 763.1 (#721; 763.1's row is #840's)", () => {
    for (const id of ["751.1"]) {
      expect(id in REREADS.core!, id).toBe(false);
      const file = JSON.parse(read(`data/rereads/core/${id}.json`)) as Row & { why: string };
      expect([file.by, file.to, file.into, file.why.startsWith(`No row for ${id}: `)], id).toEqual(["#721", undefined, undefined, true]);
    }
    // 07-16 asked for a choice not made before; 10-09 deletes that and has every choice remade, the same one allowed.
    expect(core(OLD).get("751.1")).toContain("that were previously not being chosen by the chain item.");
    expect(core(NEW).has("751.1")).toBe(false);
    expect(core(OLD).get("753")).toContain("a player can choose any subset of the possible choices to remake");
    expect(core(NEW).get("753")).toContain("a player must choose to remake all choices made for a chain item, even if they choose to make the same choice that was previously made.");
    // 07-16's extraction splits "Miss Fortune" at a line wrap; 10-09 prints it whole.
    const [was, now] = [tags(OLD).join(", ").replace("Miss, Fortune", "Miss Fortune").split(", "), tags(NEW)];
    expect([was.length, now.length]).toEqual([127, 137]);
    expect(was.filter((t) => !now.includes(t))).toEqual([]);
    expect(now.filter((t) => !was.includes(t))).toEqual(["Bomb", "Graves", "Jarvan IV", "K'Sante", "Lulu", "Mordekaiser", "Neeko", "Orianna", "Seraphine", "Ziggs"]);
  });

  it("moves the 5 citers the ten held alone, walkedVersion unmoved, each with its citation in the ledger (#721)", () => {
    // The ledger keeps every dotted citation, and a bare section number only when its number moved
    // (scripts/lib/remap.mjs `plan`): 328 kept its number, so it has no row and its quote is read below.
    for (const [id, ids] of Object.entries(MOVED))
      for (const e of ids.map(byId)) {
        const row = ledger.entries[e.id]!;
        const ref = id.includes(".") ? ["core", hash(core(OLD).get(id)!)] : [undefined, undefined];
        expect([e.rulesVersion, e.walkedVersion, row.refs[id]?.[0], row.refs[id]?.[2]], e.id).toEqual([NEW, OLD, ...ref]);
      }
    expect(Object.values(MOVED).flat().length).toBe(5);
    // A moved quote of a whole paragraph is in its 10-09 words.
    const text = (id: string) => strings(byId(id)).join("\n");
    expect(text("dragons-rage-discipline-reflexive-double-kill")).toContain(core(NEW).get("337.4"));
    expect(text("dragons-rage-discipline-reflexive-double-kill")).not.toContain(core(OLD).get("337.4"));
    expect(text("mel-defiant-soul-sanction-banish-cycle")).toContain(`317.1.a ('${core(NEW).get("317.1.a")}')`);
    expect(text("jaull-fish-garen-rugged-mighty-discount")).toContain(`328: "${core(NEW).get("328")}"`);
    // 07-16 386-388 are 10-09 387-389. The remap moves a range's start but cannot see its end, a bare
    // number after a dash (BARE in scripts/rules-editions.mjs), so the end was moved by hand.
    expect([core(OLD).get("386"), core(OLD).get("388")]).toEqual([core(NEW).get("387"), core(NEW).get("389")]);
    expect(text("dragons-rage-discipline-reflexive-double-kill").match(/\b3\d\d-3\d\d\b/g)).toEqual(["387-389", "387-389", "387-389"]);
  });

  it("keeps on 07-16 the 4 citers that other paragraphs or their own 07-16 words still pin, none by the ten (#721; #840 moved 763.1's, #839 re-walked 751.1's)", () => {
    const left = [...new Set([...SAME, ...CHANGED].flatMap((id) => citersOn07(`core ${id}`)))].sort();
    expect(left).toEqual(["karthus-sacred-shears-blade-draw", "mirror-image-reflection-atakhan-printed-cost", "noxian-guillotine-recurve-bow-delayed-kill", "rell-magnetic-recurve-bow-per-attack"]);
    for (const id of left) {
      const e: Entry = byId(id);
      expect([e.rulesVersion, e.id in ledger.entries], id).toEqual([OLD, false]);
      expect(pinsOf(id)!.filter((p) => SAME.some((n) => p === `core ${n} reworded in ${NEW}`)), id).toEqual([]);
    }
    // 751.1's one citer is outside the remap: re-walked on 10-09 by hand (#839), so nothing pins it.
    expect([byId("mystic-reversal-charm-free-reaim").walkedVersion, pinsOf("mystic-reversal-charm-free-reaim")]).toEqual([NEW, undefined]);
    // Its own words say 158.2 ignores the delayed kill, the row's `was`: on 10-09 it is negated.
    const was = (REREADS.core!["158.2"]! as Row & { was?: string }).was;
    expect(was).toBe("(?:is|then) ignored");
    const noxian = byId("noxian-guillotine-recurve-bow-delayed-kill") as Entry & { prerequisites: { notable: string[] }; steps: string[]; notes: string };
    expect([noxian.prerequisites.notable[7], noxian.steps[5], noxian.notes].map((s) => typeof s === "string" && new RegExp(was!).test(s))).toEqual([true, true, true]);
    expect(pinsOf("noxian-guillotine-recurve-bow-delayed-kill")).toEqual([".prerequisites.notable[7] prints core 158.2 in its 2026-07-16 form", ".steps[5] prints core 158.2 in its 2026-07-16 form", ".notes prints core 158.2 in its 2026-07-16 form"]);
  }, BUDGET_MS); // the first remap read (remapRows, ~2.4 s CPU alone) timed out at vitest's 5 s default at load 49 on the tower (#719)
});
