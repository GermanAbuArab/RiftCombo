/**
 * A catalogue entry as HTML (#286): the section the combo drawer in `web/main.ts` draws for each entry
 * of a route, and the whole public page at /combos/<id> built around that same section.
 *
 * `comboSections` is the one definition of an entry's prose. The drawer calls it with h3 (its own
 * heading sits above), the page with h2 (under the page's h1). Everything else on the page — the
 * pieces with their card text, the payoff, the run plays — is page-only, because the drawer draws
 * those for a whole ROUTE and from the player's own list.
 *
 * The prose reaching here must already have gone through `stripInternalDeep`
 * (`scripts/web-combo-prose.mjs`): the bundle does it by plugin, the build by calling it, so the
 * pre-rendered pages carry no sentence the bundle would not.
 */
import { readableCardText } from "../cards.js";
import { CLASS_RANK, sourceHref } from "../combos.js";
import { esc } from "../html.js";
import { classLabel } from "../victory.js";
import type { Card, Combo, ComboClass, Feature, Format, LegalityEntry } from "../types.js";
import { adSlot } from "./ad.js";
import { clip, renderDocument } from "./layout.js";

/**
 * The audit register speaks its own language, and the player is not expected to know it (#72). The
 * notes stay verbatim — they are the record this catalogue stands on and their precision is worth more
 * than their prose — so the four terms are translated beside them instead of being edited out of
 * `data/combos/`.
 */
export const AUDIT_KEY = "REFUTE = a refutation pass, with its date and verdict · WOUNDED = the pass found a flaw and the entry was rewritten · BUDGETED = the pass checked the recycle-and-draw ledger · lens = the hunt that proposed it.";

/**
 * A source a reader can open elsewhere and a record of this project's own walk are two different
 * claims, and giving them the same accent link said they were one. The walk records are 63% of
 * the 862 sources, which is why they were the whole of the wall.
 */
const EXTERNAL = new Set(["article", "riot", "video", "tournament-report"]);

function sourcesOf(c: Combo, h: "h2" | "h3"): string {
  const ext = c.sources.filter((s) => s.url || EXTERNAL.has(s.kind));
  const own = c.sources.filter((s) => !ext.includes(s));
  const extLi = ext.map((s) => {
    const href = sourceHref(s);
    return `<li>${href ? `<a href="${esc(href)}" rel="noopener" target="_blank">${esc(s.title)}</a>` : esc(s.title)}${
      s.date ? ` <span class="csub">${esc(s.date)}</span>` : ""}</li>`;
  }).join("");
  // The title of a walk record ends in the repo path it names; the path is the link, not the label.
  const ownLi = own.map((s) => {
    const href = sourceHref(s);
    const label = s.title.replace(/\s*\((docs\/[^\s)]+\.md)\)\s*$/, "");
    return `<li>${esc(label)}${s.date ? ` <span class="csub">${esc(s.date)}</span>` : ""}${
      href ? ` <a class="record" href="${esc(href)}" rel="noopener" target="_blank">record</a>` : ""}</li>`;
  }).join("");
  return `<${h}>Sources</${h}>${
    ext.length ? `<p class="src-kind">Published elsewhere</p><ul class="sources">${extLi}</ul>` : ""}${
    own.length ? `<p class="src-kind">Walked here, in this project</p><ul class="sources own">${ownLi}</ul>` : ""}`;
}

/**
 * Stated whether or not a list is short of it: the check in `src/bodies.ts` only counts unit cards,
 * and the requirement it stands for is usually about WHERE a body is — so a reader holding ten units
 * still has to be told the line wants one at a battlefield besides the Apothecary.
 */
const bodiesOf = (c: Combo, h: string) => c.anyBodies
  ? `<${h}>Bodies no card supplies</${h}><p class="net">${esc(c.anyBodies.note)}</p>`
  : "";

/**
 * An entry's prose: prerequisites, steps, how it ends, sources, the audit notes, the rules version.
 * `afterSteps` is markup placed right after the steps list: the page's in-content ad slot (#292); the
 * drawer passes none.
 */
