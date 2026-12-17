// @vitest-environment happy-dom
//
// The drawer half of #1142, read back out of a real DOM: the ban notice the public page prints under
// its meta line is printed under the drawer's too, from the same `banNoticeHtml`. The list holds both
// cards of `baited-hook-sprite-queen-free-unit` inside one Mind/Order identity, and the clock is pinned
// after 2026-11-23, the day Baited Hook's ban came into force in both formats.
import { readFileSync } from "node:fs";
import { beforeAll, describe, expect, it, vi } from "vitest";

vi.mock("../../web/neon.js", () => ({
  accountsEnabled: false, onAccount: () => {}, signIn: async () => {}, signOut: async () => {},
  deleteAccount: async () => {}, listDecks: async () => [], createDeck: async () => {},
  updateDeck: async () => {}, deleteDeck: async () => {},
}));

const file = (p: string) => readFileSync(`${process.cwd()}/${p}`, "utf8");
const LIST = ["Legend: Herald of the Arcane", "Runes", "6 Mind Rune", "6 Order Rune", "Main",
  "3 Baited Hook (OGN-242)", "3 Sprite Queen (UNL-084)"].join("\n");
const settle = () => new Promise((r) => setTimeout(r, 60));

beforeAll(async () => {
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(new Date(Date.UTC(2026, 11, 17, 12)));
  document.documentElement.innerHTML = file("web/index.html")
    .replace(/^[\s\S]*?<body[^>]*>/i, "").replace(/<\/body>[\s\S]*$/i, "");
  const data = file("data/cards.json");
  vi.stubGlobal("fetch", vi.fn(async () => ({ ok: true, json: async () => JSON.parse(data) })));
  await import("../../web/main.js");
  await settle();
  document.querySelector<HTMLTextAreaElement>("#deck-input")!.value = LIST;
  document.querySelector<HTMLFormElement>("#deck-form")!
    .dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
  await settle();
});

const chipFor = (name: string) =>
  [...document.querySelectorAll<HTMLElement>(".chip")]
    .find((c) => c.querySelector(".chip-title")!.textContent!.includes(name));

describe("the drawer's ban notice (#1142)", () => {
  it("prints the page's line under the drawer's meta line", async () => {
    const chip = chipFor("Baited Hook");
    expect(chip, "the Baited Hook route is not in the tray").toBeDefined();
    chip!.click();
    await settle();
    const notice = document.querySelector<HTMLElement>("#detail .ban-notice");
    expect(notice, "no ban notice in the drawer").not.toBeNull();
    expect(notice!.textContent).toBe("Banned in Constructed and 2v2 since 2026-11-23: Baited Hook.");
    expect(notice!.previousElementSibling?.classList.contains("meta")).toBe(true);
  });
});
