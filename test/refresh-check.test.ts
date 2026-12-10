// The daily refresh detector (#735): scripts/refresh-check.mjs's pure functions over pages cut from
// the live playriftbound.com HTML (test/fixtures/refresh/, read 2026-11-27).
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
// @ts-expect-error — untyped .mjs import, as test/errata.test.ts does for build-cards.mjs
import { buildErrorLine, changes, diffCards, diffLegality, refreshKey, rulesPdfs, watchedSlugs } from "../scripts/refresh-check.mjs";

const fixture = (name: string) => readFileSync(new URL(`./fixtures/refresh/${name}`, import.meta.url), "utf8");
const news = fixture("news.html");
const hub = fixture("hub.html");

type Entry = { status: string; read: string; issue: number | null };
type Sources = { rules: Record<string, Entry>; news: Record<string, Entry> };
type Change = { kind: string; key: string; title: string; labels: string[]; body: string };

const JULY = "/en-us/news/announcements/july-ban-list-updates";
const RADIANCE_BANS = "/en-us/news/announcements/radiance-ban-list-updates-effective-november-23-2026";
const VENDETTA_FAQ = "/en-us/news/rules-and-releases/vendetta-rules-faq-and-clarifications";
const CORE = "https://cmsassets.rgpub.io/sanity/files/dsfx7636/news_live/5c7946f7c3b8c6e0faff85ab6dadc6d2e721ea94.pdf";
const TOURNAMENT = "https://cmsassets.rgpub.io/sanity/files/dsfx7636/news_live/861752822d217edf37d9febaeaf77a7d924c1bb6.pdf";
const ingested: Entry = { status: "ingested", read: "2026-11-27", issue: null };

// Every source in the fixtures accounted for; each test removes the one it wants to see as new.
const allKnown = (): Sources => ({
  rules: { [CORE]: ingested, [TOURNAMENT]: ingested },
  news: { [JULY]: ingested, [RADIANCE_BANS]: ingested, [VENDETTA_FAQ]: ingested },
});

const card = (id: string, text: string) => ({ id, name: id, text, effect: null, might: 1 });
const cardsJson = (built: string, cards: ReturnType<typeof card>[]) => ({ source: "x", resultsUpdatedAt: built, built, count: cards.length, cards });
const noData = { cards: { added: [], removed: [], changed: [] }, legality: [], buildExit: 0, buildErr: "" };

const run = (sources: Sources, extra: Partial<Record<string, unknown>> = {}): Change[] =>
  changes(sources, { slugs: watchedSlugs(news), pdfs: rulesPdfs(hub), ...noData, ...extra });

describe("watchedSlugs", () => {
  it("keeps rules and card topics by slug, with the title and publishDate from the page data", () => {
    expect(watchedSlugs(news)).toEqual([
      { slug: JULY, title: "July Ban List Updates", publishedAt: "2026-07-17T00:30:00.000Z" },
      { slug: RADIANCE_BANS, title: "Radiance Ban List Updates (Effective November 23, 2026)", publishedAt: "2026-11-13T16:00:00.000Z" },
      { slug: VENDETTA_FAQ, title: "Vendetta Rules FAQ and Clarifications", publishedAt: "2026-08-14T01:00:00.000Z" },
    ]);
  });

  it("matches the slug's words, so a word that only contains 'ban' is not watched", () => {
    const page = (slug: string) => `<a href="/en-us/news/announcements/${slug}">x</a>`;
    expect(watchedSlugs(page("new-playmat-banner-art"))).toEqual([]);
    expect(watchedSlugs(page("urban-legends-event"))).toEqual([]);
    expect(watchedSlugs(page("announcing-riftbounds-first-bans"))).toHaveLength(1);
    for (const slug of ["cards-banned-in-standard", "banning-update", "spiritforged-faqs", "core-rules-patches", "set-overviews"]) {
      expect(watchedSlugs(page(slug))).toHaveLength(1);
    }
    const fast = (slug: string) =>
      changes({ rules: {}, news: {} }, { slugs: watchedSlugs(page(slug)), pdfs: [], ...noData })[0]?.labels.includes("ready");
    expect(fast("cards-banned-in-standard")).toBe(true);
    expect(fast("spiritforged-faqs")).toBe(false);
  });

  it("skips a merch or event slug, and filters on the slug, not the rules-and-releases category", () => {
    const slugs = watchedSlugs(news).map((s: { slug: string }) => s.slug);
    expect(news).toContain("celebrate-convergence-fest-at-american-game-stores");
    expect(news).toContain("/en-us/news/rules-and-releases/how-to-play-get-started/");
    expect(slugs.some((s: string) => s.includes("convergence") || s.includes("how-to-play"))).toBe(false);
    expect(run({ rules: allKnown().rules, news: {} }).map((c) => c.key)).toEqual([`news:${JULY}`, `news:${RADIANCE_BANS}`, `news:${VENDETTA_FAQ}`]);
  });
});

