# 2026-12-02 — `mystic-reversal-charm-free-reaim` re-walked on the 2026-10-09 Making New Choices block (#839)

Found by #721's re-read batch (PR #846). `mystic-reversal-charm-free-reaim` (ENGINE, verified) was walked on
2026-09-07 against the 2026-07-16 rules (`2026-09-07-uncited-rules-blocks.md`, section 12). The 2026-10-09 rules
delete 751.1 and reverse 753, and the entry stated the deleted rule in two places (`steps[3]`,
`prerequisites.notable[2]`). That rule was the remap's only reason to keep the entry on 2026-07-16: `remapRows`
(`scripts/lib/remap.mjs`) printed `"pins":["core 751.1 deleted in 2026-10-09"]` for it at `1a521d6`.

This walk reads every step of the entry against the 10-09 block, checks new 753.3 against the entry's finding (755
ignores the [Deflect] tax on a re-aim), reads 754 fresh rather than through #721's row (the tower thinker's note on
#839), and walks the steal step against new Core 190.3.a.2, as #796 asks of its seven theft entries.

Card text is from `data/cards.json` (Riot's gallery API through `scripts/build-cards.mjs`). The rules are
`data/Riftbound-Core-Rules-2026-10-09.txt` and `data/Riftbound-Core-Rules-2026-07-16.txt`, each paragraph quoted
whole as `paragraphs()` in `scripts/rules-editions.mjs` prints it. Walked 2026-12-02.

## The cards

`OGN-080 Mystic Reversal`, Calm spell, 4 Energy, 3 Power:

> [Reaction] (Play any time, even before spells and abilities resolve.)
> Gain control of a spell. You may make new choices for it.

`OGN-043 Charm`, Calm spell, 1 Energy, 1 Power:

> Move an enemy unit.

`SFD-105 Ruin Runner`, Body unit, 6 Energy (named by `prerequisites.notable[1]`, not in `uses`):

> I can't be chosen by enemy spells and abilities.

## 750-755, both editions

| paragraph | 2026-07-16 to 2026-10-09 |
| --- | --- |
| 750, 751, 752, 752.1, 752.2 | the same text |
| 751.1 | deleted |
| 753 | reversed: every choice is remade, the same choice allowed |
| 753.1 | "make new choices" becomes "make choices" |
| 753.2 | "a spell or ability" becomes "a chain item", and a second sentence negates the instruction |
| 753.3 | new |
| 754 | "the chain item"; the same-target case is added; "at that time" is gone |
| 755, 755.1 | "the spell or ability" becomes "the chain item" |

The same in both editions:

750: *"Making New Choices"*

751: *"Some Game Effects will instruct a player to make new choices for a finalized item on the chain."*

752: *"This refers to the choices normally made during finalization, with some exclusions. See rule 355. Make Relevant Choices for more information."*

752.1: *"The relevant choices that can be remade for these Game Effects are locations to be played to, modes, destinations, and targets."*

752.2: *"This does not refer to any choices made “as you play this” or “as I am played,” or any choices made for Optional Additional Costs."*

The deleted paragraph:

07-16 751.1: *"Making new choices in this way requires a player to choose Game Objects, players, zones, or modes that were previously not being chosen by the chain item."*

10-09 has no 751.1: `paragraphs("2026-10-09", "core").get("751.1")` is `undefined`.

The reworded and new ones, 07-16 first:

07-16 753: *"When making new choices in this way, a player can choose any subset of the possible choices to remake, so long as doing so doesn’t lead to an illegal state."*

10-09 753: *"When making new choices in this way, a player must choose to remake all choices made for a chain item, even if they choose to make the same choice that was previously made."*

07-16 753.1: *"A player may not make new choices this way that would be illegal or that would lead to an illegal state, even if there are no other options."*

10-09 753.1: *"A player may not make choices this way that would be illegal or that would lead to an illegal state, even if there are no other options."*

07-16 753.2: *"A player may not choose to make new choices for a spell or ability if there aren’t legal choices that they could make in this way."*

10-09 753.2: *"A player may not choose to make new choices for a chain item if there aren’t legal choices that they could make in this way. In such a case, the instruction to make new choices is negated."*

10-09 753.3: *"Restrictions and requirements applied to a chain item will also apply to new choices made for that chain item in this way. Example: If a card is played from facedown, it gains the restriction that it can only target game objects at the battlefield it was played from unless its targeting is restricted in such a way that choosing a unit at that battlefield is impossible. If a player makes new choices for such a card, they must still choose from among objects at that battlefield."*

07-16 has no 753.3.

07-16 754: *"If, as a result of new choices, the spell or ability targets a Game Object it previously did not target, any Targeting Effects of that Game Object will trigger as appropriate at that time."*

10-09 754: *"If, as a result of new choices, the chain item targets a Game Object, even if it previously targeted the same Game Object, any Targeting Effects of that Game Object will trigger as appropriate."*

07-16 755: *"Any costs “to play” the spell or ability that are incurred as a result of new choices made in this way are ignored."*

10-09 755: *"Any costs “to play” the chain item that are incurred as a result of new choices made in this way are ignored."*

07-16 755.1: *"The spell or ability is already played and its costs paid. Any further costs incurred have no effect on the finalized chain item."*

10-09 755.1: *"The chain item is already played and its costs paid. Any further costs incurred have no effect on the finalized chain item."*

## The steps

**`steps[0]`** (hold Mystic Reversal, 4 Energy + 3 Power). It cites 164.2.b and 07-16 415.3.a. 164.2.b is reworded
only in where [Reaction] sits:

07-16 164.2.b: *"Recycle this: [Reaction] — Add [C]."*

10-09 164.2.b: *"[Reaction][>] Recycle this: Add [C]."*

There is still no exhaust in its cost, so it still pays Power off a rune already tapped for Energy. 07-16 415.3.a is
10-09 416.3.a, the same text:

416.3.a: *"A player Readies all non-spell Game Objects they Control during the Awakening Phase on their turn."*

**Holds**, renumbered 415.3.a to 416.3.a.

**`steps[1]`** (play Charm at an untaxed enemy unit and a destination) and **`steps[2]`** (let the opponent respond)
cite no rule and use nothing the 10-09 block changed. **Hold.**

**`steps[3]`** (Mystic Reversal takes Charm back and makes new choices). The step read "(750, 751.1 - at least one
choice must change)". 10-09 deletes 751.1, and 753 now says the opposite of what the step leaned on: every choice
made for the chain item is remade, and each may be the choice made before. Mystic Reversal's "You may make new choices
for it" is still optional, so the player decides whether to make new choices at all; once they do, 753 has them remake
all of them. Charm made two remakeable choices (752.1): the unit and the destination. Both are remade.

