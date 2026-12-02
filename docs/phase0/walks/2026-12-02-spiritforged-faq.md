# 2026-12-02 — the Riftbound Spiritforged FAQ (2026-01-14) against the catalogue: 100 verified entries re-read (#747)

Issue #747. Riot published the **Riftbound Spiritforged FAQ** on 2026-01-14:
https://playriftbound.com/en-us/news/rules-and-releases/riftbound-spiritforged-faq/. It was read on 2026-12-02 (curl of the
page, then its `__NEXT_DATA__` page data) and is pasted whole in `data/Riftbound-FAQ-Spiritforged-2026-01-14.txt`, one
sentence per line. Line numbers below are that file's. The article says of itself (lines 14 and 37):

> These clarifications will be incorporated into the next iteration of the Core Rules.
> These clarifications take effect immediately.

The precedence is the one #734 recorded for the Radiance FAQ (`docs/rules-notes/rules-findings.md`): a newer Core Rules
document takes precedence over any point where the two differ. Both Core Rules editions in the repo, 2026-07-16 and
2026-10-09, are newer than this FAQ. So an answer stands only where it agrees with the Core, or where the Core is silent,
and where it differs the Core wins and the answer is **superseded**. The Radiance FAQ (2026-10-26), which outranks
2026-10-09, names none of this FAQ's cards or topics (`data/Riftbound-FAQ-Radiance-2026-10-26.txt`, searched for every card
name below and for "token", "copy", "Repeat", "Deflect" and "Weaponmaster": two hits, both about other cards). An entry
walked on 2026-07-16 is read against that edition, and every other entry against 2026-10-09. "C10" and "C07" below mean
`data/Riftbound-Core-Rules-2026-10-09.txt` and `data/Riftbound-Core-Rules-2026-07-16.txt`.

Each question gets its ruling, its cards, the Core paragraph that agrees with it or replaces it, and the verified entries
that use those cards. Each entry gets one verdict per question: **HOLDS** (the ruling reaches the entry and its steps
agree), **CHANGES** (a step breaks on a ruling still in force), **NOT TOUCHED** (the card is named but the ruling does not
reach the entry's use) or **SUPERSEDED** (the ruling reaches the entry, the Core or Riot's current card text replaces it,
and the entry follows the replacement). This PR edits no entry. A CHANGES goes to the thinker as a finding, and the entry
is fixed in its own issue (the re-scope of 2026-12-02 on #747).

The re-read was split across four reading passes over disjoint entry lists (the Svellsongur, Aphelios and Cleave
entries; the scoring and control entries; the Might, cost and recycle entries; the play-from-deck, reflexive and errata
entries). The CHANGES and the findings below were checked again by hand against the files named. One answer differs from
an edition: Q17's count of v + 1 instances agrees with 2026-10-09 (R36 = B) and differs from the repo's 2^v reading of
2026-07-16 once one unit carries two Svellsongur (Q17 below). Every other answer agrees with the Core, is Riot's current
card text, or (Q18) stands where the Core is silent. No census entry pinned to 2026-07-16 puts two Svellsongur on one
unit, so no verdict is SUPERSEDED.

## What was counted

- **27 questions.** The article has 27 questions, each labelled "Q:" (`grep -c '^Q:'` prints `27`), plus one section
  with no "Q:" label: "Falling Star, Icathian Rain, and Deflect" (lines 61–128), called **E1** below. The 27 labels ask
  44 question sentences, and `grep -c '?' data/Riftbound-FAQ-Spiritforged-2026-01-14.txt` prints `45`: the 45th is inside
  an answer (line 475, "not even “is it no more than 1?”"). The file's article text is 4,523 words and, with whitespace
  ignored, character for character the page data's rich text (checked 2026-12-02).
- **39 card names, 46 base codes.** Every card whose `data/cards.json` name occurs in the article, matched whole-word and
  case-sensitive. One hit is left out: the Recruit token (`VEN-T04`), which the article uses only as filler in the Q20
  example (lines 532–534), as the Origins walk did. Tokens are never in `uses`, so the Gold codes add no entry.

| Card name | Base codes | FAQ lines |
|---|---|---|
| Aphelios, Exalted | `RAD-179` `SFD-049` `SFD-224` | 513 |
| Arise! | `SFD-198` | 200 |
| Blast Corps Cadet | `SFD-013` | 562 |
| Blind Fury | `OGN-025` | 132 |
| Blood Rush | `SFD-003` | 227, 229, 236 |
| Cleave | `OGN-004` | 498 |
| Convergent Mutation | `OGN-108` | 232 |
| Deathgrip | `SFD-163` | 249, 251, 254, 261 |
| Draven, Audacious | `SFD-148` | 438 |
| Edge of Night | `SFD-139` | 274, 278, 288 |
| Ezreal, Prodigy | `SFD-149` `VEN-SP5` | 551, 555, 560 |
| Falling Star | `OGN-029` | 61, 71, 80, 118 |
| Find Your Center | `OGN-047` | 601, 605 |
| Forgotten Monument | `SFD-209` | 397, 402, 403, 405 |
| Frigid Touch | `SFD-066` | 541 |
| Gold | `SFD-T03` `UNL-T05` | 471, 477 |
| Hostile Takeover | `SFD-202` | 575, 579, 586 |
| Icathian Rain | `OGN-248` | 61, 71, 94, 118 |
| Janna, Savior | `SFD-053` | 300, 311 |
| Jax, Unmatched | `SFD-054` | 321, 323, 325, 330 |
| Kato the Arm | `SFD-112` | 342, 344, 351 |
| Pickpocket | `SFD-074` | 467, 471, 477 |
| Promising Future | `OGN-115` | 132 |
| Reinforce | `OGN-062` | 179 |
| Rek'Sai, Swarm Queen | `SFD-170` | 142 |
| Rell, Magnetic | `SFD-024` | 211 |
| Renata Glasc, Mastermind | `SFD-088` | 407 |
| Rumble, Hotheaded | `SFD-026` | 481, 485 |
| Stormbringer | `OGN-250` | 586 |
| Stupefy | `OGN-095` | 524, 533 |
| Svellsongur | `SFD-059` | 494, 498, 501, 507, 508, 514 |
| Temporal Portal | `SFD-078` | 595, 601 |
| Tianna Crownguard | `SFD-060` | 368, 387 |
| Trifarian War Camp | `OGN-294` | 532, 534 |
| Tryndamere, Barbarian | `OGN-034` | 375 |
| Void Burrower | `SFD-187` `SFD-243` | 155 |
| Void Rush | `SFD-188` | 167 |
| Yone, Blademaster | `RAD-181` `SFD-116` `SFD-233` | 410, 423 |
| Zhonya's Hourglass | `OGN-077` | 256 |

- **100 verified entries.** On master `33ccac9`, 100 of the 748 verified entries have at least one `uses[].card` among
  those 46 bases. 48 are walked on 2026-07-16 and 52 on 2026-10-09. The re-read started on `86cef45`, where the same
  command printed the same 100 ids; #795 (`709e068`) then moved eight of them to 2026-10-09
  (`abandoned-hall-stupefy-swing`, `dune-surfer-ignore-tank-one-way`, `garen-cleave-dominus-double-assault`,
  `petty-officer-cleave-assault-four`, `rell-magnetic-purifier-assault-stack`, `sivir-ambitious-frigid-touch-excess`,
  `tryndamere-thousand-tailed-watcher-shrink`, `vi-hotheaded-excess-threshold`). Their rows were read again against the
  merged text: the changes are paragraph renumbers to 2026-10-09 and a few words around them (" at least" dropped from three
  notes), none of which this FAQ's questions reaches, and no verdict moved. The command:

```
jq -r --arg b "OGN-004 OGN-025 OGN-029 OGN-034 OGN-047 OGN-062 OGN-077 OGN-095 OGN-108 OGN-115 OGN-248 OGN-250 OGN-294 RAD-179 RAD-181 SFD-003 SFD-013 SFD-024 SFD-026 SFD-049 SFD-053 SFD-054 SFD-059 SFD-060 SFD-066 SFD-074 SFD-078 SFD-088 SFD-112 SFD-116 SFD-139 SFD-148 SFD-149 SFD-163 SFD-170 SFD-187 SFD-188 SFD-198 SFD-202 SFD-209 SFD-224 SFD-233 SFD-243 SFD-T03 UNL-T05 VEN-SP5" '($b|split(" ")) as $B | .combos[] | select(.status=="verified") | select(any(.uses[].card|ascii_upcase; . as $c | $B|index([$c]))) | .id' data/combos.json | wc -l
```

  It prints `100`, and the verdicts below have one line for each of those ids.
- **The errata are already in the data.** The 13 cards the FAQ revises for Spiritforged's sake each have a
  `data/errata.json` entry with `effective` 2026-01-14 (Arise!, Blood Rush, Deathgrip, Edge of Night, Janna, Jax, Kato,
  Rek'Sai, Rell, Tianna, Void Burrower, Void Rush, Yone), and `data/cards.json` carries each revised text. Reinforce's
  gallery text already reads "You may banish a unit from among them, then play it". The entries below are read against
  that current text.

## The questions

### E1. Falling Star, Icathian Rain, and Deflect (FAQ lines 61–128)
Cards: `OGN-029 Falling Star`, `OGN-248 Icathian Rain`. Dave Guskin withdraws the reflexive reading the Origins FAQ gave
the two spells:

> For those reasons, we're changing these two cards to work the way other spells work and the way we think players want them to work—that is, you pick all the targets up front, the other player can react before any of it resolves, and then each of the units affected take the damage on resolution. (line 75)

The revised texts (lines 80–107) are "Deal 3 to a unit." twice and "Deal 2 to a unit." six times, each followed by
"(You can choose different units.)". `data/cards.json` has the instructions (OGN-029 "Deal 3 to a unit." twice, OGN-248
"Deal 2 to a unit." six times) but not the reminder line; see the findings. This is the reading the Origins walk's Q57
already applied when it called the reflexive answer superseded: each "Deal" instruction picks its own unit when the spell
is put on the chain (C10 355.14.b), and nothing goes on the chain a second time. AGREES, and it is now Riot's own text.

The rules errata (lines 122–128) revise "Rule 735.1.c" so that Deflect is paid "for each time they choose me". The
number is an older edition's. Both editions in the repo carry the revised text at 809.1.c: "It is functionally short for
"Spells and abilities an opponent controls that target [me/this] cost an amount of Power equal to [Deflect Value] more to
play as an additional cost for each time they choose [me/this]."" (identical in C07 and C10). AGREES.

Reaches:
- `icathian-rain-annie-ravenborn-six-deal-actions`: HOLDS. Step 5: "24 damage, in six independent instructions" against FAQ line 76: "You can still choose the same unit or different units for each choice.". Six separate Deal choices, same or different units, as the step says; no Deflect unit appears in the entry, so the per-choice Deflect tax is NOT TOUCHED (if all six chose one Deflect body the cost would be paid six times). [Core C10: 809.1.c "an amount of Power equal to [Deflect Value] more to play as an additional cost for each"]
- `immortal-phoenix-falling-star-cleanup-attribution`: HOLDS. Step 3: "Its two 'Deal 3' instructions each choose a target" against FAQ line 75: "you pick all the targets up front, the other player can react before any of it resolves, and then each of the units affected take the damage on resolution". Non-reflexive Falling Star deals both Deal 3s on resolution and both units die at the Cleanup, so 428.5.c attributes both kills to the spell directly; the Core's reflexive 'Do this twice' example under 428.5.d is no longer Falling Star's shape, but no step relies on it.
- `ravenborn-tome-falling-star-two-deal-actions`: HOLDS. Step 4: "its second is a separate Deal action with its own choice" against FAQ line 76: "You can still choose the same unit or different units for each choice.". Falling Star is no longer reflexive (FAQ 75: all targets chosen up front, damage on resolution), which is what the step and the 715.2 arithmetic already assume: Bonus Damage per Deal action, 5 and 5.

### Q1. Banish before playing from the deck: Rek'Sai, Void Burrower, Void Rush, Reinforce (line 132)
Cards: `SFD-170 Rek'Sai, Swarm Queen`, `SFD-187`/`SFD-243 Void Burrower`, `SFD-188 Void Rush`, `OGN-062 Reinforce`; the
question also names `OGN-115 Promising Future` and `OGN-025 Blind Fury`, whose banish errata came with the Origins FAQ.

> This is mostly a bookkeeping thing—banishing the card ensures that the game has a place to put the card until it’s actually played, and a place to send the card back to if it can’t be played for whatever reason. (line 136)

The revised texts (lines 142–185) are the current `data/cards.json` texts word for word ("You may banish one, then play
it."; Reinforce: "You may banish a unit from among them, then play it, reducing its cost by :rb_energy_5:."). In force as
card text.

Reaches:
- `blind-fury-kennen-deck-theft`: HOLDS. Step 2: "banish it and play it ignoring its cost" against FAQ line 132: "received errata to banish those cards before playing them". The entry already banishes the opponent's revealed card before playing it, which is the current card text ('Choose one and banish it, then play it, ignoring its cost').
- `promising-future-force-deck`: HOLDS. Step 1: "both players pick one of their top 5 and play it, ignoring Energy" against FAQ line 132: "received errata to banish those cards before playing them". The step paraphrases the pre-errata wording (no banish, no recycle of the rest), which is the known step/uses mismatch; FAQ 137 says these cards work the same 99% of the time, so nothing in the Forge of the Future recycle loop changes.
- `promising-future-time-warp-queue`: HOLDS. Step 3: "You banish OGN-122 Time Warp" against FAQ line 136: "banishing the card ensures that the game has a place to put the card until it’s actually played". The entry already banishes before playing and this FAQ does not touch the queue order; loose wording (see the findings): step 6 'has nothing to do, since the card is already in Banishment' is loose, because a card played from Banishment is on the chain while it resolves (the outcome, Time Warp ending in Banishment, is the same).
- `reinforce-tasty-faefolk-cheat-into-play`: HOLDS. Step 2: "Banish Tasty Faefolk from among them and play it, reducing its cost by 5 Energy: 7 becomes 2" against FAQ line 184: "You may banish a unit from among them, then play it, reducing its cost by [5].". Banish-then-play and the 5 Energy reduction match the revised text (Tasty Faefolk costs 7), and step 5's recycle of the other four matches FAQ 185 'Recycle the remaining cards.'
- `reksai-undertitan-reveal`: HOLDS. Step 1: "banish one, then play it" against FAQ line 147: "You may banish one, then play it.". The entry reads the optional banish-then-play as one package and declines it, which matches the current card text, so both revealed Undertitans take the 'Recycle the rest' branch (FAQ 149).
- `void-burrower-play-from-deck`: HOLDS. Step 3: "banish it and play it for 3 Energy + 1 Power" against FAQ line 160: "You may banish one, then play it.". The entry already banishes then plays, and the prices are right for a card played from anywhere other than hand: Drag Under 5 less 2 is 3 Energy, Void Drone 3 less 2 is 1.
- `void-rush-undertitan-accelerate`: HOLDS. Step 4: "Banish the Undertitan and play it for 4 Energy + 1 Power (E6 reduced by E2)" against FAQ line 172: "You may banish one, then play it, reducing its cost by [2].". Banish, play and the 2 Energy reduction all match the revised text, and step 5 'Draw the card you did not banish.' matches FAQ 173 'Draw any you didn't banish.'

### Q2. Reflexive triggers: Arise!, Rell, Magnetic (line 191)
Cards: `SFD-198 Arise!`, `SFD-024 Rell, Magnetic`. The revised texts carry "Then do this: Ready up to two of them." and
"If you do, then do this: Attach it to me." (lines 204–218), which are the current `data/cards.json` texts. C10 388.1:
"Reflexive Triggers can be recognized by the phrase “Do this:” or “Do one of the following:”." In force as card text.

Reaches:
- `arise-renata-all-ready`: HOLDS. Step 3: "not just the two the spell would have readied" against FAQ line 205: "Then do this: Ready up to two of them.". Renata makes every token enter ready, so the reflexive 'Ready up to two of them' is redundant, as the step says; it omits only 'up to'.
- `arise-sand-soldiers-plaza`: HOLDS. Step 3: "the spell readies two of them" against FAQ line 205: "Then do this: Ready up to two of them.". The step drops 'up to' and the fact that the ready is a separate reflexive chain item, but the nine tokens enter at the Plaza before it and the Hold line never reads which two are ready.
- `rell-magnetic-purifier-assault-stack`: HOLDS. Step 3: "attach it to her by the trigger's own instruction" against FAQ line 218: "If you do, then do this: Attach it to me.". The attach is the reflexive follow-up, an effect and not an [Equip] activation, so no Equip cost applies; the step omits that it is a separate chain item with an opponent response window after the Dirk resolves (see the findings).
- `rell-magnetic-recurve-bow-per-attack`: HOLDS. Step 2: "her 'Attach it to me' then put it on her" against FAQ line 218: "If you do, then do this: Attach it to me.". The entry already treats the attach as a follow-up after the gear has resolved to base, with an opponent priority window in between, which is the order the reflexive item gets (the gear is finalized first and resolves at once).

### Q3. Blood Rush, "this turn" (line 229)
Card: `SFD-003 Blood Rush`. Revised: "Give a unit [Assault 2] this turn." (line 244), the current `data/cards.json` text.
In force as card text.

Reaches:
- `convergent-mutation-might-transfer`: HOLDS. Step 4: "The second unit keeps that Might for the rest of the turn." against FAQ line 232: "Like Convergent Mutation in Origins, the phrase “this turn” was accidentally omitted.". Convergent Mutation's current text reads 'This turn, increase its Might to the Might of another friendly unit', which is the duration the step uses; it is the precedent for Blood Rush, not a change to this entry.
- `lucian-gunslinger-farron-blood-rush-assault-as-damage`: HOLDS. Step 2: "for a second execution: [Assault 2] twice" against FAQ line 244: "Give a unit [Assault 2] this turn.". The entry's own note quotes the revised text and spends the Assault on the same turn's attack (steps 4 and 5); Farron's permanent instance is a separate source summed by 807.2.

### Q4. Deathgrip: cost or target? (line 251)
Cards: `SFD-163 Deathgrip`; `OGN-077 Zhonya's Hourglass` is named as a replacement.

> This errata establishes that 1) the friendly unit is a target, not a cost; 2) it is chosen along with the other friendly unit and killed as the spell resolves; 3) if you don’t actually kill it for any reason, either because it’s no longer a legal target or because you replaced its death with an effect like Zhonya’s Hourglass, you do not give the second friendly unit any Might. (line 256)

