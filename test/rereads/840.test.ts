import { describe, expect, it } from "vitest";
// @ts-expect-error plain .mjs shared with scripts/remap-rules.mjs, which cannot import TypeScript.
import { hash } from "../../scripts/rules-editions.mjs";
import { NEW, OLD, REREADS, type Entry, byId, core, ledger, ledgerFaults } from "./shared.js";

const ID = "the-list-mel-defiant-soul-named-tag-banish-gate";

describe("763.1 re-read on its one citer restated at 10-09 (#840)", () => {
  it("gives 763.1 a row by #840, hashed on both texts", () => {
    const r = REREADS.core!["763.1"]!;
    expect([r.by, r.to, r.from, r.as]).toEqual(["#840", "763.1", hash(core(OLD).get("763.1")!), hash(core(NEW).get("763.1")!)]);
  });

  it("moves the entry to 10-09 by the remap, its walk still 07-16, with a clean ledger row", () => {
    const e = byId(ID) as Entry & { class: string; status: string; name: string };
    expect([e.rulesVersion, e.walkedVersion, e.class, e.status]).toEqual([NEW, OLD, "ENGINE", "verified"]);
    expect(ledgerFaults(e, ledger.entries[ID]!)).toEqual([]);
    expect(e.name).not.toMatch(/\b127\b/);
  });
});
