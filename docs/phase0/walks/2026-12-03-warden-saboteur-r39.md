# 2026-12-03 — Re-walk of `warden-saboteur-hidden-lock` on 2026-10-09, on R39 and R40 (#868)

#865 (`docs/phase0/walks/2026-12-03-warden-saboteur-811-5-a.md`) held this `verified` ENGINE of
`OGN-070 Mageseeker Warden` and `OGN-018 Noxus Saboteur` on 2026-07-16, with two questions for the
2026-10-09 text: whether the Saboteur's "[Hidden] cards" still names a facedown card under the new
811.5.a, and whether 811.1.d.1 is a restriction or a mandatory requirement under the new 355.17 and
355.17.b. The Mac thinker ruled both on #868, and they are filed on #11 as R39 and R40. This walk
reads every step of the entry again on the 10-09 numbers with those two readings. Neither ruling moves
the entry by itself; the walk does.

Card text is from `data/cards.json`. The rules are `data/Riftbound-Core-Rules-2026-10-09.txt`, each
paragraph quoted whole as `paragraphs()` in `scripts/rules-editions.mjs` prints it, with its
2026-07-16 number where it moved and a note where its text changed.

Walked 2026-12-03 (UTC).

## The cards

`OGN-018 Noxus Saboteur`, Fury unit, 3 Energy, Might 3. No erratum in `data/errata.json`:

> Your opponents' [Hidden] cards can't be revealed here.

`OGN-070 Mageseeker Warden`, Calm unit, 6 Energy, 1 Power, Might 5:

> While I'm at a battlefield, opponents can only play units to their base.
> While I'm at a battlefield, spells and abilities can't ready enemy units and gear.

## R39: the Saboteur half

Ruled A′ by the Mac thinker on #868 (comment of 2026-12-02T23:48Z): under 2026-10-09, Noxus
Saboteur's "Your opponents' [Hidden] cards can't be revealed here." still reaches an opponent's
facedown hidden card at his battlefield, so R33 = A applies unchanged.

811.5 (same in both editions):

> Hidden, and whether or not a card has Hidden, is a characteristic of the card and may be checked or referenced by other Game Effects.

811.5.a (changed in 2026-10-09):

> This is true as long as the card is not facedown. A facedown card is not a card with Hidden.

811.6 (changed in 2026-10-09):

> A card that is Hidden gains Reaction the turn after it is hidden while facedown or played from facedown, and may be played any time a card with Reaction may be played as a result.

323.6.a (the hidden-card sentence of 2026-07-16 323.7):

> Remove all Hidden cards from all Battlefields that are not controlled by the same player and place them in their owner's Trash.

468.5.c (2026-07-16 466.5.c, same):

> Remove all Hidden cards from this Battlefield that do not share a controller with the Battlefield.

054.1 (same):

> Cards that forbid actions or effects, as a broad method of determination, supersede cards that allow or permit that same action or effect.

002 (same):

> Card text supersedes rules text. Whenever a card fundamentally contradicts the rules, the card's indication is what is true.