The revised text (lines 265–270) is the current one. C10 359.3.e.14.b's example: "Deathgrip reads “Kill a friendly
unit. If you do, give +[M] equal to its Might to another friendly unit this turn.” If the friendly unit in question is not
killed by Deathgrip because its death is replaced with another event, the later linked instruction will not execute
because “if you do” directly references the game action." The same example is in C07. AGREES.

Reaches:
- `cruel-patron-zhonyas-cost-paid-without-the-death`: HOLDS. Step 5: "The Hourglass replaces the death: it kills itself instead and heals, exhausts and recalls the nominated unit." against FAQ line 256: "because you replaced its death with an effect like Zhonya’s Hourglass". The FAQ agrees a Zhonya's replacement means no kill happened; its errata moves only Deathgrip's kill from cost to target, while Cruel Patron's kill stays an additional cost on the card, so 357.2.a still counts it paid.
- `grand-duelist-fiora-mighty-crossings`: HOLDS. Step 2: "Deathgrip (2 Energy) kills a friendly body and moves its whole Might onto another and draws 1" against FAQ line 268: "If you do, give +[M] equal to its Might to another friendly unit this turn.". The step treats the kill as the spell's own effect with the Might as its payoff and the draw separate, as the errata does; 'moves' is loose (the other unit gains Might equal to the dead unit's) but the crossing arithmetic is unchanged. [Core C10: 359.3.e.14.b "Deathgrip reads “Kill a friendly unit. If you do, give +[M]"]
- `loyal-poro-deathgrip-kill-instruction-snapshot`: HOLDS. Step 7: "a heal-exhaust-recall replacement means the kill did not happen, so 359.3.e.14.b withholds the +Might" against FAQ line 256: "you do not give the second friendly unit any Might". Choosing the Poro as 'the friendly unit to kill' at play (step 2) and a kill on resolution match the errata, and the shielded-body warning matches it; the step does not add that Deathgrip still draws 1 in that case (FAQ 257), a soft omission. [Core C07: 359.3.e.14.b "Deathgrip reads “Kill a friendly unit. If you do, give +[M]"]
- `spectral-centaur-deathgrip-reaction-spike`: HOLDS. Step 4: "Deathgrip gives the Centaur +Might equal to the killed unit's Might this turn, and draws you 1." against FAQ line 268: "If you do, give +[M] equal to its Might to another friendly unit this turn.". The step matches the revised text and does not treat the kill as a cost; step 3 'Kill your other unit.' omits that the unit is a target chosen at play and killed on resolution (FAQ 256), so a response that removes it gives no Might but still draws 1 (see the findings). [Core C10: 359.3.e.14.b "Deathgrip reads “Kill a friendly unit. If you do, give +[M]"]
- `whiteflame-last-stand-zhonyas-double-might`: HOLDS. Step 5: "Zhonya's Hourglass replaces the death: the Hourglass is killed instead" against FAQ line 256: "because you replaced its death with an effect like Zhonya’s Hourglass". The FAQ names Zhonya's as the replacement that means the unit was not killed; the entry uses it on a 816.1.b kill with no linked 'if you do' rider, so nothing is withheld.

### Q5. Edge of Night's auto-attach (line 276)
Card: `SFD-139 Edge of Night`. Revised: "When you play this from face down, attach it to a unit you control (here)." (line
294), the current text. "The Hidden rules still require that you choose a unit at the battlefield where you played it
from face down." (line 283) agrees with 811.1.d: "Some choices made while playing a card from facedown are restricted to
the battlefield where it was hidden." (C10; C07 says "from Hidden"). AGREES.

Reaches:
- `ember-monk-edge-of-night`: HOLDS. Step 4: "Its own play trigger attaches it to a unit you control here" against FAQ line 294: "When you play this from face down, attach it to a unit you control (here).". FAQ 283 'The Hidden rules still require that you choose a unit at the battlefield where you played it from face down.' is what the step does (the Monk stands at the battlefield where the card was hidden), and FAQ 282 says the card works exactly as before.

### Q6. Janna, Savior without an enemy unit (line 302)
Card: `SFD-053 Janna, Savior`. "Triggered abilities in Riftbound can’t be placed on the chain unless all required targets
can be chosen." (line 304) is 355.8: "In order to put a spell or ability on the chain, valid choices must be made for all
targets." (both editions). The errata's "move up to one enemy unit" (line 317) is the current text. AGREES.

Reaches:
- `janna-overzealous-empty-the-attack`: NOT TOUCHED. Step 3: "play Janna at Reaction speed to that battlefield" against FAQ line 317: "When you play me, heal your units here, then move up to one enemy unit from here to its base.". An enemy attacker is at the battlefield when her trigger is placed, so the 'up to one' errata, which only matters when no enemy is present, does not change how the step uses her.

### Q7. Jax, Unmatched and Quick-Draw (line 323)
Card: `SFD-054 Jax, Unmatched`. Revised: "Your Equipment everywhere have [Quick-Draw]." with the reminder "(Each gains
[Reaction]. When you play it, attach it to a unit you control.)" (lines 336–338), the current text. In force as card text.

Reaches:
- `aphelios-jax-quickdraw-attach`: HOLDS. Step 1: "Play Doran's Shield (1E) with Quick-Draw: attach it to Aphelios" against FAQ line 336: "Your Equipment everywhere have [Quick-Draw].". The use note already carries the post-errata wording and the free attach is Quick-Draw's play trigger (FAQ 338 'When you play it, attach it to a unit you control.'), so no Equip is paid.
- `jax-unmatched-last-rites-quickdraw-deletes-nonresource-equip`: HOLDS. Step 1: "Your Equipment everywhere have [Quick-Draw]" against FAQ line 336: "Your Equipment everywhere have [Quick-Draw].". The entry quotes the post-errata wording ('your hand included') and step 3's attach on play is the fix FAQ 338 describes, 'When you play it, attach it to a unit you control.'
- `ornns-forge-jax-free-equipment`: HOLDS. Step 2: "every gear in hand, on the board and in the deck now has [Quick-Draw]" against FAQ line 336: "Your Equipment everywhere have [Quick-Draw].". The entry reads Jax as a static over 'everywhere' (post-errata) and step 4 attaches through Quick-Draw's play trigger (FAQ 338); 'every gear' is wider than 'Equipment' (see the findings), harmless because Doran's Shield is Equipment.

### Q8. Kato the Arm and "another" (line 344)
Card: `SFD-112 Kato the Arm`. Revised: "give another friendly unit my keywords and +[M] equal to my Might this turn" (line
357), the current text. In force as card text. No verified entry uses Kato.

Reaches: no verified entry. The one catalogued line with Kato, `svellsongur-kato-the-arm-keyword-spread`, is a candidate.

### Q9. Kato gives current keywords and Might, locked in (line 361)
Card: `SFD-112`. "Later changes to Kato don’t matter; what the unit gets is locked in as the ability resolves." (line
366). C10 479.4.b makes a non-passive arithmetic effect "“remembered” at that limited level for the duration of its
effect. This process is called “snapshotting.”" AGREES. No verified entry uses Kato.

Reaches: no verified entry (as Q8).

### Q10. Tianna Crownguard: conquer, hold, the final point (line 370)
Cards: `SFD-060 Tianna Crownguard`; `OGN-034 Tryndamere, Barbarian` is named for "score points".

> Tianna is solely concerned with points and doesn’t interfere with the process of conquering or holding battlefields. (line 377)
> You can even draw a card if you conquer a battlefield and can’t score because it’s the final point and you haven’t scored every battlefield yet. (line 379)

The revised text, "While I'm at a battlefield, opponents can't gain points." (line 393), is the current one. The FAQ calls
the "gain points" sense "underdeveloped in the current rules" (line 382); C10 has since written it down. 470.1: "Scoring is
a distinct process from Gaining Points. Scoring may result in a player Gaining Points, but the two are not intrinsically
linked." 470.2: "Card text will refer to the process of Gaining Points in the following way: “Score X points.” The “score”
in this text does not refer to the process of Scoring." 473.1.b.1: "If the player has not Scored every Battlefield this
turn, that player draws a card instead." AGREES. (C07 has no 470.1/470.2; its 471 is "When a player Scores, two things
occur:".)

Reaches:
- `angle-shot-battleaxe-tryndamere-excess`: HOLDS. Step 6: "scores 1 point, a 194.1.c Gain under R2 = A on top of the Conquer's own Score." against FAQ line 375: "You can score battlefields; you can also score points, as on cards like Tryndamere, Barbarian."
- `counter-strike-tianna-crownguard-in-place-save`: HOLDS. Step 1: "'While I'm at a battlefield, opponents can't gain points' is live." against FAQ line 393: "While I'm at a battlefield, opponents can't gain points." The wording is the current errata text, and the prerequisites carry "the opponent still CONQUERS and every Conquer Effect they control still fires" (FAQ line 378). [Core: C07 383.4.c.2.c]. One miscount in its notes: "194.1 lists three separate ways to gain a point". See the flag list.
- `garen-cleave-dominus-double-assault`: HOLDS. Step 6: "you score 1 point (194.1.c; R2 = A makes that a point Gain by ability, not a 471 Score)" against FAQ line 375: "You can score battlefields; you can also score points, as on cards like Tryndamere, Barbarian."
- `noxian-guillotine-legion-bloodless-fork`: HOLDS. Step 3: "take both the Conquer point and his excess-damage point" against FAQ line 375: "You can score battlefields; you can also score points, as on cards like Tryndamere, Barbarian." The two points are counted as two separate gains.
- `switcheroo-pouty-poro-tryndamere-excess-swing`: HOLDS. Step 6: "you score 1 point (194.1.c; R2 = A makes that a point Gain by ability, not a 469 Score)" against FAQ line 375: "You can score battlefields; you can also score points, as on cards like Tryndamere, Barbarian." The entry's 469-Score versus 194.1.c-Gain split is the FAQ's two meanings of "score".
- `tianna-guardian-angel-forge-god-lock`: HOLDS. Step 3: "From the moment she is AT it, 'opponents can't gain points'." against FAQ line 393: "While I'm at a battlefield, opponents can't gain points." This is the current errata wording. The entry's prerequisites carry the same "the opponent still CONQUERS and every Conquer Effect they control still fires" line as FAQ 378.
- `tianna-wildclaw-point-lock`: HOLDS. Step 2: "the opponent gains no points from holding, conquering, a point-granting ability or your Burn Out (194.1)" against FAQ line 377: "Tianna is solely concerned with points and doesn’t interfere with the process of conquering or holding battlefields." The entry's prerequisites also say: "the opponent still CONQUERS and every Conquer Effect they control still fires". FAQ line 378: "You can still conquer and hold battlefields and get your conquer and hold triggers."
- `trinity-tryndamere-both-phases-chain`: HOLDS. Step 3: "FOUR POINTS, and 194.1.c makes three of them ability Gains that 470's cap never sees (R2 = A)." against FAQ line 375: "You can score battlefields; you can also score points, as on cards like Tryndamere, Barbarian." The entry keeps the Hold's own Score separate from the three ability Gains.
- `tryndamere-brambleback-conquer`: HOLDS. Step 4: "The eight ability points are Gains by ability (R2 = A), so 470's once-per-battlefield cap does not touch them" against FAQ line 375: "You can score battlefields; you can also score points, as on cards like Tryndamere, Barbarian." The entry separates his "score 1 point" gains from the battlefield's own Score, as the FAQ does.
- `tryndamere-call-to-glory-trapping-grounds`: HOLDS. Step 5: "Tryndamere's trigger sees 11 >= 5 and you gain 1 point (194.1.c)." against FAQ line 375: "You can score battlefields; you can also score points, as on cards like Tryndamere, Barbarian." The point is a 194.1.c Gain.
- `tryndamere-hextech-gauntlets-enforcer`: HOLDS. Step 5: "Tryndamere scores 1 point (194.1.c, R2 = A)" against FAQ line 375: "You can score battlefields; you can also score points, as on cards like Tryndamere, Barbarian." Same separation of point Gain from battlefield Score.
- `tryndamere-isolate-excess-lever`: HOLDS. Step 8: "Tryndamere's trigger then checks 5 or more excess, finds it, and 194.1.c gains a second point by" against FAQ line 375: "You can score battlefields; you can also score points, as on cards like Tryndamere, Barbarian." The entry quotes C10 468.3.a for the combat win correctly.
- `tryndamere-thousand-tailed-watcher-shrink`: HOLDS. Step 6: "194.1.c gains you a point on top of the Conquer's own." against FAQ line 375: "You can score battlefields; you can also score points, as on cards like Tryndamere, Barbarian."
- `vi-hotheaded-excess-threshold`: HOLDS. Step 6: "Tryndamere conquers, his clause sees 5 or more excess, and he scores 1 point on top of the Conquer's own (R2 = A, 473.1)." against FAQ line 375: "You can score battlefields; you can also score points, as on cards like Tryndamere, Barbarian." His point is a separate Gain on top of the battlefield Score.
- `warden-tianna-base-lock`: HOLDS. Step 1: "opponents gain no points by any of the four routes of 194.1" against FAQ line 377: "Tianna is solely concerned with points and doesn’t interfere with the process of conquering or holding battlefields." The entry's prerequisites state "the opponent still CONQUERS and every Conquer Effect they control still fires" (FAQ line 378). [Core: C07 383.4.c.2.c "If the act of gaining one point from Conquering is negated or replaced in any way, the Conquer Effect will still trigger."] C07 468.1 ("Every instance of Scoring is also an instance of Gaining points") is replaced in C10 by 470.1 ("Scoring is a distinct process from Gaining Points."). The entry's conclusions agree with both.

