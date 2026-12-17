// @vitest-environment happy-dom
//
// The drawer half of #1142, read back out of a real DOM: the ban notice the public page prints under
// its meta line is printed under the drawer's too, from the same `banNoticeHtml`. The list holds both
// cards of `baited-hook-sprite-queen-free-unit` inside one Mind/Order identity. Baited Hook's ban came
// into force in both formats on 2026-11-23, so the clock is pinned three days before it (an announced
// row, `CardIndex.upcoming`) and then moved past it (a row in force, `CardIndex.legality`).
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
/** Matches the list, which is also when the app re-reads the ban list for today (`syncDay`, #671). */
const submit = async () => {
  document.querySelector<HTMLTextAreaElement>("#deck-input")!.value = LIST;
  document.querySelector<HTMLFormElement>("#deck-form")!
    .dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
  await settle();
};

beforeAll(async () => {
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(new Date(Date.UTC(2026, 10, 20, 12)));
  document.documentElement.innerHTML = file("web/index.html")
    .replace(/^[\s\S]*?<body[^>]*>/i, "").replace(/<\/body>[\s\S]*$/i, "");
  const data = file("data/cards.json");
  vi.stubGlobal("fetch", vi.fn(async () => ({ ok: true, json: async () => JSON.parse(data) })));
  await import("../../web/main.js");
  await settle();
  await submit();
});

const chipFor = (name: string) =>
  [...document.querySelectorAll<HTMLElement>(".chip")]
    .find((c) => c.querySelector(".chip-title")!.textContent!.includes(name));

/** Opens the Baited Hook route's drawer and returns its one ban notice, failing on none or two. */
const drawerNotice = async () => {
  const chip = chipFor("Baited Hook");
  expect(chip, "the Baited Hook route is not in the tray").toBeDefined();
  chip!.click();
  await settle();
  const notices = document.querySelectorAll<HTMLElement>("#detail .ban-notice");
  expect(notices).toHaveLength(1);
  expect(notices[0]!.querySelectorAll("p")).toHaveLength(1);
  expect(notices[0]!.previousElementSibling?.classList.contains("meta")).toBe(true);
  return notices[0]!.textContent;
};

describe("the drawer's ban notice (#1142)", () => {
  it("says a ban announced for a later day as from that day", async () => {
    expect(await drawerNotice()).toBe("Banned from 2026-11-23 in Constructed and 2v2: Baited Hook.");
  });

  it("prints the page's line under the drawer's meta line once the ban is in force", async () => {
    vi.setSystemTime(new Date(Date.UTC(2026, 11, 17, 12)));
    await submit();
    expect(await drawerNotice()).toBe("Banned in Constructed and 2v2 since 2026-11-23: Baited Hook.");
  });
});
