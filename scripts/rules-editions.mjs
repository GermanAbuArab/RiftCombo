// The rules editions this repo ships, and the one paragraph parser every reader of them shares (#645).
//
// A combo entry names the edition its rule numbers belong to in `rulesVersion`; synergies.json names
// one for the whole file. Since #645 two editions are live: 2026-07-16 (every entry that cites a
// paragraph Riot reworded or deleted in 10-09, kept pinned to the text it was walked against) and
// 2026-10-09 (entries whose every cited paragraph kept its text, remapped by text identity, or was
// reworded and re-read to mean the same, or deleted and re-read at the 10-09 paragraph that now says
// what it said, `REREAD` below).
//
// A paragraph is a line whose first token is a paragraph number, plus every following line up to the
// next one. The anchor is `^\s*` after stripping `\f`, for the reason test/rule-refs.test.ts gives
// (89 headings sit right after a form feed), and U+200B is stripped because the 07-16 Core Rules
// carry eleven of them.
import crypto from "node:crypto";
import fs from "node:fs";

export const EDITIONS = {
  "2026-07-16": {
    core: "data/Riftbound-Core-Rules-2026-07-16.txt",
    tournament: "data/Riftbound-Tournament-Rules-2026-07-16.txt",
  },
  "2026-10-09": {
    core: "data/Riftbound-Core-Rules-2026-10-09.txt",
    tournament: "data/Riftbound-Tournament-Rules-2026-10-09.txt",
  },
};
export const BOOKS = ["core", "tournament"];

export const ID = String.raw`\d{3}(?:\.(?:\d+[a-z]?|[a-z]))*`;
const HEAD = new RegExp(String.raw`^\s*(${ID})\.?(?=\s|$)`);
/** The tokenizer of test/rule-refs.test.ts: a dotted paragraph number. */
export const REF = /\b\d{3}\.(?:\d+[a-z]?|[a-z])(?:\.(?:\d+[a-z]?|[a-z]))*\b/g;