### Q11. Forgotten Monument (line 397)
Cards: `SFD-209 Forgotten Monument` ("Players can't score here until their third turn."); `SFD-088 Renata Glasc,
Mastermind` is named for "extra" points.

> Forgotten Monument completely prevents the process of scoring there. (line 405)
> “Extra” points such as those from Renata Glasc, Mastermind are unaffected. (line 407)

C10 470.3: "Card text will refer to the process of Scoring using the word “score” without referring to some number of
points. This does refer to the process of Scoring." 473.2 triggers conquer and hold abilities only when a battlefield is
Scored. AGREES. No verified entry uses Forgotten Monument.

Reaches:
- `heimerdinger-renata-remote-score`: HOLDS. Step 3: "Pay 4 Energy + 4 Mind Power and exhaust HEIMERDINGER: 1 point (194.1.c, not capped by 472)." against FAQ line 407: "“Extra” points such as those from Renata Glasc, Mastermind are unaffected." The entry treats the borrowed Renata ability as an ability Gain outside Scoring. No Forgotten Monument.
- `power-nexus-sentinel-renata-mastermind`: HOLDS. Step 4: "spend four of the six rainbow on Renata's Mind Power, exhaust her: score 1." against FAQ line 407: "“Extra” points such as those from Renata Glasc, Mastermind are unaffected." The entry's notes class it as an ability Gain with no 470 cap (R2 = A). No Forgotten Monument.
- `renata-mastermind-points`: HOLDS. Step 3: "score 1 point (ability-granted, not capped by rule 470)" against FAQ line 407: "“Extra” points such as those from Renata Glasc, Mastermind are unaffected." The entry treats her point as an ability Gain outside the Scoring process, which is what FAQ 407 calls an "extra" point. Forgotten Monument (SFD-209) is not in this entry (grep count 0).
- `renata-time-warp-ekko-refresh`: HOLDS. Step 10: "exhaust Renata — the eighth point." (also Step 6: "Renata, Mastermind: 4 Energy + 4 Mind Power, exhaust — score 1.") against FAQ line 407: "“Extra” points such as those from Renata Glasc, Mastermind are unaffected." The entry's notes say 471.1.b's Final Point clause never touches Renata's ability Gain, so it is an extra point and not a Score. No Forgotten Monument here.
- `counter-strike-tianna-crownguard-in-place-save`: NOT TOUCHED. Step 1 against FAQ line 402: "Forgotten Monument works differently from Tianna, and we agree that’s confusing." No Forgotten Monument in the entry.
- `jayce-mesmerize-renata`: NOT TOUCHED. Step 1: "pay 4E + 4 Mind Power, exhaust — score 1." against FAQ line 407: "“Extra” points such as those from Renata Glasc, Mastermind are unaffected." Same as bubble-bot: Renata's activated point is filler, with no Forgotten Monument and no classification claim.
- `jhin-virtuoso-ekko-malzahar-vi`: NOT TOUCHED. Step 5: "Renata scores 1; Comedy readies her" against FAQ line 407: "“Extra” points such as those from Renata Glasc, Mastermind are unaffected." Renata's point only feeds a repeat loop; the entry makes no scoring-versus-gaining claim and uses no Forgotten Monument.
- `renata-bubble-bot-ready`: NOT TOUCHED. Step 1: "pay 4 Energy + 4 Mind Power and exhaust — score 1." against FAQ line 407: "“Extra” points such as those from Renata Glasc, Mastermind are unaffected." Renata is only the point source here: the step never classifies the point and no Forgotten Monument is present. Nothing in the step contradicts FAQ 407.
- `tianna-guardian-angel-forge-god-lock`: NOT TOUCHED. Step 3 against FAQ line 402: "Forgotten Monument works differently from Tianna, and we agree that’s confusing." No Forgotten Monument in the entry.
- `tianna-wildclaw-point-lock`: NOT TOUCHED. Step 2 against FAQ line 402: "Forgotten Monument works differently from Tianna, and we agree that’s confusing." No Forgotten Monument in the entry. Its Tianna reading (triggers still fire, points are blocked) is the one FAQ 405-406 contrasts with Monument.
- `warden-tianna-base-lock`: NOT TOUCHED. Step 1 against FAQ line 402: "Forgotten Monument works differently from Tianna, and we agree that’s confusing." No Forgotten Monument in the entry.

### Q12. Yone, Blademaster (line 412)
Card: `SFD-116`/`SFD-233`/`RAD-181 Yone, Blademaster`. Revised: "When I conquer a battlefield that was uncontrolled, deal
damage equal to my Might to an enemy unit in a base." (line 429), the current text of all three printings. In force as card
text.

Reaches:
- `stare-down-yone-blademaster-base-strike`: HOLDS. Step 4: "The Cleanup strips the opponent's Control (323.6). The battlefield is now unoccupied and uncontrolled" against FAQ line 417: "We’re tweaking his text to cue off the control status of the battlefield immediately before conquering it." The battlefield is uncontrolled before Yone arrives, so "was uncontrolled" (FAQ line 429: "When I conquer a battlefield that was uncontrolled, deal damage equal to my Might to an enemy unit in a base.") is true. Step 6: "Everyone passes, 348.2.a establishes Control, 348.2.a.1 makes it a Conquer and 471.1 pays the point." is the noncombat-showdown conquer of FAQ line 418: "This means that he works as intended, triggering at the end of a noncombat showdown in which he conquers." Step 7: "Yone deals 7 to a chosen enemy unit in a base" matches the current text. No "open battlefield" wording in the entry (grep).

### Q13. What it means to win or lose a combat (line 442)
Card: `SFD-148 Draven, Audacious` ("The first time I win a combat each turn, you score 1 point.").

> * If neither player has units remaining at the battlefield or both players have units remaining, combat is a tie. (line 449)
> * If only one player has units remaining at the battlefield, that player wins the combat and the other player loses. (line 452)

C10 468.3.a: "A Player has won a combat if they received either the attacker or defender designation and are the only
Player that has units remaining at this battlefield during this step." 468.3.d: "There is “No Result” if units were
recalled during step 3d of the Combat Cleanup, if both Players have units present during this task, or if neither player
has units present during this task." (C07 466.3.a and 466.3.d.) The FAQ's "tie" is the Core's "No Result". AGREES.

Reaches:
- `ahri-draven-wildclaw-calm-chaos-opposite-boards`: HOLDS. Step 7: "466.3.c - 'Units at this battlefield inherit the same combat result as their controllers' - gives the win to every Draven present" against FAQ line 452: "* If only one player has units remaining at the battlefield, that player wins the combat and the other player loses."
- `draven-glorious-executioner-point`: HOLDS. Step 2: "Win the combat (the legend spells out the condition: 'You win if only your units remain after combat')." against FAQ line 452: "* If only one player has units remaining at the battlefield, that player wins the combat and the other player loses." The entry's win condition is the FAQ's. Step 3: "Draven's first win of the turn scores 1 point" against FAQ line 453: "Draven triggers if he’s among the units that survive."
- `draven-rebuke-bloodless-combat`: HOLDS. Step 6: "466.3.a: you are the only player with units remaining, so you WON the combat. Draven's first win of the turn scores 1 point and the legend draws 1." against FAQ line 456: "If you killed or removed all the opposing units with spells and abilities before Draven had to throw any punches, he still wins." Step 5: "They do not, so the damage step never becomes Outstanding and Draven takes nothing." against FAQ line 455: "It doesn’t matter whether combat damage was actually dealt, only that there was a combat showdown and only your units were left after combat damage." The entry's bloodless win by default matches the FAQ and C07 466.3.a.
- `draven-yasuo-battle-mistress-contested-chain`: HOLDS. Step 4: "466.3.a gives you the win at each; 466.3.c passes that result to every Draven present" against FAQ line 452: "* If only one player has units remaining at the battlefield, that player wins the combat and the other player loses." The result is passed to each Draven as C07 466.3.c says.
- `ivern-arena-draven-chaos-order-chain`: HOLDS. Step 8: "466.3.a gives you the combat, 466.3.c - 'Units at this battlefield inherit the same combat result as their controllers' - hands it to Draven, and his first win of the turn Gains the eighth point." against FAQ line 452: "* If only one player has units remaining at the battlefield, that player wins the combat and the other player loses." Step 7: "finds the defending side empty, so no damage step happens and Draven cannot die" against FAQ line 455 (win without damage dealt). The entry's No Result remark follows C07 466.3.d.

### Q14. Draven and the conquer point (line 461)
Card: `SFD-148`. "Draven’s ability will trigger and resolve before you gain your regular point for scoring the
battlefield and before any conquer effects are triggered." (line 464). C10 468.4: "Reminder: Resolve any items on the chain
from determining combat result and associated FEPR before performing this step.", and the conquer is the next step,
468.5.d: "Establishing Control results in a Conquer if that player has not yet scored this Battlefield this turn." AGREES.

