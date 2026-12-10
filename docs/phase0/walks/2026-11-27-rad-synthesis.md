# Radiance synthesis pass (#733), 2026-11-27

Issue #733: no entry in `data/combos.json` used a Radiance (RAD) card. This is the #200 synthesis method run over the set: every RAD card read against the pool, trigger and cost-reducer cards first (the INFINITE and ENGINE seeds), then the BURST lines, then CHAIN and ALT_WIN. Every hit enters as `status: candidate`. Promotion is a separate hand walk (CLAUDE.md, "Combos").

Rules: Core Rules 2026-10-09 (`data/Riftbound-Core-Rules-2026-10-09.txt`). Card text: `data/cards.json` and `data/corpus_flat.txt` as built on master 81687c6. The 2026-10-26 Radiance FAQ was not read for this pass. No FAQ ruling is cited, and each entry's open readings are listed below for the promotion walk to settle.

## What was measured

- `node -e` over `data/cards.json` with `set === "RAD"`: **219 printings, 195 base codes** (96 units, 26 gear, 38 spells, 18 legends, 11 battlefields, 6 runes by base code). Every printing has a row in the table below.
- Before this pass: 780 entries, 0 using a RAD code (`git show origin/master:data/combos.json`, filtered on `uses[].card` matching `^RAD-`).
- Verdicts: **4 seed rows** (printings of the cards in the two new entries), **41 lead rows** (read on paper, a real interaction, no entry yet, with the reason), **174 not-a-seed rows**.

## The two entries

### `evelynn-in-control-blue-sentinel-hold` (BURST, candidate)

`RAD-109 Evelynn, In Control`: "When I hold, if you control a facedown card here, score 1 point." The search for units that score on their own hold (`/when (i|you) hold/i` and `/score/i` over every base code) returns five cards: OGN-066 Ahri, Alluring, VEN-138 Shen, Leader of the Kinkou Order, RAD-109, and two battlefields, SFD-214 Power Nexus and RAD-160 Cosmic Vista. Evelynn takes Ahri's seat in `ahri-blue-sentinel-hold`. The formula is unchanged: 1 + N x (1 + K) with N Evelynn and K `UNL-087 Blue Sentinel`, so 3 and 2 give 10. It stands on R1 = A with stacking and R2 = A (issue #11), as the Ahri entry does.

What Radiance adds is the condition. 107.3.b: "Each Facedown Zone has a maximum occupancy of one card." So the three Evelynns share one facedown card and cannot need three. 107.3.c: "Cards can only be placed in or occupy the Facedown Zone if the controller of the card also controls the associated Battlefield." 107.3.d: "If a player loses Control of a Battlefield, any cards in the Facedown Zone associated with that Battlefield are removed during the next Cleanup." A Hold already needs control, so the condition costs one rainbow to hide the card (811.1.b) and the discipline of never playing it.

The line moves the Sentinel Hold BURST into Mind/Chaos, which the Ahri board (Calm/Mind) cannot enter. Four Mind/Chaos legend names exist: OGN-263 Swift Scout, SFD-199 Prodigal Explorer, UNL-197 Scorn of the Moon and VEN-151 Soul's Reflection. It costs 20 Energy + 6 Power, against Ahri's 23 + 5.

Open for the promotion walk: (1) whether 135.2.b.5.b makes the "if" an execution condition or a trigger condition. Nothing in the line moves the card between the two moments, so both give 10, but the walk should say which. (2) Which cards in the pool reveal, trash or force out an opponent's facedown card. That is the one break this board has and the Ahri board does not.

### `explosimian-detonation-amplifier-bomb-chain` (ENGINE, candidate)

187.12: "A Bomb gear token is a domainless gear token with “[Deploy]” and “[Deathknell][>] Deal 2 to an enemy unit here and kill all other Bombs you control here.”" Every Bomb is a [Deathknell], so `RAD-017 Detonation Amplifier` ("Friendly [Deathknell] effects here trigger an additional time.") doubles each one.

`RAD-094 Explosimian` is the only card that puts three Bombs on one battlefield at once. 830.1.b.1, "Deploy grants permission for Gear to be played to any Battlefield, including enemy occupied and open battlefields.", lets the Bombs and the Amplifier go where the enemy garrison stands.

The count: the Amplifier's play trigger kills Bomb 1 and draws. Bomb 1 fires twice (808.2: "Each instance of Deathknell a Permanent may have will trigger separately."). Its first execution kills Bombs 2 and 3, which fire twice each, and its second finds no Bomb. That is six executions of Deal 2, 12 damage in 2-point pieces, for 4 Energy + 1 Fury Power on the turn. Without the Amplifier the same three Bombs deal 6. 186.1 ("If a token is put into any Non-Board Zone besides the chain, it ceases to exist immediately after moving to its new zone.") still sends the token to the Trash first, which is 808.1.d's trigger.

Open for the promotion walk: whether the R1 = A reading of a multiplier, ruled for Blue Sentinel and Red Brambleback and walked for OGN-236 Karthus in `ruined-rex-karthus-doubled-deathknell`, carries to a [Deathknell] on a token under a [Deploy] gear's "here".

## Findings outside the entries

