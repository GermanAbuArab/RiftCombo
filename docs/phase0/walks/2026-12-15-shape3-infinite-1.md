# Shape 3 (adversarial pass), batch A: the cheapest legal answer to six INFINITE entries

Issue #907 (Refs #200), 2026-12-15, on `022c5d0`. For each entry: the cheapest card an opponent can legally cast in Constructed today that stops the loop, priced against the target, with the near-misses checked. Each entry's notable (`BREAKS TO`, appended last in `prerequisites.notable`) is the summary of its section here. Card text is quoted from `data/corpus_flat.txt`, rules text from the edition the entry's `rulesVersion` names, and legality from `data/legality.json` (retrieved 2026-11-16, carrying the 2026-11-23 bans of #669). Turns come from `npm run -s adversarial -- --turns`.

| Entry | Edition | Clock | Answer |
|---|---|---|---|
| `empyrean-retreat-infinite-power` | 2026-10-09 | T6 | `OGN-045` Defy (Calm, E1 P1) counters Retreat in the Closed State it opens |
| `lux-infinite-power` | 2026-07-16 | T3 | `OGN-045` Defy (Calm, E1 P1) counters Retreat in the Closed State it opens |
| `lux-infinite-energy` | 2026-10-09 | T5 | not priced: `OGN-110` Ekko, Recurrent is banned in Constructed |
| `lady-luminosity-loop-comet` | 2026-07-16 | T6 | not priced: `OGN-110` Ekko, Recurrent is banned in Constructed |
| `threshold-reveler-infinite-energy` | 2026-07-16 | T4 | `SFD-070` Wages of Pain (Mind), hidden for 1 Power, kills an attacking Reveler for E0 |
| `renata-mastermind-points` | 2026-07-16 | T4 | `VEN-132` Fallen Feline (Order, E2 P1) naming Retreat; `UNL-190` Lilting Lullaby (Calm/Mind, E2 P2) in the window |

A one-shot counter on Retreat breaks the two Lux-family loops whose only draw is the bounced unit's replay, and reads as only a tax on `renata-mastermind-points`, whose Renata buys a draw with no exhaust: the countered Retreat goes to the trash, Forge recycles it, and the draw brings it back (an inference from the entry's own card ledger, not walked with a hand of counters: UNVERIFIED, see its section).

## empyrean-retreat-infinite-power

Not ALREADY-ANSWERED: the entry's notes and prerequisites name no answer (read in full, 2026-12-15). Rules edition: 2026-10-09 (the entry's `rulesVersion`).

### The line

Pieces: OGN-212 Forge of the Future (gear, E2), OGN-104 Retreat (Mind spell, E1, [Reaction]), RAD-060 The Empyrean (Mind unit, E8 M8). Each pass: recycle a rune for Power, Retreat returns The Empyrean and channels the rune back, kill Forge (recycles Forge and Retreat), play The Empyrean showing off a card with Power cost 1 or more (Predict, then draw 2 = the whole deck), play Forge again. It needs infinite Energy (`needs: infinite-energy`, supplied by `lux-infinite-energy`) and runs inside one Main Phase on the line's T6 (`npm run -s adversarial -- --turns`: `T 6 vs T6 baseline INFINITE mind/order`).
Windows it opens for the opponent: Retreat is a spell, so it sits on the Chain and the turn is in a Closed State; The Empyrean's "When you play me" trigger is an ability, so it opens a second Closed State (the unit itself opens none). The play of Forge opens none (gear, 337.2) except through its own play trigger (a Recruit token).

### Answer

**OGN-045 Defy** (Calm, E1 P1), corpus_flat line 58: `[Reaction] (Play any time, even before spells and abilities resolve.) Counter a spell that costs no more than :rb_energy_4: and no more than :rb_rune_rainbow:.`
Legality: `jq -c '.entries[]|select(.bases|index("OGN-045"))' data/legality.json` prints no row, so it is legal in Constructed.
What it does: Retreat (E1, no Power cost) is a legal target; countering it leaves The Empyrean on the board with no way back to hand, and no rune channelled back; the line has no other bounce, so the pass cannot repeat.

309.1.a *"Only cards and abilities with the Reaction keyword can be played or activated in a Closed State."*
312.2.d *"When the turn is in a Closed State, they are the next Player in Turn Order, and the player with Priority passes."*
813.1.c.1 *"On Cards: "This can be played during Closed States on any player's turn.""*
359.3.c *"Other players have an opportunity to play Reactions before the resolution of spells."*
426.1.a *"A card or ability that is Countered does nothing and is cleared from the chain."*
426.1.a.1 *"Cards that are cleared from the chain in this way are placed in the trash."*

