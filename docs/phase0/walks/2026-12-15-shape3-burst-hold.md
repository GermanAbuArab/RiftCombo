# Shape 3 (adversarial pass), batch D: the cheapest legal answer to six Hold BURST entries

Issue #910 (Refs #200), 2026-12-15, on `f5ccbbd`. For each entry: the cheapest card an opponent can legally cast in Constructed today that stops the line from scoring 8 on the turn its clock names, priced against the target, with the near-misses checked. Each entry's notable (`BREAKS TO`, appended last in `prerequisites.notable`) is the summary of its section here. Card text is quoted from `data/corpus_flat.txt`, rules text from the 2026-10-09 Core Rules (all six entries carry `rulesVersion` 2026-10-09), and legality from `data/legality.json` (20 rows carry the 2026-11-23 bans of #669). Every legality check below is `jq -c '[.entries[]|select(.bases|index("<code>"))]' data/legality.json`, which prints `[]` for each card named as an answer: no ban and no restriction in either format. Clocks come from `npm run -s adversarial -- --turns`. The models are batches A and B, `docs/phase0/walks/2026-12-15-shape3-infinite-1.md` and `docs/phase0/walks/2026-12-15-shape3-infinite-2.md`, and the Hold-line notable in `data/combos/ahri-alluring-power-nexus-hold-curve-turn-four.json`.

## Two facts every section below uses

**The window is the opponent's own turn before the Hold.** Each of these lines scores in the Scoring Step of its own Beginning Phase (315.2.b.2). Before that step come the Awaken Phase and the Beginning Step, whose only game effects are "start of Beginning Phase" ones (315.2.a.1); none of the pieces quoted below prints one, so nothing goes on the Chain and the opponent gets no Priority before the Hold. The Hold triggers go on the Chain for the units present at that moment (383.4.d.2.a), so a piece removed after the Scoring Step has already been counted. [2026-12-16, #951: not under Reckoner's Arena. Its hold trigger is the battlefield's own, not a unit's Hold Ability, and its effect counts the units "here" as each firing resolves. 359.3.f.2: "Information referenced in an instruction in this way will be checked on execution of the instruction, unless specified otherwise by the effect." 383.4.g.1's example is this card: "For each unit at the battlefield, you will check the trigger condition of their conquer effects to see if the condition has been fulfilled, treating the conquer portion of the condition as having been fulfilled." The firings on the Chain are also a Closed State in which the opponent gets Priority (312.2.d) and may play a [Reaction] (813.1.c.1). So for `nasus-ascended-sentinel-arena-hold` the Hold itself is a second window: `UNL-128` Star-Crossed returning a Nasus, 6 runes with his [Deflect 2], leaves 1 + 1 x 4 = 5 and stops T7. It costs more than the answers in that entry's section below, so its cheapest stop is unchanged.] The last window is therefore the opponent's own turn immediately before the Hold: their Main Phase, a Neutral Open State in which they hold Priority (312.2.a) and may play a plain spell (155) as well as an [Action] (806.1.c.1). The line's own Main Phase comes after its Beginning Phase, so it cannot rebuild before the Hold. The line always gives the opponent that turn with every piece on the board: the last piece lands on the line's own turn before the Hold at the latest. On the rune curve (2 a turn, 315.3.b; one more on the first Channel for the player going second, 487.7; never more than the 12 of the rune deck, 161.2.a) the opponent has 11 runes on their T5 if the line went first and 12 on their T6 if it went second. Every answer below costs 5 runes or less, so the runes never bind; the target being on the board does.

**A Hold of 7 is not a stop.** Each entry claims 8 or more from one Hold, counted from 0, which is how a BURST is measured. A real line is never on 0 there: it controls its battlefield (A) at the Hold, and gaining Control of a battlefield is a Conquer (471.1), which scores (473.1). So the line enters the Hold with at least 1 point, and 474 gives it the game at 8. A Hold of 7 is therefore still a win. A Hold of 6 leaves it on 7, and a Conquer of the other battlefield (B) that same turn is then the Final Point, because A held and B conquered is every battlefield scored (473.1.b.1); whether it can take B depends on the opponent's board there, not on a card. For a line on that 1 point, a Hold of 5 or less stops the clock turn whatever happens at B. Each point more it holds (an earlier Hold of A, a Conquer of B on an earlier turn) raises the cut by one, so the figures below are the least the opponent must take. Below, **stops T<n>** means the Hold is cut to 5 or less, and **claim only** means it is cut to 6 or 7, which falsifies the entry's "8 from one Hold" but not the game.

| Entry | Status | Clock | Stops the clock turn (Hold 5 or less) | Claim only (Hold 6 or 7) |
|---|---|---|---|---|
| `ahri-blue-sentinel-hold` | verified | T6 | `UNL-107` Stare Down (Body, E2), with a unit of theirs of Might 5 or more: moves all five M4 pieces to base, no Hold; unconditionally, two 2-rune cards (4 runes) or `UNL-054` Tricksy Tentacles (Calm, E4 P1) | `UNL-124` Isolate (Chaos, E2), `OGN-043` Charm (Calm, E1 P1) or `VEN-015` Decree of Rage (Fury, E1 P1) on one piece: 7 |
| `svellsongur-copy-hold` | verified | T6 | `UNL-124` Isolate, `OGN-043` Charm or `VEN-015` Decree of Rage on Ahri: 1 | `SFD-135` Factory Recall (Chaos, E1) on one Svellsongur: 7 |
| `blue-sentinel-trinity-force-hold` | verified | T6 | `UNL-124` Isolate or `OGN-043` Charm on a Sentinel: 5, 3 or 1 by how the Trinity Forces sit; or two Factory Recalls (2 runes): 4 | `SFD-135` Factory Recall on one Trinity Force: 7 |
| `veteran-poro-weaponmaster-trinity-sentinel-hold` | verified | T6 | two `SFD-135` Factory Recalls (2 runes, two cards): 4; one card: `UNL-107` Stare Down with a 5-Might unit of theirs, no Hold | `SFD-135` Factory Recall on one Trinity Force: 7 |
| `nasus-ascended-sentinel-arena-hold` | verified | T7 | `UNL-107` Stare Down with a 5-Might unit of theirs moves the three Sentinels: 3; unconditionally, `UNL-124` Isolate on a Nasus plus 2 for [Deflect 2] (4 runes): 5 | `UNL-124` Isolate or `OGN-043` Charm on one Sentinel: 7 |
| `ahri-trinity-svellsongur-hold` | candidate | T7 | `UNL-124` Isolate or `OGN-043` Charm on Ahri: she leaves with all six Equipment, 1 or no Hold | `SFD-135` Factory Recall on any one of the six Equipment: 7 |

