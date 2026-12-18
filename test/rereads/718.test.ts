import { describe, expect, it } from "vitest";
// @ts-expect-error plain .mjs shared with scripts/remap-rules.mjs, which cannot import TypeScript.
import { hash } from "../../scripts/rules-editions.mjs";
import { NEW, OLD, REREADS, type Entry, type Row, byId, citersOn07, combos, core, ledger, legsOf, onNew, pinsOf, read } from "./shared.js";

const byNumber = (a: string, b: string) => a.localeCompare(b, "en", { numeric: true });
type Full = Row & { was?: string; part?: Record<string, string> };
const row = (id: string) => REREADS.core![id]! as Full;
const SPLIT = "811.1.d.2";

describe("811.1.d.2, 811.6, 811.1.d, 817.1.b, 811.1.d.2.a, 805.2.b, 811.2 and 811.5.a re-read: six held, 811.1.d.2 split, 811.5.a changed (#718)", () => {
  it("re-reads six as 07-16 meant them, each row hashed on both texts (#718)", () => {
    const rows = Object.entries(REREADS.core!).filter(([, r]) => r.by === "#718" && r.to).sort(([a], [b]) => byNumber(a, b));
    const to: Record<string, string> = { "805.2.b": "805.2.b", "811.1.d": "811.1.d", "811.1.d.2.a": "811.1.d.4", "811.2": "811.2", "811.6": "811.6", "817.1.b": "817.1.b" };
    expect(rows.map(([id]) => id)).toEqual(Object.keys(to).sort(byNumber));
    for (const [id, r] of rows) expect([r.to, r.from, r.as], id).toEqual([to[id], hash(core(OLD).get(id)!), hash(core(NEW).get(to[id]!)!)]);
    const [o, n] = [core(OLD), core(NEW)];
    // Case and keyword markup only.
    expect(o.get("805.2.b")!.replace("delayed", "Delayed").replace("accelerate", "Accelerate")).toBe(n.get("805.2.b"));
    expect(o.get("817.1.b")!.replace("predict.", "[Predict].")).toBe(n.get("817.1.b"));
    expect([o.get("436.1"), o.get("817.1.c")]).toEqual([n.get("437.1"), n.get("817.1.c")]);
    // "from Hidden" is "from facedown", and 811.1.c.3 named the two one act in both editions.
    expect(o.get("811.1.d")!.replaceAll("from Hidden", "from facedown")).toBe(n.get("811.1.d"));
    expect(o.get("811.2")!.replace("from Hidden", "from facedown")).toBe(n.get("811.2"));
    expect(o.get("811.1.d.2.a")!.replace("from hidden", "from facedown")).toBe(n.get("811.1.d.4"));
    expect(o.get("811.1.c.3")).toBe('Playing a card from facedown (or "from Hidden") does open a chain.');
    expect(n.get("811.1.c.3")).toBe(o.get("811.1.c.3"));
    // "The turn after it is hidden" is what 811.1.b, the same in both editions, already said.
    expect(o.get("811.6")!.replace("gains Reaction while", "gains Reaction the turn after it is hidden while")).toBe(n.get("811.6"));
    expect(n.get("811.1.b")).toBe(o.get("811.1.b"));
    expect(o.get("811.1.b")).toContain("Beginning on the next turn, this gains [Reaction] and you may play this, ignoring its base cost.");
  });

  it("splits 811.1.d.2 into its spell half (811.1.d.2) and its permanent half (811.1.d.3), each citer on the half its hidden card names (#718)", () => {
    const r = row(SPLIT);
    expect([r.by, r.to, r.from]).toEqual(["#718", undefined, hash(core(OLD).get(SPLIT)!)]);
    const legs = legsOf(REREADS.core!).filter((l) => l.id === SPLIT);
    expect(legs.map((l) => [l.to, l.as])).toEqual([["811.1.d.2", hash(core(NEW).get("811.1.d.2")!)], ["811.1.d.3", hash(core(NEW).get("811.1.d.3")!)]]);
    const [o, n] = [core(OLD).get(SPLIT)!, core(NEW)];
    expect(o).toContain("If a hidden spell or a play effect of a hidden permanent chooses any targets");
    expect(n.get("811.1.d.2")).toMatch(/^If a hidden spell chooses any targets, those targets must be chosen from among options at the battlefield it was played from,/);
    expect(n.get("811.1.d.3")).toMatch(/^If a play effect of a hidden permanent chooses any targets, those targets must be chosen from among options at the battlefield it was played to,/);
    // 07-16 811.1.d.3 is 10-09 811.1.d.5, and 811.1.d.1 puts a hidden permanent where it was hidden in both.
    expect(n.get("811.1.d.5")).toBe(core(OLD).get("811.1.d.3"));
    expect(n.get("811.1.d.1")).toBe(core(OLD).get("811.1.d.1"));
    // The one exception to 811.1.d.1, a card that plays a unit "even from face down" to any battlefield, is played by no entry.
    // resonating-strike names it (#1001) only as one of the cards that lift 355.2.a's default, beside the two it plays.
    // warden-tianna-base-lock names it (#1003) only as one of the 355.2.b grants its base-only lock forbids, any battlefield included.
    // rengar-trophy-hunter-poppy-ambush-verb-attack names it (#1163) only as one of the cards left out of its count because they put ANOTHER unit there.
    expect(combos.combos.filter((e) => (e as Entry & { uses: { card: string }[] }).uses.some((u) => /^RAD-154/i.test(u.card))).map((e) => e.id)).toEqual([]);
    expect(combos.combos.filter((e) => /RAD-154|Last Caress/.test(JSON.stringify(e))).map((e) => e.id)).toEqual(["rengar-trophy-hunter-poppy-ambush-verb-attack", "resonating-strike-sunlit-guardian-hidden-reinforcement", "warden-tianna-base-lock"]);
    expect(JSON.stringify(byId("warden-tianna-base-lock"))).toContain("RAD-154 Last Caress is the one card that lets a face-down unit go elsewhere");

    const cards = (JSON.parse(read("data/cards.json")) as { cards: { base: string; type: string[]; text?: string }[] }).cards;
    const hidden = new Map(cards.filter((c) => /^\[?Hidden\]? \(Hide now/.test(c.text ?? "")).map((c) => [c.base, c.type]));
    const types = (id: string) => (byId(id) as Entry & { uses: { card: string }[] }).uses.flatMap((u) => hidden.get(u.card.toUpperCase().replace(/[a-z*]+$/i, "")) ?? []);
    const [spell, permanent] = legs.map((l) => l.ids!);
    // svellsongur-ava-achiever plays a Hidden spell from hand through Ava and names no card for it;
    // faefolk-challenger cites 811.1.d.2 in a notable on UNL-141 Evelynn, Entrancing, a unit it does not use.
    for (const id of spell!) if (id !== "svellsongur-ava-achiever-hidden-flood") expect(types(id), id).toContain("spell");
    for (const id of permanent!) if (id !== "faefolk-challenger-forced-attacker") expect(types(id).filter((t) => t === "unit" || t === "gear").length, id).toBeGreaterThan(0);
    expect(hidden.get("UNL-141")).toEqual(["unit"]);
    expect(JSON.stringify(byId("faefolk-challenger-forced-attacker"))).toContain("When you play me from face down on your turn, you may move an enemy unit at a different location");
    expect([spell!.length, permanent!.length]).toEqual([26, 13]);
  });

  it("lists no citer of 811.1.d.2 under neither half: #845 re-cited by hand the nine #718 left there (#718; the tenth re-walked by #844)", () => {
    const listed = new Set(legsOf(REREADS.core!).filter((l) => l.id === SPLIT).flatMap((l) => l.ids!));
    expect(citersOn07(`core ${SPLIT}`).filter((id) => !listed.has(id))).toEqual([]);
    // Six now give the spell half in its 10-09 words and joined its leg.
    const [spell] = legsOf(REREADS.core!).filter((l) => l.id === SPLIT).map((l) => l.ids!);
    for (const id of ["bone-skewer-pairofant-stunned-attacker-execution", "bone-skewer-vex-opponent-play-scheduler", "bushwhack-ferrous-forerunner-mechs-enter-ready", "katarina-lotus-trap-sudden-storm-board-cap", "monster-harpoon-bushwhack-facedown-enabler", "switcheroo-pouty-poro-tryndamere-excess-swing"])
      expect([spell!.includes(id), byId(id).rulesVersion], id).toEqual([true, NEW]);
    // The burn cites the parent 811.1.d instead; the last two hide nothing and dropped the citation.
    for (const id of ["katarina-reckless-hidden-burn", "teemo-strategist-rabadons-deathcrown-bonus-kill", "vex-radiant-dawn-stun-redeploy"]) {
      const e = JSON.stringify(byId(id));
      expect([listed.has(id), byId(id).rulesVersion, /811\.1\.d\.\d/.test(e)], id).toEqual([false, NEW, false]);
    }
  });

  it("moves a permanent-half citer to 811.1.d.3 and leaves a spell-half citer on 811.1.d.2 (#718)", () => {
    const fae = JSON.stringify(byId("pakaa-cub-determined-sentry-hidden-anchor"));
    expect([byId("pakaa-cub-determined-sentry-hidden-anchor").rulesVersion, fae.includes("811.1.d.3"), /811\.1\.d\.2(?![.\d])/.test(fae)]).toEqual([NEW, true, false]);
    expect(ledger.entries["pakaa-cub-determined-sentry-hidden-anchor"]!.moved).toContain("811.1.d.2");
    const divide = JSON.stringify(byId("jhin-emperors-divide-hidden"));
    expect([byId("jhin-emperors-divide-hidden").rulesVersion, divide.includes("811.1.d.2")]).toEqual([NEW, true]);
  });

  it("keeps on 07-16 an entry whose own words print 811.6 in its 07-16 form, the rows' `was` (#718; #845 re-cited the three 811.1.d.2 held)", () => {
    const was = (id: string) => new RegExp(row(id).was!);
    for (const [id, num, path] of [["mystic-vortex-overt-operation-taxes-the-answer", "811.6", ".steps[8]"]] as const) {
      const e = byId(id);
      expect([e.rulesVersion, e.id in ledger.entries], id).toEqual([OLD, false]);
      expect(pinsOf(id), id).toContain(`${path} prints core ${num} in its 2026-07-16 form`);
    }
    for (const id of ["ahri-foxfire-might-threshold", "tideturner-mega-mech-swap", "bandle-tree-blastcone-fae-teemo-double-hidden"]) expect([byId(id).rulesVersion, id in ledger.entries], id).toEqual([NEW, true]);
    expect(was(SPLIT).test(core(OLD).get(SPLIT)!)).toBe(true);
    expect(was("811.6").test((byId("mystic-vortex-overt-operation-taxes-the-answer") as Entry & { steps: string[] }).steps[8]!)).toBe(true);
    // The 10-09 words do not match it.
    for (const n of ["811.1.d.2", "811.1.d.3"]) expect(was(SPLIT).test(core(NEW).get(n)!), n).toBe(false);
    expect(was("811.6").test(core(NEW).get("811.6")!)).toBe(false);
  });

  it("puts the moved quotes of 811.1.d, 811.6 and 817.1.b in their 10-09 words, the rows' `part` (#718)", () => {
    const parts = ["811.1.d", "811.6", "817.1.b"].flatMap((id) => Object.entries(row(id).part!));
    // The fifth is 817.1.b's single-quoted fragment, for the synergy rule karma-channeler-vision-recycle (#847).
    expect(parts.length).toBe(5);
    for (const [was] of parts) expect(onNew.filter((e) => JSON.stringify(e).includes(was.replace(/"/g, '\\"'))).map((e) => e.id), was).toEqual([]);
    const herald = (byId("gemcraft-karma-herald-buff-faucet") as Entry & { sources: { quote?: string }[] }).sources.map((s) => s.quote ?? "").join(" ");
    expect(herald).toContain('817.1.b: \'It is functionally short for "When this is played, [Predict]."\'');
  });

  it("gave 811.5.a no row, 10-09 saying the opposite for a facedown card, its one citer re-walked by hand to 10-09, and R39 a row for the Warden-Saboteur entry only (#718, #844, #868)", () => {
    const GUERILLA = "guerilla-warfare-ava-achiever-hidden-outside-facedown";
    // #868: R39 reads 811.5.a into 10-09 for the one entry that walk re-walked; its `ids` hold every other citer.
    const r39 = JSON.parse(read("data/rereads/core/811.5.a.json"));
    expect([r39.by, r39.to, r39.ids]).toEqual(["#868", "811.5.a", ["warden-saboteur-hidden-lock"]]);
    expect(r39.why).toContain("#844");
    expect(core(OLD).get("811.5.a")).toBe("This is independent of the state of being facedown.");
    expect(core(NEW).get("811.5.a")).toBe("This is true as long as the card is not facedown. A facedown card is not a card with Hidden.");
    expect(core(NEW).get("811.5")).toBe(core(OLD).get("811.5"));
    // Facedown is a Board state, so the trash and the hand the line reads keep [Hidden]; the same in both editions.
    for (const n of ["129.4", "355.9.a.3", "130.6"]) {
      expect(core(NEW).get(n), n).toBeDefined();
      expect(core(NEW).get(n), n).toBe(core(OLD).get(n));
    }
    expect(core(NEW).get("129.4")).toContain("having a card's back side presented on the Board");
    expect(core(NEW).get("422.2.a")).toContain("any time they have a Hidden card in their hand");
    // #865 put the Warden-Saboteur entry back on 07-16 with an 811.5.a citation; #868 moved it on R39, which leaves no 07-16 citer.
    expect(citersOn07("core 811.5.a")).toEqual([]);
    const e = byId(GUERILLA) as Entry & { status: string; prerequisites: { notable: string[] } };
    expect([e.status, e.rulesVersion, e.walkedVersion, pinsOf(GUERILLA)]).toEqual(["verified", NEW, NEW, undefined]);
    const text = JSON.stringify(e);
    expect(text).toContain("A facedown card is not a card with Hidden.");
    expect(text).toContain("docs/phase0/walks/2026-12-03-guerilla-warfare-811-5-a.md");
    // The 07-16 811.1.d.2 Ava's notable cited is both 10-09 halves, since her payload may be a spell or a permanent.
    const ava = e.prerequisites.notable.filter((s) => s.startsWith("AVA IS THE HALF"));
    expect(ava.length).toBe(1);
    expect([/811\.1\.d\.2(?![.\d])/.test(ava[0]!), ava[0]!.includes("811.1.d.3")]).toEqual([true, true]);
  });
});