Price and turn count. Cost: 1 Energy plus 1 Calm Power: two runes, so the opponent can hold it from its own T1 (two runes channelled a turn, 315.3.b *"1. The Turn Player channels 2 runes from their Rune Deck."*). The earliest it can be cast AGAINST this line is the line's own T6, in the Closed State of the first Retreat (312.2.a gives the opponent no priority in the Neutral Open State, so nothing earlier on that turn). Assumption: the line's player goes first, so the opponent has had 5 turns (10 runes channelled) and must leave a Calm rune and one more rune unspent; going second, the opponent has had 6 turns and the extra first-turn rune, which in this edition is 487.7 for the Duel (485.7 is only the heading *Adjustments to each player's first turn*): 487.7 *"First Turn Process: The player going second channels an extra Rune from their Rune Deck during their first Channel Phase of the game."* The answer costs the same. The cost does not change with the turn: the Defy window repeats every pass, so one Defy at any pass stops it.

Equal-price alternates (all E1 P1, no legality row, corpus_flat):
- VEN-039 Crumbling Sands (Calm), line 988: `[Reaction] (Play any time, even before spells and abilities resolve.) Counter a spell if an opponent has played another spell this turn.` Works on Retreat only after the line has played another spell this turn (lux-infinite-energy plays UNL-173 Sacrifice, a spell, so it has).
- VEN-152 Rebuttal (Mind/Chaos), line 1101: `[Reaction] (Play any time, even before spells and abilities resolve.) Choose a spell with Energy cost no more than :rb_energy_4:.  You may pay :rb_rune_rainbow:. If you do, gain control of it and you may make new choices for it. Otherwise, counter it. [Tags: Mel]` Paying the rainbow would steal Retreat, so the opponent declines.
Dearer: OGN-064 Wind Wall (Calm, E3 P2, counter a spell, no row); UNL-066 Moonlight Affliction (Mind, E7, no row): `[Reaction] ... Give a unit -10 :rb_might: this turn.` kills The Empyrean (Might 8) in the Closed State its play trigger opens (401.1 *"When an Ability finishes the steps of playing it becomes a Finalized Chain Item just like a Spell."*, 407.4 *"Other players have an opportunity to play Reactions before the resolution of spells and abilities."*), before the draw 2.

### Against the target

The target of Defy is a spell on the Chain, not a permanent; the line's permanents (Forge, The Empyrean) are not chosen by it, so [Deflect] does not enter. Neither Forge nor The Empyrean prints [Deflect] in the corpus (OGN-212 line 225 and RAD-060 line 395 carry none), so even Moonlight Affliction pays no surcharge: for the record, 809.1.c *"Spells and abilities an opponent controls that target [me/this] cost an amount of Power equal to [Deflect Value] more to play as an additional cost for each time they choose [me/this]."* (809.1.b.3, 809.1.c.1 irrelevant: nothing here has the keyword). Timing: Defy is [Reaction], and 309.1.a lets only Reactions in a Closed State; Retreat's own play makes the Closed State, and 813.1.c.1 makes Defy playable in it on the line's turn.

### Not breaks

- RAD-041 Hush (Calm, E1 P2): counters a spell with Power cost of two or more; Retreat has no Power cost.
- SFD-045 Not So Fast (E2 P1) and UNL-106 Repulse (E1 P1): both counter a spell that chooses the casting opponent's OWN friendly unit or gear; Retreat chooses the line player's unit, which is an enemy to them.
- OGN-169 Gust (Chaos, E1): returns a unit at a battlefield with Might 3 or less; The Empyrean has Might 8 and Forge is not a unit.
- UNL-131 Abandon (E2) works but is not cheaper than Defy, and returns Retreat to the player's hand (it would let the player replay it).
- RAD-101 An Offer You Can't Refuse (Chaos, E2, kills a gear): [Action], so 309.1.a bars it in a Closed State, and 312.2.a gives the opponent no priority in the Neutral Open State on the line's turn. On the opponent's own turn it could kill Forge only if Forge is already in play (lux-infinite-energy needs it in play, so it may be); that is E2, dearer than Defy, and only on that earlier turn.
- Killing Forge in response to its own cost: Forge's "Kill this" is a cost, already paid; nothing can respond to the cost.
- Hidden cards (E0 to react): none of the Hidden spells is a counter; the Reaction ones (Consult the Past, Lotus Trap, Resonating Strike) do nothing to this line.

### new-issue

The dependency `lux-infinite-energy` (verified) uses OGN-110 Ekko, Recurrent as the Deathknell recycler, and this entry's own note uses Ekko as the show-off card in hand. OGN-110 is banned in Constructed: `jq -c '.entries[]|select(.bases|index("OGN-110"))' data/legality.json` prints `{"format":"constructed","entity":"unit","name":"Ekko, Recurrent","codes":["OGN-110"],"bases":["OGN-110"],"status":"banned","since":"2026-09-18","source":"https://playriftbound.com/en-us/rules-hub/"}` (and the same for 2v2). Neither this entry nor lux-infinite-energy says so in its notables, and `npm run -s adversarial -- --turns` marks the fuel `NEEDS UNSATISFIABLE in two domains`. The loop is therefore not playable in Constructed, which also means the cheapest answer is moot there: no list can legally reach the T6 state. The Show-off could be another card with Power cost 1 or more, but the energy line itself needs Ekko.

## lux-infinite-power

Not ALREADY-ANSWERED: the entry's notes and prerequisites name no answer to the loop (read in full, 2026-12-15). One notes sentence overstates the answer set; see `### new-issue`. Rules edition: 2026-07-16 (the entry's `rulesVersion`). The entry is a `candidate` (demoted 2026-12-02, #810: the pass is non-deterministic under Tournament Rules 505.2 as rewritten); this walk prices the answer to the pass as the entry writes it.

### The line

Pieces: OGN-212 Forge of the Future (gear, E2), OGN-104 Retreat (Mind spell, E1, [Reaction]), OGN-087 Lecturing Yordle (Mind unit, E3 M2). Each pass, in the entry's steps: recycle a rune for Power, kill Forge (recycles Forge and Retreat into the empty Main Deck), play Yordle (draw 1), play Retreat on Yordle (returns it to hand, channels the rune back exhausted), replay Yordle (draw the other card), replay Forge. Its turn on the clock: `T 3 vs T6 baseline INFINITE mind/order`.
Windows the pass opens for the opponent: Retreat is a spell, so it sits on the Chain; 309.1 *"If a Chain exists, the turn is in a Closed State."* Forge's "Kill this" is an activated ability, which is also a Chain item (401.1, below), but the kill is paid as a cost, so nothing of Forge can be answered once the ability is on the Chain. Yordle's "When you play me, draw 1" is a triggered ability and opens a Closed State too, while the unit itself opens none: 337.2 *"If, after finalizing the Chain Item, that item is a Unit, Gear, or an ability that Adds resources, it resolves immediately—Move to Step 4: Resolve."* and 401.1 *"Add a Pending Item to the chain representing the Ability that is either being Activated or Triggered."*

### Answer

**OGN-045 Defy** (Calm, E1 P1), corpus_flat line 58: `[Reaction] (Play any time, even before spells and abilities resolve.) Counter a spell that costs no more than :rb_energy_4: and no more than :rb_rune_rainbow:.`
Legality: `jq -c '.entries[]|select(.bases|index("OGN-045"))' data/legality.json` prints no row, so it is legal in Constructed.
What it does: Retreat (E1, no Power cost, corpus_flat line 117) is a legal target. Countered, it does nothing and goes to the trash, with no cost refunded: 425.1.a *"A card or ability that is Countered does nothing and is cleared from the chain."*, 425.1.a.1 *"Cards that are cleared from the chain in this way are placed in the trash."*, 425.1.c *"Countering does not refund any costs paid to play a card, activate an ability, or trigger an ability."* Yordle then stays on the board with no way back to hand and no rune channelled back, so the pass cannot repeat; and Yordle is not a spell, so Defy never needs to touch it (154 *"Spell is a card type."*).
Cast window: 159.2.b.2 *"In addition to all prior cases, may also be played during all forms of Closed State."*, 813.1.c.1 *"On Cards: "This can be played during Closed States on any player's turn.""* The opponent gets Priority in that Closed State: 312.2.d *"When the turn is in a Closed State, they are the next Player in Turn Order, and the player with Priority passes."* In the Neutral Open State of the line's Main Phase the opponent has no Priority (312.2.a gives it only to the turn's own player), so the first window is the Chain item of the first Retreat.
Price and turn count. Cost: 1 Energy plus 1 Calm Power, two runes (315.3.b *"1. The Turn Player channels 2 runes from their Rune Deck."*; the second player's first Channel Phase adds one, 485.7 *"First Turn Process: The player going second channels an extra Rune from their Rune Deck during their first Channel Phase of the game."*). The card is cast on the line's own T3, in the Closed State of Retreat, so it needs to be in the opponent's hand by the end of their last turn before that and two runes left ready through it. Assumption: the line's player goes FIRST: the opponent has then had two turns, 3 runes after its T1 (2 plus the extra one) and 5 after its T2, so it can hold Defy from its own T1. If the line's player goes SECOND, the opponent has had three turns (6 runes) and holds it one turn longer; the card and the window are the same.
Equal-price alternates (E1 P1, no legality row, corpus_flat):
- VEN-039 Crumbling Sands (Calm), line 988: `[Reaction] (Play any time, even before spells and abilities resolve.) Counter a spell if an opponent has played another spell this turn.` Counters Retreat only once the line has played another spell this turn; the entry's own steps play none before the first Retreat, so it needs an earlier spell in the turn (UNVERIFIED that the setup casts one).
- VEN-152 Rebuttal (Mind/Chaos), line 1101: it steals Retreat only by paying the extra rainbow, otherwise counters it; Mind/Chaos identity needed.
Cheaper by Power, not a certain break: **VEN-085 Decree of Strength** (Body, E1, no Power cost), line 1034: `Choose an opponent. They reveal their hand and you choose a Mind (:rb_rune_mind:) card from it. They recycle that card.` No legality row. It is a plain spell, cast only on the opponent's own Main Phase (155), and it only moves a Mind card (Retreat or Yordle) from hand to the Main Deck. The entry does not write its setup, so whether one extra card in the Main Deck breaks the line, or only costs it a draw, is UNVERIFIED; that is why Defy, which stops the pass in the pass itself, is the priced answer.
Dearer: OGN-064 Wind Wall (Calm, E3 P2, counter a spell, line 77, no row).

### Against the target

Retreat has no [Deflect] (corpus_flat line 117) and Defy does not choose Retreat as a target in the Deflect sense (it names a spell on the Chain), so there is no surcharge. For the record the rule it would fall under, if the target had Deflect: 809.1.c *"It is functionally short for "Spells and abilities an opponent controls that target [me/this] cost an amount of Power equal to [Deflect Value] more to play as an additional cost for each time they choose [me/this].""*, 809.1.c.1 *"The Power used to pay this cost may always be of any Domain."* Lecturing Yordle (corpus_flat line 100) has [Tank] only, no [Deflect]; Forge has none either (line 225). Timing: Retreat is [Reaction], so it can be played in any Closed State, but Defy resolves before it (159.2.b.3 says a Reaction resolves before spells already on the Chain), so the counter lands first.

### Not breaks

- OGN-169 Gust (Chaos, E1, no Power, line 182): returns a unit "at a battlefield" with 3 Might or less; the entry never moves Yordle (Might 2) off base, so it is not at a battlefield and Gust has no target.
- VEN-052 Mesmerize (Mind, E1 P1, line 1001): -2 Might on Yordle (Might 2) leaves it at 0 Might with no damage, and a unit dies only with non-zero damage: 142.4.b *"Lethal Damage for a Unit is a non-zero amount greater than or equal to that Unit’s Might."*, 143.2.a *"If a Unit ever has nonzero damage marked on it equalling or exceeding its Might, it is Killed."* So Yordle lives and Retreat still resolves. (Its other mode returns a FRIENDLY unit, theirs.)
- OGN-095 Stupefy (E1): -1 Might "to a minimum of 1", cannot reduce Yordle below 1 and never kills it.
- SFD-045 Not So Fast (Calm E2 P1, line 549): `Counter an enemy spell or ability that chooses a friendly unit or gear.` Retreat chooses the line's own unit, which is an enemy unit to the opponent, so it fails; UNL-106 Repulse (Body E1 P1, line 829) fails the same way: it counters a spell that chooses the Repulse caster's own unit.
- RAD-041 Hush (Calm E1 P2, line 376): counters a spell with Power cost of two rainbow or more; Retreat has no Power cost.
- OGN-133 Flurry of Blades (Body E1): deals damage to units at battlefields only; Yordle is at base, and 1 damage would not kill Might 2 anyway.
- Hidden cards (E0 on reveal): a hidden card is hidden at a battlefield the hider controls and its choices are limited to units at that battlefield, so none can reach a unit at base (811.1.b, 811.1.d.2); none of them counters a spell.
- Forge cannot be answered in the pass: it dies as the cost of its own ability, and OGN-212 is `type: gear` with no Equipment tag (docs/rules-notes/combos.md), so the only Reaction gear answer, SFD-011 Angle Shot, names an Equipment.

### new-issue

The entry's notes (the paragraph headed "THE GEAR THIS LOOP RUNS ON IS *NOT* AN EQUIPMENT") end with "SO EVERY ANSWER TO THIS LOOP MUST BE CAST ON THE OPPONENT'S OWN TURN, A FULL TURN AHEAD AND TELEGRAPHED - the loop itself runs entirely inside your Main Phase." That is true of the answers to the GEAR only. The loop is also answerable inside the pass: Retreat is a spell on the Chain, a Closed State where the opponent holds Priority (312.2.d), and OGN-045 Defy (E1 P1, no legality row) counters it there. The sentence should read "every answer to the gear" or name Defy. The loop's closure is not in question here (it is already a candidate for #810's reason); this is a wrong claim in the notes.

## lux-infinite-energy

### Banned: not priced

The line's own card `OGN-110 Ekko, Recurrent` (quantity 1, zone `HAND`; step 2 plays him, step 5's Sacrifice kills him, step 6's [Deathknell] recycles him and readies the runes) is banned in Constructed. Its row in `data/legality.json`, read 2026-12-15 (the file carries the 2026-11-23 bans of #669, `since: "2026-11-23"`), by `jq -c '.entries[]|select(.bases|index("OGN-110"))' data/legality.json`:

```
{"format":"constructed","entity":"unit","name":"Ekko, Recurrent","codes":["OGN-110"],"bases":["OGN-110"],"status":"banned","since":"2026-09-18","source":"https://playriftbound.com/en-us/rules-hub/"}
{"format":"2v2","entity":"unit","name":"Ekko, Recurrent","codes":["OGN-110"],"bases":["OGN-110"],"status":"banned","since":"2026-09-18","source":"https://playriftbound.com/en-us/rules-hub/"}
```

The card, from `data/corpus_flat.txt` line 123:

```
OGN-110 | Ekko, Recurrent | Unit | Mind | E5 P1 M5 | [BANNED constructed:banned, 2v2:banned] [Accelerate] (You may pay :rb_energy_1::rb_rune_mind: as an additional cost to have me enter ready.) [Deathknell] — Recycle me to ready your runes. (When I die, get the effect.) [Tags: Ekko, Zaun]
```

`npm run -s adversarial -- --turns` marks the row the same way: `T 5 vs T6 baseline INFINITE mind/order lux-infinite-energy [BANNED in constructed; ...]`. The issue's rule for a banned entry applies: one notable that says so and quotes the row, and no pricing. The notable is appended; no other field moves.

## lady-luminosity-loop-comet

### Banned: not priced

The same card: `OGN-110 Ekko, Recurrent` (quantity 1, zone `HAND`; its note reads "Unchanged from lux-infinite-energy") is the loop's rune readier, and both `data/legality.json` rows quoted in the section above apply. `npm run -s adversarial -- --turns` prints `T 6 vs T6 baseline INFINITE mind/order lady-luminosity-loop-comet [BANNED in constructed; ...]`. One notable that says so and quotes the row, and no pricing.

## threshold-reveler-infinite-energy

Rules edition: 2026-07-16 (the entry's `rulesVersion`). Not ALREADY-ANSWERED: the entry's notes and prerequisites name no answer (the nearest sentence, "Against a hand with Reaction removal this is the line's sharpest edge", says only that the loop pays the opponent Energy; it prices no card). Assumption: the line's player goes first, so the opponent's turn before the line's T4 is the opponent's T3. The line's own turn is T4 (`npm run -s adversarial -- --turns`: `T 4 vs T5 baseline INFINITE calm/fury`).

### The line
Two VEN-020 Twilight Reveler in base, UNL-042 Back Off in hand, VEN-166 Threshold of the Gray as the battlefield, held by the opponent with exactly one 4+ Might defender. T4: Back Off (E3, from hand; it cannot be hidden, 811.1.b) stuns the defender, then a Reveler moves in; each pass opens a Combat Showdown whose start-of-combat effect pays 1 Energy to both players, whose Attacker trigger readies the other Reveler, and whose Cleanup recalls the attacker (466.1.a.2). Windows the line opens for the opponent: a Closed State when Back Off is played, and on every pass a Closed State (the Combat Chain, 464.2.f) and the Showdown itself.

### Answer
Cheapest by Energy at the moment of casting (price: Energy, then Power):

1. **SFD-070 Wages of Pain** (Mind, E3 printed; from face down E0, hide cost 1 Power of any domain, paid on an earlier opponent turn) and **SFD-017 Sudden Storm** (Fury, same prices). Both deal damage to a unit at the battlefield the card was hidden at, which is Threshold, so the target is in range (811.1.d.2). A Reveler has 3 Might: Wages of Pain deals 3 and Sudden Storm deals 4 to an attacking unit, so the attacking Reveler dies in the Combat Showdown. Same price: **OGN-256 Fox-Fire** (Calm/Mind) kills units at a battlefield with total Might 4 or less, which is the lone 3 Might Reveler.
   - corpus_flat: `SFD-070 | Wages of Pain | Spell | Mind | E3 | [Hidden] (Hide now for :rb_rune_rainbow: to react with later for :rb_energy_0:.) [Action] (Play on your turn or in showdowns.) Deal 3 to a unit at a battlefield. Play a Gold gear token exhausted.`
   - corpus_flat: `SFD-017 | Sudden Storm | Spell | Fury | E3 | [Hidden] (Hide now for :rb_rune_rainbow: to react with later for :rb_energy_0:.) [Action] (Play on your turn or in showdowns.) Deal 2 to a unit at a battlefield. If it's attacking, deal 4 to it instead.`
   - corpus_flat: `OGN-256 | Fox-Fire | Spell | Calm/Mind | E3 | [Hidden] (Hide now for :rb_rune_rainbow: to react with later for :rb_energy_0:.) [Action] (Play on your turn or in showdowns.) Kill any number of units at a battlefield with total Might 4 or less. [Tags: Ahri]`
   - Legality: `jq -c '.entries[]|select(.bases|index("SFD-070"))' data/legality.json` printed nothing, same for SFD-017 and OGN-256: no row, so legal.
2. **OGN-169 Gust** (Chaos, E1 P0), the cheapest card cast from hand: it needs no Power, and the Energy is the 1 Energy that Threshold itself adds to the defender when combat starts (464.2.b). It returns the attacking Reveler to hand. It is a set-back, not a kill: the trigger already on the chain still readies the other Reveler, which can attack alone, and the line can replay the first Reveler for E3 from the Energy banked on T4 (INFERENCE: T4 has 8 Runes, Back Off takes 3, and the passes before the Gust add 1 each), so Gust alone costs the line about a pass and 3 Energy. A second answer finishes it.
   - corpus_flat: `OGN-169 | Gust | Spell | Chaos | E1 | [Reaction] (Play any time, even before spells and abilities resolve.) Return a unit at a battlefield with 3 :rb_might: or less to its owner's hand.`
   - Legality: `jq -c '.entries[]|select(.bases|index("OGN-169"))' data/legality.json` printed nothing: no row, legal.
3. **OGN-045 Defy** (Calm, E1 P1) counters Back Off before the loop starts, and **OGN-009 Hextech Ray** (Fury, E1 P1) kills the attacking Reveler (3 damage on 3 Might) once the defender gains Focus. Both are legal (no row). Defy leaves no stun in the entry (one Back Off), so the Reveler dies to the 4+ Might defender.
   - corpus_flat: `OGN-045 | Defy | Spell | Calm | E1 P1 | [Reaction] (Play any time, even before spells and abilities resolve.) Counter a spell that costs no more than :rb_energy_4: and no more than :rb_rune_rainbow:.`
   - corpus_flat: `OGN-009 | Hextech Ray | Spell | Fury | E1 P1 | [Action] (Play on your turn or in showdowns.) Deal 3 to a unit at a battlefield.`

Turn counting. Two Runes channelled a turn: 315.3.b *"1. The Turn Player channels 2 runes from their Rune Deck."* The player going second channels one more once: 485.7 *"First Turn Process: The player going second channels an extra Rune from their Rune Deck during their first Channel Phase of the game."*
- Hand-cast answers (Gust, Defy, Hextech Ray) are cast on the line's own T4, the first turn the line has a Back Off to counter or a Reveler at a battlefield. The opponent has channelled 6 Runes by its T3 (line first), 8 by its T4 (line second); Defy and Hextech Ray need 1 Rune of their domain unspent, Gust needs none.
- Hidden answers must be hidden on an opponent turn: 811.1.b *"While this card is in your hand or in your Champion Zone on your turn during an Open State, you may pay [A] to hide this facedown at a battlefield you control that doesn't already have a facedown card hidden there for as long as you control that battlefield. Beginning on the next turn, this gains [Reaction] and you may play this, ignoring its base cost."* The hide has to happen at Threshold, which the opponent must already control for the line to work, so the earliest hide is the turn the 4+ Might defender stands there: their T3 if it was cast on T2 with 4 Runes and moved on T3 (inference from the Rune count, not a measured line). It is playable from the next turn, which is the line's T4. If the line goes second, the same hide happens on the opponent's T3 or T4, and the line's T4 comes after the opponent's T4 in either case.

### Against the target
- Deflect: VEN-020 Twilight Reveler has no [Deflect] (corpus_flat `VEN-020 | Twilight Reveler | Unit | Fury | E3 M3 | When I attack, ready another friendly unit. [Tags: Ionia]`), so no surcharge on Wages of Pain, Sudden Storm, Fox-Fire, Gust or Hextech Ray. The rule, for the record: 809.1.b.3 *"If X is omitted, it is presumed to be 1."* and 809.1.c.1 *"The Power used to pay this cost may always be of any Domain."* Defy chooses a spell, not a unit, so Deflect is out of play for it.
- Timing, Reaction (Gust, hidden cards): 813.1.c.1 *"On Cards: "This can be played during Closed States on any player's turn.""* Every pass has one: 464.2.f *"The State Closes if a Combat Chain was created."* (the Attacker trigger, 464.2.e), and the opponent receives Priority there by 312.2.c *"When the turn is in a Closed State, all pending chain items finish being finalized, and they control the next item on the Chain."* or 312.2.d *"When the turn is in a Closed State, they are the next Player in Turn Order, and the player with Priority passes."*
- Timing, Action (Hextech Ray, hidden cards via 811.1.b): 806.1.c.1 *"On Cards: "This can be played during showdowns on any player's turn.""* and the defender gains Focus in the Combat Showdown by 312.2.b *"When the turn is in a Showdown State and they gain Focus."*
- Defy: Back Off is played from hand in the Neutral Open State, which opens a chain, a Closed State; the opponent receives Priority by 312.2.d and Defy is a Reaction (813.1.c.1). Back Off has no Power cost and costs E3, inside Defy's limits.
- The loop feeds the answer: the Energy that Threshold adds to the defender sits in the opponent's pool for the Showdown (167 *"Every player's Rune Pool empties at the start of each player's Main Phase and the end of each player's turn."*), so Gust costs the opponent no Rune at all.

### Not breaks
- UNL-134 Existential Dread (Chaos, E1 P1, Action): stuns the attacking Reveler, but the defender is already stunned and nothing dies; the Reveler is still recalled by 466.1.a.2 *"Insert "3d. Recall Attackers present at the Battlefield if Defenders are still present.""* and the loop goes on. With its Repeat (E2 more) a stunned unit is returned to hand, the Gust result at E3 P1.
- OGN-220 Facebreaker (Order, hidden): stuns a friendly and an enemy unit at one battlefield, the same reason: both sides already deal no damage, nothing dies.
- OGN-095 Stupefy, VEN-052 Mesmerize: change the Reveler's Might (-1, -2) but the defender is stunned, so the Reveler's damage never matters. Mesmerize's -2 can target only an ENEMY unit (the Reveler).
- OGN-133 Flurry of Blades (deal 1 to all units at battlefields): the Reveler has 3 Might and the 1 damage is healed by 466.1.a.1.
- OGN-104 Retreat: friendly units only.
- VEN-039 Crumbling Sands (needs another spell by the opponent this turn) and RAD-041 Hush (counters Power cost 2 or more) cannot counter Back Off, which has no Power cost; Defy is the E1 P1 counter that fits.
- Self-harm breaks that the opponent would not pick: OGN-095 Stupefy on its own 4 Might defender (3 Might left, dies to the Reveler's 3) and UNL-013 Lotus Trap (hidden, Fury) doubling the damage on its own defender both kill the defender, which ends the loop but lets the Reveler stay and conquer, a point for the line.
- Defy and Hush do not stop any pass: the trigger and the battlefield's effect are abilities, not spells.

## renata-mastermind-points

ALREADY-ANSWERED IN PART: the entry's `WHAT ANSWERS THIS` notable (2026-09-13, #200) already names the window (the Retreat each pass spends, 359.3.c) and the counter class, names Gust and Star-Crossed as failing, and says Abandon is the wrong counter. It prices no card and no turn, and it does not see the two answers below that are not a plain counter.

### The line

SFD-088 Renata Glasc, Mastermind (Mind, E5, Might 4) scores through its exhaust ability, SFD-180 Fiora, Worthy (Order, E3, Might 3) readies her when SFD-166 Rally the Troops' buff makes her Mighty, and OGN-104 Retreat (Mind, E1, [Reaction]) bounces her so she can be replayed. Each pass plays one spell, Retreat, and one unit, Renata; the entry's clock row is `T 4 vs T6 baseline INFINITE mind/order` (`npm run -s adversarial -- --turns`). The windows it opens: Renata's play puts Rally's delayed trigger on the Chain, then Fiora's ready trigger goes on it, and Retreat is a spell on it, so 309.1 makes each of those a Closed State where an opponent can play Reactions.

### Answer

Two cards stop the line as the entry is written, at the same Energy; the cheaper by Power is the first.

**VEN-132 Fallen Feline** (Order, E2 P1, Might 3). Card text: *"When you play me, name a spell. While I'm at a battlefield, opponents can't play spells with that name."* Name Retreat on their own turn and the line has no bounce for Renata: she sits exhausted after her score, Fiora has no new Mighty event to answer, and the pass cannot repeat. Legality: no row in `data/legality.json` for VEN-132 (jq over `.bases`, printed nothing), so legal. It needs a blind guess at the name, a battlefield to stand at, and the line to have no other bounce in hand (VEN-052 Mesmerize, E1 P1, "Return a friendly unit to its owner's hand", is the one the catalogue's `jayce-mesmerize-renata` uses; this entry does not run it).

**UNL-190 Lilting Lullaby** (Calm/Mind, E2 P2, [Reaction]). Card text: *"Counter a spell. Its controller can't play spells this turn."* Cast on Retreat in the Closed State its play opens. The counter alone is paid back by the line (see Not breaks); the second sentence is what stops it, because Rally is already spent and Retreat, Mesmerize and every Forge-engine spell need a spell. Legality: no row for UNL-190, so legal. Domain identity: a card with two domains is permitted only in an identity that contains both, 103.1.b.4 *"If a card has more than one Domain, then that card is permitted only in a Domain Identity that contains all of the indicated Domains on that card."*, so the opponent's legend must cover Calm and Mind.

Price: Feline E2 P1, Lullaby E2 P2.

Turn, counted on the opponent's rune curve with the line going first (the clock models the first seat, and 485.7 gives the extra rune to the player going second, `scripts/adversarial-check.mjs` lines 416-417). 315.3.b *"1. The Turn Player channels 2 runes from their Rune Deck."* and 485.7 *"First Turn Process: The player going second channels an extra Rune from their Rune Deck during their first Channel Phase of the game."* give the opponent 3 runes on its T1, 5 on T2, 7 on T3, and the line's T4 comes after the opponent's T3.
- Feline: playable from the opponent's T1 (3 runes for E2 P1), standing at a battlefield from its T2 at the earliest (143.4 *"Units enter the Board exhausted."*, so it moves on T2). It is a Main Phase play on their own turn, before the line exists, so the name is a guess; it holds until Feline leaves.
- Lullaby: first castable in the line's T4 (there is no Retreat to counter before), with the opponent's 7 runes of T3 left open: E2 P2 is 4 of 7.
- If the line goes second, its T4 follows the opponent's T4 (the opponent, going first, has 8 runes by then and no extra-rune offset); every count above moves one opponent turn later and the answers still fit.

### Against the target

Neither Renata (printed text has no [Deflect]) nor Fiora nor Retreat carries [Deflect], and neither answer chooses a unit: Lullaby chooses the spell Retreat, Feline names a spell. 809.1.c *"It is functionally short for "Spells and abilities an opponent controls that target [me/this] cost an amount of Power equal to [Deflect Value] more to play as an additional cost for each time they choose [me/this]."* so the surcharge is 0. Timing: 309.1.a *"Only cards and abilities with the Reaction keyword can be played or activated in a Closed State."* and Lullaby is [Reaction], so it can be played while Retreat is on the Chain; 359.3.c *"Other players have an opportunity to play Reactions before the resolution of spells."* gives that window every pass, and 312.2.c gives the opponent Priority in it. Feline is not a Reaction: it is played in the opponent's own Main Phase, when 316.5.b *"This is denoted as a Neutral Open State, and only the Turn Player has the ability to play spells or activate abilities."* holds, a full turn or more before the line.

### Not breaks

- OGN-169 Gust (Chaos, E1): *"Return a unit at a battlefield with 3 :rb_might: or less to its owner's hand."* Renata is 4 as she lands and 5 after Rally, above the ceiling. Fiora (Might 3) is in range only if she stands at a battlefield, and a Fiora in hand is replayed with the line's infinite Energy, then Renata is bounced and replayed to make a new Mighty event.
- OGN-045 Defy (Calm, E1 P1), VEN-039 Crumbling Sands (Calm, E1 P1, true once Rally has been played that turn) and VEN-152 Rebuttal (Mind/Chaos, E1 P1) counter one Retreat. 425.1.a.1 *"Cards that are cleared from the chain in this way are placed in the trash."*, and the entry's own Forge of the Future (*"Kill this: Recycle up to 4 cards from trashes."*) recycles it and Renata's `1 Energy + Mind: Draw 1` brings it back, at the price of a pass. This is read from the entry's own accounting and not walked with a hand of counters: UNVERIFIED as a full replay, so it is stated as a tax, not as a proof that the line survives.
- OGN-095 Stupefy (Mind, E1) and OGN-093 Smoke Screen (Mind, E2 P1) shrink Renata in response to Rally's trigger so she lands under 5, and she stays exhausted. The effect says "this turn" on the old object; 124 *"A Game Object that changes zones to or from a Non-Board Zone becomes a new object for the purposes of tracking that object."* and 124.1 *"Whenever a Game Object changes zones to or from a Non-Board Zone, all Temporary Modifications of all kinds cease to be tracked on it in all capacities."* mean Retreat and a replay shed it. A one-pass tax.
- RAD-041 Hush (Calm, E1 P2): *"Counter a spell with Power cost :rb_rune_rainbow::rb_rune_rainbow: or more."* Retreat has no Power cost (`power: null` in `data/cards.json`).
- SFD-136 Hard Bargain (Chaos, E2): *"Counter a spell unless its controller pays :rb_energy_2:."* The line has the Energy.
- SFD-045 Not So Fast (Calm, E2 P1) and UNL-106 Repulse (Body, E1 P1) counter a spell that chooses their caster's own unit or gear; Retreat chooses the line's unit.
- UNL-131 Abandon (Chaos, E2) returns the countered Retreat to its owner's hand.
- The [Action] removals: 806.1.c.1 *"On Cards: "This can be played during showdowns on any player's turn.""* and the loop opens no showdown (308.1.a needs one), so they are not castable in it.
- A counter that is itself countered by VEN-069 Mel, Newly Awakened (*"[Empowered][>] Your spells and abilities can't be countered."*) fails against a line that carries her; the entry says so and Lullaby is subject to it.

## Leads

Notes staged for `docs/rules-notes/` (out of scope for #907), one block per entry.

### empyrean-retreat-infinite-power

- Defy, Crumbling Sands and Rebuttal tie at E1 P1 for the Retreat-based INFINITE lines; the Retreat-bounce is the single counterable spell in the pass, and one counter breaks every later pass.

### lux-infinite-power

- The Denial lens for any INFINITE that spends a spell inside the pass: the spell's Chain item is the only window the opponent gets, so the cheapest answer is the cheapest [Reaction] counter whose clause admits that spell (here Defy: Retreat costs E1 and no Power).
- Zero-Might survival (142.4.b, 143.2.a): -N Might effects do not kill a unit by themselves; only damage does. Worth a line in docs/rules-notes/rules-findings.md next to the Might-1 sweeper note, if not already there.

### threshold-reveler-infinite-energy

- A hidden card hit the same "next turn" gate for any entry that sits on a battlefield the opponent holds: the answer can be pre-placed on the opponent's own turn at 1 Power, and the Combat Showdown at a battlefield they control is the window a hidden damage spell needs (811.1.d.2).
- Threshold's Energy to the defender pays the cost of a E1 P0 Reaction (Gust) with no Rune; no catalogue entry on Threshold lists this.

### renata-mastermind-points

- The entry's `WHAT ANSWERS THIS` says Gust cannot reach the payoff at Might 5 and stops there; Fiora, at Might 3, is the piece in Gust's range (at a battlefield), and the entry never says where Fiora stands.
- "Counter a spell" is a one-pass tax on this loop, not a break, whenever the line holds a recycle slot and a draw. Lilting Lullaby's second sentence is the only counter in the pool that turns a counter into a stop. Worth one line in docs/rules-notes/combos.md next to the Denial lens paragraph.