No entry is fully answered already. All six carry a sweep notable (`7 ENERGY ANSWERS THE GARRISON THIS LINE NEEDS`, `6 ENERGY ...` on the Veteran Poro line) naming OGN-123 Unchecked Power (Mind, E7 P2) or OGS-002 Firestorm, and the four gear lines carry `NOTHING IN THIS LINE IS PROTECTED FROM A GEAR KILL` and `THE TIMING CUTS BOTH WAYS`, which name the gear kills. None names `SFD-135` Factory Recall, `UNL-124` Isolate, `OGN-043` Charm or `UNL-107` Stare Down, none prices the score the line already holds, and the scan of #910 finds none of their wording. Each is answered in part and gets the new notable.

The window and score rules, quoted once here and again in each section:

315.2.a.1 *"At the start of Beginning Phase game effects take place."*
315.2.b.2 *"1. The Turn Player Holds all Battlefields they Control. See rule 469. Scoring for more information."*
383.4.d.2.a *"The Hold Abilities of Units are put on the Chain as Pending Items after the Unit these effects correspond to are present at a Battlefield when a player maintains control of it and Gains 1 Victory Point during their Beginning Phase from Holding."*
312.2.a *"When the turn is in a Neutral Open State during their Main Phase."*
155 *"A spell can be played during an Open State outside of Showdowns on its controller's turn."*
806.1.c.1 *"On Cards: "This can be played during showdowns on any player's turn.""*
315.3.b *"1. The Turn Player channels 2 runes from their Rune Deck. See rule 431. Channel for more information."*
487.7 *"First Turn Process: The player going second channels an extra Rune from their Rune Deck during their first Channel Phase of the game."*
161.2.a *"Exactly 12 Rune cards chosen during Deck Construction. See rule 103.3. Rune Deck for more information."*
471.1 *"Conquer: A player gains Control of a Battlefield they did not yet Score this turn."*
473.1 *"The player Gains up to one Point, depending on their current score."*
473.1.b.1 *"If the player has Scored every Battlefield this turn, that player Gains the Final Point. If the player has not Scored every Battlefield this turn, that player draws a card instead."*
474 *"When a cleanup occurs and a player has accrued Points greater than or equal to the Victory Score for their Mode of Play, and if they have more points than every opponent, they Win the Game."*

## ahri-blue-sentinel-hold

ALREADY-ANSWERED IN PART: notable 4 names the single point of failure ("Losing one Ahri drops it to 7, and so does losing one Sentinel") and notable 6 prices OGN-123 Unchecked Power (E7 P2) and OGN-268 Bullet Time against the garrison. Neither names a 2-rune card, and neither counts the point the line already holds, so the 7 that notable 4 calls a failure still wins. Edition 2026-10-09. Clock: `T 6 vs T5 baseline  SLOWER  BURST    calm/mind    ahri-blue-sentinel-hold`.

### The line

