import { afterEach, describe, expect, it, vi } from "vitest";
// scripts/build-cards.mjs is plain JS with no declaration file; see test/errata.test.ts.
// @ts-expect-error — untyped .mjs import
import { fetchAll, PAGE } from "../scripts/build-cards.mjs";

// #881: Riot's gallery pages by offset over an order that is not stable between requests. Read
// 2026-12-10 with limit=200, three of five full reads carried one printing on two pages and lost
// another (OGN-171 twice and UNL-224 missing; SFD-054 twice and SFD-119a missing), and the build
// stopped on "duplicate ids in gallery payload". One request with limit=2000 or 5000 returned all
// 1408 printings, the same set on every read, so the gallery is read in one page while it fits.

const item = (n: number) => ({ id: `id-${n}` });

/** A gallery of `total` items that echoes `limit` and pages by offset, as the live API does. */
function gallery(total: number, served?: number) {
  const urls: string[] = [];
  const fetch = vi.fn(async (url: string) => {
    urls.push(url);
    const q = new URL(url).searchParams;
    const from = Number(q.get("from"));
    const limit = served ?? Number(q.get("limit"));
    const data = Array.from({ length: Math.max(0, Math.min(limit, total - from)) }, (_, i) => item(from + i));
    return { ok: true, json: async () => ({ data, metadata: { totalItems: total, limit, resultsUpdatedAt: "t" } }) };
  });
  vi.stubGlobal("fetch", fetch);
  return urls;
}

describe("reading the gallery (#881)", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("reads today's gallery in ONE request, so no item can straddle a page boundary", async () => {
    const urls = gallery(1416);
    const { items } = await fetchAll();
    expect(urls).toHaveLength(1);
    expect(items).toHaveLength(1416);
    expect(PAGE).toBeGreaterThanOrEqual(2000);
  });

  it("still pages, by the limit the API echoes, once the gallery outgrows one page", async () => {
    const urls = gallery(PAGE + 3);
    const { items } = await fetchAll();
    expect(urls).toHaveLength(2);
    expect(new URL(urls[1]!).searchParams.get("from")).toBe(String(PAGE));
    expect(new Set(items.map((i: { id: string }) => i.id)).size).toBe(PAGE + 3);
  });

  it("steps by the page size it was served, not by PAGE: a --from directory saved at 200 a page reads whole", async () => {
    const urls = gallery(450, 200);
    const { items } = await fetchAll();
    expect(urls.map((u) => new URL(u).searchParams.get("from"))).toEqual(["0", "200", "400"]);
    expect(new Set(items.map((i: { id: string }) => i.id)).size).toBe(450);
  });

  it("refuses a page that echoes no usable limit rather than read one page and stop", async () => {
    vi.stubGlobal("fetch", async () => ({ ok: true, json: async () => ({ data: [item(0)], metadata: { totalItems: 9 } }) }));
    await expect(fetchAll()).rejects.toThrow(/echoes limit undefined/);
  });
});