Reaches:
- `ahri-draven-wildclaw-calm-chaos-opposite-boards`: HOLDS. Step 7 gives points 5, 6 and 7 from Draven, then Step 8: "You are at 7, one from the Victory Score, so 471.1.b.1 applies" against FAQ line 465: "you’ll gain your point from Draven, then the game will see that you’re at 7 points and give you a card draw instead of a point for conquering." This is the FAQ's own scenario. The entry lets the Final Point land because the Hold and the Conquer together scored every battlefield.
- `draven-rebuke-bloodless-combat`: HOLDS. Step 6 gives Draven's point and the draw, then Step 7: "466.5 and 466.5.d: you establish Control and that is a Conquer — a second point." against FAQ line 464: "Draven’s ability will trigger and resolve before you gain your regular point for scoring the battlefield and before any conquer effects are triggered." The step order is Draven first, then the conquer point.
- `draven-yasuo-battle-mistress-contested-chain`: HOLDS. Step 4 (three Draven Gains), then Step 5: "466.5 establishes Control at each battlefield and 466.5.d makes each a Conquer" against FAQ line 464: "Draven’s ability will trigger and resolve before you gain your regular point for scoring the battlefield and before any conquer effects are triggered." Draven's points come before the two conquer points, and the totals stay far below the Final Point threshold at that stage.
- `ivern-arena-draven-chaos-order-chain`: HOLDS. Step 8 (Draven's point, the eighth) comes before Step 9: "466.5 then establishes Control and 466.5.d makes it a Conquer for a ninth point." against FAQ line 464: "Draven’s ability will trigger and resolve before you gain your regular point for scoring the battlefield and before any conquer effects are triggered." The order is correct. The ninth point is surplus, since the eighth already meets the Victory Score and 194.2 awards the game "in a cleanup". Whether a cleanup falls between the chain item and 466.5 is UNVERIFIED, and either way the walk reaches 8.
- `draven-glorious-executioner-point`: NOT TOUCHED. Step 3: "Draven's first win of the turn scores 1 point" against FAQ line 464: "Draven’s ability will trigger and resolve before you gain your regular point for scoring the battlefield and before any conquer effects are triggered." Steps 1-3 stop at the win and never reach a Conquer, so the ordering ruling has nothing to order.

### Q15. Pickpocket and a Gold token (line 471)
Cards: `SFD-074 Pickpocket`, the Gold tokens `SFD-T03`/`UNL-T05`. "We’ll be updating the rules to clarify that the cost of
a token can be treated as 0 for all purposes." (line 479). Both editions: 185.3.a.1 "Although tokens do not have costs,
their cost is treated as being 0 for all purposes." AGREES.

Reaches:
- `pickpocket-seal-of-focus-cheap-gear-kill`: NOT TOUCHED. Step 2: "When the opponent lands a gear of Energy cost 1 or less - a Seal, an Orb of Regret, an Eye of the Herald - play Pickpocket (3 Energy) and kill it." against FAQ line 479: "We’ll be updating the rules to clarify that the cost of a token can be treated as 0 for all purposes." The entry targets real-card gear. Under the ruling a Gold token also becomes a legal target, but that adds a target and breaks no step.

### Q16. Rumble, Hotheaded recycling a Mech token (line 485)
Card: `SFD-026 Rumble, Hotheaded`. "We’ll be clarifying in a future rules updates that tokens “inherit” the recycle
destination of their type(s)" (line 491). Both editions: 185.2.e "Tokens inherit the recycle destination of their type."
AGREES.

Reaches:
- `rumble-forerunner-mech-recursion`: CHANGES. Step 3: "His trigger: recycle another friendly UNIT CARD - never a token (185, 417.1, 417.3) - and play the Forerunner from the trash with its Energy cost reduced by that card's Might." against FAQ line 488: "Yes, he can." and FAQ line 492: "It then vanishes, as tokens do any time they leave the board, but it still counts as “the unit you recycled” and Rumble can check its Might." A Mech token is legal recycle fuel and its Might sets the discount, so the Deathknell tokens do feed the recursion. The steps that break are listed under "The three CHANGES" below.
- `rumble-scrapper-hotheaded-mech-stack`: CHANGES. Step 5: "When you conquer, Rumble, Hotheaded offers its recursion. Recycle a real CARD — never a token (185, 417.1, 417.3) — and play a Mech from your trash with its Energy cost reduced by that card's current Might, the Scrapper's +1 included." against FAQ line 488: "Yes, he can." and FAQ line 492: "It then vanishes, as tokens do any time they leave the board, but it still counts as “the unit you recycled” and Rumble can check its Might." A Scrapper Mech token (3 + 1 = 4 Might, 5 attacking) is valid fuel, and its Might sets the discount. The steps that break are listed under "The three CHANGES" below.

### Q17. What Svellsongur copies (line 498)
Cards: `SFD-059 Svellsongur`, `OGN-004 Cleave`.

> No, Svellsongur only copies the text that’s actually printed on the unit. (line 501)
> So putting 3 Svellsongur on the same unit will give that unit four total instances of its abilities, not eight. (line 508)

C10 479.1.b.1: "The copyable traits of a Game Object are all of the printed—or if a copy effect is applied, copied—traits
of that Game Object." C07 477.1.b.1.b: "Copy effects will copy the copyable traits of a Game Object." This is R36 = B
(#706): v Svellsongur give v + 1 instances. AGREES with 2026-10-09. On 2026-07-16 the repo reads 2^v (the R36 bullet in
`docs/rules-notes/rules-findings.md`, and OQ-SVELL-CAP in `docs/rules-notes/rules-pairs.md`), so with two or more
Svellsongur on one unit the answer DIFFERS from that edition, which is newer and outranks it for an entry pinned there.
The 9 census entries pinned to 2026-07-16 that use Svellsongur each declare one copy, and one Svellsongur gives 2
instances under both readings, so none of them is SUPERSEDED.

Reaches:
- `twilight-reveler-svellsongur-stellacorn-draw`: CHANGES. step 6 "B attacks: ready A and the Stellacorn again", but the one Svellsongur is on A (step 1), so B has one instance of "When I attack, ready another friendly unit" and readies one unit
- `anivia-svellsongur-double-burn`: HOLDS. step 3 "BOTH instances of 'When I attack' on the chain": one Svellsongur, two instances
- `corina-svellsongur-plaza`: HOLDS. step 3 "Her Rules Text now carries the move trigger twice"; the aside leaves the Eye of the Herald's appended text uncopied, as FAQ 507 says
- `desert-call-vi-sand-soldier-plaza`: HOLDS. notable "At one spare ready per two Reveler attacks": one Svellsongur on one Reveler, counted right
- `forge-of-fluft-free-svellsongur`: HOLDS. step 4 "a copy of the carrier's own printed text: v Svellsongur give v + 1 instances"
- `gromp-arena-svellsongur-xp`: HOLDS. step 4 "Both instances of [Hunt 3] fire as hold effects": [Hunt 3] is printed
- `guardian-passage-svellsongur`: HOLDS. step 2 "the printed trigger and the copy each return a unit or gear from trash"
- `reveler-svellsongur-jhin-infinite-power`: HOLDS. step 6 "B attacks. It carries no Svellsongur, so its single trigger readies A."
- `riven-shattered-svellsongur-weaponmaster-pull`: HOLDS. step 5 "Svellsongur copies Riven's own text onto itself": printed text, as the FAQ says; the step does not count the second instance (see the findings)
- `steel-paws-svellsongur-might`: HOLDS. step 3 copies the printed "[Empowered]" line, not the Might it grants: 2 instances, 14 Might
- `svellsongur-copy-hold`: HOLDS. step 3 "B copies her printed line once"; three Svellsongur on Ahri give 3 instances, one on the Sentinel 2 (FAQ 508)
- `svellsongur-eminent-benefactor-gold`: HOLDS. step 2 "2, then 3, then 4 instances of his hold line": four, not eight
- `svellsongur-ornn-hold`: HOLDS. step 3 "Ornn's printed trigger and the Svellsongur copy each resolve — two separate look-at-4s"
- `svellsongur-qiyana-victorious-modal`: HOLDS. step 3 "Resolve the four instances one at a time."
- `svellsongur-ribbon-dancer-fiora-mass-ready`: HOLDS. step 4 "Resolve the four instances one at a time"
- `svellsongur-rumble-scrapper-mechs`: HOLDS. step 2 "2, then 3, then 4 instances of his whole text"
- `svellsongur-traveling-merchant-discard`: HOLDS. step 3 "Four instances resolve one at a time"
- `yasuo-remorseful-svellsongur-nasus-conquer`: HOLDS. step 3 "Yasuo's attack trigger fires twice — his own and Svellsongur's copy"
- `yasuo-stellacorn-svellsongur-draw`: HOLDS. step 1 "She now has 'When I move, draw 1' twice."
- `dune-surfer-ignore-tank-one-way`: NOT TOUCHED. no Svellsongur; step 3 uses Cleave as an Assault pump
- `garen-cleave-dominus-double-assault`: NOT TOUCHED. Step 2: "play OGN-004 Cleave (1 Energy) giving Garen [Assault 3]" against FAQ line 501: "No, Svellsongur only copies the text that’s actually printed on the unit." The entry has no Svellsongur. Cleave's [Assault 3] sums with Garen's printed [Assault 2] (OGS-007 text "[Assault 2], [Shield 2]") for Assault 5, and nothing copies it. FAQ line 508: "So putting 3 Svellsongur on the same unit will give that unit four total instances of its abilities, not eight." is not reached.
- `petty-officer-cleave-assault-four`: NOT TOUCHED. no Svellsongur; step 3 Cleave grants [Assault 3], which the FAQ's question only names

### Q18. Aphelios, Exalted with Svellsongur (line 513)
Cards: `SFD-049`/`SFD-224`/`RAD-179 Aphelios, Exalted`, `SFD-059`. "The “one that hasn’t been chosen this turn”
restriction applies separately to each instance of his ability." (line 518). Neither edition says anything about a
restriction shared between instances: `grep -c "hasn.t been chosen"` prints `0` on both. The answer stands where the Core is
silent.

Reaches:
- `aphelios-jax-quickdraw-attach`: HOLDS. Step 3: "A second Quick-Draw Equipment (1E) onto Aphelios" against FAQ line 518: "The “one that hasn’t been chosen this turn” restriction applies separately to each instance of his ability.". The entry has a single instance (no Svellsongur), so its three attaches take three different modes as the steps list; the note 'allows three triggers per Aphelios per turn' is only true while there is no second instance (see the findings).
- `anivia-svellsongur-double-burn`: NOT TOUCHED. no Aphelios
- `aphelios-forge-of-the-fluft-attach-cycle`: NOT TOUCHED. no Svellsongur, so one instance and one fresh pick per attach (step 4)
- `azir-aphelios-attach`: NOT TOUCHED. no Svellsongur, so one instance; steps 1–3 pick three different modes, which either reading allows
- `corina-svellsongur-plaza`: NOT TOUCHED. no Aphelios
- `desert-call-vi-sand-soldier-plaza`: NOT TOUCHED. no Aphelios
- `forge-of-fluft-free-svellsongur`: NOT TOUCHED. no attach-triggered unit
- `gromp-arena-svellsongur-xp`: NOT TOUCHED. no Aphelios
- `guardian-passage-svellsongur`: NOT TOUCHED. no Aphelios
- `reveler-svellsongur-jhin-infinite-power`: NOT TOUCHED. no Aphelios
- `riven-shattered-svellsongur-weaponmaster-pull`: NOT TOUCHED. no Aphelios
- `steel-paws-svellsongur-might`: NOT TOUCHED. no Aphelios
- `svellsongur-copy-hold`: NOT TOUCHED. no Aphelios
- `svellsongur-eminent-benefactor-gold`: NOT TOUCHED. no Aphelios
- `svellsongur-ornn-hold`: NOT TOUCHED. no Aphelios
- `svellsongur-qiyana-victorious-modal`: NOT TOUCHED. no Aphelios
- `svellsongur-ribbon-dancer-fiora-mass-ready`: NOT TOUCHED. no Aphelios; each instance picks its own target, as FAQ 518 has it
- `svellsongur-rumble-scrapper-mechs`: NOT TOUCHED. no Aphelios
- `svellsongur-traveling-merchant-discard`: NOT TOUCHED. no Aphelios
- `twilight-reveler-svellsongur-stellacorn-draw`: NOT TOUCHED. no Aphelios
- `yasuo-remorseful-svellsongur-nasus-conquer`: NOT TOUCHED. no Aphelios
- `yasuo-stellacorn-svellsongur-draw`: NOT TOUCHED. no Aphelios

### Q19. Stupefy keeps "to a minimum of 1" (line 523)
Card: `OGN-095 Stupefy`. "Origins cards will maintain their functionality." (line 527). `data/cards.json` keeps "Give a
unit -1 :rb_might: this turn, to a minimum of 1 :rb_might:. Draw 1." In force as card text.

Reaches:
- `abandoned-hall-stupefy-swing`: HOLDS. prerequisites.notable[1]: "each Stupefy is its own -1 with its own floor; 479.4.b caps the REDUCTION and floors do not stack, so an attacker at Might 5 goes 5, 4, 3, 2" against FAQ line 527: "Origins cards will maintain their functionality." The floor is kept, and the 5, 4, 3, 2 arithmetic is correct for a Might 5 target.
- `garen-fiora-malzahar-facebreaker-recruits`: HOLDS. Step 1: "Stupefy Garen: 4 Might this turn." against FAQ line 527: "Origins cards will maintain their functionality." Garen is M5, so 5 to 4 and the floor of 1 never binds; the entry needs no errata reading.
- `jae-medarda-choose-draw`: HOLDS. prerequisites.notable[5]: "THE COST NOBODY PRICED: EVERY STUPEFY SHRINKS JAE. '-1 Might this turn, to a minimum of 1' runs him 5 -> 4 -> 3 -> 2 over three casts." against FAQ line 527: "Origins cards will maintain their functionality." The floor of 1 never binds on a Might 5 body, and the net-card arithmetic checks out.
- `prodigal-explorer-two-choices-draw`: HOLDS. Step 2: "Play Stupefy (E1) choosing an enemy unit: it takes -1 Might this turn (to a minimum of 1) and you draw 1. That is choice one." against FAQ line 527: "Origins cards will maintain their functionality." The wording keeps the floor, as the FAQ says Stupefy does.
- `scorn-of-the-moon-showdown-energy`: NOT TOUCHED. Step 5: "Spend that Energy inside the showdown on Stupefy (E1): a unit gets -1 Might this turn and you draw 1." Stupefy is only a 1-Energy Reaction cantrip here, and no Might total depends on the floor.

### Q20. Might at 0 or below (line 529)
Cards: `OGN-294 Trifarian War Camp`, `OGN-095`. The example snapshots Stupefy at -1 (line 533). C10 143.2.c: "If a unit's
Might is ever less than 0, it is treated as 0 when referenced by spells and abilities, and when summing Might to be
assigned as damage in the Combat Damage Step." (C07 143.2.b.) The snapshot is C10 479.4.b. AGREES.

Reaches:
- `abandoned-hall-stupefy-swing`: HOLDS. with a caveat. netPerIteration: "per Stupefy: +1 Might on your defender, -1 on their attacker, and one card, for one Energy" against FAQ line 533: "Stupefy would “snapshot” at -1 Might". The entry's "-3" and "six Might of swing" hold only against a target of Might 4 or more. A Might 3 attacker goes 3, 2, 1, 1 under the floor, so the third Stupefy takes nothing off it.
- `garen-fiora-malzahar-facebreaker-recruits`: HOLDS. Step 2: "Garen attacks Trifarian War Camp: 5 Might there, Mighty — Fiora, 1 Order Power, ready him." against FAQ line 533: "If it got hit with Stupefy, Stupefy would “snapshot” at -1 Might, reducing the Recruit’s Might to 1." The -1 snapshot plus War Camp's +1 gives 4 to 5, the same shape as the FAQ's War Camp example (FAQ 532-534). Garen never nears 0 Might.
- `trifarian-war-camp-illaoi-tentacles`: HOLDS. Step 5: "Every Tentacle stands at 2, above the single point of damage that every sweeper in the pool deals." against FAQ line 532: "If a Recruit was at Trifarian War Camp, it would have 2 Might (its 1 base Might, +1 from War Camp)." The 1 + 1 = 2 matches the FAQ's own Recruit example.
- `jae-medarda-choose-draw`: NOT TOUCHED. Jae stays at 2 or above, so the 0-or-less Might rules (FAQ 531-546) are never reached.
- `prodigal-explorer-two-choices-draw`: NOT TOUCHED. The step counts Stupefy only as one choice, and no Might total is computed.
- `scorn-of-the-moon-showdown-energy`: NOT TOUCHED. same step.

### Q21. A unit at 0 Might does not die (line 537)
Card: `SFD-066 Frigid Touch`. "They will die if they take any damage, but “0” is not a valid amount of damage, so it takes 1
damage to kill a unit with 0 or less Might." (line 540). Both editions: 142.4.b "Lethal Damage for a Unit is a non-zero
amount greater than or equal to that Unit’s Might." AGREES.

Reaches:
- `bellows-breath-frigid-touch-shrink-into-damage`: HOLDS. Step 4: "A Might 6 body is now Might 2 with 2 damage marked. 142.4.b: 'Lethal Damage for a Unit is a non-zero amount greater than or equal to that Unit's Might' - the mark is lethal now" against FAQ line 540: "so it takes 1 damage to kill a unit with 0 or less Might." prerequisites.notable[4]: "AND 142.4.b's SECOND EXAMPLE IS THE 0-MIGHT WALL RULE, STATED AT ITS SOURCE" restates the same ruling. Step 3's "-2 twice, i.e. -4 Might this turn, with no floor" is arithmetically correct, and Frigid Touch weakens and does not kill, as FAQ 541 says.
- `foxfire-unfloored-reduction-sweep`: HOLDS. prerequisites.notable[1]: "142.4.b makes lethal damage on a 0 Might body require 'at least 1 damage marked on it' — irrelevant here, because Fox-Fire KILLS, it does not deal damage." against FAQ line 540: "They will die if they take any damage, but “0” is not a valid amount of damage, so it takes 1 damage to kill a unit with 0 or less Might." and FAQ line 541: "it’s important to us that cards like Frigid Touch can’t be used to actually kill units, only weaken them." The entry uses Frigid Touch only to weaken. The sums all check: 7 Energy; max(1, M-3); 28; 12-10 = 2.
- `sivir-ambitious-frigid-touch-excess`: HOLDS. Step 5: "The shrunken body's Might is treated as 0 (143.2.c) but 143.2.b still needs nonzero damage, so 1 is the minimum lethal (467.2.c.4) and 1 is all she may assign. Excess: 6 (R28 = A)." against FAQ line 540: "so it takes 1 damage to kill a unit with 0 or less Might." M4 minus 4 gives 0, lethal is 1, and 7 - 1 = 6 excess (3 with Sivir's Repeat-less line, as the entry states).
- `feral-strength-frigid-touch-split-floor`: NOT TOUCHED. Step 3: "In response, play SFD-066 Frigid Touch on the SOURCE unit: -2 Might, unfloored. The damage pool for the split shrinks by 2." The Might values never reach 0: prerequisites.notable[3] has "Frigid Touch takes the source from 5 to 3, so the pool is 3" and the Feral Strength body goes 1 to 3. So FAQ lines 540-541 (1 damage kills a 0-or-less body) are not reached. The split-damage example matches C10 355.14.h.1. The Deflect remark (notable[4], 355.14.i) is consistent with FAQ line 126.

### Q22. Negative Might in combat (line 543)
No card. "Negative Might is treated as 0 Might for the purposes of dealing damage, but as its true value for raising it
back above 0." (line 546). C10 143.2.c.1: "Although the unit’s Might is treated as 0, it is not 0. Effects that calculate
Might increases and decreases use the actual value of the unit’s Might." AGREES.

Reaches: the question names no card, so the census assigns it no entry. One reader checked `foxfire-unfloored-reduction-sweep` against it anyway: its "Undoing a -10 on an 8 Might body costs the opponent ten points of +Might, not two." is the true-value half of line 546.

### Q23. What Ezreal, Prodigy reduces (line 555)
Cards: `SFD-149`/`VEN-SP5 Ezreal, Prodigy` ("Optional additional costs you pay cost :rb_energy_1: or :rb_rune_rainbow:
less."), `SFD-013 Blast Corps Cadet`.

> Repeat and Accelerate are the two main sources of optional additional costs, but Ezreal can also offer a discount for one-off oddballs like Blast Corps Cadet. (line 562)
> Ezreal can’t reduce Equip costs. (line 564)

C10 356.2.b.1: Optional Costs "use the phrase "as an additional cost" and the word "may."" 805.1: "Accelerate is an
Optional Additional Cost keyword." 820.1: "Repeat is an Optional Additional Cost keyword." AGREES.

Reaches:
- `academy-ezreal-gust-double-bounce`: HOLDS. Step 4: "The [Repeat] cost is 1 Energy; Ezreal's discount is applied to the additional cost as soon as it is added (356.4.c), taking it to 0, and 356.6 floors it there." against FAQ line 560: "Ezreal, Prodigy reduces additional costs that are optional to pay." Gust E1 + Repeat E1 - 1 = 1 Energy total, which is correct.
- `existential-dread-repeat-bounce`: HOLDS. Step 2: "Marai Spire takes 1 Energy off it and Ezreal takes the other, leaving 0 (356.4.c, 356.4.c.1, 356.6); 356.4.f.1 keeps it 'paid'." against FAQ line 560: "Ezreal, Prodigy reduces additional costs that are optional to pay." Repeat E2 -1 (Spire) -1 (Ezreal) = 0, so the total is the printed E1+1P once.
- `ezreal-double-free-accelerate`: HOLDS. Step 3: "Ezreal #1 applies its discount to the Energy component and Ezreal #2 to the Power component (356.4.c, 356.4.c.1)." against FAQ line 562: "Repeat and Accelerate are the two main sources of optional additional costs". Accelerate is E1 + Chaos and two Ezreal clear both components to 0, which is arithmetically correct.
- `ezreal-marai-spire-free-repeat`: HOLDS. Step 3: "Play any of the fourteen [Repeat] spells and choose to pay the additional cost in step 2 of playing (356.2.b.1)." against FAQ line 560: "Ezreal, Prodigy reduces additional costs that are optional to pay." and FAQ line 562: "Repeat and Accelerate are the two main sources of optional additional costs". Every total checks: E2 Repeats go 2 -1 (Spire) -1 (Ezreal) = 0, and Bellows Breath's 1E+1 Mind goes to 0 because the Spire takes the Energy and Ezreal the Power. Blood Rush's E1 needs only the Spire. Marching Orders (Repeat 3) is 1 with one Ezreal and 0 with two. Rocket Barrage (Repeat 4+Mind) stays at 1 Energy with the Spire and three Ezreal. Step 4 ("The cost reaches 0. 356.4.f allows that") is therefore sound.
- `incinerate-blast-corps-cadet-optional-cost-ping`: NOT TOUCHED. Step 1: "Play Blast Corps Cadet, choosing to pay the optional additional cost: 2 Energy base plus 1 Energy + 1 Fury Power." against FAQ line 562: "Ezreal can also offer a discount for one-off oddballs like Blast Corps Cadet." The entry has no Ezreal (a mono-Fury shell), so no discount applies and 2E + 1E + 1P is the full price. The Deflect handling (steps[3], notable[4]) charges per choice, which agrees with FAQ line 126.

### Q24. Ezreal and Deflect (line 568)
Card: `SFD-149`. "Deflect is a mandatory additional cost" (line 572). Both editions: 356.2.a.2 "The cost imposed by the
Deflect keyword is a Mandatory Additional Cost." AGREES.

Reaches:
- `academy-ezreal-gust-double-bounce`: NOT TOUCHED. Step 5: "two bodies of 3 Might or less at battlefields return to their owners' hands for one Energy." Two bounces that each choose a unit are taxed per choice if either has Deflect (FAQ 126), and Ezreal cannot discount it (FAQ 571). The entry never mentions Deflect.
- `existential-dread-repeat-bounce`: NOT TOUCHED. Step 3: "name the SAME attacking enemy unit for both executions" against FAQ line 126: "...cost an amount of Power equal to [Deflect Value] more to play as an additional cost for each time they choose me." If that attacker has Deflect, the same body chosen twice pays Deflect twice, and Ezreal does not reduce it (FAQ 571). The entry never mentions Deflect.
- `ezreal-double-free-accelerate`: NOT TOUCHED. Accelerate is an optional cost and the entry names no Deflect or Equip.
- `ezreal-marai-spire-free-repeat`: NOT TOUCHED. No step uses Deflect or Equip. FAQ line 571 ("No, Ezreal won’t help with Deflect costs, and Deflect is not optional.") would only matter if a Repeated spell chose a Deflect body, which the entry never says.

### Q25. Hostile Takeover on the only unit at a battlefield (line 579)
Cards: `SFD-202 Hostile Takeover`, `OGN-250 Stormbringer`.

> You’ll start a noncombat showdown. (line 582)
> If you need really precise timing: assume that your opponent loses control of the battlefield in the same cleanup that begins the showdown, even though ordinarily control is “frozen” once the battlefield becomes contested. (line 593)

C10 323.5: "4. Players lose control of any controlled Battlefields without their Units occupying them if the turn is in
an Open State and there is no Showdown or Combat ongoing there." It comes before 323.7, "6. Mark a Showdown as Staged",
and 323.11, where "A Showdown begins there." (C07 323.6 for the first.) So the control loss and the showdown fall in one
cleanup, in the FAQ's order. 316.8.b.1: "Showdowns that occur as a result of a player moving to an empty Battlefield are a
stand-alone Phase and do not create a Combat." AGREES; the FAQ's "gap" (line 588) is that Hostile Takeover takes control of
a unit without a move.

Reaches:
- `ava-achiever-hostile-takeover-conquer`: HOLDS. Step 5: "466.3.a: you are the only player with units there, so you won the combat." against FAQ line 584: "This ruling applies any time you have a unit at a battlefield when your opponent still controls that battlefield, but doesn’t have any units there." Step 4 ("Y now has no enemy units.") creates that state, but the Combat is already open, so the entry takes the combat-result route (466.5.d Conquer) where FAQ 582 says "You’ll start a noncombat showdown." Both routes end in a Conquer, and the entry's notes say 348.2.a.1 reaches the same place. Nothing in the entry pays on "win a combat", so the point and the "When I conquer" triggers are unchanged. Whether an already-open Combat stays a Combat is not stated in the FAQ (UNVERIFIED).
- `confront-vi-stormbringer`: HOLDS. Step 5: "a Showdown opens and Control is established (348.2.a), which is a Conquer (348.2.a.1) and Scores." against FAQ line 582: "You’ll start a noncombat showdown." Step 4 ("Play Stormbringer (6 Energy + 2 Power) choosing Vi in your base") leaves her alone at a battlefield the opponent still controls. FAQ line 586 names it: "Hostile Takeover and Stormbringer are the easiest ways to do it." Step 5 does not state FAQ 593's assumption that the opponent loses control in the same cleanup that begins the showdown, but 348.2.a needs exactly that, so the outcome is unchanged.

### Q26. What Repeat repeats; Temporal Portal and Find Your Center (line 599)
Cards: `SFD-078 Temporal Portal` ("Give the next spell you play this turn [Repeat] equal to its cost."), `OGN-047 Find
Your Center`.

> Repeat causes you to repeat execution of a spell’s “instructions,” which are the things the spell tells you to do as it resolves. (line 603)
> This means that Find Your Center’s cost reduction applies only once and the final spell costs 4—its base cost of 3, plus its Repeat cost of 3, minus its cost reduction of 2. (line 607)

C10 820.1.d: "If you do, execute the instructions of this chain item one additional time during resolution." 135.2.b.1:
"Instructions are a type of text that appears on spells and within abilities." 206: "Effects that need to determine a
card or token’s cost for any purpose always use its printed—or if a copy effect is applied, copied—cost, even if that cost
is increased, decreased, or ignored as the card is played." (C07 206: "always use its printed or copied cost".) AGREES.

Reaches:
- `platewyrm-egg-defender-gate`: HOLDS. Step 5: "Temporal Portal's Repeat is a trap here: it costs 1 rainbow plus a second 3E+1P" against FAQ line 605: "And the Repeat cost of Find Your Center isn’t reduced, even when its base cost is, because anything that asks for a card’s cost finds its printed cost as the answer." The entry pays the Gate's printed 3E+1P again for the Repeat and prices the grant as a separate rainbow, which matches the FAQ's total (FAQ 607: base + Repeat at printed cost). The entry's "820.1.d puts both executions inside ONE resolution" also agrees with FAQ 603.
- `veiled-temple-temporal-portal-second-repeat`: HOLDS. prerequisites.notable[3]: "So a doubled 4-Energy spell is 4 Energy for the spell, 4 more for the Repeat, and a rainbow for the grant." against FAQ line 607: "the final spell costs 4—its base cost of 3, plus its Repeat cost of 3, minus its cost reduction of 2." The entry prices the Repeat cost at the printed cost, the same as the FAQ.
- `find-your-center-leona-zealot-catch-up`: NOT TOUCHED. Step 2: "Once an opponent is within 3 of the Victory Score, Find Your Center costs 1 Energy: draw 1 and channel 1 rune exhausted." against FAQ line 607: "the final spell costs 4—its base cost of 3, plus its Repeat cost of 3, minus its cost reduction of 2." The entry plays Find Your Center once with no Repeat, so 3 - 2 = 1 holds and the Repeat-cost point is never reached.

### Q27. Weaponmaster is optional (line 611)
No card named; the keyword is on `SFD-116` Yone and others. Both editions: 821.1.c "Weaponmaster is functionally short
for: “When you play me, you may choose a Card you control with the Equipment tag." AGREES.

Reaches: no verified entry uses a card this question names.

## Verdicts, one line per entry

One line per verified entry the command above lists, in that command's order. The verdict is the strongest one
any question gave the entry, in the order CHANGES, SUPERSEDED, HOLDS, NOT TOUCHED. The parenthesis gives the
reason for each question that reached the entry, the other verdicts named with their question.

- `renata-mastermind-points` — HOLDS (Q11: Step 3: "score 1 point (ability-granted, not capped by rule 470)" (FAQ 407). The entry treats her point as an ability Gain outside the Scoring process, which is what FAQ 407 calls an "extra" point)
- `tryndamere-brambleback-conquer` — HOLDS (Q10: Step 4: "The eight ability points are Gains by ability (R2 = A), so 470's once-per-battlefield cap does not touch them" (FAQ 375). The entry separates his "score 1 point" gains from the battlefield's own Score, as the FAQ does)
- `svellsongur-copy-hold` — HOLDS (Q17: step 3 "B copies her printed line once"; three Svellsongur on Ahri give 3 instances, one on the Sentinel 2 (FAQ 508); Q18 NOT TOUCHED: no Aphelios)
- `svellsongur-ornn-hold` — HOLDS (Q17: step 3 "Ornn's printed trigger and the Svellsongur copy each resolve — two separate look-at-4s"; Q18 NOT TOUCHED: no Aphelios)
- `guardian-passage-svellsongur` — HOLDS (Q17: step 2 "the printed trigger and the copy each return a unit or gear from trash"; Q18 NOT TOUCHED: no Aphelios)
- `azir-aphelios-attach` — NOT TOUCHED (Q18: no Svellsongur, so one instance; steps 1–3 pick three different modes, which either reading allows)
- `promising-future-force-deck` — HOLDS (Q1: Step 1: "both players pick one of their top 5 and play it, ignoring Energy" (FAQ 132). The step paraphrases the pre-errata wording (no banish, no recycle of the rest), which is the known step/uses mismatch; FAQ 137 says these cards work the same 99% of the time, so nothing in the Forge of the Future recycle loop changes)
- `renata-bubble-bot-ready` — NOT TOUCHED (Q11: Step 1: "pay 4 Energy + 4 Mind Power and exhaust — score 1." (FAQ 407). Renata is only the point source here: the step never classifies the point and no Forgotten Monument is present)
- `jayce-mesmerize-renata` — NOT TOUCHED (Q11: Step 1: "pay 4E + 4 Mind Power, exhaust — score 1." (FAQ 407). Same as bubble-bot: Renata's activated point is filler, with no Forgotten Monument and no classification claim)
- `platewyrm-egg-defender-gate` — HOLDS (Q26: Step 5: "Temporal Portal's Repeat is a trap here: it costs 1 rainbow plus a second 3E+1P" (FAQ 605). The entry pays the Gate's printed 3E+1P again for the Repeat and prices the grant as a separate rainbow, which matches the FAQ's total (FAQ 607: base + Repeat at printed cost))
- `reksai-undertitan-reveal` — HOLDS (Q1: Step 1: "banish one, then play it" (FAQ 147). The entry reads the optional banish-then-play as one package and declines it, which matches the current card text, so both revealed Undertitans take the 'Recycle the rest' branch (FAQ 149))
- `aphelios-jax-quickdraw-attach` — HOLDS (Q7: Step 1: "Play Doran's Shield (1E) with Quick-Draw: attach it to Aphelios" (FAQ 336). The use note already carries the post-errata wording and the free attach is Quick-Draw's play trigger (FAQ 338 'When you play it, attach it to a unit you control.'), so no Equip is paid; Q18: Step 3: "A second Quick-Draw Equipment (1E) onto Aphelios" (FAQ 518). The entry has a single instance (no Svellsongur), so its three attaches take three different modes as the steps list; the note 'allows three triggers per Aphelios per turn' is only true while there is no second instance (see the findings))
- `renata-time-warp-ekko-refresh` — HOLDS (Q11: Step 10: "exhaust Renata — the eighth point." (also Step 6: "Renata, Mastermind: 4 Energy + 4 Mind Power, exhaust — score 1.") (FAQ 407). The entry's notes say 471.1.b's Final Point clause never touches Renata's ability Gain, so it is an extra point and not a Score)
- `garen-fiora-malzahar-facebreaker-recruits` — HOLDS (Q19: Step 1: "Stupefy Garen: 4 Might this turn." (FAQ 527). Garen is M5, so 5 to 4 and the floor of 1 never binds; the entry needs no errata reading; Q20: Step 2: "Garen attacks Trifarian War Camp: 5 Might there, Mighty — Fiora, 1 Order Power, ready him." (FAQ 533). The -1 snapshot plus War Camp's +1 gives 4 to 5, the same shape as the FAQ's War Camp example (FAQ 532-534))
- `jhin-virtuoso-ekko-malzahar-vi` — NOT TOUCHED (Q11: Step 5: "Renata scores 1; Comedy readies her" (FAQ 407). Renata's point only feeds a repeat loop; the entry makes no scoring-versus-gaining claim and uses no Forgotten Monument)
- `draven-glorious-executioner-point` — HOLDS (Q13: Step 2: "Win the combat (the legend spells out the condition: 'You win if only your units remain after combat')." (FAQ 452, 453). The entry's win condition is the FAQ's; Q14 NOT TOUCHED: Step 3: "Draven's first win of the turn scores 1 point" (FAQ 464). Steps 1-3 stop at the win and never reach a Conquer, so the ordering ruling has nothing to order)
- `ezreal-marai-spire-free-repeat` — HOLDS (Q23: Step 3: "Play any of the fourteen [Repeat] spells and choose to pay the additional cost in step 2 of playing (356.2.b.1)." (FAQ 560, 562). Every total checks: E2 Repeats go 2 -1 (Spire) -1 (Ezreal) = 0, and Bellows Breath's 1E+1 Mind goes to 0 because the Spire takes the Energy and Ezreal the Power; Q24 NOT TOUCHED: No step uses Deflect or Equip)
- `ezreal-double-free-accelerate` — HOLDS (Q23: Step 3: "Ezreal #1 applies its discount to the Energy component and Ezreal #2 to the Power component (356.4.c, 356.4.c.1)." (FAQ 562). Accelerate is E1 + Chaos and two Ezreal clear both components to 0, which is arithmetically correct; Q24 NOT TOUCHED: Accelerate is an optional cost and the entry names no Deflect or Equip)
- `existential-dread-repeat-bounce` — HOLDS (Q23: Step 2: "Marai Spire takes 1 Energy off it and Ezreal takes the other, leaving 0 (356.4.c, 356.4.c.1, 356.6); 356.4.f.1 keeps it 'paid'." (FAQ 560). Repeat E2 -1 (Spire) -1 (Ezreal) = 0, so the total is the printed E1+1P once; Q24 NOT TOUCHED: Step 3: "name the SAME attacking enemy unit for both executions" (FAQ 126). If that attacker has Deflect, the same body chosen twice pays Deflect twice, and Ezreal does not reduce it (FAQ 571); the entry never mentions Deflect (see the findings))
- `ava-achiever-hostile-takeover-conquer` — HOLDS (Q25: Step 5: "466.3.a: you are the only player with units there, so you won the combat." (FAQ 584). The entry takes the combat-result route where FAQ 582 starts a noncombat showdown; both end in a Conquer, and nothing in the entry pays on winning a combat (see the findings))
- `arise-sand-soldiers-plaza` — HOLDS (Q2: Step 3: "the spell readies two of them" (FAQ 205). The step drops 'up to' and the fact that the ready is a separate reflexive chain item, but the nine tokens enter at the Plaza before it and the Hold line never reads which two are ready)
- `tianna-wildclaw-point-lock` — HOLDS (Q10: Step 2: "the opponent gains no points from holding, conquering, a point-granting ability or your Burn Out (194.1)" (FAQ 377, 378). The entry's prerequisites also say: "the opponent still CONQUERS and every Conquer Effect they control still fires"; Q11 NOT TOUCHED: No Forgotten Monument in the entry, so FAQ 402's contrast between Monument and Tianna reaches nothing here)
- `twilight-reveler-svellsongur-stellacorn-draw` — CHANGES (Q17: step 6 "B attacks: ready A and the Stellacorn again", but the one Svellsongur is on A (step 1), so B has one instance of "When I attack, ready another friendly unit" and readies one unit; Q18 NOT TOUCHED: no Aphelios)
- `steel-paws-svellsongur-might` — HOLDS (Q17: step 3 copies the printed "[Empowered]" line, not the Might it grants: 2 instances, 14 Might; Q18 NOT TOUCHED: no Aphelios)
- `heimerdinger-renata-remote-score` — HOLDS (Q11: Step 3: "Pay 4 Energy + 4 Mind Power and exhaust HEIMERDINGER: 1 point (194.1.c, not capped by 472)." (FAQ 407). The entry treats the borrowed Renata ability as an ability Gain outside Scoring)
- `void-burrower-play-from-deck` — HOLDS (Q1: Step 3: "banish it and play it for 3 Energy + 1 Power" (FAQ 160). The entry already banishes then plays, and the prices are right for a card played from anywhere other than hand: Drag Under 5 less 2 is 3 Energy, Void Drone 3 less 2 is 1)
- `corina-svellsongur-plaza` — HOLDS (Q17: step 3 "Her Rules Text now carries the move trigger twice"; the aside leaves the Eye of the Herald's appended text uncopied, as FAQ 507 says; Q18 NOT TOUCHED: no Aphelios)
- `janna-overzealous-empty-the-attack` — NOT TOUCHED (Q6: Step 3: "play Janna at Reaction speed to that battlefield" (FAQ 317). An enemy attacker is at the battlefield when her trigger is placed, so the 'up to one' errata, which only matters when no enemy is present, does not change how the step uses her)
- `reveler-svellsongur-jhin-infinite-power` — HOLDS (Q17: step 6 "B attacks. It carries no Svellsongur, so its single trigger readies A."; Q18 NOT TOUCHED: no Aphelios)
- `desert-call-vi-sand-soldier-plaza` — HOLDS (Q17: notable "At one spare ready per two Reveler attacks": one Svellsongur on one Reveler, counted right; Q18 NOT TOUCHED: no Aphelios)
- `rumble-forerunner-mech-recursion` — CHANGES (Q16: Step 3: "His trigger: recycle another friendly UNIT CARD - never a token (185, 417.1, 417.3) - and play the Forerunner from the trash with its Energy cost reduced by that card's Might." (FAQ 488, 492). A Mech token is legal recycle fuel and its Might sets the discount, so the Deathknell tokens do feed the recursion)
- `tianna-guardian-angel-forge-god-lock` — HOLDS (Q10: Step 3: "From the moment she is AT it, 'opponents can't gain points'." (FAQ 393). This is the current errata wording; Q11 NOT TOUCHED: No Forgotten Monument in the entry, so FAQ 402's contrast between Monument and Tianna reaches nothing here)
- `confront-vi-stormbringer` — HOLDS (Q25: Step 5: "a Showdown opens and Control is established (348.2.a), which is a Conquer (348.2.a.1) and Scores." (FAQ 582, 586). Step 4 ("Play Stormbringer (6 Energy + 2 Power) choosing Vi in your base") leaves her alone at a battlefield the opponent still controls)
- `gromp-arena-svellsongur-xp` — HOLDS (Q17: step 4 "Both instances of [Hunt 3] fire as hold effects": [Hunt 3] is printed; Q18 NOT TOUCHED: no Aphelios)
- `anivia-svellsongur-double-burn` — HOLDS (Q17: step 3 "BOTH instances of 'When I attack' on the chain": one Svellsongur, two instances; Q18 NOT TOUCHED: no Aphelios)
- `yasuo-stellacorn-svellsongur-draw` — HOLDS (Q17: step 1 "She now has 'When I move, draw 1' twice."; Q18 NOT TOUCHED: no Aphelios)
- `convergent-mutation-might-transfer` — HOLDS (Q3: Step 4: "The second unit keeps that Might for the rest of the turn." (FAQ 232). Convergent Mutation's current text reads 'This turn, increase its Might to the Might of another friendly unit', which is the duration the step uses; it is the precedent for Blood Rush, not a change to this entry)
- `jae-medarda-choose-draw` — HOLDS (Q19: prerequisites.notable[5]: "THE COST NOBODY PRICED: EVERY STUPEFY SHRINKS JAE. '-1 Might this turn, to a minimum of 1' runs him 5 -> 4 -> 3 -> 2 over three casts." (FAQ 527). The floor of 1 never binds on a Might 5 body, and the net-card arithmetic checks out; Q20 NOT TOUCHED: Jae stays at 2 Might or above, so the 0-or-less Might rules (FAQ 531–546) are never reached)
- `void-rush-undertitan-accelerate` — HOLDS (Q1: Step 4: "Banish the Undertitan and play it for 4 Energy + 1 Power (E6 reduced by E2)" (FAQ 172). Banish, play and the 2 Energy reduction all match the revised text, and step 5 'Draw the card you did not banish.' matches FAQ 173 'Draw any you didn't banish.')
- `grand-duelist-fiora-mighty-crossings` — HOLDS (Q4: Step 2: "Deathgrip (2 Energy) kills a friendly body and moves its whole Might onto another and draws 1" (FAQ 268). The step treats the kill as the spell's own effect with the Might as its payoff and the draw separate, as the errata does; 'moves' is loose (the other unit gains Might equal to the dead unit's) but the crossing arithmetic is unchanged)
- `foxfire-unfloored-reduction-sweep` — HOLDS (Q21: prerequisites.notable[1]: "142.4.b makes lethal damage on a 0 Might body require 'at least 1 damage marked on it' — irrelevant here, because Fox-Fire KILLS, it does not deal damage." (FAQ 540, 541). The entry uses Frigid Touch only to weaken)
- `vi-hotheaded-excess-threshold` — HOLDS (Q10: Step 6: "Tryndamere conquers, his clause sees 5 or more excess, and he scores 1 point on top of the Conquer's own (R2 = A, 473.1)." (FAQ 375). His point is a separate Gain on top of the battlefield Score)
- `warden-tianna-base-lock` — HOLDS (Q10: Step 1: "opponents gain no points by any of the four routes of 194.1" (FAQ 377, 378). The entry's prerequisites state "the opponent still CONQUERS and every Conquer Effect they control still fires" (FAQ line 378); Q11 NOT TOUCHED: No Forgotten Monument in the entry, so FAQ 402's contrast between Monument and Tianna reaches nothing here)
- `blind-fury-kennen-deck-theft` — HOLDS (Q1: Step 2: "banish it and play it ignoring its cost" (FAQ 132). The entry already banishes the opponent's revealed card before playing it, which is the current card text ('Choose one and banish it, then play it, ignoring its cost'))
- `tryndamere-call-to-glory-trapping-grounds` — HOLDS (Q10: Step 5: "Tryndamere's trigger sees 11 >= 5 and you gain 1 point (194.1.c)." (FAQ 375). The point is a 194.1.c Gain)
- `rell-magnetic-recurve-bow-per-attack` — HOLDS (Q2: Step 2: "her 'Attach it to me' then put it on her" (FAQ 218). The entry already treats the attach as a follow-up after the gear has resolved to base, with an opponent priority window in between, which is the order the reflexive item gets (the gear is finalized first and resolves at once))
- `power-nexus-sentinel-renata-mastermind` — HOLDS (Q11: Step 4: "spend four of the six rainbow on Renata's Mind Power, exhaust her: score 1." (FAQ 407). The entry's notes class it as an ability Gain with no 470 cap (R2 = A))
- `svellsongur-eminent-benefactor-gold` — HOLDS (Q17: step 2 "2, then 3, then 4 instances of his hold line": four, not eight; Q18 NOT TOUCHED: no Aphelios)
- `svellsongur-rumble-scrapper-mechs` — HOLDS (Q17: step 2 "2, then 3, then 4 instances of his whole text"; Q18 NOT TOUCHED: no Aphelios)
- `tryndamere-hextech-gauntlets-enforcer` — HOLDS (Q10: Step 5: "Tryndamere scores 1 point (194.1.c, R2 = A)" (FAQ 375). Same separation of point Gain from battlefield Score)
- `svellsongur-traveling-merchant-discard` — HOLDS (Q17: step 3 "Four instances resolve one at a time"; Q18 NOT TOUCHED: no Aphelios)
- `draven-rebuke-bloodless-combat` — HOLDS (Q13: Step 6: "466.3.a: you are the only player with units remaining, so you WON the combat. Draven's first win of the turn scores 1 point and the legend draws 1." (FAQ 456, 455). Step 5: "They do not, so the damage step never becomes Outstanding and Draven takes nothing." against FAQ line 455: "It doesn’t matter whether combat damage was actually dealt, only that there was a combat showdown and only your units were left after combat damage." The entry's bloodless win by default matches the FAQ and C07 466.3.a; Q14: Step 6 gives Draven's point and the draw, then Step 7: "466.5 and 466.5.d: you establish Control and that is a Conquer — a second point." (FAQ 464). The step order is Draven first, then the conquer point)
- `svellsongur-ribbon-dancer-fiora-mass-ready` — HOLDS (Q17: step 4 "Resolve the four instances one at a time"; Q18 NOT TOUCHED: no Aphelios; each instance picks its own target, as FAQ 518 has it)
- `svellsongur-qiyana-victorious-modal` — HOLDS (Q17: step 3 "Resolve the four instances one at a time."; Q18 NOT TOUCHED: no Aphelios)
- `noxian-guillotine-legion-bloodless-fork` — HOLDS (Q10: Step 3: "take both the Conquer point and his excess-damage point" (FAQ 375). The two points are counted as two separate gains)
- `yasuo-remorseful-svellsongur-nasus-conquer` — HOLDS (Q17: step 3 "Yasuo's attack trigger fires twice — his own and Svellsongur's copy"; Q18 NOT TOUCHED: no Aphelios)
- `arise-renata-all-ready` — HOLDS (Q2: Step 3: "not just the two the spell would have readied" (FAQ 205). Renata makes every token enter ready, so the reflexive 'Ready up to two of them' is redundant, as the step says; it omits only 'up to')
- `ember-monk-edge-of-night` — HOLDS (Q5: Step 4: "Its own play trigger attaches it to a unit you control here" (FAQ 294). FAQ 283 'The Hidden rules still require that you choose a unit at the battlefield where you played it from face down.' is what the step does (the Monk stands at the battlefield where the card was hidden), and FAQ 282 says the card works exactly as before)
- `spectral-centaur-deathgrip-reaction-spike` — HOLDS (Q4: Step 4: "Deathgrip gives the Centaur +Might equal to the killed unit's Might this turn, and draws you 1." (FAQ 268). The step matches the revised text and does not treat the kill as a cost; step 3 'Kill your other unit.' omits that the unit is a target chosen at play and killed on resolution (FAQ 256), so a response that removes it gives no Might but still draws 1 (see the findings))
- `stare-down-yone-blademaster-base-strike` — HOLDS (Q12: Step 4: "The Cleanup strips the opponent's Control (323.6). The battlefield is now unoccupied and uncontrolled" (FAQ 417, 429, 418). The battlefield is uncontrolled before Yone arrives, so "was uncontrolled" (FAQ line 429: "When I conquer a battlefield that was uncontrolled, deal damage equal to my Might to an enemy unit in a base.") is true)
- `forge-of-fluft-free-svellsongur` — HOLDS (Q17: step 4 "a copy of the carrier's own printed text: v Svellsongur give v + 1 instances"; Q18 NOT TOUCHED: no attach-triggered unit)
- `aphelios-forge-of-the-fluft-attach-cycle` — NOT TOUCHED (Q18: no Svellsongur, so one instance and one fresh pick per attach (step 4))
- `tryndamere-thousand-tailed-watcher-shrink` — HOLDS (Q10: Step 6: "194.1.c gains you a point on top of the Conquer's own." (FAQ 375))
- `sivir-ambitious-frigid-touch-excess` — HOLDS (Q21: Step 5: "The shrunken body's Might is treated as 0 (143.2.c) but 143.2.b still needs nonzero damage, so 1 is the minimum lethal (467.2.c.4) and 1 is all she may assign. Excess: 6 (R28 = A)." (FAQ 540). M4 minus 4 gives 0, lethal is 1, and 7 - 1 = 6 excess (3 with Sivir's Repeat-less line, as the entry states))
- `academy-ezreal-gust-double-bounce` — HOLDS (Q23: Step 4: "The [Repeat] cost is 1 Energy; Ezreal's discount is applied to the additional cost as soon as it is added (356.4.c), taking it to 0, and 356.6 floors it there." (FAQ 560). Gust E1 + Repeat E1 - 1 = 1 Energy total, which is correct; Q24 NOT TOUCHED: Step 5: "two bodies of 3 Might or less at battlefields return to their owners' hands for one Energy." names no Deflect; if either body had it, each choice would be taxed (FAQ 126) and Ezreal could not reduce it (FAQ 571) (see the findings))
- `veiled-temple-temporal-portal-second-repeat` — HOLDS (Q26: prerequisites.notable[3]: "So a doubled 4-Energy spell is 4 Energy for the spell, 4 more for the Repeat, and a rainbow for the grant." (FAQ 607). The entry prices the Repeat cost at the printed cost, the same as the FAQ)
- `scorn-of-the-moon-showdown-energy` — NOT TOUCHED (Q19: Step 5: "Spend that Energy inside the showdown on Stupefy (E1): a unit gets -1 Might this turn and you draw 1." Stupefy is only a 1-Energy Reaction cantrip here, and no Might total depends on the floor; Q20: Step 5 again: Stupefy is a 1-Energy cantrip here and no Might total is computed, so the 0-or-less rules (FAQ 531–533) are not reached)
- `prodigal-explorer-two-choices-draw` — HOLDS (Q19: Step 2: "Play Stupefy (E1) choosing an enemy unit: it takes -1 Might this turn (to a minimum of 1) and you draw 1. That is choice one." (FAQ 527). The wording keeps the floor, as the FAQ says Stupefy does; Q20 NOT TOUCHED: The step counts Stupefy only as one choice, and no Might total is computed)
- `whiteflame-last-stand-zhonyas-double-might` — HOLDS (Q4: Step 5: "Zhonya's Hourglass replaces the death: the Hourglass is killed instead" (FAQ 256). The FAQ names Zhonya's as the replacement that means the unit was not killed; the entry uses it on a 816.1.b kill with no linked 'if you do' rider, so nothing is withheld)
- `abandoned-hall-stupefy-swing` — HOLDS (Q19: prerequisites.notable[1]: "each Stupefy is its own -1 with its own floor; 479.4.b caps the REDUCTION and floors do not stack, so an attacker at Might 5 goes 5, 4, 3, 2" (FAQ 527). The floor is kept, and the 5, 4, 3, 2 arithmetic is correct for a Might 5 target; Q20: with a caveat. netPerIteration: "per Stupefy: +1 Might on your defender, -1 on their attacker, and one card, for one Energy" (FAQ 533). The entry's "-3" and "six Might of swing" hold only against a target of Might 4 or more)
- `trifarian-war-camp-illaoi-tentacles` — HOLDS (Q20: Step 5: "Every Tentacle stands at 2, above the single point of damage that every sweeper in the pool deals." (FAQ 532). The 1 + 1 = 2 matches the FAQ's own Recruit example)
- `ornns-forge-jax-free-equipment` — HOLDS (Q7: Step 2: "every gear in hand, on the board and in the deck now has [Quick-Draw]" (FAQ 336). The entry reads Jax as a static over 'everywhere' (post-errata) and step 4 attaches through Quick-Draw's play trigger (FAQ 338); 'every gear' is wider than 'Equipment' (see the findings), harmless because Doran's Shield is Equipment)
- `petty-officer-cleave-assault-four` — NOT TOUCHED (Q17: no Svellsongur; step 3 Cleave grants [Assault 3], which the FAQ's question only names)
- `rumble-scrapper-hotheaded-mech-stack` — CHANGES (Q16: Step 5: "When you conquer, Rumble, Hotheaded offers its recursion. Recycle a real CARD — never a token (185, 417.1, 417.3) — and play a Mech from your trash with its Energy cost reduced by that card's current Might, the Scrapper's +1 included." (FAQ 488, 492). A Scrapper Mech token (3 + 1 = 4 Might, 5 attacking) is valid fuel, and its Might sets the discount)
- `rell-magnetic-purifier-assault-stack` — HOLDS (Q2: Step 3: "attach it to her by the trigger's own instruction" (FAQ 218). The attach is the reflexive follow-up, an effect and not an [Equip] activation, so no Equip cost applies; the step omits that it is a separate chain item with an opponent response window after the Dirk resolves (see the findings))
- `ravenborn-tome-falling-star-two-deal-actions` — HOLDS (E1: Step 4: "its second is a separate Deal action with its own choice" (FAQ 76). Falling Star is no longer reflexive (FAQ 75: all targets chosen up front, damage on resolution), which is what the step and the 715.2 arithmetic already assume: Bonus Damage per Deal action, 5 and 5)
- `counter-strike-tianna-crownguard-in-place-save` — HOLDS (Q10: Step 1: "'While I'm at a battlefield, opponents can't gain points' is live." (FAQ 393, 378). The wording is the current errata text, and the prerequisites carry "the opponent still CONQUERS and every Conquer Effect they control still fires" (FAQ line 378); Q11 NOT TOUCHED: No Forgotten Monument in the entry, so FAQ 402's contrast between Monument and Tianna reaches nothing here)
- `icathian-rain-annie-ravenborn-six-deal-actions` — HOLDS (E1: Step 5: "24 damage, in six independent instructions" (FAQ 76). Six separate Deal choices, same or different units, as the step says; no Deflect unit appears in the entry, so the per-choice Deflect tax is NOT TOUCHED (if all six chose one Deflect body the cost would be paid six times))
- `lucian-gunslinger-farron-blood-rush-assault-as-damage` — HOLDS (Q3: Step 2: "for a second execution: [Assault 2] twice" (FAQ 244). The entry's own note quotes the revised text and spends the Assault on the same turn's attack (steps 4 and 5); Farron's permanent instance is a separate source summed by 807.2)
- `switcheroo-pouty-poro-tryndamere-excess-swing` — HOLDS (Q10: Step 6: "you score 1 point (194.1.c; R2 = A makes that a point Gain by ability, not a 469 Score)" (FAQ 375). The entry's 469-Score versus 194.1.c-Gain split is the FAQ's two meanings of "score")
- `garen-cleave-dominus-double-assault` — HOLDS (Q10: Step 6: "you score 1 point (194.1.c; R2 = A makes that a point Gain by ability, not a 471 Score)" (FAQ 375); Q17 NOT TOUCHED: Step 2: "play OGN-004 Cleave (1 Energy) giving Garen [Assault 3]" (FAQ 501, 508). The entry has no Svellsongur, so nothing copies the granted [Assault 3])
- `dune-surfer-ignore-tank-one-way` — NOT TOUCHED (Q17: no Svellsongur; step 3 uses Cleave as an Assault pump)
- `reinforce-tasty-faefolk-cheat-into-play` — HOLDS (Q1: Step 2: "Banish Tasty Faefolk from among them and play it, reducing its cost by 5 Energy: 7 becomes 2" (FAQ 184). Banish-then-play and the 5 Energy reduction match the revised text (Tasty Faefolk costs 7), and step 5's recycle of the other four matches FAQ 185 'Recycle the remaining cards.')
- `pickpocket-seal-of-focus-cheap-gear-kill` — NOT TOUCHED (Q15: Step 2: "When the opponent lands a gear of Energy cost 1 or less - a Seal, an Orb of Regret, an Eye of the Herald - play Pickpocket (3 Energy) and kill it." (FAQ 479). The entry targets real-card gear)
- `promising-future-time-warp-queue` — HOLDS (Q1: Step 3: "You banish OGN-122 Time Warp" (FAQ 136). The entry already banishes before playing and this FAQ does not touch the queue order; loose wording (see the findings): step 6 'has nothing to do, since the card is already in Banishment' is loose, because a card played from Banishment is on the chain while it resolves (the outcome, Time Warp ending in Banishment, is the same))
- `find-your-center-leona-zealot-catch-up` — NOT TOUCHED (Q26: Step 2: "Once an opponent is within 3 of the Victory Score, Find Your Center costs 1 Energy: draw 1 and channel 1 rune exhausted." (FAQ 607). The entry plays Find Your Center once with no Repeat, so 3 - 2 = 1 holds and the Repeat-cost point is never reached)
- `bellows-breath-frigid-touch-shrink-into-damage` — HOLDS (Q21: Step 4: "A Might 6 body is now Might 2 with 2 damage marked. 142.4.b: 'Lethal Damage for a Unit is a non-zero amount greater than or equal to that Unit's Might' - the mark is lethal now" (FAQ 540). prerequisites.notable[4]: "AND 142.4.b's SECOND EXAMPLE IS THE 0-MIGHT WALL RULE, STATED AT ITS SOURCE" restates the same ruling)
- `incinerate-blast-corps-cadet-optional-cost-ping` — NOT TOUCHED (Q23: Step 1: "Play Blast Corps Cadet, choosing to pay the optional additional cost: 2 Energy base plus 1 Energy + 1 Fury Power." (FAQ 562, 126). The entry has no Ezreal (a mono-Fury shell), so no discount applies and 2E + 1E + 1P is the full price)
- `immortal-phoenix-falling-star-cleanup-attribution` — HOLDS (E1: Step 3: "Its two 'Deal 3' instructions each choose a target" (FAQ 75). Non-reflexive Falling Star deals both Deal 3s on resolution and both units die at the Cleanup, so 428.5.c attributes both kills to the spell directly; the Core's reflexive 'Do this twice' example under 428.5.d is no longer Falling Star's shape, but no step relies on it)
- `feral-strength-frigid-touch-split-floor` — NOT TOUCHED (Q21: Step 3 plays Frigid Touch on the source unit, "-2 Might, unfloored", but no Might in the line reaches 0 (the source goes 5 to 3, the Feral Strength body 1 to 3), so FAQ 540–541 is not reached)
- `riven-shattered-svellsongur-weaponmaster-pull` — HOLDS (Q17: step 5 "Svellsongur copies Riven's own text onto itself": printed text, as the FAQ says; the step does not count the second instance (see the findings); Q18 NOT TOUCHED: no Aphelios)
- `loyal-poro-deathgrip-kill-instruction-snapshot` — HOLDS (Q4: Step 7: "a heal-exhaust-recall replacement means the kill did not happen, so 359.3.e.14.b withholds the +Might" (FAQ 256). Choosing the Poro as 'the friendly unit to kill' at play (step 2) and a kill on resolution match the errata, and the shielded-body warning matches it; the step does not add that Deathgrip still draws 1 in that case (FAQ 257), a soft omission)
- `cruel-patron-zhonyas-cost-paid-without-the-death` — HOLDS (Q4: Step 5: "The Hourglass replaces the death: it kills itself instead and heals, exhausts and recalls the nominated unit." (FAQ 256). The FAQ agrees a Zhonya's replacement means no kill happened; its errata moves only Deathgrip's kill from cost to target, while Cruel Patron's kill stays an additional cost on the card, so 357.2.a still counts it paid)
- `jax-unmatched-last-rites-quickdraw-deletes-nonresource-equip` — HOLDS (Q7: Step 1: "Your Equipment everywhere have [Quick-Draw]" (FAQ 336). The entry quotes the post-errata wording ('your hand included') and step 3's attach on play is the fix FAQ 338 describes, 'When you play it, attach it to a unit you control.')
- `ivern-arena-draven-chaos-order-chain` — HOLDS (Q13: Step 8: "466.3.a gives you the combat, 466.3.c - 'Units at this battlefield inherit the same combat result as their controllers' - hands it to Draven, and his first win of the turn Gains the eighth point." (FAQ 452, 455). Step 7: "finds the defending side empty, so no damage step happens and Draven cannot die" against FAQ line 455 (win without damage dealt); Q14: Step 8 (Draven's point, the eighth) comes before Step 9: "466.5 then establishes Control and 466.5.d makes it a Conquer for a ninth point." (FAQ 464). The order is correct)
- `angle-shot-battleaxe-tryndamere-excess` — HOLDS (Q10: Step 6: "scores 1 point, a 194.1.c Gain under R2 = A on top of the Conquer's own Score." (FAQ 375))
- `draven-yasuo-battle-mistress-contested-chain` — HOLDS (Q13: Step 4: "466.3.a gives you the win at each; 466.3.c passes that result to every Draven present" (FAQ 452). The result is passed to each Draven as C07 466.3.c says; Q14: Step 4 (three Draven Gains), then Step 5: "466.5 establishes Control at each battlefield and 466.5.d makes each a Conquer" (FAQ 464). Draven's points come before the two conquer points, and the totals stay far below the Final Point threshold at that stage)
- `tryndamere-isolate-excess-lever` — HOLDS (Q10: Step 8: "Tryndamere's trigger then checks 5 or more excess, finds it, and 194.1.c gains a second point by" (FAQ 375). The entry quotes C10 468.3.a for the combat win correctly)
- `trinity-tryndamere-both-phases-chain` — HOLDS (Q10: Step 3: "FOUR POINTS, and 194.1.c makes three of them ability Gains that 470's cap never sees (R2 = A)." (FAQ 375). The entry keeps the Hold's own Score separate from the three ability Gains)
- `ahri-draven-wildclaw-calm-chaos-opposite-boards` — HOLDS (Q13: Step 7: "466.3.c - 'Units at this battlefield inherit the same combat result as their controllers' - gives the win to every Draven present" (FAQ 452); Q14: Step 7 gives points 5, 6 and 7 from Draven, then Step 8: "You are at 7, one from the Victory Score, so 471.1.b.1 applies" (FAQ 465). This is the FAQ's own scenario)

**Totals: 3 CHANGES, 84 HOLDS, 13 NOT TOUCHED** (100 entries; 139 entry–question pairs: 3 changes, 91 holds, 45 not touched).

## The three CHANGES

Three entries have a step that breaks on a ruling still in force. None changes class, and none loses its line: one
overcounts a ready, and two forbid fuel that the Core and the FAQ allow. This PR edits no entry; each goes to its own
issue, which owns the edit to `data/combos.json`.

### `twilight-reveler-svellsongur-stellacorn-draw` (Q17)

Q17 (line 508) counts Svellsongur's copy per carrier: the unit with the equipment has its printed ability once plus once per
Svellsongur attached. Step 1 puts the deck's only Svellsongur on Reveler A ("Attach Svellsongur to Reveler A"), and
step 3 has A's two instances of "When I attack, ready another friendly unit." (`VEN-020`) ready both B and the Stellacorn
Herder. Step 6 then reads:

> B attacks: ready A and the Stellacorn again. Repeat until the Main Deck is the thing you are worried about.

B carries no Svellsongur, so B has one instance and readies one unit: A or the Stellacorn, not both. The loop still runs.
Each A attack readies B and the Stellacorn, and each B attack readies A, so the Stellacorn moves and draws once every two
attacks, not every attack. ENGINE is the right class either way, and nothing about the line's legality changes. Step 6's
wording and the draw rate need correcting. That is #797 (filed by the thinker from this walk's finding,
https://github.com/GermanAbuArab/RiftCombo/issues/747#issuecomment-7348903389), which owns the edit to `data/combos.json`.
The same miscount is in the mining walk that found the line, `docs/phase0/walks/2026-09-06-issue46-mining-walk.md`
line 520 ("B ataca → readea A y al Stellacorn"), which is history and is not edited here.

### `rumble-forerunner-mech-recursion` and `rumble-scrapper-hotheaded-mech-stack` (Q16)

Q16 asks whether Rumble, Hotheaded ("When I conquer, you may recycle another friendly unit to play a Mech from your
trash. Reduce its Energy cost by the Might of the unit you recycled.") can recycle a Mech token. The answer (lines 488 and
492):

> Yes, he can.

> It then vanishes, as tokens do any time they leave the board, but it still counts as “the unit you recycled” and Rumble can check its Might.

Both Core editions agree, so the ruling is in force. C10 185.2.e (identical in C07):

> Tokens inherit the recycle destination of their type. Example: Token runes will be recycled to the Rune Deck. Token units, gear, and spells will be recycled to the Main Deck. Token battlefields and legends can’t be recycled.

Both entries are walked on 2026-10-09 and both forbid it. `rumble-forerunner-mech-recursion` step 3:

> His trigger: recycle another friendly UNIT CARD - never a token (185, 417.1, 417.3) - and play the Forerunner from the trash with its Energy cost reduced by that card's Might. A 3 Might card makes it 3 Energy + 1 Power.

Its name ("... but never off a token"), step 6 ("for as long as you have a spare unit card on board to feed it"),
`terminatesIn` ("bounded by conquers and by spare unit cards on the board") and the first two notables ("THE MECH TOKENS
ARE NOT RECYCLE FUEL ...", "SO THE PRICE PER CYCLE IS A BODY, NOT A FREE TOKEN.") carry the same claim. Under the ruling, each
death of `SFD-021 Ferrous Forerunner` ("[Deathknell] — Play two 3 :rb_might: Mech unit tokens to your base.") pays two
3 Might tokens, and each is the next cycle's fuel at the same 3 Energy off. So the line no longer spends a unit card, and
it is bounded by conquers and Forerunner deaths. It is still an ENGINE: the third notable, "AND THE FORERUNNER HAS TO DIE AGAIN
EACH CYCLE.", is untouched.

`rumble-scrapper-hotheaded-mech-stack` step 5:

> When you conquer, Rumble, Hotheaded offers its recursion. Recycle a real CARD — never a token (185, 417.1, 417.3) — and play a Mech from your trash with its Energy cost reduced by that card's current Might, the Scrapper's +1 included.

Its name, step 6 ("The recycled card goes to the bottom of the Main Deck (417.1), so the fuel is card selection as well as
a discount.") and the third notable ("A MECH TOKEN CAN NEVER BE THE RECURSION'S FUEL ...") carry it too. Under the ruling, a
Scrapper Mech token, at 4 Might with the Scrapper's +1, is fuel worth 4 Energy off, and it vanishes rather than reaching
the deck. That notable's other half stands: no dead token is ever in the trash for "play a Mech from your trash" to find,
because C10 186.1 reads "If a token is put into any Non-Board Zone besides the chain, it ceases to exist immediately after
moving to its new zone."

Both readings come from one rules note, which this PR corrects: the #62 bullet of 2026-09-06 in
`docs/rules-notes/rules-findings.md` and the matching authoring trap in `docs/rules-notes/combos.md`. They read 416.1, C07's
number for Recycling over "one or more cards" (417.1 in C10), and missed 185.2.e in the same edition. The fix is #799
(filed by the thinker from this walk's finding,
https://github.com/GermanAbuArab/RiftCombo/issues/747#issuecomment-7349060732), which owns the edits to
`data/combos.json` and `data/synergies.json`.

## Findings that change no verdict

None of these breaks a step. Each is a wording or pricing gap that the re-read surfaced, recorded here so the entry's next
re-walk can pick it up.

### Card data
- **The revised spells' reminder line is not in `data/cards.json`.** The FAQ prints both revised texts (lines 80–110)
  followed by "(You can choose different units.)" (lines 88 and 110); `OGN-029` reads "Deal 3 to a unit.\nDeal 3 to a
  unit." and `OGN-248` "Deal 2 to a unit." six times, with no reminder line. C10 135.2.d.3: "The presence, absence, or
  exact wording of reminder text has no effect on game function." So it changes nothing, which is the reason
  `docs/data-anomalies.md` gives for registering such differences rather than normalising them. It is not registered
  here: that file is outside this issue's Change.

### Instance counts and the per-instance cap (Q17, Q18)
- `riven-shattered-svellsongur-weaponmaster-pull` step 5 ("Svellsongur copies Riven's own text onto itself for as long
  as it stays.") and its `terminatesIn` ("+2 damage on every Riven attack per Equipment pulled onto her") count Riven's
  own attack trigger only. With Svellsongur on her she has two instances of it (line 508), so the copy adds a second
  "Deal 2 to it for each Equipment attached to me." per attack. The entry understates its own payoff; it is an ENGINE
  that scores nothing, so nothing else moves.
- Three Aphelios entries state the cap as a property of the card: `azir-aphelios-attach` ("Hard cap: 'that hasn't been
  chosen this turn' allows at most three triggers per turn"), `aphelios-forge-of-the-fluft-attach-cycle` ("at most three
  in a turn by Aphelios's own once-each-turn clause") and `aphelios-jax-quickdraw-attach` ("allows three triggers per
  Aphelios per turn"). Line 518 applies the restriction to each instance, so the cap is three per instance. None of the
  three puts a Svellsongur on Aphelios, so each count is right for the entry as written.
- `svellsongur-copy-hold` step 3 calls the copy "a live copy of the current copyable text, never a snapshot", and
  `yasuo-remorseful-svellsongur-nasus-conquer` says "R6 = A is what makes the copy track Yasuo's CURRENT text rather than a
  snapshot." Line 505 reads "For now, we’ll just tell you that copies of objects or text take on their original traits,
  without regard to any subsequent alterations." What is copied is the printed text (line 501), which does not change in
  a game, so a live copy and a snapshot give the same result in both entries. Wording only; Riot says copy "will be
  fleshed out in a future rules update" (line 504).

### Group B
- `counter-strike-tianna-crownguard-in-place-save` says "194.1 lists three separate ways to gain a point". C07 194.1.a–d
  lists four (holding, conquering, spells and abilities, an opponent's Burn Out), and `warden-tianna-base-lock` says "any
  of the four routes of 194.1". The entry's conclusion does not depend on the count.
- `ava-achiever-hostile-takeover-conquer` step 5 ("466.3.a: you are the only player with units there, so you won the
  combat.") takes the combat-result route, while line 582 says "You’ll start a noncombat showdown." Both end in a
  Conquer and the entry has no payoff for winning a combat. Whether an already-open combat stays a combat is UNVERIFIED.
- `confront-vi-stormbringer` step 5 does not state line 593 ("assume that your opponent loses control of the
  battlefield in the same cleanup that begins the showdown"). The outcome is the same.
- `ivern-arena-draven-chaos-order-chain` step 9 ("466.5 then establishes Control and 466.5.d makes it a Conquer for a
  ninth point.") is surplus: Draven's point in step 8 is the eighth. Whether a cleanup ends the game before 466.5 is
  UNVERIFIED; either way the walk reaches 8.
- The two Tianna entries on C07 (`warden-tianna-base-lock`, `counter-strike-tianna-crownguard-in-place-save`) sit under
  C07 468.1, which makes every Scoring a gain of points; C10 470.1 and the FAQ treat Scoring as a separate process. Both
  conclusions hold under either edition, through C07 383.4.c.2.c.

### Group C
- **Deflect, one object chosen twice, priced once.** Line 126 charges Deflect "for each time they choose me", and C10
  820.2.a lets a Repeat's second execution choose again. Four entries name the same body twice and price no Deflect:
  `existential-dread-repeat-bounce` step 3 ("name the SAME attacking enemy unit for both executions"),
  `academy-ezreal-gust-double-bounce` step 5 (two bounces, which Ezreal cannot discount, line 571),
  `sivir-ambitious-frigid-touch-excess` step 4 and `bellows-breath-frigid-touch-shrink-into-damage` step 3. The tax
  applies only when that body has Deflect, and that a Repeat's second choice is taxed again is an inference from 820.2
  and line 126: the FAQ gives no Repeat example.
- `abandoned-hall-stupefy-swing`: its `netPerIteration` ("-1 on their attacker") and "six Might of swing" hold only
  against a target of 4 Might or more. Stupefy keeps "to a minimum of 1" (Q19), so a 3 Might attacker goes 3, 2, 1, 1
  and the third Stupefy takes nothing off it.
- `find-your-center-leona-zealot-catch-up`, sixth notable: "479.4.b snapshots a floored reduction at the size it is
  applied to, so -8 to a minimum of 1 aimed at a 3 Might body generates -2". Leona's `OGN-079` line is a static, and C10
  479.4.b opens "When an arithmetic effect from a source that is not a passive ability has a limitation that". Outside
  the FAQ; recorded because the re-read met it.

### Group D
- `promising-future-force-deck` step 1 ("both players pick one of their top 5 and play it, ignoring Energy") omits the
  banish (Q1) and the recycle of the rest.
- `arise-sand-soldiers-plaza` step 3 ("the spell readies two of them") and `arise-renata-all-ready` step 3 ("not just
  the two the spell would have readied") drop "up to" and the separate reflexive chain item (line 205).
- `rell-magnetic-purifier-assault-stack` step 3 ("attach it to her by the trigger's own instruction") omits that the
  attach is its own chain item, with a window for the opponent after the Dirk resolves (Q2).
- `promising-future-time-warp-queue` step 6 ("has nothing to do, since the card is already in Banishment") is loose: a
  card played from Banishment is on the chain while it resolves. The end state is the same.
- `ornns-forge-jax-free-equipment` step 2 ("every gear in hand, on the board and in the deck now has [Quick-Draw]")
  should say Equipment (line 336: "Your Equipment everywhere have [Quick-Draw]."). Doran's Shield is Equipment, so the
  line stands.
- `spectral-centaur-deathgrip-reaction-spike` step 3 ("Kill your other unit.") omits that the unit is chosen at play and
  killed on resolution (line 256), and `loyal-poro-deathgrip-kill-instruction-snapshot` step 7 omits that Deathgrip still
  draws 1 when its kill is replaced (line 257).
- Line 136 says banishing gives "a place to send the card back to if it can’t be played", but neither the FAQ nor the
  Core text read for this walk says where that card goes: UNVERIFIED. No step depends on it.

### The token aside beyond #799
#799 owns the two Rumble entries, the aside in `soul-shepherd-sprite-queen-temporary-wall` and the `rumble-hotheaded-mech`
synergy rule. Five more verified entries carry the general form of the same claim in a note, with no step that uses it:
- `mirror-image-reflection-atakhan-printed-cost`, third notable: "(185, 416.1: a token is not a card and can never be
  Recycled)";
- `trifarian-war-camp-illaoi-tentacles`, seventh notable: "417.1 can never recycle one";
- `sprite-queen-targon-peak-conquer-cycle`, sixth notable: "416.1 can never recycle it";
- `zed-shadow-clone-renewable-banish-loot`, sixth notable: "so it can never be banished, recycled or reanimated";
- `mechanized-menace-breakneck-mech-token-keywords`, `notes`: "185 / 186.1 / 417.1 are cited so the tokens are never
  counted as cards or recycled".

Under 185.2.e and line 492 a token unit can be recycled from the board; what 186.1 keeps true is that it never sits in
the trash. These were found by printing every sentence that names recycling and a token in the verified entries, and
read by hand; the same sweep found the trash-only claims that #799 lists as still right. They are passed to the
thinker for #799.

## Status and class changes

None. `data/combos.json` is outside this issue's Change: #797 owns the Reveler edit and #799 the Rumble edits and the
asides above. The two rules notes that carried the token reading are corrected in this PR, each with a dated inline note:
the #62 bullet in `docs/rules-notes/rules-findings.md` and the authoring trap in `docs/rules-notes/combos.md`.