The 10-09 book keeps two terms apart. "A card with Hidden" is the keyword characteristic of 811.5,
and 811.5.a takes it away from a facedown card. A card that *is* Hidden is the facedown state: 811.6
gives Reaction to "A card that is Hidden" "while facedown", and 323.6.a and 468.5.c remove "Hidden
cards" from battlefields, which can only be facedown cards there (a faceup unit at a battlefield is
removed by neither). 811.5.a says what a facedown card lacks; it does not redefine the state. The
Saboteur's "[Hidden] cards" names the state, as those three paragraphs do. Read as the characteristic
it would reach nothing, because the only cards revealed "here" are facedown cards played from his
battlefield (the #865 walk tried every other ordering), and 002 puts card text over rules text: the
R28 argument, and R33's own A side.

The other side, recorded and not followed (B′): 811.5.a is explicit, the 422.4 reveal is of a card
still facedown, and printed text keeps "facedown card" apart from "[Hidden] card" (the Pack of Wonders
erratum in `data/errata.json`, OGN-101, UNL-014, UNL-053, RAD-109).

With R39, R33 = A reads as before. 422.4 (2026-07-16 421.4, same):

> If a facedown card would change zones or if the game ends, its owner reveals it to all players. See rule 128. Privacy for more information.

811.1.c.3 (same):

> Playing a card from facedown (or "from Hidden") does open a chain.

811.1.b (same) is the permission to play it:

> It is functionally short for "While this card is in your hand or in your Champion Zone on your turn during an Open State, you may pay [A] to hide this facedown at a battlefield you control that doesn't already have a facedown card hidden there for as long as you control that battlefield. Beginning on the next turn, this gains [Reaction] and you may play this, ignoring its base cost."

Playing the card moves it from its Facedown Zone to the Chain, so its owner must reveal it; the
Saboteur forbids that reveal at his battlefield, and 054.1 makes the prohibition beat 811.1.b's
permission. The card is not played.

## R40: the Warden half

Ruled by the Mac thinker on #868 (comment of 2026-12-03T01:01Z): 811.1.d.1 is a restriction under
355.17.b, so the Warden half holds.

811.1.d (changed in 2026-10-09 only in its cross-reference):

> Some choices made while playing a card from facedown are restricted to the battlefield where it was hidden. A card cannot be played from facedown if it is a spell with no valid targets under these restrictions. See rule 355.6. Targeting for more information.

811.1.d.1 (same):

> A hidden permanent must be played to that battlefield.

811.1.d.1.a (same):

> This includes hidden gear, and overrides the normal restriction that gear have in only being allowed to be played to base.

355.17, new at this number in 2026-10-09 (07-16 355.17 is 10-09 355.18):

> If a Game Effect has introduced a mandatory requirement on any of these choices, that mandatory requirement must be followed if possible. A mandatory requirement is one that specifies what choice can be made or how that choice is made, but doesn't specifically disallow other game states. Example: Here to Help is a spell that reads in part “You may play a unit from your hand to a battlefield you control.” If its controller decides to play a unit, they must play it to a battlefield they control. Example: Rek’Sai, Swarm Queen is a unit that reads “When I attack, you may reveal the top 2 cards of your Main Deck. You may banish one, then play it. If it is a unit, you may play it here. Recycle the rest.” The “you may play it here,” portion of this ability is not a mandatory requirement, because the player isn’t required to play the unit to that location.

355.17.a, new in 2026-10-09:

> If there are multiple mandatory requirements that do not conflict, players must make a choice that will satisfy those mandatory requirements. Any individual group of such complementary mandatory requirements that contains as many non-contradictory mandatory requirements as possible forms a set. If there are two or more sets of mandatory requirements that are mutually contradictory, choose one of those sets and ignore the rest. Example: Here to Help is played from facedown at Targon’s Peak. Its controller chooses to play a Dune Drake from hand. The other battlefield is Dragon Roost. When finalizing Dune Drake, they choose to pay the [A][A] additional cost from Dragon Roost. There are two competing mandatory requirements here: playing Dune Drake to Targon’s Peak, or playing it to Dragon Roost. Dune Drake’s controller must choose one of those requirements to satisfy, and ignore the rest. Example: If Here to Help were played from hand, and its controller controlled both battlefields, if they paid the [A][A] additional cost, they would have no choice but to play Dune Drake to Dragon Roost as it would satisfy both mandatory requirements.

355.17.b, new in 2026-10-09:

> If there are one or more restrictions on choices being made during this process, those restrictions must be followed. Failure to do so means the card will fail to finalize. Example: Perched Grimwyrm is a unit that reads “Play me only to a battlefield you conquered this turn.” If a player plays Perched Grimwyrm via Here to Help and they haven’t conquered a battlefield this turn, Perched Grimwyrm will fail to finalize. Although Here to Help presents a mandatory requirement, Perched Grimwyrm’s restriction on being played overrides it. Example: Mageseeker Warden is a unit that reads in part “While I'm at a battlefield, opponents can only play units to their base.” If a player attempts to play a Perched Grimwyrm to a battlefield they’ve conquered this turn while their opponent controls a Mageseeker Warden at a battlefield, the Perched Grimwyrm will fail to finalize.

811.1.d.5 (2026-07-16 811.1.d.3, same), the other side's paragraph:

> If a hidden spell or a play effect of a hidden permanent causes you to play a unit, you must choose to play that unit at that battlefield.

The ruling's reasons, each on the words above:

1. 811.1.d names the whole group restrictions, twice: the choices are "restricted to the battlefield
   where it was hidden", and a spell with no valid targets "under these restrictions" cannot be
   played.
2. 811.1.d.1.a says 811.1.d.1 "overrides the normal restriction that gear have in only being allowed
   to be played to base". Under 355.17.b a mandatory requirement never overrides a restriction; the
   Grimwyrm example says the opposite happens ("Perched Grimwyrm’s restriction on being played
   overrides it"). A rule that overrides a restriction therefore is not a mandatory requirement.
3. 355.17.b's second example names the Warden's "only" as a restriction that makes a conflicting
   play fail to finalize. A hidden permanent played from facedown meets the same conflict: 811.1.d.1
   allows only that battlefield, the Warden allows only base (054.2), and no location meets both.

The other side, recorded and not followed: 811.1.d.5 sits under the same 811.1.d and says "must",
and 355.17.a's Here to Help example at Targon’s Peak treats the battlefield a facedown spell was
played at as a mandatory requirement. That example names no paragraph, and 811.1.d.5 governs a unit
that a hidden card's effect plays, not the hidden card's own play. Read as a mandatory requirement,
811.1.d.1 would give way to the Warden and the unit would be played to base.

That second outcome is R38's for a different card: on #11, R38 = A plays a unit chosen by
`SFD-111 Here to Help` to base under the Warden, because Here to Help's "to a battlefield you control"
is a 355.17 mandatory requirement and the Warden a 355.17.b restriction that base satisfies. R40 puts
811.1.d.1 on the other side of that line, so the two rulings do not collide: Here to Help's own text
is a requirement, the hidden card's own play is restricted.

What failing to finalize does is 358.5, read through 358.1 (both changed in 2026-10-09; 358.1 now
names restrictions):

> Check that the card made appropriate choices. Example: If the card chose targets, ensure that the targets are legal. Example: If the card made choices that had restrictions or requirements, ensure that restrictions were followed and that the requirements were met as appropriate. See rule 355. Make Relevant Choices for more information.

> If any of the above checks fail, the actions taken in this process are undone, any effects that those actions caused to occur are treated as having never happened, and the action is cancelled.

So the attempted play is undone and the unit stays where it was, face down at its battlefield. Its
owner did reveal it on the way to the Chain (422.4); 358.5 treats the effects as never having
happened, but a player who saw it saw it. That is an inference on information, not a game state, and
the entry does not stand on it.

## The steps on 2026-10-09

1. **Play the Mageseeker Warden to a battlefield.** 355.2 and 355.2.a (same) let a unit go to base or a
   battlefield its controller controls. From then on a hidden unit of theirs already face down cannot
   be played (R40, above). One played from hand under 811.3 (same, *"Instead of being hidden, a card
   with Hidden may be played for its cost as normal, at its normal timing with no restrictions on
   targeting."*) goes to base, which the Warden allows. In a Duel, 487.4 (2026-07-16 485.4, same)
   *"Battlefield Count: 2"*, 107.3.b *"Each Facedown Zone has a maximum occupancy of one card."* and
   107.3.c *"Cards can only be placed in or occupy the Facedown Zone if the controller of the card
   also controls the associated Battlefield."* (both same) cap the stranded units at one per
   battlefield they control. **Holds.**
2. **Play Noxus Saboteur to your base.** Nothing changed. **Holds.**
3. **Standard Move him into the enemy battlefield with their facedown card.** 144.4.a (same):
   *"Units may move from their Base to a Battlefield."* 312.2.a (same) gives the opponent priority
   only *"When the turn is in a Neutral Open State during their Main Phase."* **Holds.**
4. **The Combat is staged and opened; Step 1 is the Combat Showdown.** 323.8 (2026-07-16 323.9,
   changed only in its step numbering):

   > 7. Mark a Combat as Staged at each Battlefield that Contested was applied to that have Units present controlled by opposing players, and that has no ongoing Combat.

   323.12 (2026-07-16 323.13, same):

   > 10. If the current state is a Neutral Open State and one or more Combats are Staged at Battlefields, the Turn Player chooses one of those Battlefields. Combat begins there.

   466 (2026-07-16 464, same): *"Step 1: The Combat Showdown Step"*. This is the first window in which
   their facedown card has the Reaction timing 811.6 gives it, and the Saboteur stands there: under
   R39 and R33 = A it cannot be played. 811.6's new "the turn after it is hidden" does not open an
   earlier window, because the card was hidden on one of their turns before this one. **Holds.**
5. **Resolve the combat; a surviving garrison recalls him.** 467.2.c (2026-07-16 465.2.c, same):

   > Starting with the Attacker, each player assigns an amount of damage equal to their summed Might among the other's Units.

   468.1.a.2 (2026-07-16 466.1.a.2, changed only in its cross-reference):

   > Insert “3d. Recall Attackers present at the Battlefield if Defenders are still present.” See rule 456. Recalls for more information.

   A conquest instead removes their facedown card unplayed, under 468.5.c (quoted above). **Holds.**

The "here" of the Saboteur is read from his location and checked on execution, 359.3.f.1 (same) and
359.3.f.2 (changed in 2026-10-09: it adds Yasuo examples, one played from facedown):

> Some information used by abilities is referenced from the source of those abilities, or from one or more targets of a spell or ability. This can usually be recognized by the presence of words like “here,” “my,” or “its.”

> Information referenced in an instruction in this way will be checked on execution of the instruction, unless specified otherwise by the effect. Examples: A player moves Yasuo, Remorseful to an occupied enemy battlefield and initiates combat there. In reaction to the Yasuo, Remorseful attack trigger, their opponent plays Fight or Flight from facedown targeting Yasuo, moving him back to base. When the attack trigger resolves, “here” is no longer the battlefield where combat is ongoing and the attack trigger mistargets. In reaction to a Yasuo, Remorseful attack trigger, an opponent plays Stupefy targeting Yasuo. When Yasuo’s attack trigger resolves, it will deal damage equal to his current Might of 5.

That is the entry's "What refutes it" notable (Gust or Rebuke bounce him, then the card is played),
now with Riot's own example of the same shape. It is unchanged.

## What the entry changes

- `rulesVersion` 2026-10-09, by `node scripts/remap-rules.mjs --run '#868'`, which moved its twelve
  renumbered citations by text identity and wrote `data/rules-remap-2026-10-09/warden-saboteur-hidden-lock.json`.
  The remap reads its 811.5.a citation through the R39 row in `data/rereads/core/811.5.a.json`, which
  lists this entry alone; any other 2026-07-16 citer stays pinned.
- The R33 notable's #865 bracket is replaced by the R39 reading; step 1 cites R40 and 355.17.b, a
  paragraph new in 2026-10-09 that `CITE_NEW` in `scripts/rules-editions.mjs` lets this entry cite.
- `walkedVersion` stays 2026-07-16, as for the 505.2 re-walks of #810 to #812: the remap moved the
  entry, and this walk is its source.

Verdict: holds — verified on 2026-10-09, on R39 (Saboteur half) and R40 (Warden half).
