import { describe, expect, it } from "vitest";
import { NEW, OLD, type Entry, byId, citersOn07, core, ledger, ledgerFaults, pinsOf, read, strings } from "./shared.js";

// The 21 entries #845 re-cited by hand to the 10-09 leg of the 811.1.d.2 split: PR #852's 19 plus
// katarina-reckless-hidden-burn and mystic-vortex (docs/phase0/walks/2026-12-03-811-1-d-2-split-recite.md).
const SPELL = ["ahri-foxfire-might-threshold", "bone-skewer-pairofant-stunned-attacker-execution", "bone-skewer-vex-opponent-play-scheduler", "bushwhack-ferrous-forerunner-mechs-enter-ready", "hwei-move-draw-ready-runes", "katarina-lotus-trap-sudden-storm-board-cap", "katarina-reckless-hidden-blade", "lillia-smoke-mirrors-sprite-relay", "monster-harpoon-bushwhack-facedown-enabler", "peak-guardian-stand-united-hidden-garrison-pump", "solari-chief-facebreaker-shrine-kill", "switcheroo-pouty-poro-tryndamere-excess-swing"];
const PERMANENT = ["bandle-tree-blastcone-fae-teemo-double-hidden", "black-market-broker-windsinger-free-bounce", "katarina-mischievous-marai-facedown-four-damage", "solari-shrine-kennen-hidden-defensive-draw", "tideturner-mega-mech-swap"];
const DROPPED = ["teemo-strategist-rabadons-deathcrown-bonus-kill", "vex-radiant-dawn-stun-redeploy"];
const BURN = "katarina-reckless-hidden-burn";
const VORTEX = "mystic-vortex-overt-operation-taxes-the-answer";
const MOVED = [...SPELL, ...PERMANENT, ...DROPPED, BURN];
const text = (id: string) => strings(byId(id)).join("\n");
// A leg's rule sentence without its examples, and without the final period a quotation inside a sentence drops.
const sentence = (n: string) => core(NEW).get(n)!.split(" Example:")[0]!.replace(/\.$/, "");

describe("811.1.d.2 split re-cited by hand to the 10-09 leg each step uses (#845)", () => {
  it("leaves none of the 21 on 07-16 as a citer of 811.1.d.2 (#845)", () => {
    expect(MOVED.length + 1).toBe(21);
    expect(citersOn07("core 811.1.d.2").filter((id) => [...MOVED, VORTEX].includes(id))).toEqual([]);
  });

  it("moves 20 by text identity, each with a ledger row and no fault, walkedVersion unmoved, and one dated note naming the walk (#845)", () => {
    for (const id of MOVED) {
      const e = byId(id) as Entry & { notes?: string };
      const row = ledger.entries[id]!;
      expect([e.rulesVersion, e.walkedVersion, row !== undefined], id).toEqual([NEW, OLD, true]);
      expect(ledgerFaults(e, row), id).toEqual([]);
      expect(e.notes!.match(/\[2026-12-03, #845: [^\]]*docs\/phase0\/walks\/2026-12-03-811-1-d-2-split-recite\.md/g), id).toHaveLength(1);
    }
    expect(read("docs/phase0/walks/2026-12-03-811-1-d-2-split-recite.md")).toContain(VORTEX);
  });

  it("puts each citer on the leg its hidden card uses, quoting that leg in its 10-09 words (#845)", () => {
    for (const id of SPELL) expect([/811\.1\.d\.2(?![.\d])/.test(text(id)), /811\.1\.d\.3(?![.\d])/.test(text(id))], id).toEqual([true, false]);
    for (const id of PERMANENT) expect([/811\.1\.d\.2(?![.\d])/.test(text(id)), /811\.1\.d\.3(?![.\d])/.test(text(id))], id).toEqual([false, true]);
    const quoting = (n: string) => [...SPELL, ...PERMANENT].filter((id) => text(id).includes(sentence(n)));
    expect(quoting("811.1.d.2")).toEqual(["ahri-foxfire-might-threshold", "bone-skewer-pairofant-stunned-attacker-execution", "hwei-move-draw-ready-runes", "katarina-lotus-trap-sudden-storm-board-cap", "katarina-reckless-hidden-blade", "lillia-smoke-mirrors-sprite-relay", "peak-guardian-stand-united-hidden-garrison-pump"]);
    expect(quoting("811.1.d.3")).toEqual(["black-market-broker-windsinger-free-bounce", "katarina-mischievous-marai-facedown-four-damage", "solari-shrine-kennen-hidden-defensive-draw", "tideturner-mega-mech-swap"]);
    const fae = "Because this is a play effect, its target must be chosen from among units at the battlefield it was played to if Blastcone Fae was played from facedown.";
    expect([core(NEW).get("811.1.d.3")!.includes(fae), text("bandle-tree-blastcone-fae-teemo-double-hidden").includes(fae)]).toEqual([true, true]);
    // The 07-16 combined clause, in any of the 21.
    for (const id of [...MOVED, VORTEX]) expect(text(id), id).not.toMatch(/hidden spell or a play effect of a hidden permanent chooses any targets|at the same battlefield if Blastcone Fae/);
  });

  it("re-cites the burn to the parent 811.1.d, quoted whole, and drops the clause from the two entries that hide nothing (#845)", () => {
    expect(text(BURN)).toContain(`811.1.d: '${core(NEW).get("811.1.d")}' Katarina's trigger is not a choice made while playing the facedown card`);
    for (const id of [BURN, ...DROPPED]) expect(/811\.1\.d\.\d/.test(text(id)), id).toBe(false);
  });

  it("keeps mystic-vortex on 07-16, held by 811.6's `was`: 10-09 adds 'the turn after it is hidden' to the grant its step paraphrases (#845)", () => {
    const e = byId(VORTEX);
    expect([e.rulesVersion, VORTEX in ledger.entries]).toEqual([OLD, false]);
    expect(pinsOf(VORTEX)).toEqual([".steps[8] prints core 811.6 in its 2026-07-16 form"]);
    expect(core(NEW).get("811.6")).toContain("gains Reaction the turn after it is hidden while facedown");
  });
});
