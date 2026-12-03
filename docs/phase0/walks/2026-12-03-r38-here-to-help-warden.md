# 2026-12-03 — `here-to-help-warden-fizzle-still-played` re-walked on the 2026-10-09 rules under R38 = A (#818)

Found by #717's re-read batch, which left 358.3.a with no REREAD row and asked R38 (#815).
`here-to-help-warden-fizzle-still-played` (ENGINE, verified) was walked on 2026-09-07 against the 2026-07-16 rules
(`2026-09-07-uncited-rules-blocks.md`). Its name and `steps[3]` stated the 2026-07-16 358.3.a outcome: Here to Help
into a Mageseeker Warden is legal to play and plays no unit. The 2026-10-09 rules delete that sentence and its
example. That was the remap's only reason to keep the entry on 2026-07-16: `remapRows` (`scripts/lib/remap.mjs`)
printed `"pins":["core 358.3.a reworded in 2026-10-09"]` for it at `aa4c13f`.

R38 was ruled on 2026-12-02 by the Mac thinker's panel, 5/5, decision mode, as a catalogue reading and not an
official one: **R38 = A**. Here to Help into an opponent's Mageseeker Warden at a battlefield plays the chosen plain
unit to its controller's base at the reduced cost. Record: https://github.com/GermanAbuArab/RiftCombo/issues/815 and
the ruling comment on #11 (https://github.com/GermanAbuArab/RiftCombo/issues/11#issuecomment-7354652439).

This walk reads every step of the entry against 2026-10-09 under R38 = A. It asks the three questions #818 sets:
whether the unit is itself a card played for Battering Ram, whether the count in `steps[5]` changes once each Here to
Help also plays a unit, and what the unit really costs. It also walks the case #815 did not: Here to Help played
from face down, which adds 811.1.d.5.