/** Paragraphs of one extraction, in file order: { id, text, norm, toks }. */
export function parseText(raw) {
  const paras = [];
  let cur = null;
  for (const line of raw.split("\n")) {
    const l = line.replace(/[\f​]/g, "");
    const m = HEAD.exec(l);
    if (m) paras.push((cur = { id: m[1], text: l.trim() }));
    // A compound Riot hyphenates across a line ("Top-" / "Most Card") is one word: six lines in the
    // 10-09 Core Rules, none in 07-16. Joined with a space, 718.3 read "Top- Most" and a verbatim quote
    // of it failed.
    else if (cur) cur.text += (/[A-Za-z]-$/.test(cur.text) && /^\s*[A-Za-z]/.test(l) ? "" : " ") + l.trim();
  }
  for (const q of paras) {
    q.norm = q.text.replace(/\s+/g, " ").trim().replace(new RegExp(String.raw`^${ID}\.?\s*`), "");
    q.toks = new Set(q.norm.toLowerCase().match(/[a-z0-9']+/g) || []);
  }
  return paras;
}

/**
 * A paragraph's text with every rule number replaced, and quote characters, dashes and whitespace
 * folded: equal across a moved cross-reference and nothing else. Case and brackets are NOT folded:
 * an earlier version dropped all punctuation and case and called 11 Core paragraphs cross-reference
 * moves that Riot had in fact reworded ("predict." became "[Predict].", "played" became "Played").
 */
export const skeleton = (s) =>
  s
    .replace(new RegExp(String.raw`\b${ID}\b`, "g"), "#")
    .replace(/[“”"‘’']/g, '"')
    .replace(/[‐-―−]/g, "-")
    .replace(/\s+/g, " ")
    .trim();

/** What the #645 ledger (data/rules-remap-2026-10-09.json) stores per cited paragraph: 16 hex of sha256 of its skeleton. */
export const hash = (s) => crypto.createHash("sha256").update(skeleton(s)).digest("hex").slice(0, 16);

/**
 * Paragraphs Riot reworded in 2026-10-09 that a re-read found to mean what they meant in 2026-07-16,
 * and paragraphs it deleted whose rule a re-read found at another 10-09 number, one cluster follow-up
 * of #645 at a time. Per book and 07-16 number: the 10-09 number (`to`: the reworded paragraph, or the
 * one that now says what the deleted one said), the hash of each text the verdict was read on (`from`,
 * `as`; a changed extraction voids the verdict), and the issue that quotes both texts and gives the
 * reasoning (`by`). scripts/remap-rules.mjs moves a citation of one as it moves a renumbered paragraph
 * and rewrites the 07-16 words where a moved entry prints them; `was`, a regex, is the 07-16 form a
 * paraphrase can keep, which pins an entry that prints it next to the number; `part` pairs a 07-16
 * sentence a quote prints without the rest of the paragraph with the 10-09 words for it (#714). Two
 * rows may share a `to` (429.2 and 429.3.a both read into 430.2): `from` tells them apart, and an entry
 * that cites both stays pinned. A paragraph Riot split in two has `into` in place of `to` and `as`: per 10-09 half, its hash
 * and the entries whose citation that half holds (`ids`); an entry neither lists stays pinned (#656).
 * test/rule-refs.test.ts accepts the 10-09 text at `to` for the 07-16 hash the ledger keeps.
 */
// The 34 entries that cite 07-16 323.7, by the sentence they cite: its recall of stray gear, runes and
// permanents, or its trashing of hidden cards at a battlefield another player controls (#656).
const RECALL = ["charm-evacuate-conquer", "dauntless-vanguard-repair-specialist-gear-assault", "draven-svellsongur-bloodless-combat-burst", "dunebreaker-trinity-force-hold", "legion-quartermaster-cloth-armor-bounce-value", "pack-of-wonders-treasure-trove", "pakaa-cub-determined-sentry-hidden-anchor", "rell-magnetic-recurve-bow-per-attack"];
const HIDDEN = ["ahri-foxfire-might-threshold", "black-market-broker-bandle-tree-gold", "black-market-broker-spiderling-hidden-gold", "chemtech-cask-broker-double-gold", "frigid-jewel-mushroom-pouch-second-card", "guards-industrialist-ready-soldiers", "gutter-palace-keeper-time-warp", "hwei-move-draw-ready-runes", "jhin-emperors-divide-hidden", "katarina-reckless-hidden-burn", "kharox-tornado-warrior-pack", "leblanc-temporary-plaza", "leona-zealot-stun-lethal-spread", "lillia-smoke-mirrors-sprite-relay", "petal-pixie-keeper-of-masks-might-wall", "radiant-dawn-stun-buff-free-glory", "renata-time-warp-ekko-refresh", "solari-chief-facebreaker-shrine-kill", "sona-viktor-opponent-turn", "spiderling-swarm-grand-plaza", "swift-scout-guerilla-hide-cycle", "teemo-strategist-rabadons-deathcrown-bonus-kill", "teemo-strategist-swift-scout-hidden-flood", "teemo-strategist-undertitan-mind-order-reveal", "tideturner-mega-mech-swap", "tornado-warrior-matriarch-recursion"];
export const REREAD = {
  core: {
    // [Reaction] moved to the front of the ability, in the form 813.1.d gives both editions (#652).
    "164.2.a": { to: "164.2.a", from: "235d4a668bfa2e1a", as: "4bf343f510935ab9", by: "#652", was: String.raw`\[Reaction\]\s*[‐-―−-]` },
    "164.2.b": { to: "164.2.b", from: "01d1e19c9c5002c4", as: "6a98a4ecf757a69c", by: "#652", was: String.raw`\[Reaction\]\s*[‐-―−-]` },
    // 430.2 keeps this sentence as its last clause; what it adds, "finalize immediately when they are
    // played, even when handling tasks or during the resolution of spells and abilities", is what deleted
    // 429.2.a and 429.3.a said, not a new effect (#653).
    "429.2": { to: "430.2", from: "65bd79ec84bdc03b", as: "608d155a83574bb9", by: "#653", was: String.raw`resources resolve` },
    // Deleted. 430.2.a keeps its first sentence word for word, and its second, which pauses any ongoing
    // Task or FEPR step (Finalize among them) while an Add ability is finalized and resolving, is "will
    // resolve before any other outstanding items on the chain are finalized". `was` keeps on 07-16 an
    // entry that prints that clause next to the number (#653).
    "429.2.a": { to: "430.2.a", from: "9feee30e35744870", as: "249531eace34e7a0", by: "#653", was: String.raw`before any other outstanding` },
    // Deleted. 430.2 says it of every triggered and activated Add ability, an Add Reaction activated as
    // 430.3 (07-16 429.3) allows among them, "even ... during the resolution of spells and abilities" (#653).
    "429.3.a": { to: "430.2", from: "434246588b574852", as: "608d155a83574bb9", by: "#653", was: String.raw`immediately finali[sz]es and resolves` },
    // 479.1.b keeps the worked example word for word; "by default, those are the printed traits" and
    // "its copyable traits are updated" are 479.1.b.1's "printed—or if a copy effect is applied,
    // copied—traits". WHICH traits are copyable is deleted 477.1.b.1.a, which changed (#654).
    "477.1.b.1.b": { to: "479.1.b", from: "8b271bae920b0b09", as: "a5c785d16ceb6342", by: "#654", was: String.raw`printed traits|are updated` },
    // The Ability-Altering layer, third since 10-09 gave Copy effects a layer of their own before
    // Trait-Altering; it still comes after Trait-Altering and before Arithmetic. The diff pairs it with
    // 479.2 "2. Trait-Altering Effects" on the shared ordinal; 477.2.b and 477.2.c are 479.3.b and
    // 479.3.c word for word. `was` keeps on 07-16 an entry that calls it the second layer (#654).
    "477.2": { to: "479.3", from: "f53ee650d27bda68", as: "a99bb3f08efe1b23", by: "#654", was: String.raw`[Ll]ayer 2\b|second layer` },
    // Deleted. The Arithmetic layer is 479.4, still the last: 477.3.a to 477.3.e.2.a are 479.4.a to
    // 479.4.e.2.a word for word (#654).
    "477.3": { to: "479.4", from: "b11e21babd6976bb", as: "23f4dadadb38c8e1", by: "#654", was: String.raw`[Ll]ayer 3\b|third layer` },
    // Start of combat effects still happen at task 1. Start of showdown effects happen there only when
    // the Combat opened with a Combat Showdown, so a showdown already ongoing does not start again.
    // `was` keeps on 07-16 an entry that prints "combat or showdown" next to the number (#655).
    "464.2.b": { to: "466.2.b", from: "c59037f9bea97d1d", as: "048c04ca0397ed51", by: "#655", was: String.raw`combat or showdown` },
    // Deleted. The Attacker gains Focus at 466.2.c.1.a (07-16 464.2.c.1.a, same text), as the
    // showdown the combat opens begins, and keeps no task of its own. No one acts in between: 335.1
    // gives the Focus player priority only once no Task is Outstanding. A showdown already ongoing
    // keeps its Focus (466.2.c.1.b). `was` keeps on 07-16 an entry that prints the old task (#655), in
    // any verb: "the Attacker takes Focus at 464.2.d", "464.2.d giving the Attacker Focus" (#659).
    "464.2.d": { to: "466.2.c.1.a", from: "fd19557c12a93933", as: "7acbba31d76b8627", by: "#655", was: String.raw`Attacker(?: \w+)? Focus|[Tt]ask 3\b` },
    // Task 4 is task 3 now that the Focus task is gone; 464.2.e.1 is 466.2.d.1 word for word (#655).
    "464.2.e": { to: "466.2.d", from: "45b0e1f6115b8f83", as: "7d97365bcf4781a6", by: "#655", was: String.raw`[Tt]ask 4\b|4\. Add items` },
    // Deleted. Cleanup step 3a took the Deathknell of a unit with lethal damage before 3b killed it;
    // 383.2.c.3 processes a trigger on leaving the board just before the zone change, Deathknell its
    // first example, and 383.2.c.3.b notes what the trigger needs about its source then. `was` keeps
    // on 07-16 an entry that prints the old step next to the number (#656).
    "323.4": { to: "383.2.c.3", from: "3fd1ef95af7398b3", as: "fc4d3b72066b9674", by: "#656", was: String.raw`making note|that have Deathknell|[Ss]tep 3a\b` },
    // Step 3b is 3a now that the trigger step is gone, and the 07-16 run-together words are spaced.
    // `was` keeps on 07-16 an entry that quotes them or names step 3b (#656).
    "323.5": { to: "323.4", from: "cdf4e511df7700db", as: "9397bffe9f11fe82", by: "#656", was: String.raw`LethalDamage|themare|[Ss]tep 3b\b` },
    // Split. 323.6 keeps the recall, "unless an effect would indicate otherwise" being the new Deploy
    // keyword's exception (830.1.b; 002 already put card text over the rules), "Unattached" now said
    // of permanents in another base too; 323.6.a keeps the hidden-card sentence word for word. `was`
    // keeps on 07-16 an entry that quotes the 07-16 recall list (#656).
    "323.7": {
      from: "8799bb4ab45a34a4",
      by: "#656",
      was: String.raw`non-Unit Gear and non-Unit Runes|all Permanents and Runes in Bases`,
      into: {
        "323.6": { as: "925d69b9a0aa7ca4", ids: RECALL },
        "323.6.a": { as: "a960195e64f8937f", ids: HIDDEN },
      },
    },
    // "and that has no ongoing Combat" stages nothing at a battlefield in combat. Unchanged 316.8.b
    // stages a showdown in the cleanup after Contested is applied, and a battlefield in combat is not
    // Contested anew (190.3.a.1, 190.3.b.1) until its combat clears the status (468.5.a), so the clause
    // settles the state reading of 07-16 323.8, a showdown staged at every cleanup of a combat, which
    // would keep 468.5 from ever establishing control. `was` keeps on 07-16 an entry that quotes the
    // 07-16 sentence whole (#656).
    "323.8": { to: "323.7", from: "50b626f83ce25c72", as: "b5b84b03192f548d", by: "#656", was: String.raw`no state condition|Contested was applied to\.` },
    // The same clause, for combat. Deleted 323.9.a, a combat staged while two opposing players have
    // units there, is still 463 and 323.9 (07-16 461 and 323.10, same text) (#656).
    "323.9": { to: "323.8", from: "be0d0289b407bb01", as: "0a13fedb0f3bf61b", by: "#656", was: String.raw`controlled by opposing players\.|remains [Ss]taged` },
    // The rule is word for word. The example's "at least 3 damage to one" is "3 damage to one", which
    // 465.2.c.4 (467.2.c.4, same text) already required while other units remain. `was` keeps on 07-16
    // an entry that prints the 07-16 example outside a whole quote of the paragraph (#657).
    "465.2.c.3": { to: "467.2.c.3", from: "a9ad2f10381c7c91", as: "d6bf419332c7334a", by: "#657", was: String.raw`at least 3 damage to one` },
    // "passive abilities and replacement effects": a Passive Ability can already be a Replacement
    // Effect (368.1, both editions), and the three examples, Lotus Trap's among them, are word for
    // word. `was` keeps on 07-16 an entry that prints the 07-16 clause (#657).
    "465.2.c.5": { to: "467.2.c.5", from: "4b84b259c40ecac2", as: "65cdf475f9a962c4", by: "#657", was: String.raw`this way, replacement effects` },
    // Players and Zones were Targets already (355.9.a and 355.10 name them in both editions), so "they
    // are" is the plural. The Picks sentence reads with Show Off (832.1.c, new in 10-09), the one card
    // text that picks; every citer's choice is a Choose. `was` keeps on 07-16 an entry that prints the
    // 07-16 sentence (#658).
    "355.7": { to: "355.7", from: "87724f7b3c950442", as: "6bf9160b4ad41dca", by: "#658", was: String.raw`Game Objects to affect|it is Targeted` },
    // The rule, its other four examples, 355.10.d.1 and 355.10.d.2 are word for word; the two legend
    // examples moved to new 355.10.g with the same answers. `was` keeps on 07-16 an entry that prints
    // a legend example next to the number (#658).
    "355.10.d": { to: "355.10.d", from: "5c14c5e4197debd4", as: "f6bdc5169864e94c", by: "#658", was: String.raw`one legend|two friendly legends|[Rr]eady (?:your|a friendly) legend` },
    // "can choose a subset" is "must choose a legal subset", which its own example said in 07-16;
    // new 355.11.b.1 makes the subset a largest one, and no citer chooses fewer targets than fit.
    // `was` keeps on 07-16 an entry that prints "can choose a subset" (#658).
    "355.11.b": { to: "355.11.b", from: "9abb927c53682792", as: "f1cd6b9ea920716b", by: "#658", was: String.raw`can choose a subset` },
    // "Focus passes to the next Player" is "the next Player gains Focus": 346 says both of one event in
    // both editions ("Focus passes, and the next Player gains both Focus and Priority"), and 313.2 gives
    // that player Priority. `was` keeps on 07-16 an entry that quotes the 07-16 clause outside a whole
    // quote of the paragraph (#659).
    "347.1.b": { to: "347.1.b", from: "31df5aa47a4e53e6", as: "6ce9a7900f9fbf5e", by: "#659", was: String.raw`Focus passes to the next Player in Turn Order` },
    "347.2.b": { to: "347.2.b", from: "7ae8bca612dbc0cb", as: "cade40df40259598", by: "#659", was: String.raw`Focus passes to the next Player in Turn Order` },
    // "a card" is what 347.1 ("Play a Card or Activated Ability") and 347.2.a, word for word in both
    // editions, already said: a player who plays any card has not passed. Every citer's Showdown plays
    // nothing or a spell. `was` keeps on 07-16 an entry that prints the 07-16 clause (#659).
    "348": { to: "348", from: "79da6d92bbae68e0", as: "9b86c1d2c8a60862", by: "#659", was: String.raw`without playing a spell` },
    // "the battlefield" is "a Battlefield": its "there" still names the one the Unit Moves to or becomes
    // present at. 190.3.a.1's "that battlefield" is "that Battlefield": the rules give capitals no
    // meaning (the same 10-09 sentence keeps "a battlefield" and "that battlefield" in lower case). New
    // 190.3.a.2 (a controller change) is another paragraph, cited by no 07-16 entry. `was` keeps on
    // 07-16 an entry that prints the 07-16 words outside a whole quote of the paragraph (#713).
    "190.3.a": { to: "190.3.a", from: "2e99f613096c96e0", as: "eebefb99c01abe5c", by: "#713", was: String.raw`applied to the battlefield` },
    "190.3.a.1": { to: "190.3.a.1", from: "1149c36fcbceccb7", as: "d2e3de2739ad2788", by: "#713", was: String.raw`that battlefield is not already` },
    // "a spell or ability" is "a card or ability": 07-16 already paid every card's Base Costs and
    // Additional Costs in the play process (356.1 "replace the card’s Base Costs", 356.2.a.1 "A unit has
    // the passive ability 'As an additional cost to play me, …'"), and 206's Atakhan example is a unit
    // with an additional cost. `was` keeps on 07-16 an entry that prints the 07-16 clause (#714).
    "204.1": { to: "204.1", from: "325954318d8adf4f", as: "d70c9e3eb049969b", by: "#714", was: String.raw`finalize a spell or ability` },
    "204.2": { to: "204.2", from: "ec0855e30adbe447", as: "3a978fcaf5255005", by: "#714", was: String.raw`base cost of the spell or ability` },
    "204.2.a": { to: "204.2.a", from: "bdbed46557c7f2b1", as: "db983cafb4123b00", by: "#714", was: String.raw`finalize the spell or ability` },
    // Moved under Base Costs, its number reused for 07-16 204.3.b (same text). A Cost within Instructions
    // first in a triggered ability's effect is still its base cost, paid to finalize it ("if it is
    // present" is the 07-16 "When … appear"); 740.4.a.2 and 383.3.b.1 say it in both editions word for
    // word, and the example is the same. `was` keeps on 07-16 an entry that prints the 07-16 clause (#714).
    "204.3.a": {
      to: "204.1.c",
      from: "b8d5e95efcc1c223",
      as: "377c275578ec26ee",
      by: "#714",
      was: String.raw`taken to be the base cost|appear as the first part of the effect`,
      part: { "When Costs within Instructions appear as the first part of the effect in triggered abilities, the cost is taken to be the base cost of the triggered ability": "On Triggered Abilities, the Base Cost if it is present is the Costs within Instructions that appears as the first part of the effect" },
    },
    // "card or token’s": 07-16 185.3.a.1 already gave a token a cost of 0 "for all purposes" and
    // 185.3.a.2 a copied one (both word for word in 10-09), and this paragraph's own Atakhan example
    // reads a Reflection token's copied cost. "printed—or if a copy effect is applied, copied—" is
    // 477.1.b.1.b's "by default, those are the printed traits" (#654); the three examples are word for
    // word. `was` keeps on 07-16 an entry that prints the 07-16 clause (#714).
    "206": {
      to: "206",
      from: "33d230a622ae4801",
      as: "488f49766da66841",
      by: "#714",
      was: String.raw`determine a card[’']s cost|its printed or copied cost`,
      part: { "Effects that need to determine a card’s cost for any purpose always use its printed or copied cost, even if that cost is increased, decreased, or ignored as the card is played": "Effects that need to determine a card or token’s cost for any purpose always use its printed—or if a copy effect is applied, copied—cost, even if that cost is increased, decreased, or ignored as the card is played" },
    },
    // "The controlling player" is "the player who controls the source": 07-16 named no other player who
    // could activate anything. 378.1 (an uncontrolled source's owner) and 378.2 (an ability that names
    // other activators) are new 10-09 paragraphs for cases 07-16 left unsaid. `was` keeps on 07-16 an
    // entry that prints the 07-16 clause (#715).
    "378": { to: "378", from: "cbe03be9992312a6", as: "2508548fb5f8b1d6", by: "#715", was: String.raw`controlling player chooses` },
    // "the appropriate Player's Turn" is defined by the new 381.1: for a controlled source, the
    // controller's Main Phase during an Open State. 07-16 already gave that window: 145.2 and 151.2
    // (Units, Gear: "the controlling player's Main Phase during an Open State"), and 335 gives the Turn
    // Player priority in no other phase; all three word for word in 10-09. 381.2 and 381.3 are the
    // 378.1 / 378.2 cases. `part` rewrites a quote of the clause alone; `was` keeps on 07-16 an entry that
    // paraphrases it (#715).
    "381": {
      to: "381", from: "ec42594d1d1c6583", as: "53c7a7120a6d0164", by: "#715", was: String.raw`Controlling Player[’']s Turn`,
      part: { "the Controlling Player's Turn and during an Open State": "the appropriate Player's Turn and during an Open State" },
    },
    // The "unless" is 383.2.c.3, where #656 read 07-16 323.4: a trigger on its source leaving the board
    // is processed before the zone change, as 07-16 did for its own death (323.4, 428.1.a.1.b,
    // 808.1.d.2). Every other Condition is evaluated after the event, word for word (#715).
    "383.2.c": { to: "383.2.c", from: "2ca7ab013851fa8b", as: "0ffa2fd6384ab194", by: "#715" },
    // "and gained 1 Victory Point" is gone; 383.4.d.2.c, word for word in both editions, already
    // triggered the Hold Effect when that point is negated or replaced, and 383.4.d keeps "when a player
    // scores Victory Points from Holding". `was` keeps on 07-16 an entry that prints the 07-16 clause (#715).
    "383.4.d.2.b": { to: "383.4.d.2.b", from: "b2e99b91e75e2a54", as: "ccfed4cead5fbaac", by: "#715", was: String.raw`Hold and gained 1 Victory Point` },
    // A capital only ("deathknell" to "Deathknell"). 10-09 numbers 07-16 392 to 397 one higher, so 395
    // is reused for 07-16 394's words (#715).
    "395": { to: "396", from: "5528f8c8788097ac", as: "f5c110df08fa4b71", by: "#715" },
    // No row for 383.4.b.2: 10-09 dropped "is Finalized", and whether a Targeting Effect is now put on the
    // chain before the spell's costs are paid is R37, open on #803. Its citers stay on 07-16 (#715).
    // "when Played" is "after resolving", what 359.3.d said in both editions word for word: "execute the
    // game effect of the spell ... and then place the card in the Trash of the owning player". `was` keeps
    // on 07-16 an entry that prints the 07-16 clause (#717).
    "351.2": { to: "351.2", from: "f95ea8d3d10c5229", as: "73ae1df814d3cc2c", by: "#717", was: String.raw`trash when Played` },
    // "and apply only to that component": every citer's discount is printed for one component and spent
    // on it, Ezreal, Prodigy and Marai Spire on an optional additional cost, Eager Apprentice and Sky
    // Splitter on a spell's Energy cost; 356.4.c applies such a discount as its component is added, word
    // for word in both editions (#717).
    "356.4.c.1": { to: "356.4.c.1", from: "9e8ae777069537b1", as: "36288248413e1eb8", by: "#717" },
    // A second example only, a permanent played to another player's base (#717).
    "358.3": { to: "358.3", from: "13b75b9c3364d5d3", as: "b218599ce5548614", by: "#717" },
    // "any effects that those actions caused to occur are treated as having never happened": an undone
    // action leaves nothing behind, which "undone" said; no citer plays a card whose check fails after a
    // cost triggered something. `was` keeps on 07-16 an entry that prints the 07-16 clause (#717).
    "358.5": { to: "358.5", from: "0731ce46ba3680c0", as: "5d838ce3c99e1e3e", by: "#717", was: String.raw`are undone and the action is cancelled` },
    // 10-09 splits 07-16's "ignored": an illegal target or unavailable information is Ignored, any other
    // impossible instruction is Negated, and only an Ignored one switches off the instructions linked to
    // it (359.3.e.14.a). Its one citer names it in a list and leans on neither half (#717).
    "359.3.e.6": { to: "359.3.e.6", from: "72d71c50907126af", as: "5dfc5d1b8428729b", by: "#717", was: String.raw`or other circumstances, are ignored` },
    // A capital only ("mistargeting" to "Mistargeting") (#717).
    "359.3.e.9": { to: "359.3.e.9", from: "d5ea40e35cab0d75", as: "2ba706e942dcf39b", by: "#717" },
    // A move between a base and a battlefield stays on The Board, one zone of Locations (106, 107, 421.1,
    // word for word), so the moved body is still "in the zone specified" and the killed one has still
    // left it; the Volibear, Flash, Repulse and Heedless Resurrection example is word for word. "or from"
    // is a target chosen outside the board, which no citer has. `part` rewrites a quote of the rule
    // without its example; `was` keeps on 07-16 an entry that prints the 07-16 clause (#717).
    "359.3.e.9.a": {
      to: "359.3.e.9.a", from: "01b6936f449a6640", as: "fe804bf7cb19b7c9", by: "#717", was: String.raw`mistargeted choices, but not`,
      part: { "it will include any mistargeted choices, but not any targets that have changed to a non-board zone": "it will include any mistargeted choices in the zone specified implicitly or explicitly by the instruction that targeted them, but not any targets that have changed to or from a non-board zone" },
    },
    // "ignored otherwise" is "negated otherwise": the part that cannot be followed is Negated (359.3.e.6),
    // and the example still ends "They'll still draw 2." `was` keeps on 07-16 an entry that says the
    // instruction is ignored next to the number (#717).
    "359.3.e.11": {
      to: "359.3.e.11", from: "4917a080c1882b83", as: "95544102d75db9e8", by: "#717", was: String.raw`ignored otherwise|ignores? (?:it|the discard)`,
      part: { "followed as much as possible and ignored otherwise": "followed as much as possible and negated otherwise", "the instruction to discard 2 will be ignored": "the instruction to discard 2 will be negated" },
    },
    // "calculations" is "instructions", Ignored as 359.3.e.6 defines it; both worked examples (Baited Hook
    // looks but cannot choose; Strike Down's instructions on the null Might are ignored) are word for
    // word. `part` rewrites a quote of the first sentence, in either quote mark the citers print around
    // null; `was` keeps on 07-16 an entry that prints the 07-16 clause (#717).
    "359.3.e.12": {
      to: "359.3.e.12", from: "be6f18816895b7bc", as: "c82a1a6fe4fbe78d", by: "#717", was: String.raw`calculations based on it`,
      part: { "that check returns `null` and all calculations based on it are ignored": "that check returns `null` and all instructions based on it are Ignored", "that check returns “null” and all calculations based on it are ignored": "that check returns “null” and all instructions based on it are Ignored" },
    },
    // "or been negated": a later linked instruction still executes after a replaced or impossible earlier
    // one, which 07-16 359.3.e.14.b said of a replaced one; an Ignored one (a mistarget) still switches it
    // off, and the Hidden Blade example is word for word. The per-target sentence is a multi-target case
    // no citer has. `was` keeps on 07-16 an entry that prints the 07-16 clause (#717).
    "359.3.e.14.a": {
      to: "359.3.e.14.a", from: "09f9d5dd2501fe5f", as: "de5f0524eb479855", by: "#717", was: String.raw`ignored for any reason`,
      part: { "In order for a later linked instruction to execute, its earlier linked instruction must have executed. If the earlier linked instruction is ignored for any reason, the later linked instruction will also be ignored": "In order for a later linked instruction to execute, its earlier linked instruction must have executed or been negated. If the earlier linked instruction is Ignored, the later linked instruction will also be Ignored. If any individual target of an earlier linked instruction is ignored, it will also be ignored by any later linked instruction" },
    },
    // "replaced" is "Negated", which its new second sentence defines as replaced or skipped, or impossible
    // for any reason but being Ignored; the Hidden Blade and Deathgrip examples keep their answers, and
    // the Ride the Wind one is a move, which no citer makes. `was` keeps on 07-16 an entry that prints
    // the 07-16 clause (#717).
    "359.3.e.14.b": {
      to: "359.3.e.14.b", from: "3efee9496d53f4c7", as: "815710fd86b73bff", by: "#717", was: String.raw`is replaced, this will not affect|replaced by some other event`,
      part: {
        "If the Game Action performed in an earlier linked instruction is replaced, this will not affect the later linked instruction, unless the later linked instruction directly references the Game Action being performed": "If the Game Action performed in an earlier linked instruction is Negated, this will not affect the later linked instruction, unless the later linked instruction directly references the Game Action being performed. An instruction is Negated if the event its execution generates is replaced or skipped, or if the game action can’t be performed because of a reason other than it being Ignored",
        "so it will execute even if the kill action of the earlier linked action is replaced by some other event": "so it will execute even if the kill action of the earlier linked action is negated",
      },
    },
    // A capital ("thrill of the Hunt") and a Hostile Takeover example of the same rule (#717).
    "359.3.e.16": {
      to: "359.3.e.16", from: "3c75ee6b135dc0dd", as: "dd4294339237c4b0", by: "#717", was: String.raw`like thrill of the Hunt`,
      part: { "such as via an effect like thrill of the Hunt": "such as via an effect like Thrill of the Hunt" },
    },
    // ", unless specified otherwise by the effect" is 002 (card text supersedes rules text, both editions
    // word for word), and no citer's card says otherwise; "from hidden" is "from facedown" in the example,
    // whose move and Stupefy answers are word for word. `part` rewrites a quote of the first sentence (#717).
    "359.3.f.2": {
      to: "359.3.f.2", from: "99223771767313ee", as: "8016ceb9ac1c3809", by: "#717",
      part: { "Information referenced in an instruction in this way will be checked on execution of the instruction": "Information referenced in an instruction in this way will be checked on execution of the instruction, unless specified otherwise by the effect" },
    },
    // No row for 358.3.a: 10-09 deleted "On resolution, that game action will be skipped as it is an
    // impossible instruction" and its Here to Help into Mageseeker Warden example, and new 355.17 and
    // 355.17.b read that play as a requirement followed if possible against a restriction. Which outcome
    // holds is R38, open on #815; its three citers stay on 07-16, and two re-cite the example (#816) (#717).
  },
  tournament: {
    // "must register a Main Deck" became "must use a Main Deck": the composition (40 cards with the
    // champion, 1 Legend, 12 runes, 3 battlefields of unique names) is word for word, and registering
    // is still 401.1, word for word in both editions. `was` keeps on 07-16 an entry that prints the
    // 07-16 clause (#716).
    "402.1": { to: "402.1", from: "6be83075a0989d9b", as: "9929d2faca567a16", by: "#716", was: String.raw`must register a Main Deck` },
    // No row for 505.2: 10-09 deleted it and its number now holds a longer rule (each iteration's
    // actions "performed on the same set of cards", every step said "with certainty, not just the
    // outcome", and 505.2.a's fully deterministic loops with an example of a recycle-and-draw loop that
    // is not one). The meaning changed; its 14 citers stay on 07-16 until each loop is re-walked (#716).
  },
};

/**
 * Paragraphs new in 2026-10-09 that an entry moved by the remap may cite (#804). A moved entry's
 * numbers each carry the hash of the 07-16 text they meant (the ledger's `refs`), and a new paragraph
 * has none, so a citation of one is red by design (#698). A row here declares it, per book and 10-09
 * number: the hash of its 10-09 text (`as`; a changed extraction voids it), the issue that reads it
 * (`by`) and the moved entries allowed to cite it (`ids`). scripts/remap-rules.mjs writes each into
 * those entries' ledger rows as `added`, apart from `refs`; test/rule-refs.test.ts accepts the citation
 * only when the hash holds and the number has no paragraph in 07-16.
 */
export const CITE_NEW = {
  core: {
    // 381's "the appropriate Player's Turn" is defined by 381.1 for a controlled source: "that is the
    // controller's Main Phase during an Open State". These seven conclude from 381 that the ability is
    // your-turn only, which in 10-09 is 381.1's half (#715, #804).
    "381.1": {
      as: "cba02da566257806",
      by: "#804",
      ids: ["gutter-palace-reaction-dials", "jinx-rebel-unlicensed-armory-repeatable-shield", "vex-mocking-blast-cone-drag-and-tank", "master-yi-unstoppable-gardens-level-ladder", "udyr-wildman-pit-rookie-modes", "void-drone-sarcophagus-zone-discount", "flash-gem-jammer-move-both-ways"],
    },
  },
  tournament: {},
};

/** One book's REREAD rows as the 10-09 paragraphs they read into: a row, or each half of a split row with the entries it holds (`ids`). */
export const legs = (rows) =>
  Object.entries(rows).flatMap(([id, { into, ...r }]) => (into ? Object.entries(into).map(([to, half]) => ({ id, ...r, to, ...half })) : [{ id, ...r }]));

/**
 * Entries that stay on 2026-07-16 whatever their citations, by id, with the reason the remap record
 * prints. scripts/remap-rules.mjs pins each one; test/rule-refs.test.ts fails on one that names another
 * edition. A re-read that clears an entry's last reworded paragraph leaves it here.
 */
// R36 (#706): these entries state the Svellsongur stack count (2^v instances with v Svellsongur) as
// the #45 walk derived it on the 07-16 layers, the Effect Text append (477.2.c) in Layer 2. 10-09
// prints that sentence as 479.3.c in Layer 3 and names Svellsongur's a copy effect of Layer 1
// (479.1.d); what the count is there is R36. The first six had moved by text identity (#645) and
// went back by their ledger rows (#707). R36 = B (2026-11-26: v Svellsongur give v + 1 instances) lifted
// the nine Svellsongur BURSTs of #722, re-walked in docs/phase0/walks/2026-11-26-r36-rewalk-1.md, and the four ALT_WINs and one INFINITE of #723,
// re-walked in docs/phase0/walks/2026-11-26-r36-rewalk-2.md, and the eleven ENGINEs of #724, re-walked in
// docs/phase0/walks/2026-11-26-r36-rewalk-3.md, and the twelve ENGINEs of #725, re-walked in
// docs/phase0/walks/2026-11-26-r36-rewalk-4.md, which leaves none held.
const R36 = "waits on R36 (#706): the Svellsongur stack count was walked on the 2026-07-16 layers";
export const HELD_ON_OLD = Object.fromEntries(
  [
  ].map((id) => [id, R36]),
);

const root = new URL("../", import.meta.url);
const cache = new Map();
/** Paragraphs of one book of one edition, as a Map id -> normalised text (first occurrence wins). */
export function paragraphs(version, book) {
  const key = version + "/" + book;
  if (!cache.has(key)) {
    const path = EDITIONS[version]?.[book];
    if (!path) throw new Error(`no ${book} rules for edition ${version}`);
    const m = new Map();
    for (const p of parseText(fs.readFileSync(new URL(path, root), "utf8"))) if (!m.has(p.id)) m.set(p.id, p.norm);
    cache.set(key, m);
  }
  return cache.get(key);
}

const jac = (x, y) => {
  let i = 0;
  for (const t of x) if (y.has(t)) i++;
  return i / (x.size + y.size - i || 1);
};

/**
 * The fate of every old paragraph in the new edition:
 *   same        same number, same text
 *   renumbered  same text, found under another number (`to` lists every number holding it, " | ")
 *   xref        best fuzzy match differs only in rule numbers, quote characters, dashes or spacing
 *   reworded    best fuzzy match (token Jaccard >= 0.5) differs in words
 *   deleted     no new paragraph matches at >= 0.5
 */
export function fates(A, B) {
  const bById = new Map(B.map((p) => [p.id, p]));
  const bByText = new Map();
  for (const p of B) (bByText.get(p.norm) || bByText.set(p.norm, []).get(p.norm)).push(p.id);
  const used = new Set();
  const out = [];
  for (const p of A) {
    const same = bById.get(p.id);
    if (same && same.norm === p.norm) {
      used.add(p.id);
      out.push({ id: p.id, fate: "same", to: p.id });
      continue;
    }
    const exact = bByText.get(p.norm);
    if (exact) {
      exact.forEach((x) => used.add(x));
      out.push({ id: p.id, fate: "renumbered", to: exact.join(" | "), old: p.norm });
      continue;
    }
    let best = null;
    let bs = 0;
    for (const q of B) {
      if (Math.abs(q.toks.size - p.toks.size) > Math.max(p.toks.size, q.toks.size) * 0.6) continue;
      const s = jac(p.toks, q.toks);
      if (s > bs) [bs, best] = [s, q];
    }
    const sim = +bs.toFixed(2);
    if (best && bs >= 0.5) {
      used.add(best.id);
      out.push({ id: p.id, fate: skeleton(p.norm) === skeleton(best.norm) ? "xref" : "reworded", to: best.id, sim, old: p.norm, new: best.norm });
    } else out.push({ id: p.id, fate: "deleted", to: null, sim, nearest: best?.id ?? null, old: p.norm });
  }
  const added = B.filter((q) => !used.has(q.id)).map((q) => ({ id: q.id, new: q.norm }));
  return { rows: out, added, newIds: new Set(B.map((q) => q.id)), newText: new Map(B.map((q) => [q.id, q.norm])) };
}

/** Fields that hold no rule citation: a URL, a date, a card code. */
const NOT_PROSE = new Set(["url", "date", "accessed", "rulesVersion", "card"]);
/**
 * A bare section number (`470`, `rule 416`), in the citation form of scripts/citation-form.mjs: no
 * preceding hyphen (OGN-304), "#" (issue numbers), letter, digit or dot, no slash after two letters
 * (issues/115), and no following letter, digit or sub-part. It is a citation only when it names a
 * heading, which the caller decides.
 */
const BARE = /(?<![-#=_0-9.A-Za-z$])(?<![A-Za-z]{2}\/)\d{3}(?![0-9a-z%]|\.[0-9a-z])/g;
/**
 * Three-digit numbers that are not rules, measured on the #645 remap: an HTTP status ("returns HTTP
 * 403", "RELAYING the 403") and a count ("cites 702.3 **488 times**").
 */
const NOT_A_RULE = (s, at, len) => /HTTP/.test(s.slice(Math.max(0, at - 40), at)) || /^\*{0,2}\s*times\b/.test(s.slice(at + len));
/** `190.x`, this project's way of naming a whole block. */
const WILD = /\b(\d{3})((?:\.(?:\d+[a-z]?|[a-z]))*)\.x\b/g;

/**
 * The members a slash shorthand adds after a dotted number, as { seg, at }: `435.1.f/g/h` cites 435.1.g
 * and 435.1.h too, which REF does not see. A member has the shape of the number's last segment, so
 * `369.3/370` stays two numbers and `164.2.a/or` is not a shorthand.
 */
const shorthand = (s, head, end) => {
  const seg = /\.[a-z]$/.test(head) ? "[a-z]" : String.raw`\d{1,2}[a-z]?`;
  const re = new RegExp(String.raw`\/(${seg})(?![0-9a-z])`, "y");
  const out = [];
  re.lastIndex = end;
  for (let m; (m = re.exec(s)); ) out.push({ seg: m[1], at: m.index + 1 });
  return out;
};

/**
 * Every rule-number token in one catalogue entry: { kind: "ref" | "bare" | "wild", tok, path, str, at }.
 * `ref` is the dotted tokenizer above, and each member of a slash shorthand after one, which carries
 * `sib: { head, seg }` and prints only `seg` at `at` (#652: 07-16 434.1.f/g/h is 10-09 435.1.f/g/i);
 * `wild` is `NNN.x`; `bare` is a three-digit section number.
 */
export function citations(entry) {
  const out = [];
  const walk = (node, path, key) => {
    if (typeof node === "string") {
      if (NOT_PROSE.has(key)) return;
      const wild = new Set();
      for (const m of node.matchAll(WILD)) {
        out.push({ kind: "wild", tok: m[1] + m[2], path, str: node, at: m.index });
        wild.add(m.index);
      }
      for (const m of node.matchAll(REF)) {
        if (wild.has(m.index) || /\.x$/.test(m[0])) continue;
        out.push({ kind: "ref", tok: m[0], path, str: node, at: m.index });
        for (const x of shorthand(node, m[0], m.index + m[0].length)) out.push({ kind: "ref", tok: m[0].replace(/[^.]+$/, x.seg), path, str: node, at: x.at, sib: { head: m[0], seg: x.seg } });
      }
      for (const m of node.matchAll(BARE)) {
        if (wild.has(m.index) || NOT_A_RULE(node, m.index, m[0].length)) continue;
        out.push({ kind: "bare", tok: m[0], path, str: node, at: m.index });
      }
    } else if (Array.isArray(node)) node.forEach((v, i) => walk(v, `${path}[${i}]`, key));
    else if (node && typeof node === "object") for (const [k, v] of Object.entries(node)) walk(v, `${path}.${k}`, k);
  };
  walk(entry, "", "");
  return out;
}

/**
 * The entries written on the newer rules from the start (#733): on 2026-10-09, not walked again by hand
 * on it, with no ledger row, and named nowhere in the remap record, which lists every entry the
 * catalogue held when the remap ran (moved, re-walked or pinned). They were read on the 10-09 text, so
 * their numbers are 10-09 numbers, as a re-walked entry's are. An entry that was pinned and had its
 * `rulesVersion` raised by hand is still named in the record, so it is not born here and still fails
 * for want of a ledger row.
 */
export function bornOnNew(db, ledger) {
  const [, NEW] = Object.keys(EDITIONS);
  const record = fs.readFileSync(new URL(`docs/rules-diff/remap-${NEW}.md`, root), "utf8");
  const named = new Set([...record.matchAll(/^- `([^`]+)`/gm)].map((m) => m[1]));
  return new Set(db.combos.filter((e) => e.rulesVersion === NEW && e.walkedVersion !== NEW && !ledger[e.id] && !named.has(e.id)).map((e) => e.id));
}

/**
 * data/combos.json plus data/synergies.json as one text, every rule number in the 2026-07-16 numbering
 * that CLAUDE.md, docs/rules-notes and the walks are written in (#645). The readers that count the
 * catalogue's citations against those (scripts/claude-md-gap.mjs, scripts/uncited-examples.mjs) read
 * this, not the raw file: an entry moved to 2026-10-09 says 103.2.b.1 where 07-16 says another number
 * for the same text, and counting it raw found 15 "rules the notes never carry" that were only that.
 * Each number an entry cites goes back to the one 07-16 paragraph its ledger hash names: one the move
 * rewrote, or else the number itself. An entry walked again by hand on 10-09 (`walkedVersion`, #708)
 * has no ledger row: each of its numbers goes back to the one 07-16 paragraph whose text it holds
 * (the paragraph fates and the REREAD rows, inverted; the same number when it is among several), and
 * a number with no single such paragraph is written `=NNN.x`, which no counter reads as a rule,
 * because counting it would credit a 07-16 paragraph that says something else.
 */
export function catalogueText() {
  const read = (p) => fs.readFileSync(new URL(p, root), "utf8");
  const [OLD, NEW] = Object.keys(EDITIONS);
  const db = JSON.parse(read("data/combos.json"));
  const ledger = JSON.parse(read(`data/rules-remap-${NEW}.json`)).entries;
  const byHash = {};
  for (const b of BOOKS) {
    byHash[b] = new Map();
    for (const [id, t] of paragraphs(OLD, b)) (byHash[b].get(hash(t)) || byHash[b].set(hash(t), []).get(hash(t))).push(id);
  }
  const TOKEN = /(?<![-#=_0-9.A-Za-z$])\d{3}(?:\.(?:\d+[a-z]?|[a-z]))*(?![0-9a-z])/g;
  // A shorthand member goes back with its head: 435.1.f/g/i is 434.1.f/g/h.
  const backStr = (s, map) => {
    let out = "", last = 0;
    for (const { 0: t, index: at } of s.matchAll(TOKEN)) {
      if (NOT_A_RULE(s, at, t.length)) continue;
      out += s.slice(last, at) + (map.get(t) ?? t);
      last = at + t.length;
      for (const x of shorthand(s, t, last)) {
        const n = t.replace(/[^.]+$/, x.seg), was = map.get(n) ?? n;
        out += s.slice(last, x.at) + was.slice(was.lastIndexOf(".") + 1);
        last = x.at + x.seg.length;
      }
    }
    return out + s.slice(last);
  };
  const back = (node, map, key) =>
    typeof node === "string"
      ? NOT_PROSE.has(key) ? node : backStr(node, map)
      : Array.isArray(node) ? node.map((v) => back(v, map, key))
      : node && typeof node === "object" ? Object.fromEntries(Object.entries(node).map(([k, v]) => [k, back(v, map, k)]))
      : node;
  // The 07-16 numbers each 10-09 number holds the text of: the paragraph fates (same, renumbered,
  // moved cross-reference) and the REREAD rows, inverted. Built only when an entry needs it.
  let inv = null;
  const invert = () => {
    inv = {};
    for (const b of BOOKS) {
      const m = (inv[b] = new Map());
      const add = (to, id) => (m.get(to) || m.set(to, []).get(to)).push(id);
      const ed = (v) => parseText(read(EDITIONS[v][b]));
      for (const r of fates(ed(OLD), ed(NEW)).rows) if (["same", "renumbered", "xref"].includes(r.fate)) for (const to of r.to.split(" | ")) add(to, r.id);
      for (const l of legs(REREAD[b])) add(l.to, l.id);
    }
  };
  const rewalked = (e) => {
    inv ??= (invert(), inv);
    const map = new Map();
    for (const { 0: t, index: at } of JSON.stringify(e).matchAll(TOKEN)) {
      const book = BOOKS.find((b) => inv[b].has(t));
      if (map.has(t) || NOT_A_RULE(JSON.stringify(e), at, t.length)) continue;
      const ids = book ? [...new Set(inv[book].get(t))] : [];
      map.set(t, ids.includes(t) ? t : ids.length === 1 ? ids[0] : `=${t}`);
    }
    return back(e, map, "");
  };
  const born = bornOnNew(db, ledger);
  db.combos = db.combos.map((e) => {
    if (e.rulesVersion === OLD) return e;
    if (e.walkedVersion === NEW || born.has(e.id)) return rewalked(e);
    const row = ledger[e.id];
    if (!row) throw new Error(`${e.id} is on ${e.rulesVersion} with no row in the ledger`);
    const map = new Map();
    for (const [num, [book, , h]] of Object.entries(row.refs)) {
      // 07-16 prints some sentences at several numbers (485.4.a and 487.4.a are one Battlefield-count
      // line), so a number the move rewrote wins, and the number itself only when none did.
      const same = byHash[book].get(h) || [];
      const rewrote = same.filter((id) => row.moved.includes(id));
      const ids = rewrote.length ? rewrote : same.filter((id) => id === num);
      if (ids.length !== 1) throw new Error(`${e.id}: ${num} has ${ids.length} ${OLD} paragraphs with its text (${ids.join(", ")})`);
      map.set(num, ids[0]);
    }
    // A paragraph new in 10-09 (CITE_NEW, #804) has no 07-16 paragraph to go back to.
    for (const num of Object.keys(row.added ?? {})) map.set(num, `=${num}`);
    return back(e, map, "");
  });
  const synergies = read("data/synergies.json");
  if (JSON.parse(synergies).rulesVersion !== OLD) throw new Error(`data/synergies.json names ${JSON.parse(synergies).rulesVersion}: translate it too`);
  return JSON.stringify(db, null, 2) + "\n" + synergies;
}