describe("rulesPdfs", () => {
  it("lists each rules document once and no CDN image", () => {
    expect(rulesPdfs(hub)).toEqual([CORE, TOURNAMENT]);
  });
});

describe("changes", () => {
  it("files nothing when every source is known and the data is unchanged", () => {
    expect(run(allKnown())).toEqual([]);
  });

  it("files a known slug again only while it is unaccounted with no issue", () => {
    const s = allKnown();
    s.news[VENDETTA_FAQ] = { status: "unaccounted", read: "2026-11-27", issue: 734 };
    expect(run(s)).toEqual([]);
    s.news[VENDETTA_FAQ] = { status: "unaccounted", read: "2026-11-27", issue: null };
    expect(run(s).map((c) => c.key)).toEqual([`news:${VENDETTA_FAQ}`]);
    s.news[VENDETTA_FAQ] = { status: "not-applicable", read: "2026-11-27", issue: null };
    expect(run(s)).toEqual([]);
  });

  it("a new ...-ban-list-updates-... slug is one ready P1 data change with the fast-path drill", () => {
    const s = allKnown();
    delete s.news[RADIANCE_BANS];
    const out = run(s);
    expect(out).toHaveLength(1);
    const [c] = out;
    expect(c!.kind).toBe("news");
    expect(c!.labels).toEqual(["refresh", "data", "ready", "P1"]);
    expect(c!.body).toContain("drill: fast path");
    expect(c!.body).toContain("data/legality.src.json");
    expect(c!.body).toContain("verify: `npm run build:data` exits 0");
    expect(c!.body).toContain(`https://playriftbound.com${RADIANCE_BANS}`);
    expect(c!.body).toContain("2026-11-13T16:00:00.000Z");
    expect(c!.body).toContain(`refresh-key: news:${RADIANCE_BANS}`);
  });

  it("a new FAQ slug is one later change", () => {
    const s = allKnown();
    delete s.news[VENDETTA_FAQ];
    const out = run(s);
    expect(out).toHaveLength(1);
    expect(out[0]!.labels).toEqual(["refresh", "later"]);
    expect(out[0]!.title).toContain("Vendetta Rules FAQ and Clarifications");
  });

  it("a new PDF URL is one later change", () => {
    const s = allKnown();
    delete s.rules[CORE];
    const out = run(s);
    expect(out).toHaveLength(1);
    expect(out[0]!.kind).toBe("rules");
    expect(out[0]!.labels).toEqual(["refresh", "later"]);
    expect(out[0]!.key).toBe(`rules:${CORE}`);
  });

  it("a cards.json whose only difference is `built` gives no change", () => {
    const before = cardsJson("2026-11-26T00:00:00Z", [card("OGN-001", "a")]);
    const after = cardsJson("2026-11-27T09:17:00Z", [card("OGN-001", "a")]);
    const diff = diffCards(before, after);
    expect(diff).toEqual({ added: [], removed: [], changed: [], digest: {} });
    expect(run(allKnown(), { cards: diff, cardsJson: { before, after } })).toEqual([]);
  });

  it("a gallery diff on a green build is one ready P2 data change naming the ids and lines", () => {
    const before = cardsJson("1", [card("OGN-001", "a"), card("OGN-002", "b")]);
    const after = cardsJson("2", [card("OGN-001", "a2"), card("RAD-001", "c")]);
    const diff = diffCards(before, after);
    expect(diff).toMatchObject({ added: ["RAD-001"], removed: ["OGN-002"], changed: ["OGN-001"] });
    const out = run(allKnown(), { cards: diff, cardsJson: { before, after } });
    expect(out).toHaveLength(1);
    expect(out[0]!.labels).toEqual(["refresh", "data", "ready", "P2"]);
    expect(out[0]!.body).toContain('- OGN-001 text: "a" -> "a2"');
  });

  it("a change to any card field counts, not only the text", () => {
    const before = cardsJson("1", [card("OGN-001", "a")]);
    const after = cardsJson("1", [{ ...card("OGN-001", "a"), might: 2 }]);
    const diff = diffCards(before, after);
    expect(diff.changed).toEqual(["OGN-001"]);
    expect(run(allKnown(), { cards: diff, cardsJson: { before, after } })[0]!.body).toContain("- OGN-001 might: 1 -> 2");
  });

  it("a legality diff on a green build is one change; a red build reports only the build", () => {
    const entry = { format: "constructed", name: "X", codes: ["OGN-001"], status: "banned", since: "2026-11-23" };
    const legality = diffLegality({ entries: [] }, { entries: [entry] });
    expect(legality).toEqual([{ side: "+", entry }]);
    expect(run(allKnown(), { legality }).map((c) => c.kind)).toEqual(["legality"]);

    const stderr = "file:///x/scripts/build-cards.mjs:240\n    throw new Error(x)\n\nError: errata OGN-010: find-string not found\n    at applyErrata (file:///x)\n\nNode.js v22.12.0\n";
    const out = run(allKnown(), { legality, buildExit: 1, buildErr: stderr });
    expect(out.map((c) => c.kind)).toEqual(["build"]);
    expect(out[0]!.labels).toEqual(["refresh", "bug", "data", "ready", "P1"]);
    expect(out[0]!.key).toBe(refreshKey("build", "Error: errata OGN-010: find-string not found"));
  });

  // dispatch-queue reads ## Change to decide which ready issues run side by side (#884).
  it("every ready change carries a ## Change section: build, cards, legality and fast-path news", () => {
    const s = allKnown();
    delete s.news[RADIANCE_BANS];
    const before = cardsJson("1", [card("OGN-001", "a")]);
    const after = cardsJson("2", [card("OGN-001", "b")]);
    const legality = diffLegality({ entries: [] }, { entries: [{ format: "constructed", name: "X", codes: ["OGN-001"], status: "banned", since: "2026-11-23" }] });
    const green = run(s, { cards: diffCards(before, after), cardsJson: { before, after }, legality });
    const red = run(allKnown(), { buildExit: 1, buildErr: "Error: gallery-fixes: RAD-001 domains: the gallery now ships the printed value;\n" });
    const ready = [...green, ...red].filter((c) => c.labels.includes("ready"));
    expect(ready.map((c) => c.kind).sort()).toEqual(["build", "cards", "legality", "news"]);
    for (const c of ready) expect(c.body, c.kind).toMatch(/^## Change$/m);
  });

  it("the build change names the data inputs build-cards.mjs throws on under ## Change", () => {
    const [c] = run(allKnown(), { buildExit: 1, buildErr: "Error: boom\n" });
    const section = c!.body.split(/^## Change$/m)[1]!.split(/^## /m)[0]!;
    for (const path of ["data/errata.json", "data/legality.src.json", "data/signature.src.json", "data/gallery-fixes.json", "data/cards.json"]) {
      expect(section).toContain(`\`${path}\``);
    }
    expect(section).not.toContain("scripts/build-cards.mjs");
  });
});

describe("refreshKey", () => {
  it("the same change twice gives the same key, whatever the order", () => {
    const digest = { A: "1", B: "2", C: "3" };
    expect(refreshKey("cards", { added: ["B", "A"], removed: [], changed: ["C"], digest })).toBe(
      refreshKey("cards", { added: ["A", "B"], removed: [], changed: ["C"], digest }),
    );
    const e1 = { side: "+", entry: { name: "X" } };
    const e2 = { side: "-", entry: { name: "Y" } };
    expect(refreshKey("legality", [e1, e2])).toBe(refreshKey("legality", [e2, e1]));
    const s = allKnown();
    delete s.news[RADIANCE_BANS];
    expect(run(s)).toEqual(run(s));
    const base = cardsJson("1", [card("OGN-001", "a")]);
    const once = diffCards(base, cardsJson("2", [card("OGN-001", "b")]));
    expect(refreshKey("cards", once)).toBe(refreshKey("cards", diffCards(base, cardsJson("3", [card("OGN-001", "b")]))));
  });

  it("a second change to the same card, after the first is fixed on master, gets a new key", () => {
    const first = diffCards(cardsJson("1", [card("OGN-001", "a")]), cardsJson("2", [card("OGN-001", "b")]));
    const second = diffCards(cardsJson("2", [card("OGN-001", "b")]), cardsJson("3", [card("OGN-001", "c")]));
    expect(first.changed).toEqual(second.changed);
    expect(refreshKey("cards", first)).not.toBe(refreshKey("cards", second));
  });

  it("a build failure is keyed by its Error line, not by Node's version footer", () => {
    expect(buildErrorLine("x\nError: boom\n    at f\n\nNode.js v22.1.0\n")).toBe("Error: boom");
    expect(buildErrorLine("TypeError: Cannot read properties of undefined (reading 'id')\nNode.js v22.1.0")).toBe(
      "TypeError: Cannot read properties of undefined (reading 'id')",
    );
  });
});

describe("data/sources.json", () => {
  const sources: Sources = JSON.parse(readFileSync(new URL("../data/sources.json", import.meta.url), "utf8"));
  it("has the documented shape", () => {
    for (const group of [sources.rules, sources.news]) {
      for (const e of Object.values(group)) {
        expect(["ingested", "not-applicable", "unaccounted"]).toContain(e.status);
        expect(e.read).toMatch(/^\d{4}-\d{2}-\d{2}$/);
        expect(e.issue === null || Number.isInteger(e.issue)).toBe(true);
      }
    }
    expect(Object.keys(sources.rules)).toEqual([CORE, TOURNAMENT]);
  });
});