export function comboSections(c: Combo, h: "h2" | "h3" = "h3", afterSteps = ""): string {
  return `
    ${c.prerequisites.notable.length ? `<${h}>Prerequisites</${h}><ul>${c.prerequisites.notable.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>` : ""}
    ${bodiesOf(c, h)}
    <${h}>Steps</${h}><ol>${c.steps.map((s) => `<li>${esc(s)}</li>`).join("")}</ol>${afterSteps}
    ${c.netPerIteration ? `<${h}>Per iteration</${h}><p class="net">${esc(c.netPerIteration)}</p>` : ""}
    ${c.terminatesIn ? `<${h}>How it ends</${h}><p class="ends">${esc(c.terminatesIn)}</p>` : ""}
    ${sourcesOf(c, h)}
    ${c.notes ? `<details class="audit"><summary>How this entry was audited</summary>
      <p class="audit-key">${AUDIT_KEY}</p><p>${esc(c.notes)}</p></details>` : ""}
    ${c.status === "verified" ? `<p class="rules-version">${esc(rulesLine(c))}</p>` : ""}${rulesNoticeHtml(c)}`;
}

/** The Core Rules text the project is moving its entries to (#649). */
export const CURRENT_RULES_VERSION = "2026-10-09";

/**
 * The notice for an entry still pinned to the older rules text (#649, 648 panel option B). Driven by
 * `rulesVersion` alone: it says which text the entry was checked against and nothing about whether the
 * entry is right, and it lifts when a re-read repoints the entry to the current text. Only a verified
 * entry gets it: a candidate was never verified against any text, so it claims nothing (#682).
 */
export function rulesNotice(c: Pick<Combo, "rulesVersion" | "status">): string | null {
  if (c.status !== "verified") return null;
  if (c.rulesVersion >= CURRENT_RULES_VERSION) return null; // ISO dates, validated in src/combos.ts
  return `Verified against the ${c.rulesVersion} rules; re-check against the ${CURRENT_RULES_VERSION} text in progress.`;
}

const rulesNoticeHtml = (c: Pick<Combo, "rulesVersion" | "status">): string => {
  const n = rulesNotice(c);
  return n ? `<p class="rules-notice">${esc(n)}</p>` : "";
};

/** The formats a ban row names, in the order a notice lists them. */
export const FORMAT_LABEL: Record<Format, string> = { constructed: "Constructed", "2v2": "2v2" };
const FORMATS = Object.keys(FORMAT_LABEL) as Format[];

/** The ban list as of one day: `CardIndex.legality` and `CardIndex.upcoming`, and the card for its name. */
export interface BanLookup {
  card: (code: string) => Card | undefined;
  legality: (base: string, format: Format) => LegalityEntry | undefined;
  upcoming: (base: string, format: Format) => LegalityEntry[];
}

/**
 * What the ban list says about the cards a line uses (#1142), one sentence per status, date and set of
 * formats, read from `data/legality.json` on the lookup's day rather than from the entry's prose, which
 * is true only as of its walk. A row announced but not in force yet reads "from <date>" (#670), and
 * restricted is a cap, not a ban, so it never reads "Banned". Cards share a sentence only when they
 * share its formats too: one banned in Constructed alone never rides a "Constructed and 2v2" line.
 */
export function banNotice(uses: readonly { card: string }[], look: BanLookup): string[] {
  const facts = new Map<string, { ahead: boolean; e: LegalityEntry; base: string; formats: Format[] }>();
  for (const base of new Set(uses.map((u) => u.card))) {
    for (const f of FORMATS) {
      const now = look.legality(base, f);
      const rows = [...(now ? [{ ahead: false, e: now }] : []), ...look.upcoming(base, f).map((e) => ({ ahead: true, e }))];
      for (const { ahead, e } of rows) {
        const k = `${ahead}|${e.status}|${e.since}|${base}`;
        const fact = facts.get(k) ?? { ahead, e, base, formats: [] };
        if (!fact.formats.includes(f)) fact.formats.push(f);
        facts.set(k, fact);
      }
    }
  }
  const lines = new Map<string, { ahead: boolean; e: LegalityEntry; formats: Format[]; names: string[] }>();
  for (const { ahead, e, base, formats } of facts.values()) {
    const k = `${ahead}|${e.status}|${e.since}|${formats.join()}`;
    const line = lines.get(k) ?? { ahead, e, formats, names: [] };
    line.names.push(look.card(base)?.name ?? base);
    lines.set(k, line);
  }
  return [...lines.values()]
    .sort((a, b) => Number(a.ahead) - Number(b.ahead) || a.e.status.localeCompare(b.e.status) || a.e.since.localeCompare(b.e.since))
    .map(({ ahead, e, formats, names }) => {
      const status = e.status === "banned" ? "Banned" : "Restricted";
      const where = formats.map((f) => FORMAT_LABEL[f]).join(" and ");
      return `${ahead ? `${status} from ${e.since} in ${where}` : `${status} in ${where} since ${e.since}`}: ${names.join(", ")}.`;
    });
}

/** The ban notice as markup, or nothing: the page puts it under its meta line, the drawer under its own. */
export const banNoticeHtml = (uses: readonly { card: string }[], look: BanLookup): string => {
  const lines = banNotice(uses, look);
  return lines.length ? `<div class="ban-notice">${lines.map((l) => `<p>${esc(l)}</p>`).join("")}</div>` : "";
};

/**
 * Which rules the entry was walked against and, when they differ (#645), which edition its rule numbers
 * follow. A renumbering by text identity, or a re-read of a reworded paragraph (#652), is not a walk, so the
 * walk date never moves with it.
 */
export function rulesLine(c: Pick<Combo, "rulesVersion" | "walkedVersion">): string {
  const walked = `Walked against Core Rules ${c.walkedVersion}`;
  return c.rulesVersion === c.walkedVersion
    ? walked
    : `${walked}; rule numbers follow ${c.rulesVersion}, where every cited paragraph reads the same or was re-read to mean the same.`;
}

/**
 * The thin-content line (#272 §2). An entry whose authored text — steps, notes and prerequisites — is
 * under this many words gets `noindex` and stays out of the sitemap, so a future short entry cannot
 * ship as a thin page. Measured 2026-10-07: the shortest entry ran 287 words, so today it binds on none.
 */
export const THIN_WORDS = 200;

const words = (s: string) => s.split(/\s+/).filter(Boolean).length;

/** The words a person wrote for this entry, as the reader gets them (after the internal-prose strip). */
export const authoredWords = (c: Combo): number =>
  words([...c.steps, c.notes ?? "", ...c.prerequisites.easy, ...c.prerequisites.notable].join(" "));

/** What a combo page needs besides the entry: card text, the ban list, feature names, the plays about it. */
export interface ComboContext extends BanLookup {
  feature: (id: string) => Feature | undefined;
  /** The run plays whose subject is this entry, as /plays/<slug> links. */
  playsAbout: (id: string) => { slug: string; title: string }[];
}

const cardName = (ctx: ComboContext, code: string) => ctx.card(code)?.name ?? code;

/** "Card A + Card B + Card C", the shape the drawer's title and the index both use. */
const pieceNames = (c: Combo, ctx: ComboContext) => c.uses.map((u) => cardName(ctx, u.card)).join(" + ");

function piece(u: Combo["uses"][number], ctx: ComboContext): string {
  const card = ctx.card(u.card);
  if (!card) return `<li class="piece"><span class="piece-name">${esc(u.card)}</span></li>`;
  const sub = [card.code, u.role, card.domains.join("/")].filter(Boolean).join(" · ");
  const text = [card.text, card.effect].filter((t): t is string => !!t).map((t) => `<p class="piece-text">${esc(readableCardText(t))}</p>`).join("");
  return `<li class="piece"><span class="piece-name">${esc(card.name)}</span> <span class="piece-qty">×${u.quantity}</span>
      <span class="csub">${esc(sub)}</span>${text}</li>`;
}

/**
 * The body of /combos/<id>, h1 included. With a publisher id (#292) it carries the two ad slots: one
 * after the steps list, one at the end of the article, above the footer.
 */
export function comboBody(c: Combo, ctx: ComboContext, adsenseId = ""): string {
  const copies = c.uses.reduce((n, u) => n + u.quantity, 0);
  const domains = [...new Set(c.uses.flatMap((u) => ctx.card(u.card)?.domains ?? []))];
  const payoff = c.produces.map((f) => ctx.feature(f)).filter((f): f is Feature => !!f && f.status === "STANDALONE");
  const plays = ctx.playsAbout(c.id);
  return `<p class="eyebrow">Combo · ${esc(classLabel(c.class))}</p>
<h1>${esc(c.name)}</h1>
<p class="meta">${copies} card${copies === 1 ? "" : "s"} · ${esc(domains.join(" + ") || "any legend")} · ${esc(c.status)}</p>
${banNoticeHtml(c.uses, ctx)}<h2>Pieces</h2>
<ul class="pieces">${c.uses.map((u) => piece(u, ctx)).join("")}</ul>
${payoff.length ? `<h2>Payoff</h2><div class="pills">${payoff.map((f) => `<span class="pill">${esc(f.name)}</span>`).join("")}</div>` : ""}
${c.prerequisites.easy.length ? `<h2>Deck</h2><ul>${c.prerequisites.easy.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>` : ""}
${plays.length ? `<h2>Run play${plays.length === 1 ? "" : "s"}</h2><ul class="play-refs">${plays
    .map((p) => `<li><a href="/plays/${esc(p.slug)}">${esc(p.title)}</a></li>`).join("")}</ul>` : ""}
${comboSections(c, "h2", adSlot("in-content", adsenseId))}
<p class="page-cta"><a href="/">Match a deck list against the whole catalogue</a></p>${adSlot("end", adsenseId)}`;
}

/** The status clause is what tells a reader whether the line was walked, so a long piece list is
 *  clipped and the clause never is (#723: Trevor's four names pushed "not yet walked" past 160). */
function comboDescription(c: Combo, ctx: ComboContext): string {
  const status = c.status === "verified" ? "walked by hand" : "proposed by an automated sweep, not yet walked by hand,";
  const tail = `${c.steps.length} steps ${status} against Core Rules ${c.rulesVersion}, with sources.`;
  const head = clip(`${classLabel(c.class)} Riftbound combo: ${pieceNames(c, ctx)}`, 160 - tail.length - 2).replace(/ \+…$/, "…");
  return `${head}${head.endsWith("…") ? " " : ". "}${tail}`;
}

/** A thin page (#272 §2) is `noindex` and carries no ad slot, whatever the publisher id. */
export function comboPage(c: Combo, ctx: ComboContext, adsenseId = ""): string {
  const thin = authoredWords(c) < THIN_WORDS;
  return renderDocument(
    {
      path: `/combos/${c.id}`,
      title: c.name,
      description: comboDescription(c, ctx),
      section: "combos",
      noindex: thin,
      ogType: "article",
      mainClass: "combo-page",
    },
    comboBody(c, ctx, thin ? "" : adsenseId),
  );
}

/** Class order of the index: the lines that end the game first, ENGINE last, as the app sorts them. */
const CLASSES = (Object.keys(CLASS_RANK) as ComboClass[]).sort((a, b) => CLASS_RANK[b] - CLASS_RANK[a]);

export function combosIndexPage(combos: Combo[], ctx: ComboContext): string {
  const groups = CLASSES.map((cls) => ({ cls, entries: combos.filter((c) => c.class === cls).sort((a, b) => a.name.localeCompare(b.name)) }))
    .filter((g) => g.entries.length);
  const verified = combos.filter((c) => c.status === "verified").length;
  const walked = verified === combos.length ? `${combos.length} Riftbound combos walked by hand` : `${combos.length} Riftbound combos, ${verified} walked by hand`;
  const body = `<h1>Combos</h1>
<p>${combos.length} catalogued Riftbound lines${verified === combos.length ? ", every one walked by hand" : ` (${verified} walked by hand)`} against the card text and the Core Rules, with the paragraphs and sources behind each step. They are grouped by class, the ones that end the game first.</p>
${groups.map((g) => `<h2>${esc(classLabel(g.cls))} <span class="count">${g.entries.length}</span></h2>
<ul class="combo-index">${g.entries.map((c) => `<li><a href="/combos/${esc(c.id)}">${esc(c.name)}</a> <span class="csub">${esc(pieceNames(c, ctx))}</span></li>`).join("")}</ul>`).join("\n")}`;
  return renderDocument(
    {
      path: "/combos",
      title: "Combos",
      description: clip(`${walked} against the Core Rules: infinite loops, one-turn bursts, chains and engines, each with its pieces, steps and sources.`),
      section: "combos",
    },
    body,
  );
}