Card text is from `data/cards.json` (Riot's gallery API through `scripts/build-cards.mjs`). The rules are
`data/Riftbound-Core-Rules-2026-10-09.txt` and `data/Riftbound-Core-Rules-2026-07-16.txt`, each paragraph quoted
whole as `paragraphs()` in `scripts/rules-editions.mjs` prints it. Walked 2026-12-03.

## The cards

`SFD-111 Here to Help`, Body spell, 2 Energy, 1 Power:

> [Hidden] (Hide now for :rb_rune_rainbow: to react with later for :rb_energy_0:.)
> [Action] (Play on your turn or in showdowns.)
> You may play a unit from hand to a battlefield you control, reducing its cost by :rb_energy_3:.

`SFD-012 Battering Ram`, Fury unit, 5 Energy, Might 5:

> I cost :rb_energy_1: less for each card you've played this turn, to a minimum of :rb_energy_1:.

`OGN-070 Mageseeker Warden`, Calm unit, 6 Energy, 1 Power, Might 5 (the opponent's card, not in `uses`):

> While I'm at a battlefield, opponents can only play units to their base.
> While I'm at a battlefield, spells and abilities can't ready enemy units and gear.

## What 2026-10-09 deleted

07-16 358.3.a: *"If a Game Effect prevents the performance of a game action, that effect doesn’t prevent cards and abilities that instruct a player to perform that game action from being played or finalized. On resolution, that game action will be skipped as it is an impossible instruction. Example: A player plays Here to Help when their opponent controls a Mageseeker Warden at a battlefield. Here to Help is legal to play under these circumstances. On resolution, no unit will be played."*

10-09 358.3.a: *"If a Game Effect prevents the performance of a game action, that effect doesn’t prevent cards and abilities that instruct a player to perform that game action from being played or finalized. Example: Flash is a spell that reads in part “Move up to 2 friendly units to base.” Vilemaw’s Lair is a battlefield that reads “Units can’t move from here to base.” Flash is legal to play choosing a unit at Vilemaw’s Lair; on resolution of the spell, the move instruction will be negated."*

The first sentence stays. The sentence that skipped the action, and the example naming this exact pair, are gone.
The old name ("it makes the instruction fizzle") and the old `steps[3]` ("no unit is played") were those two.

## The 2026-10-09 paragraphs that decide it

355.17: *"If a Game Effect has introduced a mandatory requirement on any of these choices, that mandatory requirement must be followed if possible. A mandatory requirement is one that specifies what choice can be made or how that choice is made, but doesn't specifically disallow other game states. Example: Here to Help is a spell that reads in part “You may play a unit from your hand to a battlefield you control.” If its controller decides to play a unit, they must play it to a battlefield they control. Example: Rek’Sai, Swarm Queen is a unit that reads “When I attack, you may reveal the top 2 cards of your Main Deck. You may banish one, then play it. If it is a unit, you may play it here. Recycle the rest.” The “you may play it here,” portion of this ability is not a mandatory requirement, because the player isn’t required to play the unit to that location."*

355.17.a: *"If there are multiple mandatory requirements that do not conflict, players must make a choice that will satisfy those mandatory requirements. Any individual group of such complementary mandatory requirements that contains as many non-contradictory mandatory requirements as possible forms a set. If there are two or more sets of mandatory requirements that are mutually contradictory, choose one of those sets and ignore the rest. Example: Here to Help is played from facedown at Targon’s Peak. Its controller chooses to play a Dune Drake from hand. The other battlefield is Dragon Roost. When finalizing Dune Drake, they choose to pay the [A][A] additional cost from Dragon Roost. There are two competing mandatory requirements here: playing Dune Drake to Targon’s Peak, or playing it to Dragon Roost. Dune Drake’s controller must choose one of those requirements to satisfy, and ignore the rest. Example: If Here to Help were played from hand, and its controller controlled both battlefields, if they paid the [A][A] additional cost, they would have no choice but to play Dune Drake to Dragon Roost as it would satisfy both mandatory requirements."*

355.17.b: *"If there are one or more restrictions on choices being made during this process, those restrictions must be followed. Failure to do so means the card will fail to finalize. Example: Perched Grimwyrm is a unit that reads “Play me only to a battlefield you conquered this turn.” If a player plays Perched Grimwyrm via Here to Help and they haven’t conquered a battlefield this turn, Perched Grimwyrm will fail to finalize. Although Here to Help presents a mandatory requirement, Perched Grimwyrm’s restriction on being played overrides it. Example: Mageseeker Warden is a unit that reads in part “While I'm at a battlefield, opponents can only play units to their base.” If a player attempts to play a Perched Grimwyrm to a battlefield they’ve conquered this turn while their opponent controls a Mageseeker Warden at a battlefield, the Perched Grimwyrm will fail to finalize."*

811.1.d: *"Some choices made while playing a card from facedown are restricted to the battlefield where it was hidden. A card cannot be played from facedown if it is a spell with no valid targets under these restrictions. See rule 355.6. Targeting for more information."*

811.1.d.5: *"If a hidden spell or a play effect of a hidden permanent causes you to play a unit, you must choose to play that unit at that battlefield."*

420.3: *"Game effects may result in cards being Played as part of their resolution."*

420.3.b: *"Treat all steps of Play as normal, except as noted by the game effect instructing this Limited Play Effect."*

420.4.b: *"Non-triggered abilities and conditional clauses that check cards being played do so by means of referencing whether said cards have been Finalized. Example: A player plays a spell, which is countered by Defy. Any Legion abilities of game objects controlled by that same player will be active. Example: A player plays a spell, which is countered by Defy. If that player plays Battering Ram and has played no other cards that turn, it will cost [4] Energy."*

## The steps

**`steps[0]`, the hide.** 811.1.b: *"It is functionally short for "While this card is in your hand or in your Champion Zone on your turn during an Open State, you may pay [A] to hide this facedown at a battlefield you control that doesn't already have a facedown card hidden there for as long as you control that battlefield. Beginning on the next turn, this gains [Reaction] and you may play this, ignoring its base cost.""* One rainbow, one facedown card per battlefield, and 487.4: *"Battlefield Count: 2"*, so at most two hidden copies in a Duel. 07-16's 485.4 is 10-09's 487.4 (487 is "1v1 (Duel)"; 488.4 is the same line for another mode). Holds.

**`steps[1]`, the free play.** 811.1.b plays it "ignoring its base cost", and 356.1.b: *"If an ability or instruction allows you to "ignore" one or more of a card's costs, set the appropriate Base Cost(s) of the card to zero."* So Here to Help from face down costs 0 Energy and 0 Power. Holds; the step now names 356.1.b and the Power.

**`steps[2]`, the ordinary case.** No Warden. Here to Help's own text is a mandatory requirement (355.17's first example: *"If its controller decides to play a unit, they must play it to a battlefield they control."*), and a copy played from face down adds 811.1.d.5's "that battlefield". The two do not conflict (the hidden copy sits at a battlefield its controller controls, or 107.3.d would have removed it), so 355.17.a puts the unit at the battlefield where Here to Help was hidden. 466.2.c.3.a: *"If a Unit controlled by the Attacker or Defender becomes present at this Battlefield after this moment, it will gain the Attacker or Defender designation during the Cleanup phase following the action that caused it to become present, as appropriate for its controller."* (07-16's 464.2.c.3.a.) The 07-16 step said "a battlefield you control"; for the hidden copy, the one it was hidden at is the only one 811.1.d.5 allows. Changed.

