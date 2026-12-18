import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { BUDGET_MS } from "../budget.js";
// @ts-expect-error plain .mjs shared with scripts/remap-rules.mjs, which cannot import TypeScript.
import { pinnedEntries } from "../../scripts/lib/remap.mjs";
import { NEW, OLD, type Entry, byId, core, ledger, ledgerFaults, read, root } from "./shared.js";

// The 33 entries whose own words, or a Riot quote of theirs, printed a reworded Core paragraph in its 07-16 form (#861).
const IDS = [
  "angler-beast-ocean-drake-open-and-take",
  "baccai-sandspinner-forsaken-baccai-rune-count",
  "blade-dancer-caitlyn-choose-ready",
  "card-sharp-renata-industrialist-gold-asymmetry",
  "charm-evacuate-conquer",
  "conscription-signpost-empty-garrison",
  "dark-child-abandon-guaranteed-counter",
  "dazzling-aurora-elder-dragon",
  "decree-of-discord-megatusk-evacuate-and-gank",
  "diana-lunari-showdown-scry",
  "downwell-crescent-guardian-reset-and-redeploy",
  "dragonsoul-sage-cannon-barrage-off-turn-sweep",
  "hextech-anomaly-wind-wall-off-turn-counter",
  "jae-medarda-repulse-counter-that-pays-for-itself",
  "karma-forgotten-library-spell-buff",
  "karthus-machine-evangel-renata-plaza",
  "katarina-pyke-dockside-additional-cost-survives",
  "leona-zealot-stun-lethal-spread",
  "minah-ride-the-wind-mutual-discard",
  "noxian-guillotine-recurve-bow-delayed-kill",
  "on-the-hunt-yasuo-triple-third-move",
  "overt-operation-fae-dragon-industrialist",
  "possession-action-defender-flip",
  "radiant-dawn-stun-buff-free-glory",
  "renata-time-warp-ekko-refresh",
  "renekton-public-execution-gate",
  "right-of-conquest-sai-scout-ally-clause-draw",
  "teemo-strategist-swift-scout-hidden-flood",
  "tricksy-tentacles-yuumi-forced-defend-subset",
  "undercover-agent-karthus-empty-hand-draw",
  "vex-apathetic-gloomist-play-tax",
  "void-rush-undertitan-accelerate",
  "zero-drive-riptide-rex-banish-recursion",
];
const FORM = `in its ${OLD} form`;
const WALK = "docs/phase0/walks/2026-12-03-07-16-wording.md";
type Source = { kind: string; title: string; quote?: string };

describe("The 33 entries a 07-16 wording held on 07-16, put in the 10-09 words and moved by the remap (#861)", () => {
  it("pins none of the 33, on its 07-16 form or anything else, and the walk names each", () => {
    expect(new Set(IDS).size).toBe(33);
    const pinned = new Map((pinnedEntries() as { id: string; pins: string[] }[]).map((r) => [r.id, r.pins]));
    const walk = read(WALK);
    for (const id of IDS) {
      expect((pinned.get(id) ?? []).filter((p) => p.includes(FORM)), id).toEqual([]);
      expect(pinned.has(id), id).toBe(false);
      expect(walk, id).toContain(`\`${id}\``);
    }
  }, BUDGET_MS); // pinnedEntries runs the whole remap plan (~2.4 s CPU, #719)

  it("moves the 33 to 10-09 by the remap, their walk and status unmoved, each with a clean ledger row and its file", () => {
    for (const id of IDS) {
      const e = byId(id) as Entry & { status: string };
      expect([e.rulesVersion, e.walkedVersion, e.status], id).toEqual([NEW, OLD, "verified"]);
      expect(ledgerFaults(e, ledger.entries[id]!), id).toEqual([]);
      expect(existsSync(new URL(`data/rules-remap-${NEW}/${id}.json`, root)), id).toBe(true);
    }
  });

  it("moves the two theft entries of #796 only with the walk of their steal step against 190.3.a.2, 190.3.b.1 and 344.2", () => {
    const walk = read(WALK);
    for (const id of ["190.3.a.2", "190.3.b.1", "344.2"]) expect(walk, id).toContain(`${id}: *"${core(NEW).get(id)}"*`);
    for (const id of ["possession-action-defender-flip", "conscription-signpost-empty-garrison"]) {
      const sources = (byId(id) as Entry & { sources: Source[] }).sources;
      expect(sources.filter((s) => s.kind === "manual-walk" && s.title.includes(WALK)).length, id).toBe(1);
    }
  });

  it("left the hand-walk quote of karthus its own words and gave the rule sentence to the Riot source, which the remap rewords", () => {
    const sources = (byId("karthus-machine-evangel-renata-plaza") as Entry & { sources: Source[] }).sources;
    const riot = sources.filter((s) => s.kind === "riot" && s.quote !== undefined);
    expect(riot.map((s) => s.quote!.includes(`190.3.a.1: '${core(NEW).get("190.3.a.1")!.replace(/\.$/, "").replace(/’/g, "'")}`))).toContain(true);
    expect(sources.filter((s) => s.kind === "manual-walk").map((s) => s.quote)).toEqual(["With the Plaza already yours the nine Recruits walk in without opening a Showdown."]);
  });
});