- **The pool now has FOUR trigger multipliers, not three.** `docs/rules-notes/combos.md` said "the pool has exactly THREE trigger multipliers" (OGN-236, UNL-029, UNL-087) from a sweep of 935 base codes. The same sweep over all 1,237 base codes (`/trigger an additional time/i` on text and effect) now also returns RAD-017 Detonation Amplifier, which multiplies friendly [Deathknell] at its battlefield. The line is corrected in this change.
- **RAD-160 Cosmic Vista is a real point source that reaches 8 with nothing yet.** "When you hold here, if your Rune Deck is empty, you score 1 point." It is a hold effect for holding here, so each Blue Sentinel adds one instance (R1 = A). With two Sentinels that is 1 (the Hold Score) + 3 = 4 a turn, and the Rune Deck empties only once all twelve runes are out (two a Channel Phase, so T6 at the earliest; RAD-092 Seraphic Wyvern adds one a channel event and RAD-086 K'Sante, Courageous one a hold). RAD-016 Coalesced Energy works against it, because recycling runes refills the Rune Deck. With Evelynns at the Vista as well it is the BURST above plus the Vista's points, a variant and not a new line. Left as a lead.
- **RAD-069 Zero Point Inflection gives the opponent a point.** Its draw engine ends with "choose an opponent. They score 1 point": anti-synergy in a points race.
- **The cost-7 family (RAD-010, RAD-030, RAD-120) is bounded.** Each replay needs another card of Energy cost 7 or more, so it is capped by hand size. Not an INFINITE.
- **Every once-a-turn readier in the set is bounded by its own text.** RAD-114 Riven, Deserter ("Use this ability only once each turn") and RAD-043 Riven, Broken Blade ("choose one that hasn't been chosen this turn") cap every exhaust engine in the set (RAD-105, RAD-138, RAD-053) at two exhausts a turn.

## What the suite needed for the first entries written on 2026-10-09

These are the first catalogue entries written on the 10-09 rules from the start. Every other 10-09 entry either came over through the #645 remap, with a row in `data/rules-remap-2026-10-09.json`, or was walked again by hand (`walkedVersion: "2026-10-09"`). So `catalogueText()` in `scripts/rules-editions.mjs` threw `evelynn-in-control-blue-sentinel-hold is on 2026-10-09 with no row in the ledger`, and `test/rule-refs.test.ts` counted both entries as remapped entries missing from the ledger: 8 red tests in 3 files.

- `bornOnNew(db, ledger)` names an entry that is on 10-09, was not walked again on it, has no ledger row, and appears nowhere in `docs/rules-diff/remap-2026-10-09.md`. That record lists all 780 entries the catalogue held at the remap (328 moved, 15 re-walked, 437 pinned). `catalogueText()` reads such an entry's numbers as 10-09 numbers, as it does for a re-walked entry, and the ledger tests leave it out. A pinned entry whose `rulesVersion` was raised by hand is still named in the record, so it still fails. A new test asserts that every born entry is an unwalked candidate.
- With the Evelynn entry, 107.3.b reached 10 catalogue citations, so Vein A (`scripts/claude-md-gap.mjs`) asked for it. It is promoted into `docs/rules-notes/rules-findings.md`.
- Predicate H (`test/body-requirements.test.ts`) flagged the Explosimian entry. The Amplifier's "another friendly unit or gear" is an optional effect, and the line kills a Bomb gear token. The entry is added to `H_REFUSED` with that reason.

## Every Radiance printing

| Printing | Name | Type | Domain | Verdict | Why |
|---|---|---|---|---|---|
| RAD-001 | Amateur Demolitionist | unit | fury | not a seed | one Bomb on play; the Bomb chain needs three at one battlefield (Explosimian) and one Bomb under the Amplifier is 4 damage. |
| RAD-002 | Banner of Conquest | gear | fury | not a seed | static [Assault] at one battlefield; combat Might only, no trigger or cost reducer. |
| RAD-003 | Bilgewater Tracker | unit | fury | not a seed | one-shot 1 damage to up to two units on play. |
| RAD-004 | Brawl | spell | fury | not a seed | combat Might equal to Might; no repeatable trigger, scores nothing. |
| RAD-005 | Lingering Animus | unit | fury | not a seed | enters ready after a friendly death; a tempo rider with nothing to repeat. |
| RAD-006 | Scorched Earth | spell | fury | not a seed | one-shot 5 damage split at one battlefield. |
| RAD-007 | Rally for War | spell | fury | not a seed | three Recruits onto an enemy-occupied battlefield; a one-shot body count, and 355.2.a-style walk issues do not arise but nothing pays per token there. |
| RAD-008 | War Scout | unit | fury | not a seed | +2 Might on play; one-shot. |
| RAD-009 | Antagonistic Apparatus | unit | fury | lead | enters ready and makes a ready 3-Might Mech; a "When you play" body that RAD-140 Chronobreak or RAD-021 Ekko re-plays, but no payoff in the pool turns a Mech into points without a Plaza, which the catalogue already covers. |
| RAD-010 | Forbidden Technique | spell | fury | lead | Ready a unit, then replayable from the trash when you play a 7+ cost card: a cost-7 trigger family with RAD-030 and RAD-120. Each replay needs another 7+ card, so it is bounded by hand size and not an INFINITE. |
| RAD-011 | Incorrigible Construct | unit | fury | not a seed | enters ready with a Mech shown; tempo only. |
| RAD-012 | Runeblade Anvil | gear | fury | not a seed | impulse draw on play and on leaving; no repeat without a gear recursion engine the pool lacks at this cost. |
| RAD-013 | Lost to the Sands | spell | fury | not a seed | one-shot removal (4 damage or kill a gear). |
| RAD-014 | Shimmering Swimmer | unit | fury | not a seed | sacrifice for 2 damage; one-shot. |
| RAD-015 | Akali, Brash | unit | fury | lead | first move each turn adds 1 Energy + 1 rainbow: a per-turn ramp, capped once a turn by its own text, so ENGINE value only; no entry because it is a single-card effect. |
| RAD-016 | Coalesced Energy | unit | fury | not a seed | recycles ALL runes at end of turn and channels 4 exhausted: anti-synergy with RAD-160 Cosmic Vista (refills the Rune Deck) and a net rune loss under 2 per turn. |
| RAD-017 | Detonation Amplifier | gear | fury | SEED | `explosimian-detonation-amplifier-bomb-chain`: a fourth trigger multiplier ("Friendly [Deathknell] effects here trigger an additional time"), and 187.12 makes every Bomb token a [Deathknell]. |
| RAD-018 | Drakehound Packmaster | unit | fury | not a seed | one-shot steal-and-play from the opponent's deck; no repeat. |
| RAD-019 | Firebrand Raider | unit | fury | not a seed | symmetric ready effects and an Awaken lock; no repeatable trigger. |
| RAD-020 | Mordekaiser, Twice Slain | unit | fury | not a seed | self-protection that costs a friendly unit each turn; no payoff. |
| RAD-020a | Mordekaiser, Twice Slain | unit | fury | not a seed | alternate printing of RAD-020, same text. self-protection that costs a friendly unit each turn; no payoff. |
| RAD-021 | Ekko, Revolutionary | unit | fury | lead | "Discard 1, 1 Energy + Fury: banish me, then play me to your base" replays a "When you play a unit" payoff each pass; each pass costs a card, an Energy and a Fury Power and nothing in Fury/Mind or Fury/X returns all three, so it is bounded, not INFINITE. |
| RAD-021a | Ekko, Revolutionary | unit | fury | lead | alternate printing of RAD-021, same text. "Discard 1, 1 Energy + Fury: banish me, then play me to your base" replays a "When you play a unit" payoff each pass; each pass costs a card, an Energy and a Fury Power and nothing in Fury/Mind or Fury/X returns all three, so it is bounded, not INFINITE. |
| RAD-022 | Whirling Twirligig | gear | fury | not a seed | three exhaust abilities, one per turn total (each costs the exhaust); a token maker with no repeat. |
| RAD-023 | Ziggs, Short-Fused | unit | fury | lead | "Abilities of friendly gear deal 1 Bonus Damage" would make each Bomb execution 3 under RAD-017; whether a dead token's Deathknell is still an ability of friendly gear is an open reading, so it is not in the entry. |
| RAD-023a | Ziggs, Short-Fused | unit | fury | lead | alternate printing of RAD-023, same text. "Abilities of friendly gear deal 1 Bonus Damage" would make each Bomb execution 3 under RAD-017; whether a dead token's Deathknell is still an ability of friendly gear is an open reading, so it is not in the entry. |
| RAD-024 | Blossoming Dreamroot | gear | calm | not a seed | draw on winning combat at one battlefield. |
| RAD-025 | Consult the Heavens | spell | calm | not a seed | a [Reaction] Shield plus [Predict]; one-shot. |
| RAD-026 | Entrenched Boar | unit | calm | not a seed | may enter ready but cannot move; tempo. |
| RAD-027 | Iridescent Avian | unit | calm | not a seed | exhaust to buff; once a turn, combat Might only. |
| RAD-028 | Ki Burst | spell | calm | not a seed | stun for an exhaust; stun lens yields no finisher (423.1.a.1). |
| RAD-029 | Life from Stone | spell | calm | not a seed | draw 1 and channel 1 exhausted for an exhaust; one-shot ramp. |
| RAD-030 | Sanctum Conservator | unit | calm | lead | readies on each 7+ cost card played; the same cost-7 family as RAD-010 and RAD-120, bounded by the number of 7+ cards. |
| RAD-031 | Stoic Ferryman | unit | calm | not a seed | moves a friendly unit home; defensive. |
| RAD-032 | Battle Preparations | spell | calm | not a seed | ready 2 runes with a gear shown; a one-shot +2 Energy. |
| RAD-033 | Command: Attack | spell | calm | not a seed | moves a [Deploy] gear or digs for a gear; tutor, no loop. |
| RAD-034 | Hunker Down | spell | calm | not a seed | ready a unit and draw 1; one-shot. |
| RAD-035 | Invigorating Bloom | gear | calm | not a seed | draw for exhausting a Mighty unit; once a turn (its own exhaust). |
| RAD-036 | Storm Raptor | unit | calm | not a seed | draw when a stunned enemy dies here; conditional value. |
| RAD-037 | Watchful Curator | unit | calm | not a seed | gives your gear [Deflect]; protection only. |
| RAD-038 | Ahri, Confident | unit | calm | not a seed | combat Might growth on Might reduction; combat only. |
| RAD-039 | Ephemeral Ward | gear | calm | not a seed | +2 Might to all units until you play a unit. |
| RAD-040 | Heartening Soul | unit | calm | lead | readies a friendly legend on play and gives legends an exhaust pump: a legend readier joins the five-card ready-your-legend list (#56) as a sixth, a one-shot on play. |
| RAD-041 | Hush | spell | calm | not a seed | counter for 2+ Power spells; denial. |
| RAD-042 | Orianna, Exquisite | unit | calm | not a seed | combat restriction on its own damage. |
| RAD-042a | Orianna, Exquisite | unit | calm | not a seed | alternate printing of RAD-042, same text. combat restriction on its own damage. |
| RAD-043 | Riven, Broken Blade | unit | calm | lead | three modes on each exhaust, one of them readies itself: with RAD-114 it exhausts and readies twice a turn at most ("hasn't been chosen this turn"), so bounded. |
| RAD-043a | Riven, Broken Blade | unit | calm | lead | alternate printing of RAD-043, same text. three modes on each exhaust, one of them readies itself: with RAD-114 it exhausts and readies twice a turn at most ("hasn't been chosen this turn"), so bounded. |
| RAD-044 | Hunting Blind | gear | calm | not a seed | pulls an enemy unit in and grants [Shield 2]; one-shot. |
| RAD-045 | K'Sante, Dauntless | unit | calm | not a seed | doubles a Shield in combat; combat Might. |
| RAD-045a | K'Sante, Dauntless | unit | calm | not a seed | alternate printing of RAD-045, same text. doubles a Shield in combat; combat Might. |
| RAD-046 | Resplendent Rostrum | gear | calm | not a seed | exhaust: draw and channel; once a turn on an 8-cost gear. |
| RAD-047 | Fanfare | spell | mind | not a seed | draw on the next three unit plays; capped at three, so no loop driver. |
| RAD-048 | High Note | spell | mind | not a seed | -Might equal to your exhausted units; Might lens yields ENGINE without points (#97). |
| RAD-049 | Industrious Mechsmith | unit | mind | not a seed | makes a 3-Might Mech on play; one-shot body. |
| RAD-050 | Mysterious Chronomancer | unit | mind | not a seed | [Predict 2] on play and [Disarm 2]. |
| RAD-051 | Parallel Convergence | spell | mind | not a seed | bounce a friendly unit for 5 damage; one-shot. |
| RAD-052 | Resource Extractor | gear | mind | lead | a Gold token each end of turn while you control the battlefield: a per-turn resource engine on a [Deploy] gear, killed when an opponent holds there. |
| RAD-053 | Strigian Oracle | unit | mind | not a seed | [Predict] on each exhaust; deck filtering only. |
| RAD-054 | Trinket Peddler | unit | mind | not a seed | [Disarm] only. |
| RAD-055 | Clanging Sentry | unit | mind | not a seed | grants [Disarm] to Mechs; combat only. |
| RAD-056 | Improvised Projectile | spell | mind | not a seed | damage equal to a gear's Energy cost; one-shot. |
| RAD-057 | Piltovan Guidebot | unit | mind | not a seed | base Might becomes a played card's cost; combat Might. |
| RAD-058 | Riptide Mage | unit | mind | not a seed | -3 Might on play. |
| RAD-059 | Supernova | spell | mind | not a seed | 10 damage and draw 2; one-shot. |
| RAD-060 | The Empyrean | unit | mind | not a seed | [Predict] and draw 2 on play; one-shot. |
| RAD-061 | Ekko, Ingenious | unit | mind | lead | returns a friendly unit to hand as its additional cost: resets a "When you play me" unit, one per Ekko play. |
| RAD-061a | Ekko, Ingenious | unit | mind | lead | alternate printing of RAD-061, same text. returns a friendly unit to hand as its additional cost: resets a "When you play me" unit, one per Ekko play. |
| RAD-062 | Gravity Field | gear | mind | not a seed | move tax at one battlefield and a draw on death; one Deathknell, doubled by RAD-017 to 2 draws, which is value, not a line. |
| RAD-063 | Kai'Sa, Rebel | unit | mind | not a seed | spells gain [Reaction] in showdowns; timing only. |
| RAD-064 | Scrutinizing Scope | gear | mind | not a seed | exhaust draw with a guess; once a turn. |
| RAD-065 | Seraphine, Inspiring | unit | mind | not a seed | draw once a turn when three units exhaust together. |
| RAD-065a | Seraphine, Inspiring | unit | mind | not a seed | alternate printing of RAD-065, same text. draw once a turn when three units exhaust together. |
| RAD-066 | Spirit of the Forge | unit | mind | not a seed | returns a gear for a ready, pumped body; one-shot. |
| RAD-067 | Clocktower Guardian | unit | mind | lead | [Deathknell] banish the top card and play it ignoring its Energy cost: doubled by RAD-017 or OGN-236 it is two free plays from the deck, random, so no fixed line. |
| RAD-068 | Orianna, Mechanical Marvel | unit | mind | not a seed | gear discount once a turn. |
| RAD-068a | Orianna, Mechanical Marvel | unit | mind | not a seed | alternate printing of RAD-068, same text. gear discount once a turn. |
| RAD-069 | Zero Point Inflection | gear | mind | not a seed | anti-synergy: draw 2 per card played until nine cards, then the OPPONENT scores 1 point; it gives points away. |
| RAD-070 | Hold 'Em | spell | body | not a seed | +3 Might spell with a discount. |
| RAD-071 | Nazuman Ntofo | gear | body | not a seed | Equipment with [Shield 2]; no Rules Text beyond its Equip. |
| RAD-072 | Overloaded Traveler | unit | body | not a seed | +1 Might beside a [Deploy] gear. |
| RAD-073 | Pillaged Armory | gear | body | not a seed | buff on play and on conquer at one battlefield. |
| RAD-074 | Raving Witness | unit | body | not a seed | reveal-and-draw a Mighty card on each move; filtering. |
| RAD-075 | Skystrike Squadron | unit | body | not a seed | returns a gear for a discount; one-shot. |
| RAD-076 | Sneaky Zeebles | unit | body | lead | adds a rainbow on each conquer: doubled by UNL-029 Red Brambleback (conquer here); a conquer-engine with two Power per conquer, not a finisher. |
| RAD-077 | Wrath of the Freljord | unit | body | not a seed | enters ready with [Shield 3]; a body. |
| RAD-078 | Armored Tusker | unit | body | not a seed | damage equal to its Shield on each move; once per move, no move engine to repeat it. |
| RAD-079 | Avalanche | spell | body | not a seed | 3 damage to all units in bases; one-shot sweeper. |
| RAD-080 | Bloodscent Swarm | unit | body | not a seed | discount per conquer this turn; tempo. |
| RAD-081 | Elnuk Herd | unit | body | not a seed | +3 Might and self-recycle from facedown. |
| RAD-082 | Primordial Roar | spell | body | not a seed | damage equal to a unit's Might; one-shot. |
| RAD-083 | Stalwart Goatherd | unit | body | not a seed | kills a 4-or-less gear on play. |
| RAD-084 | Cataclysm | spell | body | not a seed | spell lock and a move into an occupied enemy battlefield; one turn. |
| RAD-085 | Graves, Blasting Through | unit | body | not a seed | combat damage to all enemies here, no combat damage of its own. |
| RAD-086 | K'Sante, Courageous | unit | body | lead | channels 1 rune on each hold: with RAD-092 Seraphic Wyvern 2, which empties the Rune Deck faster for RAD-160 Cosmic Vista; see the Cosmic Vista section. |
| RAD-086a | K'Sante, Courageous | unit | body | lead | alternate printing of RAD-086, same text. channels 1 rune on each hold: with RAD-092 Seraphic Wyvern 2, which empties the Rune Deck faster for RAD-160 Cosmic Vista; see the Cosmic Vista section. |
| RAD-087 | Portable Portal | gear | body | not a seed | grants [Ganking] at one battlefield and may ready a unit there. |
| RAD-088 | Staunch Survivor | unit | body | not a seed | [Assault 2] and [Shield 2]; a body. |
| RAD-089 | Titanic Shrine | gear | body | not a seed | draw on playing the biggest unit; once a turn (its exhaust). |
| RAD-090 | Evelynn, Consuming | unit | body | lead | readies on each card played from face down: a Hidden-package payoff with RAD-153 Agony's Embrace, combat tempo only. |
| RAD-090a | Evelynn, Consuming | unit | body | lead | alternate printing of RAD-090, same text. readies on each card played from face down: a Hidden-package payoff with RAD-153 Agony's Embrace, combat tempo only. |
| RAD-091 | Jarvan IV, Martial Paragon | unit | body | not a seed | [Deploy] gear gain [Action]; channel on conquer with a [Deploy] gear present. |
| RAD-091a | Jarvan IV, Martial Paragon | unit | body | not a seed | alternate printing of RAD-091, same text. [Deploy] gear gain [Action]; channel on conquer with a [Deploy] gear present. |
| RAD-092 | Seraphic Wyvern | unit | body | lead | +1 exhausted rune on each channel event: the fastest way to an empty Rune Deck for RAD-160 Cosmic Vista. |
| RAD-093 | Disposal Expert | unit | chaos | not a seed | enters ready alone; [Disarm 2]. |
| RAD-094 | Explosimian | unit | chaos | SEED | `explosimian-detonation-amplifier-bomb-chain`: three Bombs to a single battlefield on each hold, the only card that puts three at once. |
| RAD-095 | Momentary Companion | unit | chaos | not a seed | a [Hidden] body that becomes [Temporary] off-turn; it can be the facedown card of `evelynn-in-control-blue-sentinel-hold`, which needs only that it stays hidden. |
| RAD-096 | Satchel Charge | spell | chaos | not a seed | move and a Bomb; one Bomb is 2 damage (4 under RAD-017). |
| RAD-097 | Siren of the Shallows | unit | chaos | not a seed | [Disarm] and [Ganking]. |
| RAD-098 | Siren's Song | spell | chaos | not a seed | moves an enemy that moved; denial. |
| RAD-099 | Suave Negotiator | unit | chaos | not a seed | symmetric draw. |
| RAD-100 | The Waters' Wage | spell | chaos | lead | from face down on your turn makes three ready Gold, +2 Power net of the hide; a one-shot Power burst. It can also be the facedown card for RAD-109, if held. |
| RAD-101 | An Offer You Can't Refuse | spell | chaos | not a seed | kills a gear and gives its controller a Gold. |
| RAD-102 | Demon Shade | spell | chaos | not a seed | a [Hidden] move; a facedown card candidate for RAD-109. |
| RAD-103 | Gutter Guardian | unit | chaos | not a seed | adds a rainbow when shown off with a Hidden card; a one-shot. |
| RAD-104 | Pitiless Stalker | unit | chaos | not a seed | exhaust to stun; once a turn, stun lens. |
| RAD-105 | Reckless Innovator | unit | chaos | lead | a Gold or a draw on each exhaust; with RAD-114 Riven, Deserter it exhausts twice a turn at most, so bounded. |
| RAD-106 | The Good Stuff | gear | chaos | not a seed | discard 1 draw 3 on play, returns to hand on hold: a per-turn card engine at one battlefield, value only. |
| RAD-107 | Bedeviling Stranger | unit | chaos | not a seed | a [Hidden] bounce for crowded battlefields; a facedown card candidate for RAD-109. |
| RAD-108 | Bushwhack Trap | gear | chaos | lead | a second facedown card at the battlefield: irrelevant to RAD-109, which needs one (107.3.b), but it is the only card raising 107.3.b's occupancy. |
| RAD-109 | Evelynn, In Control | unit | chaos | SEED | `evelynn-in-control-blue-sentinel-hold`: "When I hold, if you control a facedown card here, score 1 point", the third unit that scores on its own hold, after OGN-066 Ahri, Alluring and VEN-138 Shen, and, with Ahri (who has no condition), one of two a five-body board can carry. |
| RAD-109a | Evelynn, In Control | unit | chaos | SEED | alternate printing of RAD-109, same text. `evelynn-in-control-blue-sentinel-hold`: "When I hold, if you control a facedown card here, score 1 point", the third unit that scores on its own hold, after OGN-066 Ahri, Alluring and VEN-138 Shen, and, with Ahri (who has no condition), one of two a five-body board can carry. |
| RAD-110 | Lulu, Whimsical | unit | chaos | not a seed | base Might becomes 4 on its move. |
| RAD-111 | Mechanical Bandit | gear | chaos | not a seed | a draw contest each Beginning Phase. |
| RAD-112 | Ziggs, Explosive | unit | chaos | lead | exhaust: a Bomb for 1 Energy, once a turn; feeds the Bomb chain one at a time. |
| RAD-112a | Ziggs, Explosive | unit | chaos | lead | alternate printing of RAD-112, same text. exhaust: a Bomb for 1 Energy, once a turn; feeds the Bomb chain one at a time. |
| RAD-113 | Angler Wyrm | unit | chaos | not a seed | forces an enemy unit to its battlefield; tempo. |
| RAD-114 | Riven, Deserter | unit | chaos | lead | exhaust a friendly unit to ready a unit, once a turn by its own text; the readier for RAD-043, RAD-105 and RAD-138, bounded at one. |
| RAD-114a | Riven, Deserter | unit | chaos | lead | alternate printing of RAD-114, same text. exhaust a friendly unit to ready a unit, once a turn by its own text; the readier for RAD-043, RAD-105 and RAD-138, bounded at one. |
| RAD-115 | Transpositionist | unit | chaos | not a seed | bounce and cheat a smaller unit; once a turn (its exhaust). |
| RAD-116 | Concert Poster | gear | order | not a seed | a Recruit on play and on conquer for 1 Energy. |
| RAD-117 | For Demacia! | spell | order | not a seed | [Shield 2] to a battlefield; combat. |
| RAD-118 | Herald of the Emperor | unit | order | not a seed | base Might becomes 5 this turn. |
| RAD-119 | Hunting Dog | unit | order | not a seed | [Deathknell] Bird token; doubled by RAD-017 or OGN-236 to two Birds, value only. |
| RAD-120 | Meticulous Restorationist | unit | order | lead | replays itself from the trash on each 7+ card for one Order Power; the third card of the cost-7 family with RAD-010 and RAD-030. |
| RAD-121 | One-Two Punch | spell | order | not a seed | buff and stun; one-shot. |
| RAD-122 | Party Crasher | unit | order | not a seed | discount per exhausted unit; tempo. |
| RAD-123 | Protector's Shield | gear | order | not a seed | Quick-Draw Equipment with [Tank]. |
| RAD-124 | Burn Away | spell | order | not a seed | banish a small unit or a gear and [Burn 2]. |
| RAD-125 | Dune Devourer | unit | order | not a seed | sacrifice discount; a body. |
| RAD-126 | Mournful Spirit | unit | order | lead | [Deathknell] "You may kill a unit or gear here": under RAD-017 two kills per Spirit, and a Spirit killed by a Spirit chains; Order, so it needs a Fury/Order legend (RAD-143 Iron Revenant is one). Not entered: it needs a third card to kill the first Spirit at an enemy-occupied battlefield. |
| RAD-127 | Rousing Display | spell | order | not a seed | two or four Recruits at base; tokens born at base (#48). |
| RAD-128 | Steadfast Outrider | unit | order | not a seed | +2 Might with two friends here. |
| RAD-129 | Trifarian Captain | unit | order | not a seed | digs for a cheap unit or gear on play. |
| RAD-130 | Battlefield Armorer | unit | order | not a seed | returns a dying friendly gear at a battlefield for 1 Energy: a Bomb is a token, and 186 has no hand to return it to. |
| RAD-131 | Demacian Illuminators | unit | order | not a seed | buff when friendly units die. |
| RAD-132 | Heimerdinger, Academy Instructor | unit | order | lead | replaces each unit token you play with a 3-Might Mech while at a battlefield: RAD-138's Recruits become Mechs; Mech payoffs are catalogued already. |
| RAD-133 | Jarvan IV, Royal Heir | unit | order | not a seed | [Assault], [Tank], moves a friendly unit in on attack. |
| RAD-133a | Jarvan IV, Royal Heir | unit | order | not a seed | alternate printing of RAD-133, same text. [Assault], [Tank], moves a friendly unit in on attack. |
| RAD-134 | Raucous Anthem | spell | order | not a seed | readies your units and +3 Might; one-shot, 7 Energy. |
| RAD-135 | Remember the Fallen | spell | order | not a seed | plays up to three cheap cards from the trash; a one-shot reanimation. |
| RAD-136 | Dockside Lock-Up | gear | order | not a seed | banish a unit, replay it on hold; a removal gear. |
| RAD-137 | Mordekaiser, Dominating | unit | order | not a seed | discard to kill on play and attack. |
| RAD-137a | Mordekaiser, Dominating | unit | order | not a seed | alternate printing of RAD-137, same text. discard to kill on play and attack. |
| RAD-138 | Seraphine, Not Alone | unit | order | lead | a Recruit on play and on each exhaust; with RAD-114 or the pool's readiers it exhausts twice a turn at most. |
| RAD-138a | Seraphine, Not Alone | unit | order | lead | alternate printing of RAD-138, same text. a Recruit on play and on each exhaust; with RAD-114 or the pool's readiers it exhausts twice a turn at most. |
| RAD-139 | Boy Who Shattered Time | legend | fury/mind | lead | Ekko legend: discount the next unit by 2 Energy + 1 rainbow and kill it at end of turn; tempo, not a loop. |
| RAD-140 | Chronobreak | spell | fury/mind | lead | banishes N units and replays them free for N Power: re-triggers every "When you play me" unit, one Power each, so bounded by Power. |
| RAD-141 | Hexplosives Expert | legend | fury/chaos | not a seed | Ziggs legend: one Bomb per turn for 1 Energy + 1 rainbow (its exhaust); the identity for the Bomb ENGINE, not a seed by itself. |
| RAD-142 | Hexplosive Minefield | spell | fury/chaos | lead | kills any number of friendly Bombs and plays as many back at end of turn: the repeat for the Bomb chain under one Amplifier, Ziggs Signature (103.3.d.2), left for a follow-up walk. |
| RAD-143 | Iron Revenant | legend | fury/order | not a seed | Mordekaiser legend: banish a unit or gear from the trash to add a rainbow for units or gear; a per-turn Power source. |
| RAD-144 | Realm of Death | spell | fury/order | not a seed | a fight spell. |
| RAD-145 | Lady of Clockwork | legend | calm/mind | lead | Orianna legend: a gear becomes a unit with Might equal to its cost; an animated gear can hold, but no gear prints a hold payoff. |
| RAD-146 | The Ball | gear | calm/mind | not a seed | [Deploy] Ball: draw or 2 damage on play or move; Orianna Signature. |
| RAD-147 | Pride of Nazumah | legend | calm/body | not a seed | K'Sante legend: [Assault] equal to Shield; combat Might. |
| RAD-148 | Ntofo Strikes | spell | calm/body | not a seed | Shield then damage equal to Shield; one-shot. |
| RAD-149 | The Exile | legend | calm/chaos | not a seed | Riven legend: units you play to battlefields you control enter ready; tempo. |
| RAD-150 | Blade of the Exile | gear | calm/chaos | not a seed | Equipment granting [Ganking]; Riven Signature. |
| RAD-151 | Starry-Eyed Songstress | legend | mind/order | not a seed | Seraphine legend: a 2 Energy spell discount for four exhausts; once a turn (its exhaust). |
| RAD-152 | Encore | spell | mind/order | not a seed | modal spell; one-shot. |
| RAD-153 | Agony's Embrace | legend | body/chaos | lead | Evelynn legend: draw once a turn on playing from face down; a Hidden-package value engine. |
| RAD-154 | Last Caress | spell | body/chaos | not a seed | the next unit may go to any battlefield and gets a buff. |
| RAD-155 | Exemplar of Demacia | legend | body/order | not a seed | Jarvan legend: move a unit onto a freshly deployed gear's battlefield; once a turn (its exhaust). |
| RAD-156 | Demacian Standard | gear | body/order | not a seed | [Deploy] +2 Might on attack. |
| RAD-157 | Bandle Scouts' Academy | battlefield | none | lead | a Gold on each card hidden here: one per hide, and 107.3.b allows one facedown card (two with RAD-108), so a capped resource engine. |
| RAD-158 | Black Market | battlefield | none | not a seed | two rainbow: draw 1, once a turn per player; symmetric. |
| RAD-159 | Black Rose Sanctum | battlefield | none | not a seed | a Recruit at base on the first death here each turn; symmetric. |
| RAD-160 | Cosmic Vista | battlefield | none | lead | "When you hold here, if your Rune Deck is empty, you score 1 point": a hold effect for holding here, so UNL-087 Blue Sentinel doubles it. See the Cosmic Vista section: a real point source, not yet a line that reaches 8. |
| RAD-161 | Durand Memorial | battlefield | none | not a seed | grants [Tank] on defence. |
| RAD-162 | Firelights' Hideout | battlefield | none | not a seed | [Accelerate] for the next unit after a conquer here. |
| RAD-163 | Hunters' Circle | battlefield | none | not a seed | the first unit or gear here costs 1 less; symmetric. |
| RAD-164 | Packed Amphitheater | battlefield | none | not a seed | +1 Might to champion units here. |
| RAD-165 | Rakelstake | battlefield | none | not a seed | [Predict] on the first play here; symmetric. |
| RAD-166 | Ruined Monastery | battlefield | none | not a seed | discard and channel on conquer here. |
| RAD-167 | Neeko, Blending In | unit | none | lead | Neeko: up to three extra legends added while she is on the board; a legend-ability multiplier whose interaction with 103.2.b Domain Identity needs its own walk before any line uses it. |
| RAD-168 | Boy Who Shattered Time | legend | fury/mind | not a seed | second printing of the Ekko legend (RAD-139 text); see RAD-139. |
| RAD-169 | Hexplosives Expert | legend | fury/chaos | not a seed | second printing of the Ziggs legend (RAD-141 text); see RAD-141. |
| RAD-170 | Iron Revenant | legend | fury/order | not a seed | second printing of the Mordekaiser legend (RAD-143 text); see RAD-143. |
| RAD-171 | Lady of Clockwork | legend | calm/mind | not a seed | second printing of the Orianna legend (RAD-145 text); see RAD-145. |
| RAD-172 | Pride of Nazumah | legend | calm/body | not a seed | second printing of the K'Sante legend (RAD-147 text); see RAD-147. |
| RAD-173 | The Exile | legend | calm/chaos | not a seed | second printing of the Riven legend (RAD-149 text); see RAD-149. |
| RAD-174 | Starry-Eyed Songstress | legend | mind/order | not a seed | second printing of the Seraphine legend (RAD-151 text); see RAD-151. |
| RAD-175 | Agony's Embrace | legend | body/chaos | not a seed | second printing of the Evelynn legend (RAD-153 text); see RAD-153. |
| RAD-176 | Exemplar of Demacia | legend | body/order | not a seed | second printing of the Jarvan legend (RAD-155 text); see RAD-155. |
| RAD-177 | Ekko, Revolutionary | unit | fury | not a seed | second printing of RAD-021 Ekko, Revolutionary; see RAD-021. |
| RAD-178 | K'Sante, Courageous | unit | body | not a seed | second printing of RAD-086 K'Sante, Courageous; see RAD-086. |
| RAD-179 | Aphelios, Exalted | unit | calm | not a seed | three modes on attaching an Equipment, each once a turn; bounded. |
| RAD-180 | Ezreal, Dashing | unit | mind | not a seed | combat damage equal to its Might on attack or defence, and a self-recall. |
| RAD-181 | Yone, Blademaster | unit | body | not a seed | damage to an enemy in a base after conquering an uncontrolled battlefield. |
| RAD-182 | Kayn, Unleashed | unit | chaos | not a seed | [Ganking] and no damage after two moves. |
| RAD-183 | Sett, Kingpin | unit | order | not a seed | +1 Might per buffed friendly unit; combat Might. |
| RAD-184 | Packed Amphitheater | battlefield | none | not a seed | second printing of RAD-164 Packed Amphitheater; see RAD-164. |
| RAD-R01 | Fury Rune | rune | fury | not a seed | a basic rune: no rules text. |
| RAD-R01a | Fury Rune | rune | fury | not a seed | a basic rune: no rules text. |
| RAD-R02 | Calm Rune | rune | calm | not a seed | a basic rune: no rules text. |
| RAD-R02a | Calm Rune | rune | calm | not a seed | a basic rune: no rules text. |
| RAD-R03 | Mind Rune | rune | mind | not a seed | a basic rune: no rules text. |
| RAD-R03a | Mind Rune | rune | mind | not a seed | a basic rune: no rules text. |
| RAD-R04 | Body Rune | rune | body | not a seed | a basic rune: no rules text. |
| RAD-R04a | Body Rune | rune | body | not a seed | a basic rune: no rules text. |
| RAD-R05 | Chaos Rune | rune | chaos | not a seed | a basic rune: no rules text. |
| RAD-R05a | Chaos Rune | rune | chaos | not a seed | a basic rune: no rules text. |
| RAD-R06 | Order Rune | rune | order | not a seed | a basic rune: no rules text. |
| RAD-R06a | Order Rune | rune | order | not a seed | a basic rune: no rules text. |
| RAD-SP1 | Ahri, Confident | unit | calm | not a seed | special printing of RAD-038 Ahri, Confident, the same rules text without reminder text; read as RAD-038. |
| RAD-SP2 | Akali, Brash | unit | fury | not a seed | special printing of RAD-015 Akali, Brash, the same rules text without reminder text; read as RAD-015. |
| RAD-SP3 | Evelynn, In Control | unit | chaos | not a seed | special printing of RAD-109 Evelynn, In Control, the same rules text without reminder text; read as RAD-109. |
| RAD-SP4 | Kai'Sa, Rebel | unit | mind | not a seed | special printing of RAD-063 Kai'Sa, Rebel, the same rules text without reminder text; read as RAD-063. |
| RAD-SP5 | Seraphine, Not Alone | unit | order | not a seed | special printing of RAD-138 Seraphine, Not Alone, the same rules text without reminder text; read as RAD-138. |