`OGN-066 | Ahri, Alluring | Unit | Calm | E5 P1 M4 | When I hold, you score 1 point. [Tags: Ahri, Ionia]` (corpus_flat line 79)
`UNL-087 | Blue Sentinel | Unit | Mind | E4 P1 M4 | [Shield 2] (+2 :rb_might: while I'm a defender.) Your hold effects for holding here trigger an additional time. When I hold, [Add] :rb_rune_rainbow: at the start of your next Main Phase. (Abilities that add resources can't be reacted to.) [Tags: Mount Targon]` (corpus_flat line 810)
Three Ahri and two Blue Sentinel at A. Points per Hold 1 + N x (1 + K) with N = 3, K = 2: 10 (the entry's notable 2). Every piece is a 4-Might unit: Ahri prints M4 and Blue Sentinel prints M4, and its [Shield 2] adds only while it is a defender, a designation that exists only in combat:

814.1.d.1 *"Shield remains in effect as long as the Unit maintains the Defender designation."*
466.2.c.3 *"The attacker and defender gain the Attacker or Defender designation now, as appropriate. Units at the Contested Battlefield controlled by the Attacker or Defender gain the Attacker or Defender designation now, as appropriate."*

Lose one Ahri: 1 + 2 x 3 = 7. Lose one Sentinel: 1 + 3 x 2 = 7. Lose two Ahri: 4. One Ahri and one Sentinel: 1 + 2 x 2 = 5. Both Sentinels: 4. No unit at A: A is lost at the next Cleanup and there is no Hold.

### Answer

**Stops T6: `UNL-107` Stare Down**, `UNL-107 | Stare Down | Spell | Body | E2 | Choose a friendly unit and a battlefield. Move all enemy units at that battlefield with less Might than the chosen unit to their base. Gain 1 XP.` (corpus_flat line 830). Stats from `data/cards.json`: `{"name":"Stare Down","domains":["body"],"energy":2,"power":null,"might":null,"signature":false}`. Legality: `[]`. On their T5 (line first) or T6 (line second), in their Main Phase (a plain spell, 155), with any unit of theirs of Might 5 or more chosen, it moves all five 4-Might pieces from A to the line's base. A then has no unit of the line's and is lost at the next Cleanup (323.5), so the line Holds nothing on T6. Two runes, one card; the condition is a 5-Might unit of theirs on the board, anywhere (the card does not say where the friendly unit is).

Without that unit, the unconditional stop is two pieces: two of the 2-rune cards below (4 runes, two cards) leave 5 or 4, or **`UNL-054` Tricksy Tentacles**, `UNL-054 | Tricksy Tentacles | Spell | Calm | E4 P1 | Move any number of enemy units with the same controller and a total Might of 8 or less to a single location.` (corpus_flat line 777), Calm, E4 P1, legality `[]`: two 4-Might pieces are a total Might of 8, moved together to the line's base, leaving 4 (two Ahri) or 5 (an Ahri and a Sentinel). Five runes, one card.

**Claim only (7), 2 runes:** `UNL-124` Isolate, `UNL-124 | Isolate | Spell | Chaos | E2 | Move an enemy unit from a battlefield to its base. Then, if there's an enemy unit alone at that battlefield, draw 1.` (corpus_flat line 847), Chaos, E2, legality `[]`, moves one piece to base. `OGN-043` Charm, `OGN-043 | Charm | Spell | Calm | E1 P1 | Move an enemy unit.` (corpus_flat line 56), Calm, E1 P1, legality `[]`, does the same with the base chosen as destination, which its text allows because it names none (451.1, 198, 200). `VEN-015` Decree of Rage, `VEN-015 | Decree of Rage | Spell | Fury | E1 P1 | [Action] (Play on your turn or in showdowns.) This can't be countered. Deal 4 to an enemy Calm (:rb_rune_calm:) unit.` (corpus_flat line 964), Fury, E1 P1, legality `[]`: 4 damage kills an Ahri (M4, 143.2.b) and it cannot be countered. Each leaves 7, which wins with the line's Conquer point.

No card in the pool removes a 4-Might unit at a battlefield for one rune: the one-rune sweep (`node /tmp/rc910/sweep.mjs data/corpus_flat.txt 'enemy unit|a unit at a battlefield|units at a battlefield|a gear|an equipment|-\d+ :rb_might:' 1`) prints OGN-090 Orb of Regret, OGN-095 Stupefy, OGN-169 Gust, OGN-268 Bullet Time, SFD-135 Factory Recall, UNL-138 The List and VEN-061 Decree of Insight, and none of them moves, returns or kills an M4 unit by itself.

451.1 *"The source of the Move will provide details on any restrictions on legality for Destination."*
198 *"Locations are the Game Objects and Zones where permanents and runes may be located."*
200 *"Locations can be Destinations and Origins for movement. See rule 447. Movement for more information."*
719.3.a *"When the Top-Most Card changes locations, all Attached cards change locations with it."*
323.5 *"4. Players lose control of any controlled Battlefields without their Units occupying them if the turn is in an Open State and there is no Showdown or Combat ongoing there."*
143.2.b *"If a Unit ever has nonzero damage marked on it equalling or exceeding its Might, it is Killed."*

### Against the target

Neither Ahri nor Blue Sentinel has [Deflect], so no spell above pays a surcharge (809.1.c). Stare Down chooses one of its caster's own units and a battlefield, not a piece of the line. The line's one answer inside its identity is `SFD-045` Not So Fast, `SFD-045 | Not So Fast | Spell | Calm | E2 P1 | [Reaction] (Play any time, even before spells and abilities resolve.) Counter an enemy spell or ability that chooses a friendly unit or gear.` (corpus_flat line 549): it counters Isolate, Charm and Tricksy Tentacles, which choose the line's units, but not Decree of Rage ("This can't be countered") and not Stare Down, which chooses none of the line's units. It needs E2 P1 left open on the opponent's turn, which the line's own build (23 Energy and 5 Power, notable 4) rarely leaves.

809.1.b.3 *"If X is omitted, it is presumed to be 1."*
809.1.c *"It is functionally short for "Spells and abilities an opponent controls that target [me/this] cost an amount of Power equal to [Deflect Value] more to play as an additional cost for each time they choose [me/this].""*
809.1.c.1 *"The Power used to pay this cost may always be of any Domain. Example: A Fury spell targets an Order unit with Deflect. The Power used to pay the Deflect cost can be any Domain; it does not need to match the Domain of the spell or the target."*

### Not breaks

- `OGN-169` Gust: "3 Might or less"; every piece is M4.
- `OGN-133` Flurry of Blades: 1 damage to M4 units.
- `VEN-052` Mesmerize, `OGN-095` Stupefy: shrink a unit and remove nothing. Stupefy and Gust together (2 runes, two cards) return one Ahri: 7, claim only, and two cards for what Isolate does with one.
- `OGN-045` Defy: counters a spell, and the line plays units.
- `RAD-107` Bedeviling Stranger and `UNL-141` Evelynn, Entrancing, hidden for one rune: a facedown card needs a battlefield its controller controls (107.3.c), never A. Bedeviling Stranger's play effect then chooses only at the battlefield it was played to (811.1.d.3). Evelynn's "at a different location" may fall under 811.1.d.3's exception and reach A, but the piece she pulls lands at their battlefield in a fight there; if it wins it conquers that battlefield and holds it on T6 with its own trigger. Not priced as a break, UNVERIFIED.
- `OGN-268` Bullet Time: X = 4 kills all five for 5 runes, but it is a Signature card tagged Miss Fortune (`"signature":true` in `data/cards.json`), so only a Miss Fortune legend runs it (the entry's notable 6).
- `OGN-256` Fox-Fire (Calm/Mind, E3): kills one 4-Might piece, 7, claim only, and it is a Signature card tagged Ahri (`"signature":true`).
- `OGN-123` Unchecked Power: works, 9 runes.

811.1.b *"It is functionally short for "While this card is in your hand or in your Champion Zone on your turn during an Open State, you may pay [A] to hide this facedown at a battlefield you control that doesn't already have a facedown card hidden there for as long as you control that battlefield. Beginning on the next turn, this gains [Reaction] and you may play this, ignoring its base cost.""*
107.3.c *"Cards can only be placed in or occupy the Facedown Zone if the controller of the card also controls the associated Battlefield."*
811.1.d.3 *"If a play effect of a hidden permanent chooses any targets, those targets must be chosen from among options at the battlefield it was played to, unless the ability explicitly restricts targeting in a way that makes this impossible. Example: Blastcone Fae is a unit with Hidden and “When you play me, give a unit -2 [M] this turn, to a minimum of 1 [M].” Because this is a play effect, its target must be chosen from among units at the battlefield it was played to if Blastcone Fae was played from facedown. Example: Tideturner is a unit with Hidden and “When you play me, you may choose a unit you control at another location. Move me to its location and it to my original location.” Because its play effect has a targeting restriction that can never be fulfilled by a unit at its battlefield, its target may be chosen freely from among the available options. Example: A spell reads in part “The next unit you play this turn can be played to any battlefield.” After playing that spell, a player plays Blastcone Fae from facedown to a battlefield other than the one where it was hidden. Blastcone Fae’s play effect must choose targets from among units at the battlefield Blastcone Fae was played to, not the one it was played from."*

### new-issue

None.

### Leads

- `UNL-107` Stare Down appears in no entry before this batch and empties any battlefield of 4-Might bodies for 2 runes. The garrisons of `ahri-blue-sentinel-hold`, `svellsongur-copy-hold` and `veteran-poro-weaponmaster-trinity-sentinel-hold` are all M4, so a Might-floor sweep in `scripts/adversarial-check.mjs` (it names "the garrison Might floor" among its hole kinds) could carry a move-by-Might family beside damage. Staged here, not filed.

## svellsongur-copy-hold

ALREADY-ANSWERED IN PART: notable 7 (`NOTHING IN THIS LINE IS PROTECTED FROM A GEAR KILL`) and notable 8 (`THE TIMING CUTS BOTH WAYS`) name the gear kills and put every answer on the opponent's own turn, notable 6 says "killing Ahri or stripping her gear collapses the whole board", and notable 9 prices Unchecked Power. None names Factory Recall, Isolate, Charm or Decree of Rage, and none counts the point the line already holds. Edition 2026-10-09. Clock: `T 6 vs T5 baseline  SLOWER  BURST    calm/mind    svellsongur-copy-hold`.

### The line

`OGN-066 | Ahri, Alluring | Unit | Calm | E5 P1 M4 | When I hold, you score 1 point. [Tags: Ahri, Ionia]` (corpus_flat line 79)
`UNL-087 | Blue Sentinel | Unit | Mind | E4 P1 M4 | [Shield 2] (+2 :rb_might: while I'm a defender.) Your hold effects for holding here trigger an additional time. When I hold, [Add] :rb_rune_rainbow: at the start of your next Main Phase. (Abilities that add resources can't be reacted to.) [Tags: Mount Targon]` (corpus_flat line 810)
`SFD-059 | Svellsongur | Gear | Calm | E3 P1 M+0 | [Equip] :rb_energy_1::rb_rune_calm: (:rb_energy_1::rb_rune_calm:: Attach this to a unit you control.) As this is attached to a unit, copy that unit's text to this Equipment's effect text for as long as this is attached to it. [Tags: Equipment]` (corpus_flat line 562)
Ahri carries two Svellsongur and Blue Sentinel the third. On 2026-10-09 each copy sees printed text only (R36 = B, #706), so Ahri carries 3 hold-point instances (N = 3) and the Sentinel 2 multipliers (K = 2): 1 + 3 x 3 = 10 (notable 3). Svellsongur is M+0, so Ahri stays M4.

Lose one Svellsongur on Ahri: 1 + 2 x 3 = 7. Lose the one on the Sentinel: 1 + 3 x 2 = 7. Lose both on Ahri: 4. One on Ahri and the Sentinel's: 1 + 2 x 2 = 5. Lose Ahri: N = 0, the Hold is the Score alone, 1. Lose the Sentinel: 1 + 3 = 4.

### Answer

**Stops T6: `UNL-124` Isolate on Ahri**, `UNL-124 | Isolate | Spell | Chaos | E2 | Move an enemy unit from a battlefield to its base. Then, if there's an enemy unit alone at that battlefield, draw 1.` (corpus_flat line 847), Chaos, E2, legality `[]`. Moved to her base, she takes both Svellsongur with her (719.3.a), and no hold point is left at A: the Hold is 1 (the Score, with the Sentinel still there). Same price: `OGN-043` Charm, `OGN-043 | Charm | Spell | Calm | E1 P1 | Move an enemy unit.` (corpus_flat line 56) (Calm, E1 P1, base as destination, 451.1, 198), and `VEN-015` Decree of Rage, `VEN-015 | Decree of Rage | Spell | Fury | E1 P1 | [Action] (Play on your turn or in showdowns.) This can't be countered. Deal 4 to an enemy Calm (:rb_rune_calm:) unit.` (corpus_flat line 964) (Fury, E1 P1): 4 damage kills Ahri at M4 (143.2.b); both her Svellsongur detach where she was (719.5, 436.4.b) and are recalled at the next Cleanup (436.4.a). `UNL-107` Stare Down with a 5-Might unit of theirs moves both bodies: no Hold. Two runes each, one card.

**Claim only (7), 1 rune: `SFD-135` Factory Recall**, `SFD-135 | Factory Recall | Spell | Chaos | E1 | [Action] (Play on your turn or in showdowns.) Return a gear to its owner's hand.` (corpus_flat line 637). Stats: `{"name":"Factory Recall","domains":["chaos"],"energy":1,"power":null,"might":null,"signature":false}`. Legality `[]`. An attached Equipment can be chosen (718.5.b); returned to hand it is a new object off the board (124), no longer linked to a card on the board (435.1), so its copy is no longer appended to its carrier (718.3). One Svellsongur gone leaves 7, which wins with the Conquer point. Two Factory Recalls (2 runes, two cards) leave 4 or 5 and stop T6 too.

451.1 *"The source of the Move will provide details on any restrictions on legality for Destination."*
198 *"Locations are the Game Objects and Zones where permanents and runes may be located."*
200 *"Locations can be Destinations and Origins for movement. See rule 447. Movement for more information."*
719.3.a *"When the Top-Most Card changes locations, all Attached cards change locations with it."*
323.5 *"4. Players lose control of any controlled Battlefields without their Units occupying them if the turn is in an Open State and there is no Showdown or Combat ongoing there."*
719.5 *"When a Top-Most Card changes zones from a board zone to a non-board zone, all Attached cards Detach from it, remaining in their current zones."*
436.4.b *"If the Attached card was Detached because the Top-Most Card changed zones from a board zone to a non-board zone, then the location that the Attached Card will Detach to is the last location the Top-Most Card was at before changing from a board zone to a non-board zone."*
436.4.a *"If the Detached card was a Gear and this causes it to become present at a Battlefield, it will be Recalled during the next Cleanup. See rule 318. Cleanups for more information."*
143.2.b *"If a Unit ever has nonzero damage marked on it equalling or exceeding its Might, it is Killed."*
718.5.b *"Attached cards still can be chosen or targeted by game effects while Attached."*
435.1 *"Attaching is the act of linking two cards on the board together to combine their effects in some way. This causes one or more cards to become Attached and at least one card to become a Top-Most Card. See rule 716. Attachment for more information."*
718.3 *"While in this state, Abilities in the card’s Effect Text are appended to the Rules Text of the Top-Most Card."*
124 *"A Game Object that changes zones to or from a Non-Board Zone becomes a new object for the purposes of tracking that object."*

### Against the target

No [Deflect] on Ahri, the Sentinel or Svellsongur: no surcharge (809.1.c). The line is Calm and can hold `SFD-045` Not So Fast, `SFD-045 | Not So Fast | Spell | Calm | E2 P1 | [Reaction] (Play any time, even before spells and abilities resolve.) Counter an enemy spell or ability that chooses a friendly unit or gear.` (corpus_flat line 549), which counters Isolate, Charm and Factory Recall (each chooses one of its units or gear) but not Decree of Rage, which "can't be countered", and not Stare Down.

809.1.b.3 *"If X is omitted, it is presumed to be 1."*
809.1.c *"It is functionally short for "Spells and abilities an opponent controls that target [me/this] cost an amount of Power equal to [Deflect Value] more to play as an additional cost for each time they choose [me/this].""*
809.1.c.1 *"The Power used to pay this cost may always be of any Domain. Example: A Fury spell targets an Order unit with Deflect. The Power used to pay the Deflect cost can be any Domain; it does not need to match the Domain of the spell or the target."*

### Not breaks

- `OGN-169` Gust: Ahri and the Sentinel are M4.
- `OGN-133` Flurry of Blades: 1 damage.
- `SFD-011` Angle Shot (Fury, E2, [Reaction]): detaches a Svellsongur for 2 runes, 7, claim only, dearer than Factory Recall. Its [Reaction] buys nothing here: there is no window inside the Hold.
- `SFD-005` Detonate (Fury, E1 P1), `UNL-070` Turn to Dust (Mind, E2; the kill lands "at the start of its controller's Beginning Phase, before scoring"), `RAD-101` An Offer You Can't Refuse (Chaos, E2): each takes one Svellsongur for 2 runes, 7, claim only.
- `OGN-045` Defy: the line plays units and gear, and its [Equip] is an ability.
- Hidden cards (`RAD-107`, `UNL-141`): as in `ahri-blue-sentinel-hold`, never at A (107.3.c, 811.1.d.3).

811.1.b *"It is functionally short for "While this card is in your hand or in your Champion Zone on your turn during an Open State, you may pay [A] to hide this facedown at a battlefield you control that doesn't already have a facedown card hidden there for as long as you control that battlefield. Beginning on the next turn, this gains [Reaction] and you may play this, ignoring its base cost.""*
107.3.c *"Cards can only be placed in or occupy the Facedown Zone if the controller of the card also controls the associated Battlefield."*
811.1.d.3 *"If a play effect of a hidden permanent chooses any targets, those targets must be chosen from among options at the battlefield it was played to, unless the ability explicitly restricts targeting in a way that makes this impossible. Example: Blastcone Fae is a unit with Hidden and “When you play me, give a unit -2 [M] this turn, to a minimum of 1 [M].” Because this is a play effect, its target must be chosen from among units at the battlefield it was played to if Blastcone Fae was played from facedown. Example: Tideturner is a unit with Hidden and “When you play me, you may choose a unit you control at another location. Move me to its location and it to my original location.” Because its play effect has a targeting restriction that can never be fulfilled by a unit at its battlefield, its target may be chosen freely from among the available options. Example: A spell reads in part “The next unit you play this turn can be played to any battlefield.” After playing that spell, a player plays Blastcone Fae from facedown to a battlefield other than the one where it was hidden. Blastcone Fae’s play effect must choose targets from among units at the battlefield Blastcone Fae was played to, not the one it was played from."*

### new-issue

None.

### Leads

- `scripts/adversarial-check.mjs` sweeps gear answers as kills (`/\bkills?\b[^.]{0,80}\bgear\b/i`) and detaches; `SFD-135` Factory Recall's "Return a gear" is in neither set, and it is the cheapest gear answer in the pool. Staged here, not filed.

## blue-sentinel-trinity-force-hold

ALREADY-ANSWERED IN PART: notable 5 names the single point of failure ("lose a Sentinel and K drops") and offers SFD-102 Hexdrinker against it, notables 6 and 7 name the gear kills, notable 8 prices Unchecked Power, and notable 3 of the sibling `veteran-poro-weaponmaster-trinity-sentinel-hold` already counts the two-for-one here ("one removal spell on the Sentinel carrying two of them takes T from 3 to 1 AND K from 2 to 1 at once: 1 x 2 = 2, total 3"). None of this entry's notables names Factory Recall or a bounce, and none counts the point the line already holds. Edition 2026-10-09. Clock: `T 6 vs T5 baseline  SLOWER  BURST    body/mind    blue-sentinel-trinity-force-hold`.

### The line

`UNL-087 | Blue Sentinel | Unit | Mind | E4 P1 M4 | [Shield 2] (+2 :rb_might: while I'm a defender.) Your hold effects for holding here trigger an additional time. When I hold, [Add] :rb_rune_rainbow: at the start of your next Main Phase. (Abilities that add resources can't be reacted to.) [Tags: Mount Targon]` (corpus_flat line 810)
`SFD-115 | Trinity Force | Gear | Body | E4 M+2 | [Equip] :rb_rune_body: (:rb_rune_body:: Attach this to a unit you control.) [Effect] When I hold, score 1 point. [Tags: Equipment]` (corpus_flat line 617)
Two Sentinels at A carry three Trinity Forces between them; each Trinity Force appends "When I hold, score 1 point" to its carrier (718.3). Points per Hold 1 + T x (1 + K), T = 3, K = 2: 10 (notable 3). The steps stack the third Trinity Force "on either Sentinel", so the split is two and one, or three and none.

Lose one Trinity Force: 1 + 2 x 3 = 7. Lose two: 4. Lose a Sentinel and the Trinity Forces it carries leave with it: the bare one (3 and 0 split) leaves 1 + 3 x 2 = 7, the one with one leaves 1 + 2 x 2 = 5, the one with two leaves 1 + 1 x 2 = 3, the one with three leaves 1.

### Answer

**Stops T6: `UNL-124` Isolate on a Sentinel that carries a Trinity Force**, `UNL-124 | Isolate | Spell | Chaos | E2 | Move an enemy unit from a battlefield to its base. Then, if there's an enemy unit alone at that battlefield, draw 1.` (corpus_flat line 847), Chaos, E2, legality `[]`. Moved to base, it takes its Equipment with it (719.3.a): 5, 3 or 1. Same price: `OGN-043` Charm, `OGN-043 | Charm | Spell | Calm | E1 P1 | Move an enemy unit.` (corpus_flat line 56) (Calm, E1 P1). Or two `SFD-135` Factory Recalls (2 runes, two cards): 4. Two runes either way.

**Claim only (7), 1 rune: `SFD-135` Factory Recall**, `SFD-135 | Factory Recall | Spell | Chaos | E1 | [Action] (Play on your turn or in showdowns.) Return a gear to its owner's hand.` (corpus_flat line 637), legality `[]`, on one Trinity Force: chosen while attached (718.5.b), returned to hand as a new object (124), no longer appended (435.1, 718.3).

451.1 *"The source of the Move will provide details on any restrictions on legality for Destination."*
198 *"Locations are the Game Objects and Zones where permanents and runes may be located."*
200 *"Locations can be Destinations and Origins for movement. See rule 447. Movement for more information."*
719.3.a *"When the Top-Most Card changes locations, all Attached cards change locations with it."*
323.5 *"4. Players lose control of any controlled Battlefields without their Units occupying them if the turn is in an Open State and there is no Showdown or Combat ongoing there."*
718.5.b *"Attached cards still can be chosen or targeted by game effects while Attached."*
435.1 *"Attaching is the act of linking two cards on the board together to combine their effects in some way. This causes one or more cards to become Attached and at least one card to become a Top-Most Card. See rule 716. Attachment for more information."*
718.3 *"While in this state, Abilities in the card’s Effect Text are appended to the Rules Text of the Top-Most Card."*
124 *"A Game Object that changes zones to or from a Non-Board Zone becomes a new object for the purposes of tracking that object."*

### Against the target

No [Deflect] on the Sentinels or on Trinity Force: no surcharge (809.1.c). The entry's notable 5 offers `SFD-102` Hexdrinker, `SFD-102 | Hexdrinker | Gear | Body | E2 M+1 | [Equip] :rb_rune_body: (:rb_rune_body:: Attach this to a unit you control.) [Effect] [Deflect] (Opponents must pay :rb_rune_rainbow: to choose me with a spell or ability.) [Tags: Equipment]` (corpus_flat line 604), as cover: on a Sentinel it gives [Deflect] with no value, which is 1 (809.1.b.3), so Isolate on that Sentinel costs one Power more of any domain (809.1.c, 809.1.c.1), 3 runes; Factory Recall chooses a Trinity Force, not the Sentinel, and pays nothing. The line is Body and can hold `UNL-106` Repulse, `UNL-106 | Repulse | Spell | Body | E1 P1 | [Reaction] (Play any time, even before spells and abilities resolve.) Choose a friendly unit at a battlefield. Counter an enemy spell or ability that chooses it and no other friendly unit.` (corpus_flat line 829): it counters Isolate or Charm on one of its units, and cannot touch Factory Recall, which chooses a gear.

809.1.b.3 *"If X is omitted, it is presumed to be 1."*
809.1.c *"It is functionally short for "Spells and abilities an opponent controls that target [me/this] cost an amount of Power equal to [Deflect Value] more to play as an additional cost for each time they choose [me/this].""*
809.1.c.1 *"The Power used to pay this cost may always be of any Domain. Example: A Fury spell targets an Order unit with Deflect. The Power used to pay the Deflect cost can be any Domain; it does not need to match the Domain of the spell or the target."*

### Not breaks

- `OGN-169` Gust: a carrier is M4 + 2 per Trinity Force.
- `VEN-015` Decree of Rage: the Sentinels are Mind, not Calm.
- `UNL-107` Stare Down: a carrier is M4 + 2 per Trinity Force, so in the two-and-one split it needs a unit of theirs of Might 7 or more to move the lighter Sentinel (5), and 9 or more to move both (no Hold); in the three-and-none split a 5-Might unit moves the bare Sentinel only (7). Board-dependent, not priced.
- `SFD-011` Angle Shot, `SFD-005` Detonate, `UNL-070` Turn to Dust, `RAD-101` An Offer You Can't Refuse, `VEN-003` Brittle Steel, `OGN-224` Salvage: one Trinity Force for 2 or 3 runes, 7, claim only. `OGN-022` Thermo Beam (Fury, E5 P2, "Kill all gear"): 1, for 7 runes.
- `OGN-133` Flurry of Blades: 1 damage.

### new-issue

None.

### Leads

None beyond the Factory Recall gap in `scripts/adversarial-check.mjs` named under `svellsongur-copy-hold`.

## veteran-poro-weaponmaster-trinity-sentinel-hold

ALREADY-ANSWERED IN PART: notable 3 counts every single loss to 7, notable 5 prices "the cheapest break in combat" at 4 damage onto a carrier, notables 10 and 11 name the gear kills, notable 12 prices OGS-002 Firestorm. None names Factory Recall or Stare Down, and none counts the point the line already holds. Edition 2026-10-09. Clock: `T 6 vs T5 baseline  SLOWER  BURST    body/mind    veteran-poro-weaponmaster-trinity-sentinel-hold`.

### The line

`SFD-099 | Veteran Poro | Unit | Body | E2 M2 | [Weaponmaster] (When you play me, you may [Equip] one of your Equipment to me for :rb_rune_rainbow: less, even if it's already attached.) [Tags: Poro, Freljord]` (corpus_flat line 601)
`UNL-087 | Blue Sentinel | Unit | Mind | E4 P1 M4 | [Shield 2] (+2 :rb_might: while I'm a defender.) Your hold effects for holding here trigger an additional time. When I hold, [Add] :rb_rune_rainbow: at the start of your next Main Phase. (Abilities that add resources can't be reacted to.) [Tags: Mount Targon]` (corpus_flat line 810)
`SFD-115 | Trinity Force | Gear | Body | E4 M+2 | [Equip] :rb_rune_body: (:rb_rune_body:: Attach this to a unit you control.) [Effect] When I hold, score 1 point. [Tags: Equipment]` (corpus_flat line 617)
Three Veteran Poro each carry one Trinity Force (M2 + 2 = M4, notable 5) beside two Blue Sentinel (M4) at A. 1 + T x (1 + K), T = 3, K = 2: 10 (notable 7). Every single loss leaves 7. Two Trinity Forces gone: 1 + 1 x 3 = 4. A Trinity Force and a Sentinel: 1 + 2 x 2 = 5. Every body is M4.

814.1.d.1 *"Shield remains in effect as long as the Unit maintains the Defender designation."*
466.2.c.3 *"The attacker and defender gain the Attacker or Defender designation now, as appropriate. Units at the Contested Battlefield controlled by the Attacker or Defender gain the Attacker or Defender designation now, as appropriate."*

### Answer

**Stops T6, 2 runes: two `SFD-135` Factory Recalls**, `SFD-135 | Factory Recall | Spell | Chaos | E1 | [Action] (Play on your turn or in showdowns.) Return a gear to its owner's hand.` (corpus_flat line 637), legality `[]`, on two Trinity Forces: 4. Two cards. **One card, 2 runes: `UNL-107` Stare Down**, `UNL-107 | Stare Down | Spell | Body | E2 | Choose a friendly unit and a battlefield. Move all enemy units at that battlefield with less Might than the chosen unit to their base. Gain 1 XP.` (corpus_flat line 830), legality `[]`, with a unit of theirs of Might 5 or more: all five 4-Might bodies go to base with their Equipment (719.3.a), A is lost at the next Cleanup (323.5), no Hold.

**Claim only (7), 1 rune: one `SFD-135` Factory Recall** on a Trinity Force (718.5.b, 124, 435.1, 718.3), or a 2-rune `UNL-124` Isolate / `OGN-043` Charm on any body.

451.1 *"The source of the Move will provide details on any restrictions on legality for Destination."*
198 *"Locations are the Game Objects and Zones where permanents and runes may be located."*
200 *"Locations can be Destinations and Origins for movement. See rule 447. Movement for more information."*
719.3.a *"When the Top-Most Card changes locations, all Attached cards change locations with it."*
323.5 *"4. Players lose control of any controlled Battlefields without their Units occupying them if the turn is in an Open State and there is no Showdown or Combat ongoing there."*
718.5.b *"Attached cards still can be chosen or targeted by game effects while Attached."*
435.1 *"Attaching is the act of linking two cards on the board together to combine their effects in some way. This causes one or more cards to become Attached and at least one card to become a Top-Most Card. See rule 716. Attachment for more information."*
718.3 *"While in this state, Abilities in the card’s Effect Text are appended to the Rules Text of the Top-Most Card."*
124 *"A Game Object that changes zones to or from a Non-Board Zone becomes a new object for the purposes of tracking that object."*

### Against the target

No [Deflect] anywhere in the line (809.1.c). The line is Body and can hold `UNL-106` Repulse, `UNL-106 | Repulse | Spell | Body | E1 P1 | [Reaction] (Play any time, even before spells and abilities resolve.) Choose a friendly unit at a battlefield. Counter an enemy spell or ability that chooses it and no other friendly unit.` (corpus_flat line 829): it counters a spell that chooses one of its units, so not Factory Recall (a gear) and not Stare Down (none of its units).

809.1.b.3 *"If X is omitted, it is presumed to be 1."*
809.1.c *"It is functionally short for "Spells and abilities an opponent controls that target [me/this] cost an amount of Power equal to [Deflect Value] more to play as an additional cost for each time they choose [me/this].""*
809.1.c.1 *"The Power used to pay this cost may always be of any Domain. Example: A Fury spell targets an Order unit with Deflect. The Power used to pay the Deflect cost can be any Domain; it does not need to match the Domain of the spell or the target."*

### Not breaks

- `OGN-169` Gust: every body is M4.
- `VEN-061` Decree of Insight (Mind, E1, [Reaction], -5 on a Body unit) then `OGN-169` Gust returns a Poro: 7 for 2 runes and two cards, claim only.
- `VEN-015` Decree of Rage: no Calm unit in the line.
- `OGN-133` Flurry of Blades: 1 damage.
- The other gear kills (`SFD-005`, `UNL-070`, `RAD-101`, `VEN-003`, `OGN-224`, `SFD-011`): 2 or 3 runes for one Trinity Force, dearer than Factory Recall.

### new-issue

None.

### Leads

None beyond the Stare Down and Factory Recall leads above.

## nasus-ascended-sentinel-arena-hold

ALREADY-ANSWERED IN PART: notable 2 lists the neighbours ("N=2, K=2 gives 7 and N=1, K=3 gives 5"), notable 5 prices Nasus's durability ("VEN-046 Nasus is M8 with [Deflect 2]"), notable 8 says "All five units must survive the opponent's whole turn at the Arena", notable 9 prices Unchecked Power. None names a card for a Sentinel, which is where the cheap answer is, and none counts the point the line already holds. Edition 2026-10-09. Clock: `T 7 vs T5 baseline  SLOWER  BURST    calm/mind    nasus-ascended-sentinel-arena-hold`.

### The line

`VEN-046 | Nasus, Ascended | Unit | Calm | E8 P1 M8 | [Deflect 2] (Opponents must pay :rb_rune_rainbow::rb_rune_rainbow: to choose me with a spell or ability.) [Empower] :rb_energy_8: (:rb_energy_8:: Empower me. Use only if not Empowered.) [Empowered][>] When I conquer, you score 1 point. [Tags: Dog, Shurima, Nasus]` (corpus_flat line 995)
`UNL-087 | Blue Sentinel | Unit | Mind | E4 P1 M4 | [Shield 2] (+2 :rb_might: while I'm a defender.) Your hold effects for holding here trigger an additional time. When I hold, [Add] :rb_rune_rainbow: at the start of your next Main Phase. (Abilities that add resources can't be reacted to.) [Tags: Mount Targon]` (corpus_flat line 810)
`OGN-286 | Reckoner's Arena | Battlefield | Colorless | - | When you hold here, activate the conquer effects of units here.` (corpus_flat line 299)
Two Empowered Nasus and three Blue Sentinel at Reckoner's Arena. 1 + N x (1 + K), N = 2, K = 3: 9 (notable 2). Lose a Sentinel: 7. Lose two: 5. Lose a Nasus: 5. Lose all three Sentinels: 3. The window is their T6 (line first; 12 runes, the curve's 13 capped by 161.2.a) or T7 (line second, 12).

814.1.d.1 *"Shield remains in effect as long as the Unit maintains the Defender designation."*
466.2.c.3 *"The attacker and defender gain the Attacker or Defender designation now, as appropriate. Units at the Contested Battlefield controlled by the Attacker or Defender gain the Attacker or Defender designation now, as appropriate."*

### Answer

**Stops T7, 2 runes, one card: `UNL-107` Stare Down**, `UNL-107 | Stare Down | Spell | Body | E2 | Choose a friendly unit and a battlefield. Move all enemy units at that battlefield with less Might than the chosen unit to their base. Gain 1 XP.` (corpus_flat line 830), legality `[]`, with a unit of theirs of Might 5 or more: the three 4-Might Sentinels go to base, the two M8 Nasus stay, and the Hold is 1 + 2 x 1 = 3.

**Unconditional, 4 runes, one card: `UNL-124` Isolate on a Nasus**, `UNL-124 | Isolate | Spell | Chaos | E2 | Move an enemy unit from a battlefield to its base. Then, if there's an enemy unit alone at that battlefield, draw 1.` (corpus_flat line 847), E2 plus 2 Power of any domain for [Deflect 2] (809.1.c, 809.1.c.1): 5. `OGN-043` Charm costs the same (E1 P1 + 2). Two Isolates on two Sentinels: 4 runes, two cards, 5.

**Claim only (7), 2 runes: `UNL-124` Isolate or `OGN-043` Charm on one Sentinel**, no [Deflect], no surcharge.

451.1 *"The source of the Move will provide details on any restrictions on legality for Destination."*
198 *"Locations are the Game Objects and Zones where permanents and runes may be located."*
200 *"Locations can be Destinations and Origins for movement. See rule 447. Movement for more information."*
719.3.a *"When the Top-Most Card changes locations, all Attached cards change locations with it."*
323.5 *"4. Players lose control of any controlled Battlefields without their Units occupying them if the turn is in an Open State and there is no Showdown or Combat ongoing there."*
809.1.b.3 *"If X is omitted, it is presumed to be 1."*
809.1.c *"It is functionally short for "Spells and abilities an opponent controls that target [me/this] cost an amount of Power equal to [Deflect Value] more to play as an additional cost for each time they choose [me/this].""*
809.1.c.1 *"The Power used to pay this cost may always be of any Domain. Example: A Fury spell targets an Order unit with Deflect. The Power used to pay the Deflect cost can be any Domain; it does not need to match the Domain of the spell or the target."*

### Against the target

The Sentinels carry no [Deflect]; Nasus carries [Deflect 2], which is why the cheap answer aims at a Sentinel. The line is Calm and can hold `SFD-045` Not So Fast, `SFD-045 | Not So Fast | Spell | Calm | E2 P1 | [Reaction] (Play any time, even before spells and abilities resolve.) Counter an enemy spell or ability that chooses a friendly unit or gear.` (corpus_flat line 549), against Isolate and Charm, not against Stare Down.

### Not breaks

- `VEN-015` Decree of Rage: 4 damage to a Calm unit, and Nasus is M8.
- `OGN-169` Gust: every piece is M4 or more.
- `OGN-133` Flurry of Blades: 1 damage.
- `UNL-054` Tricksy Tentacles (5 runes): two Sentinels (total Might 8), 5. Stops T7 for one rune more than Isolate on a Nasus.
- Hidden cards: never at the Arena (107.3.c, 811.1.d.3).

811.1.b *"It is functionally short for "While this card is in your hand or in your Champion Zone on your turn during an Open State, you may pay [A] to hide this facedown at a battlefield you control that doesn't already have a facedown card hidden there for as long as you control that battlefield. Beginning on the next turn, this gains [Reaction] and you may play this, ignoring its base cost.""*
107.3.c *"Cards can only be placed in or occupy the Facedown Zone if the controller of the card also controls the associated Battlefield."*
811.1.d.3 *"If a play effect of a hidden permanent chooses any targets, those targets must be chosen from among options at the battlefield it was played to, unless the ability explicitly restricts targeting in a way that makes this impossible. Example: Blastcone Fae is a unit with Hidden and “When you play me, give a unit -2 [M] this turn, to a minimum of 1 [M].” Because this is a play effect, its target must be chosen from among units at the battlefield it was played to if Blastcone Fae was played from facedown. Example: Tideturner is a unit with Hidden and “When you play me, you may choose a unit you control at another location. Move me to its location and it to my original location.” Because its play effect has a targeting restriction that can never be fulfilled by a unit at its battlefield, its target may be chosen freely from among the available options. Example: A spell reads in part “The next unit you play this turn can be played to any battlefield.” After playing that spell, a player plays Blastcone Fae from facedown to a battlefield other than the one where it was hidden. Blastcone Fae’s play effect must choose targets from among units at the battlefield Blastcone Fae was played to, not the one it was played from."*

### new-issue

None.

### Leads

None.

## ahri-trinity-svellsongur-hold

ALREADY-ANSWERED IN PART: notable 6 names "One point of failure: six Equipment on one body", notables 8 and 9 name the gear kills, notable 10 prices Unchecked Power. None names Isolate, Charm or Factory Recall, and none counts the point the line already holds against an exact 8. Edition 2026-10-09. Clock: `T 7 vs T5 baseline  SLOWER  BURST    body/calm    ahri-trinity-svellsongur-hold`. Status `candidate`; it stays one.

### The line

`OGN-066 | Ahri, Alluring | Unit | Calm | E5 P1 M4 | When I hold, you score 1 point. [Tags: Ahri, Ionia]` (corpus_flat line 79)
`SFD-115 | Trinity Force | Gear | Body | E4 M+2 | [Equip] :rb_rune_body: (:rb_rune_body:: Attach this to a unit you control.) [Effect] When I hold, score 1 point. [Tags: Equipment]` (corpus_flat line 617)
`SFD-059 | Svellsongur | Gear | Calm | E3 P1 M+0 | [Equip] :rb_energy_1::rb_rune_calm: (:rb_energy_1::rb_rune_calm:: Attach this to a unit you control.) As this is attached to a unit, copy that unit's text to this Equipment's effect text for as long as this is attached to it. [Tags: Equipment]` (corpus_flat line 562)
One Ahri carries three Trinity Forces and three Svellsongur: 1 + 1 + 3 + 3 = 8 (notable 3), Ahri at M10 (notable 6). The steps play no other unit to A. Any one Equipment lost: 7. Ahri off A: nothing of hers is held.

### Answer

**Stops T7, 2 runes: `UNL-124` Isolate on Ahri**, `UNL-124 | Isolate | Spell | Chaos | E2 | Move an enemy unit from a battlefield to its base. Then, if there's an enemy unit alone at that battlefield, draw 1.` (corpus_flat line 847), Chaos, E2, legality `[]`. She goes to base and all six Equipment go with her (719.3.a). With no other unit of the line's there, A has no unit of the line's and is lost at the next Cleanup (323.5): no Hold; with another unit there the Hold is 1. `OGN-043` Charm, `OGN-043 | Charm | Spell | Calm | E1 P1 | Move an enemy unit.` (corpus_flat line 56) (Calm, E1 P1), the same. Ahri has no [Deflect]: no surcharge.

**Claim only (7), 1 rune: `SFD-135` Factory Recall**, `SFD-135 | Factory Recall | Spell | Chaos | E1 | [Action] (Play on your turn or in showdowns.) Return a gear to its owner's hand.` (corpus_flat line 637), legality `[]`, on any one of the six Equipment (718.5.b, 124, 435.1, 718.3): 7, which wins with the Conquer point. Two Factory Recalls leave 6, and B is then the Final Point (473.1.b.1); three (3 runes, three cards) leave 5.

451.1 *"The source of the Move will provide details on any restrictions on legality for Destination."*
198 *"Locations are the Game Objects and Zones where permanents and runes may be located."*
200 *"Locations can be Destinations and Origins for movement. See rule 447. Movement for more information."*
719.3.a *"When the Top-Most Card changes locations, all Attached cards change locations with it."*
323.5 *"4. Players lose control of any controlled Battlefields without their Units occupying them if the turn is in an Open State and there is no Showdown or Combat ongoing there."*
718.5.b *"Attached cards still can be chosen or targeted by game effects while Attached."*
435.1 *"Attaching is the act of linking two cards on the board together to combine their effects in some way. This causes one or more cards to become Attached and at least one card to become a Top-Most Card. See rule 716. Attachment for more information."*
718.3 *"While in this state, Abilities in the card’s Effect Text are appended to the Rules Text of the Top-Most Card."*
124 *"A Game Object that changes zones to or from a Non-Board Zone becomes a new object for the purposes of tracking that object."*

### Against the target

No [Deflect] on Ahri or the Equipment (809.1.c). The line is Body and Calm, so it can hold `SFD-045` Not So Fast (counters Isolate, Charm and Factory Recall) and `UNL-106` Repulse (Isolate and Charm only). The entry's notable 6 offers `SFD-051` Guardian Angel as insurance against Ahri dying; a move is not a death.

809.1.b.3 *"If X is omitted, it is presumed to be 1."*
809.1.c *"It is functionally short for "Spells and abilities an opponent controls that target [me/this] cost an amount of Power equal to [Deflect Value] more to play as an additional cost for each time they choose [me/this].""*
809.1.c.1 *"The Power used to pay this cost may always be of any Domain. Example: A Fury spell targets an Order unit with Deflect. The Power used to pay the Deflect cost can be any Domain; it does not need to match the Domain of the spell or the target."*

### Not breaks

- `VEN-015` Decree of Rage: 4 damage, and Ahri is M10.
- `UNL-107` Stare Down: needs a unit of theirs of Might 11 or more.
- `OGN-169` Gust, `OGN-133` Flurry of Blades: Ahri is M10.
- The gear kills (`SFD-005`, `UNL-070`, `RAD-101`, `VEN-003`, `OGN-224`, `SFD-011`): one Equipment for 2 or 3 runes, 7, claim only. `OGN-022` Thermo Beam: all six for 7 runes, 2.

### new-issue

None.

### Leads

None.