**`steps[3]`, the Warden.** This is R38. 355.17 binds a mandatory requirement only "if possible" and defines one as a choice that *"doesn't specifically disallow other game states"*. The Warden's "opponents can only play units to their base" does disallow other states: it is a restriction, and 355.17.b says restrictions *"must be followed"*. A plain unit played to base breaks no restriction, so 355.17.b's "Failure to do so" is never reached and the unit finalizes, at base, at the reduced cost. Both 355.17.b examples fail only because Perched Grimwyrm's own restriction leaves it no legal place; the step says so, since a unit like that is the one case where the card count drops (below).

The hidden copy adds 811.1.d.5's requirement. Is that "must" a mandatory requirement, or a restriction, as 811.1.d's "restricted to the battlefield where it was hidden" might suggest? 355.17.a's first example answers it: Here to Help *"played from facedown at Targon’s Peak"* gives *"two competing mandatory requirements here: playing Dune Drake to Targon’s Peak, or playing it to Dragon Roost"*. The Targon's Peak placement is that facedown requirement, and Riot calls it a mandatory requirement. R40 (#868, `rules-findings.md`) reads 811.1.d.5 the same way, as the one that governs a unit a hidden card's effect plays, apart from 811.1.d.1, which governs the hidden card's own play and is a restriction. So under the Warden there are two mandatory requirements and one restriction. Neither requirement can be met, both give way, and the unit goes to base. Played from hand, at 2 Energy and 1 Power, Here to Help has only its own requirement, which is exactly R38's case.

10-09 358.3.a does not change this. It says a prevention effect does not stop the card being played or finalized. The Warden prevents no action here, because base is open, so the instruction is performed.

**`steps[4]`, the card count.** Is the unit itself a card played? 420.3 says game effects *"may result in cards being Played as part of their resolution"*, and 420.3.b says *"Treat all steps of Play as normal"*. Here to Help's "You may play a unit from hand" is such an effect, so the unit is played and finalized like any card played from hand, and 420.4.b counts it. Here to Help is finalized too, whatever happens to its unit. So each Here to Help whose controller chooses a unit is **two** cards played this turn, with or without the Warden. A Here to Help that chooses no unit ("You may") is one. So is a countered Here to Help: it was finalized, so 420.4.b counts it, but 355.18 says *"If a spell or ability requires one or more players to make choices that are not outlined in this section, they are made on resolution."*, and a countered card never resolves, so no unit is chosen or played. A unit that fails to finalize (Perched Grimwyrm under the Warden) is not counted, so that copy is one.

**`steps[5]`, Battering Ram.** The count under A:

| cards played before the Ram | Ram's Energy cost |
| --- | --- |
| none | 5 |
| one Here to Help and its unit (2) | 3 |
| two Here to Help and their units (4) | 1, its floor |
| a fifth card | still 1 |

The 07-16 step said "two free hidden plays take it from 5 to 3": it counted the two Here to Help and not their units. Under the old reading, no unit was played under the Warden, so 3 was right there and under-claimed in the ordinary case. Under A the units count both ways, so two copies reach the floor either way.

What the turn costs, honestly: each hidden Here to Help is 0. Each unit is its Energy cost less 3, not below 0 (356.6: *"Energy and Power costs can't be reduced below 0."*), plus its full Power cost, because the reduction is in Energy only. The Ram at its floor is 1 Energy. A unit of 3 Energy or less with no Power cost is free.

One limit on "two hidden copies". 107.3.c: *"Cards can only be placed in or occupy the Facedown Zone if the controller of the card also controls the associated Battlefield."* and 190.4.a: *"If a player controls Units at a Battlefield, outside of Combat, they maintain Control of that Battlefield for as long as they have Units at that Battlefield."* With the Warden standing at one battlefield and no combat there, its controller holds it, so only the other battlefield can hold a hidden copy. That is this walk's reading of the two paragraphs, not a ruling. The second copy may then have to come from hand at 2 Energy and 1 Power. It counts the same, two cards with its unit, so the Ram still reaches 1; it is no longer free.

**`steps[6]`, triggers.** 420.4.a: *"Any such triggered abilities trigger when the act of playing the card has been completed by the resolution of the card."* 420.4.a.1: *"If a game effect prevents the resolution of the card—for example, because the card was countered—abilities that trigger on playing cards will not trigger. See rule 426. Counter for more information."* Holds, renumbered from 419.4.a and 419.4.a.1.

## The other citations, renumbered

| 2026-07-16 | 2026-10-09 | in the entry |
| --- | --- | --- |
| 055, 356.6, 358, 811.1.b, 811.1.c.1 | the same number and text | unchanged |
| 103.1.b.2 | 103.2.b.2 | `prerequisites.easy[0]` |
| 103.2.b | 103.3.b | `terminatesIn` |
| 103.2.d.2 | 103.3.d.2 | `prerequisites.easy[1]` |
| 358.3 | 358.3, with a second example (a permanent played to a base other than its controller's) | notes |
| 358.3.a | 358.3.a, the skip sentence and its example deleted | `prerequisites.notable[1]` |
| 419.4.a, 419.4.a.1 | 420.4.a, 420.4.a.1 | `prerequisites.notable[5]`, `steps[6]` |
| 419.4.b | 420.4.b, which adds "and conditional clauses" | `prerequisites.notable[3]`, `steps[4]` |
| 464.2.c.3.a | 466.2.c.3.a | `steps[2]`, `prerequisites.notable[6]` |
| 485.4 | 487.4 | `prerequisites.easy[2]`, `steps[0]` |

New citations: 107.3.c, 190.4.a, 355.17, 355.17.a, 355.17.b, 355.18, 356.1.b, 420.3, 420.3.b and 811.1.d.5.

The two legend and Signature claims were re-measured over `data/cards.json`: the Fury/Body Champion Legends are
OGN-249 / OGN-300 Relentless Storm, SFD-183 / SFD-241 Purifier, UNL-183 / UNL-227 Pridestalker and VEN-141 / VEN-190
Butcher of the Sands, and neither card is a Signature card or listed in `data/legality.src.json`.

## Why a hand walk and not a REREAD row

A REREAD row for 358.3.a would let the remap move the entry by text, which asserts that 10-09 358.3.a means what the
entry said 07-16 358.3.a meant. R38 = A says it does not: the outcome comes from 355.17 and 355.17.b, and the old
outcome is reversed. So the entry is re-walked by hand, as #839 did for 751.1, and 358.3.a keeps no row.
`data/rereads/core/358.3.a.json` stays a no-row stub and its `why` records this walk. Its other two citers,
`rell-magnetic-recurve-bow-per-attack` and `karthus-glasc-mixologist-double-reanimate`, stay on 2026-07-16, pinned
by `core 358.3.a reworded in 2026-10-09` and by pins of their own.

## Verdict

The line works, and better than walked. **Class ENGINE, status verified, both unchanged.** The entry is re-walked on
2026-10-09: `rulesVersion` and `walkedVersion` are `2026-10-09`, and it has no remap ledger row, because its numbers
come from this walk (#708). The id is kept; the old name is in a dated note. What changed in the entry:

- `name`: 355.17 instead of 358.3.a. The unit is played, to base, and each copy is two cards for Battering Ram.
- `steps[1]`: 356.1.b, and 0 Power as well as 0 Energy.
- `steps[2]`: 811.1.d.5 places the unit at the battlefield where Here to Help was hidden, and the unit's cost is
  stated: Energy less 3, not below 0, plus Power.
- `steps[3]`: R38 = A. The unit goes to base; Perched Grimwyrm is named as the unit that fails to finalize instead.
- `steps[4]`: 420.3 and 420.3.b make the unit a card played, so each copy that resolves with a unit counts two; a
  countered copy, or one that plays no unit, counts one (355.18).
- `steps[5]`: the Ram goes 5 to 3 with one copy and 5 to 1 with two, and the second copy may come from hand.
- `steps[6]`: 420.4.a.1.
- `prerequisites.notable`: 355.17 and 355.17.b replace 358.3.a as the rule; 10-09 358.3.a is read; 811.1.d.5 and
  355.17.a are added; 420.4.b is quoted in its 10-09 words with 420.3 and 420.3.b; the count is restated.
- `netPerIteration` and `terminatesIn`: two cards per copy that resolves with a unit, and the floor two copies reach.
- `sources`: the three 07-16 Riot quotes are replaced by 10-09 355.17, its example, 355.17.b, 811.1.d.5, 420.3.b and
  420.4.b, and this walk is added.
- `notes`: a dated line records the re-walk, R38 and the old name.