The line never depended on 751.1. Its re-aim changes the target, which 751.1 allowed and 10-09 753 allows. What 751.1
added was a bar on a remake that changes nothing, and the line does not need that bar. **Holds, with its rule
corrected**: "(750, 753 - every choice is remade, and each may be made the same as before)".

**`steps[4]`** (re-aim at the [Deflect] body; 755 ignores the tax; 754 fires the new victim's Targeting Effects).
755 and 755.1 say "the chain item" where 07-16 said "the spell or ability"; 753.2 to 755.1 use that term throughout
in 10-09. Charm on the chain is a chain item. The tax is the one 809.1.c sets, the same text in both editions:

809.1.c: *"It is functionally short for "Spells and abilities an opponent controls that target [me/this] cost an amount of Power equal to [Deflect Value] more to play as an additional cost for each time they choose [me/this].""*

The Deflect tax is an additional cost "to play", and 755 ignores any cost "to play" the chain item that new choices
incur. 755.1's reason, that the chain item *"is already played and its costs paid"*, still covers it. 753.3 is the
paragraph that could bring the tax back, and the next section reads it. 754 is read under its own heading below.
**Holds.**

**`steps[5]`** (choose the new destination too). 752.1 still lists destinations among the choices that can be
remade. In 10-09 the destination is remade whether or not the player wants it (753), so the step's "too" is now
required, not optional. Nothing is lost: the same destination may be chosen again. Charm's destination is the
opponent's base, which pulls their last body off the battlefield, as `charm-evacuate-conquer` walks it.
**Holds**, with 753 cited next to 752.1.

**`steps[6]`** (the Conquer). Every number moves, and one paragraph is reworded:

- 07-16 323.6 is 10-09 323.5, the same text: *"4. Players lose control of any controlled Battlefields without their Units occupying them if the turn is in an Open State and there is no Showdown or Combat ongoing there."*
- 144.4.a, the same text: *"Units may move from their Base to a Battlefield."*
- 07-16 450 is 10-09 452, the same text: *"The Destination becomes Contested if it is an Uncontested Battlefield not controlled by the controller of the Unit or Units that moved."*
- 07-16 323.8 is 10-09 323.7, reworded:

  07-16 323.8: *"6. Mark a Showdown as Staged at each Battlefield that Contested was applied to."*

  10-09 323.7: *"6. Mark a Showdown as Staged at each Battlefield that Contested was applied to and that has no ongoing Combat."*

  The battlefield has no ongoing Combat. Its last enemy body went to its base in `steps[5]`, and only your unit walks
  in, so the added condition holds and the Showdown is staged.
- 07-16 323.12 is 10-09 323.11, the same text: *"9. If the current state is a Neutral Open State and one or more Showdowns are Staged at Battlefields without a Combat staged, the Turn Player chooses one of those Battlefields. A Showdown begins there."*
- 348.2.a differs only in its cross-reference ("See rule 471.1." for 07-16's "469.1."): *"If only one player’s Units remain at the Battlefield, and if that player does not already Control the Battlefield, that player establishes Control over the Battlefield. See rule 188. Control for more information on Control. See rule 471.1. for more information on Conquering."*
- 348.2.a.1, the same text: *"This results in a Conquer if that player has not yet scored that Battlefield this turn."*

**Holds**, renumbered.

**`steps[7]`** (never re-aim at a "can't be chosen" body). 10-09 753.1 drops "new" and keeps the bar on an illegal
choice "even if there are no other options". Ruin Runner's "I can't be chosen by enemy spells and abilities" is a
prohibition (054.1, the same text in both editions: *"Cards that forbid actions or effects, as a broad method of determination, supersede cards that allow or permit that same action or effect."*), so a re-aim at it is still illegal. 10-09
753.2's new sentence negates the instruction to make new choices when no legal set of choices exists. In this line
one always exists while Charm's first target is still legal, because 10-09 753 allows the same choice again. Under
07-16 751.1 a remake had to change something, so a player whose only other choice was Ruin Runner could not remake
at all. In 10-09 that player can remake the same choices, or decline Mystic Reversal's "may". The step's claim,
that the re-aim can never land on Ruin Runner, **holds**.

## 753.3 and the [Deflect] tax

10-09 753.3 carries a chain item's "restrictions and requirements" over to the new choices. If the Deflect tax were
one of those, a re-aim at a Deflect body would pay it after all, and the entry's finding would fall. The 10-09 rules
use the two words as names for the limits on choices made in step 2 of playing a card. They file the Deflect tax as a
cost, in step 3:

355: *"2. Make relevant choices."*

355.17: *"If a Game Effect has introduced a mandatory requirement on any of these choices, that mandatory requirement must be followed if possible. A mandatory requirement is one that specifies what choice can be made or how that choice is made, but doesn't specifically disallow other game states. Example: Here to Help is a spell that reads in part “You may play a unit from your hand to a battlefield you control.” If its controller decides to play a unit, they must play it to a battlefield they control. Example: Rek’Sai, Swarm Queen is a unit that reads “When I attack, you may reveal the top 2 cards of your Main Deck. You may banish one, then play it. If it is a unit, you may play it here. Recycle the rest.” The “you may play it here,” portion of this ability is not a mandatory requirement, because the player isn’t required to play the unit to that location."*

355.17.b: *"If there are one or more restrictions on choices being made during this process, those restrictions must be followed. Failure to do so means the card will fail to finalize. Example: Perched Grimwyrm is a unit that reads “Play me only to a battlefield you conquered this turn.” If a player plays Perched Grimwyrm via Here to Help and they haven’t conquered a battlefield this turn, Perched Grimwyrm will fail to finalize. Although Here to Help presents a mandatory requirement, Perched Grimwyrm’s restriction on being played overrides it. Example: Mageseeker Warden is a unit that reads in part “While I'm at a battlefield, opponents can only play units to their base.” If a player attempts to play a Perched Grimwyrm to a battlefield they’ve conquered this turn while their opponent controls a Mageseeker Warden at a battlefield, the Perched Grimwyrm will fail to finalize."*

356: *"3. Determine Total Cost."*

356.2.a.1: *"Some Additional Costs specified by Passive Abilities on the card being played or another card are Mandatory, and must be paid to complete playing the card. They use the phrase "as an additional cost" and don't include the word "may." Example: A unit has the passive ability "As an additional cost to play me, kill a friendly unit." To play that unit, a player must kill a friendly unit. See rule 363. Passive Abilities for more information."*

356.2.a.2: *"The cost imposed by the Deflect keyword is a Mandatory Additional Cost. See rule 809. Deflect for more information."*

358.1: *"Check that the card made appropriate choices. Example: If the card chose targets, ensure that the targets are legal. Example: If the card made choices that had restrictions or requirements, ensure that restrictions were followed and that the requirements were met as appropriate. See rule 355. Make Relevant Choices for more information."*

809.1.d: *"It is an effect that imposes a Mandatory Additional Cost on Spells and Abilities that choose the Game Object that has this ability. See rule 349. Playing Cards for more information."*

355.17 defines a mandatory requirement as one that "specifies what choice can be made or how that choice is made".
355.17.b names the restrictions "on choices being made during this process". 358.1 checks that "restrictions were
followed and that the requirements were met" for the choices the card made. 753.3's own example is a choice
restriction too: a card played from facedown must still choose among objects at that battlefield (811.1.d.3). The
Deflect tax limits no choice. It prices one, and 356.2.a.2 and 809.1.d call it a Mandatory Additional Cost. 755 is
the paragraph about costs that new choices incur, and it ignores them.

So 753.3 keeps every limit on what Charm may choose, the facedown restriction and "enemy unit" included, and the
tax stays ignored. The reading stands on the 10-09 text's own terms, so no R question is filed.

A second point leads to the same place. 753.3 carries over what was "applied to a chain item". In this line Charm was
first aimed at a unit without Deflect (`steps[1]`), so no Deflect cost was ever applied to it. The tax would come
from the new choice, and 755 covers that case in so many words.

## 754, read fresh

#721's row for 754 (`data/rereads/core/754.json`) reads 10-09's added "even if it previously targeted the same Game
Object" as the case the 753 change opens. The tower thinker asked for 754 to be read here directly. It is quoted whole
above.

The entry uses 754 for one thing: a re-aimed Charm that targets a new unit fires that unit's Targeting Effects. The
10-09 text says "the chain item targets a Game Object", which covers a new target, and adds the same target. So the
new victim's Targeting Effects still fire. Under 10-09 753, a remake that keeps a target makes that target's
Targeting Effects fire a second time. "At that time" is gone, and "as appropriate" still leaves when they trigger to
the trigger rules.

Targeting Effects are triggered abilities:

383.4.b: *"Targeting Effects are Triggered Abilities whose Condition includes a Game Object becoming targeted."*

Deflect is a passive cost (809.1, 809.1.d), not a Targeting Effect, so 754 does not bring the tax back either.
`prerequisites.notable[3]` now quotes 10-09 754 and adds that a target chosen again fires its Targeting Effects
anew.

## The steal step against 190.3.a.2 (#796)

`mystic-reversal-charm-free-reaim` is one of #796's seven theft entries (`test/rereads/714.test.ts`, the theft
list). It moves to 2026-10-09 only with a walk of its steal step against new Core 190.3.a.2, read with 190.3.b.1 and
344.2:

190.3.a.2: *"A Unit changing controller while located at a Battlefield will also apply Contested status to that Battlefield if it isn’t Contested and if the new controller doesn’t control that Battlefield."*

190.3.b.1: *"If a player who applied Contested status to a Battlefield controls no Units there and there is no ongoing Showdown or Combat at that Battlefield, then Contested status is removed in the following Cleanup."*

344.2: *"If Control of a Battlefield is Contested, there aren’t units controlled by different players there, and the turn is in a Neutral Open State, a Showdown is opened during the next Cleanup. See rule 318. Cleanups for more information."*

The steal is Mystic Reversal's "Gain control of a spell" (`steps[3]`). The entry also names a second use,
`prerequisites.notable[5]`, which takes the opponent's spell rather than your own. In both, what is taken is a spell
on the chain:

191.3: *"For Spells, they are the Spell's Controller."*

359.3: *"A Spell lingers on the Chain."*

A spell is not a Unit and is not located at a Battlefield, so 190.3.a.2's first two conditions fail and the steal
applies no Contested status. In `steps[3]` no controller even changes: you take back a Charm you already control.

Charm's own effect moves an enemy unit and does not change its controller. So 190.3.a.2 is not reached through the
evacuation either. The opponent's body goes to their own base, which is not a battlefield.

The line does reach 190.3.b.1 and 344.2, in `steps[6]` and through your walk-in, not through any steal. Your unit
moves to the battlefield the opponent lost control of in the Cleanup, and applies Contested there (190.3.a.1 and 452):

190.3.a.1: *"Units moving to or being played to a battlefield apply Contested status if that Battlefield is not already Contested and that Unit’s controller does not already control that battlefield."*

Then only your unit is at the battlefield, in your Main Phase, a Neutral Open State. 344.2 opens a Showdown at the
next Cleanup, the same Showdown 323.7 stages and 323.11 begins. 190.3.b.1 never removes the status, because the
player who applied it still controls a unit there.

**Verdict: the steal step survives at 2026-10-09.** 190.3.a.2 does not apply to a spell changing controller, and the
Contested status in the line comes from the walk-in, as it did on 07-16.

## The other citations, renumbered

Each of these is the same text in both editions, or differs only in a cross-reference (348.2.a, above):

| 2026-07-16 | 2026-10-09 | where |
| --- | --- | --- |
| 103.1.b.3 | 103.2.b.3 | `prerequisites.easy[0]` |
| 103.2.b | 103.3.b | `prerequisites.notable[6]`, `terminatesIn` |
| 103.2.d.2 | 103.3.d.2 | `prerequisites.easy[1]` |
| 191.1, 191.2 | 191.2, 191.3 | `prerequisites.notable[5]` |
| 415.3.a | 416.3.a | `prerequisites.easy[2]`, `steps[0]` |
| 449 | 451 | `prerequisites.notable[4]` |
| 470 | 472 | `terminatesIn` |
| 485.4 | 487.4 | `terminatesIn` |

485.4's text, "Battlefield Count: 2", is printed at both 487.4 and 488.4 in 10-09. 487 is 1v1 (Duel) and 488 is 1v1
(Match). The entry says "in a Duel", so it is 487.4:

487: *"1v1 (Duel)"*

487.4: *"Battlefield Count: 2"*

054.1, 056, 056.2, 144.4.a, 348.2.a.1, 750, 752.1, 752.2, 809.1.c and 813.1.c.1 keep their numbers and their text.

## Verdict

The line works as walked. **Class ENGINE, status verified, both unchanged.** The entry is re-walked on 2026-10-09:
`rulesVersion` and `walkedVersion` are `2026-10-09`, and it has no remap ledger row, because its numbers come from
this walk (#708). What changed in the entry:

- `steps[3]`: 751.1 is replaced by 753's remake-all rule.
- `steps[4]`: 753.3 is named and set aside, with 356.2.a.2.
- `steps[5]`: 753 is cited next to 752.1, and the step names the destination, the opponent's base.
- `prerequisites.notable[0]`: 755 and 755.1 are quoted in their 10-09 words, and 753.3 is read against the tax. The
  sentence saying 750-755 are cited by no entry is dated to 2026-09-07:
  `the-list-mel-defiant-soul-named-tag-banish-gate` cites 752.2 today.
- `prerequisites.notable[1]`: 753.1 is quoted in its 10-09 words, and 753.2's negation is added.
- `prerequisites.notable[2]`: the 751.1 sentence is replaced by 10-09 753.
- `prerequisites.notable[3]`: 754 is quoted in its 10-09 words.
- Every other number follows the table above.
- `sources`: the three Riot quotes are now the 10-09 file's, 753 and 753.3 are added, and this walk is added.
- `notes`: a dated line records the re-walk and the 07-16 rule it retired.
