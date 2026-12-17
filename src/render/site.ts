/**
 * Every public page the build writes (#286), as data: where it is served, the file that serves it,
 * its HTML, whether it is kept out of search, and the repo paths whose last commit dates it.
 *
 * `scripts/build-web.mjs` calls this once, writes each page, and builds the sitemap from the result,
 * so the sitemap can only list a page that was written. Under `cleanUrls` Vercel serves
 * `combos/<id>.html` at /combos/<id>, `combos.html` at /combos and `index.html` at / (#288).
 */
import { CardIndex } from "../cards.js";
import type { Card, Combo, Feature, LegalityEntry } from "../types.js";
import { authoredWords, comboPage, combosIndexPage, THIN_WORDS, type ComboContext } from "./combo.js";
import { isAdPath, withAdLoader } from "./ad-loader.js";
import { withAdsenseAccount, withPrivacyChoices } from "./layout.js";
import { aboutPage, cardDataNote, guidePage, landingPage, sourcesPage } from "./pages.js";
import { comboIdsIn, playPage, playsIndexPage, playWords, type Play } from "./play.js";

export interface SiteInput {
  /** Already through `stripInternalDeep`, as the bundle's copy is. */
  combos: Combo[];
  cards: Card[];
  legality: LegalityEntry[];
  features: Feature[];
  /** Each with the repo path of its markdown, which dates its page. */
  plays: (Play & { file: string })[];
  resultsUpdatedAt: string;
  /**
   * The bare AdSense publisher id, or "" (#291): set, every page's head carries its `google-adsense-account` tag, which
   * is the site verification (#897). The ads wait on `adsLive`.
   */
  adsensePublisherId?: string;
  /**
   * Whether ads run (`ADS_LIVE` in scripts/web-seo.mjs, #897), which counts only with an id: the ad surface's pages
   * carry their reserved slots (#292) and the loader (#290), and every footer the "Privacy choices" link (#293). False,
   * the default, renders those as a build with no id does, and the ad pages carry no script: the loader would find the
   * tag and insert `adsbygoogle.js`, which the enforced CSP refuses until #761.
   */
  adsLive?: boolean;
}

export interface BuiltPage {
  path: string;
  /** Relative to the output directory. */
  file: string;
  html: string;
  noindex: boolean;
  /** Repo paths whose newest commit is the page's lastmod. */
  sources: string[];
}

/** "/combos/x" → "combos/x.html", "/" → "index.html". */
export const fileOf = (path: string): string => (path === "/" ? "index.html" : `${path.replace(/^\//, "")}.html`);

const page = (path: string, html: string, sources: string[], noindex = false): BuiltPage =>
  ({ path, file: fileOf(path), html, noindex, sources });

/** The words of a page that carry it, for the thin-content line. */
const isThin = (words: number) => words < THIN_WORDS;

export function renderSite(input: SiteInput): BuiltPage[] {
  const cards = new CardIndex(input.cards, input.legality);
  const features = new Map(input.features.map((f) => [f.id, f]));
  const ids = new Set(input.combos.map((c) => c.id));
  // A play is about the first entry it names (`subjectOf` in web/plays.ts, where the rule is argued).
  const about = new Map<string, { slug: string; title: string }[]>();
  for (const p of input.plays) {
    const subject = comboIdsIn(p, ids)[0];
    if (subject) about.set(subject, [...(about.get(subject) ?? []), { slug: p.slug, title: p.title }]);
  }
  const ctx: ComboContext = {
    card: (base) => cards.get(base),
    // The build day's list (`CardIndex`'s default `asOf`). A row announced for a later day reads
    // "Banned from <date>", which stays true after that day has passed and before the next build.
    legality: (base, format) => cards.legality(base, format),
    upcoming: (base, format) => cards.upcoming(base, format),
    feature: (id) => features.get(id),
    playsAbout: (id) => about.get(id) ?? [],
  };
  const slugs = new Set(input.plays.map((p) => p.slug));
  const candidates = input.combos.some((c) => c.status !== "verified");
  const CATALOGUE = ["data/combos", "data/cards.json"];
  const publisher = input.adsensePublisherId ?? "";
  const live = (input.adsLive ?? false) && publisher !== "";
  const ads = live ? publisher : "";
  return [
    page("/", landingPage(), ["src/render/pages.ts"]),
    page("/combos", combosIndexPage(input.combos, ctx), ["data/combos"]),
    ...input.combos.map((c) => page(`/combos/${c.id}`, comboPage(c, ctx, ads), CATALOGUE, isThin(authoredWords(c)))),
    page("/plays", playsIndexPage(input.plays), ["docs/plays"]),
    ...input.plays.map((p) => {
      const thin = isThin(playWords(p));
      return page(`/plays/${p.slug}`, playPage(p, slugs, thin, ads), [p.file], thin);
    }),
    page("/guide", guidePage(candidates, ads), ["src/render/pages.ts"]),
    page("/sources", sourcesPage(candidates, cardDataNote(input.resultsUpdatedAt, input.cards.length, input.combos)), ["src/render/pages.ts", "data/cards.json"]),
    page("/about", aboutPage(), ["src/render/pages.ts"]),
  ].map((p) => {
    const ad = isAdPath(p.path);
    const html = withPrivacyChoices(withAdsenseAccount(p.html, publisher), ads, { script: !ad });
    return { ...p, html: ad && live ? withAdLoader(html) : html };
  });
}
