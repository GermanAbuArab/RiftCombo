# 2026-12-02 — Re-walk of `warden-saboteur-hidden-lock` against 10-09 Core 811.5.a (#865)

2026-10-09 rewrote Core 811.5.a. The 2026-07-16 text made [Hidden] a characteristic "independent of
the state of being facedown"; the 2026-10-09 text takes it away from a facedown card. #844 re-walked
the one entry that cited the paragraph and left a no-row record (`data/rereads/core/811.5.a.json`)
that holds any later 07-16 citer. `warden-saboteur-hidden-lock`, a `verified` ENGINE of `OGN-070
Mageseeker Warden` and `OGN-018 Noxus Saboteur`, cited the paragraph nowhere. The #718 re-read
(`9e3182b`, #852) let its other citations move, and the remap took it to 2026-10-09 on numbers
alone. Its Saboteur half stands on R33 = A, which reads the Saboteur's "[Hidden] cards" as the
opponent's facedown hidden card. This walk reads the entry against the 10-09 text.

Card text is from `data/cards.json` (Riot's gallery API through `scripts/build-cards.mjs`). The rules
are `data/Riftbound-Core-Rules-2026-10-09.txt`, each paragraph quoted whole as `paragraphs()` in
`scripts/rules-editions.mjs` prints it, with its 2026-07-16 number where it moved; every paragraph
quoted here has the same text in `data/Riftbound-Core-Rules-2026-07-16.txt` but 811.5.a, 811.6, the
split 323.7, the new 811.1.d.3, and, in "The Warden half", 355.17, the new 355.17.a and 355.17.b, and
811.1.d.5 (07-16 811.1.d.3), each marked where it is quoted. The FAQ is `data/Riftbound-FAQ-Origins-2025-10-16.txt`.

Walked 2026-12-02 (UTC). The file name carries 2026-12-03, the date #865 fixed for it.

## The cards

`OGN-018 Noxus Saboteur`, Fury unit, 3 Energy, Might 3, tags Trifarian, Noxus. No erratum in
`data/errata.json`:

> Your opponents' [Hidden] cards can't be revealed here.

`OGN-070 Mageseeker Warden`, Calm unit, 6 Energy, 1 Power, Might 5:

> While I'm at a battlefield, opponents can only play units to their base.
> While I'm at a battlefield, spells and abilities can't ready enemy units and gear.

## The rules

811.5 (same in both editions):

> Hidden, and whether or not a card has Hidden, is a characteristic of the card and may be checked or referenced by other Game Effects.

811.5.a, 2026-07-16:

> This is independent of the state of being facedown.

811.5.a, 2026-10-09:

> This is true as long as the card is not facedown. A facedown card is not a card with Hidden.

422.4 (2026-07-16 421.4), the reveal the Saboteur forbids:

> If a facedown card would change zones or if the game ends, its owner reveals it to all players. See rule 128. Privacy for more information.

422.3 (2026-07-16 421.3):

> Cards that are facedown at Battlefields have their gameplay properties and permissions defined by the effect that put them there. Example: Cards that players Hide with the Hidden keyword can be Played for [0] on any subsequent turn as a property of the Hidden keyword.

129.4 and 355.9.a.3 (same), what "facedown" is:

> The term facedown is used to describe the state during regular play of having a card's back side presented on the Board. A facedown card’s front side is considered Private Information.

> “Facedown card” refers to a card in a Facedown Zone unless specified otherwise.

811.1.b (same):

> It is functionally short for "While this card is in your hand or in your Champion Zone on your turn during an Open State, you may pay [A] to hide this facedown at a battlefield you control that doesn't already have a facedown card hidden there for as long as you control that battlefield. Beginning on the next turn, this gains [Reaction] and you may play this, ignoring its base cost."

811.1.c.3 (same):

> Playing a card from facedown (or "from Hidden") does open a chain.

811.1.d.1 (same):

> A hidden permanent must be played to that battlefield.

811.1.d.3, new in 2026-10-09 (#718's split row), its third example:

> Example: A spell reads in part “The next unit you play this turn can be played to any battlefield.” After playing that spell, a player plays Blastcone Fae from facedown to a battlefield other than the one where it was hidden. Blastcone Fae’s play effect must choose targets from among units at the battlefield Blastcone Fae was played to, not the one it was played from.

811.6, 2026-10-09 (#718 row; 2026-07-16 has no "the turn after it is hidden"):

> A card that is Hidden gains Reaction the turn after it is hidden while facedown or played from facedown, and may be played any time a card with Reaction may be played as a result.

The two paragraphs that trash an opponent's facedown cards. 468.5.c (2026-07-16 466.5.c, same):

> Remove all Hidden cards from this Battlefield that do not share a controller with the Battlefield.

323.6.a, the hidden-card sentence of 2026-07-16 323.7, word for word (#656's split row):

> Remove all Hidden cards from all Battlefields that are not controlled by the same player and place them in their owner's Trash.

R33's paragraphs (same in both editions). 002, 054.1, 054.2, 055:

> Card text supersedes rules text. Whenever a card fundamentally contradicts the rules, the card's indication is what is true.

> Cards that forbid actions or effects, as a broad method of determination, supersede cards that allow or permit that same action or effect.

> If a card specifies that an action can “only” be performed under certain circumstances, it cannot be performed under any other circumstances.

> When executing card text, do as much as you can, ignoring impossible instructions.

107.3.c and 107.3.e (same), where the Saboteur can meet a facedown card:

> Cards can only be placed in or occupy the Facedown Zone if the controller of the card also controls the associated Battlefield.

> Facedown Zones are not locations.

359.3.f.1 (same), what "here" reads:

> Some information used by abilities is referenced from the source of those abilities, or from one or more targets of a spell or ability. This can usually be recognized by the presence of words like “here,” “my,” or “its.”

The Origins FAQ, on Pack of Wonders:

> Pack of Wonders can choose a friendly gear, a friendly unit, or a friendly facedown card hidden at a battlefield.
> It cannot return a card with the [Hidden] keyword from anywhere else, such as a player’s trash.
> To make that clearer, it’s receiving minor errata to say “facedown card” rather than “[Hidden] card.”

And on Teemo, Strategist:

> Teemo counts cards that have the Hidden keyword, but not cards that mention Hidden but don’t actually have it.
> Ember Monk and Noxus Saboteur do not have the Hidden keyword.

## The Saboteur half on the 10-09 words

R33 (#11, ruled A on 2026-09-06) answered one question: given that playing a hidden card makes its
owner reveal it, does the Saboteur's "can't be revealed" stop the play? A: yes, 054.1 makes the
prohibition beat the permission 811.1.b grants. It did not ask whether the hidden card is one of
"Your opponents' [Hidden] cards", because under 2026-07-16 811.5.a it plainly was: the card has the
keyword and that is *"independent of the state of being facedown"*.

Under 2026-10-09 it is not, on the words. The reveal is 422.4's, and 422.4 makes it while a facedown
card *"would change zones"*: before the zone change, with the card still in its Facedown Zone. By
355.9.a.3 a card in a Facedown Zone is a "Facedown card", and 10-09 811.5.a says *"A facedown card is
not a card with Hidden."* So at the one moment the Saboteur could act, the card he would stop is not
a [Hidden] card, and on the literal reading he forbids nothing.

Every other ordering of the same cards was tried, and none finds the Saboteur a target on 10-09's
words:

- The Saboteur meets an opponent's facedown card only at a battlefield they control (107.3.c), which
  he reaches by moving in. A conquest removes their facedown cards (468.5.c, 323.6.a); a recall
  sends him home (468.1.a.2). He never stands there while they hide.
- A card removed by 468.5.c or 323.6.a also changes zones from facedown, so its 422.4 reveal is of a
  facedown card too.
- A [Hidden] card they play from hand under 811.3 is played face up, from a hand, so it is not a
  facedown card revealed "here".
- The pool's reveal effects (39 rows of `data/corpus_flat.txt` match `reveal`, case-insensitive; read
  2026-12-02) reveal hands and the tops of decks. Those cards keep [Hidden] under 10-09 (not facedown,
  129.4), but a hand or a deck is not at the Saboteur's battlefield, so they are not revealed "here"
  (359.3.f.1 reads "here" from the source). That is an inference; no paragraph says a hand is not
  "here".

## The other reading

Against the words, the rules themselves still call an opponent's facedown cards "Hidden cards": both
paragraphs that trash them, 468.5.c and 323.6.a, are unchanged in 10-09. Read with 811.5.a's
meaning, 323.6.a would trash a face-up [Hidden] unit standing at a battlefield its controller does not
control, an attacker mid-combat, and would leave the facedown cards it exists to remove; that is an
inference, and it is why the rules' "Hidden cards" can only mean the facedown ones. 10-09 811.6 gives Reaction to *"A card that
is Hidden"* *"while facedown"*. #844 read that as the state of having been hidden and not as the
keyword, and the same reading answers 468.5.c and 323.6.a. But the Saboteur's "[Hidden] cards" can
be read the same way, and then 811.5.a does not reach it. On the literal reading the card does
nothing at all, and 002 (*"Card text supersedes rules text"*) is the argument this project already
used for R28 and for R33's own A side. The Saboteur was printed in Origins under the 07-16 meaning
and Riot has not errata'd it.

The FAQ cuts both ways. Riot errata'd Pack of Wonders from "[Hidden] card" to "facedown card" to
make clear it cannot reach a card with the keyword anywhere else, which shows Riot keeps the two
apart in printed text; it errata'd no Saboteur. Its Teemo answer, "Noxus Saboteur do not have the Hidden keyword", is
about the Saboteur's own keyword and does not read his text.

## The question, posted on #865 (no R number; the thinker moved it to #868)

Under 2026-10-09 811.5.a, does Noxus Saboteur's "Your opponents' [Hidden] cards can't be revealed
here" still stop an opponent's facedown hidden card from being played at his battlefield?

- A' (holds): yes. "[Hidden] cards" names the hidden cards as the rules' own 468.5.c and 323.6.a do,
  and the literal reading makes the card dead letter, which 002 does not allow. R33 = A then applies
  unchanged, and the entry moves to 10-09 with its walk once the Warden half's own 10-09 question
  (below) is settled too.
- B' (fails): no. 10-09 811.5.a is explicit, the reveal of 422.4 is of a card still facedown, and Riot
  already distinguishes "[Hidden] card" from "facedown card" in printed text (the Pack of Wonders
  erratum, and "facedown card" printed on OGN-101 Mushroom Pouch and on the later UNL-014, UNL-053 and
  RAD-109). The entry then
  collapses to its Warden half, as the R33 notable says a ruling against it would, and that half is
  itself open on 10-09 (below).

## The Warden half

It reads no [Hidden] check, so 811.5.a does not touch it. The Warden's text is "opponents can only
play units to their base", and a card lying face down is not a unit: 422.3 gives it only the
properties and permissions of the effect that hid it. The play is what makes it one. Step 1 of
Playing Cards, 354: *"Move the card from its current zone to the Chain."* That is a zone change,
so 422.4 reveals it as it leaves the Facedown Zone, and only after that does 355.2 choose where it
enters: *"For Units, choose a valid Location where that Unit will enter upon being Played."* The
choice the Warden restricts is made for a revealed unit card, so his text reaches it. 354, 355.2,
422.3, 422.4, 811.1.d.1 (*"A hidden permanent must be played to that battlefield."*) and 054.2 read
the same in both editions.

That is the 07-16 walk, and it does not carry to 10-09 by itself, because 10-09 rewrote 355.17 and
added 355.17.a and 355.17.b, all on the choices of that same step.

355.17, 2026-07-16 (another rule; 10-09 moved this text to 355.18):

> If a spell or ability requires one or more players to make choices that are not outlined in this section, they are made on resolution.

355.17, 2026-10-09:

> If a Game Effect has introduced a mandatory requirement on any of these choices, that mandatory requirement must be followed if possible. A mandatory requirement is one that specifies what choice can be made or how that choice is made, but doesn't specifically disallow other game states. Example: Here to Help is a spell that reads in part “You may play a unit from your hand to a battlefield you control.” If its controller decides to play a unit, they must play it to a battlefield they control. Example: Rek’Sai, Swarm Queen is a unit that reads “When I attack, you may reveal the top 2 cards of your Main Deck. You may banish one, then play it. If it is a unit, you may play it here. Recycle the rest.” The “you may play it here,” portion of this ability is not a mandatory requirement, because the player isn’t required to play the unit to that location.

355.17.a, new in 2026-10-09:

> If there are multiple mandatory requirements that do not conflict, players must make a choice that will satisfy those mandatory requirements. Any individual group of such complementary mandatory requirements that contains as many non-contradictory mandatory requirements as possible forms a set. If there are two or more sets of mandatory requirements that are mutually contradictory, choose one of those sets and ignore the rest. Example: Here to Help is played from facedown at Targon’s Peak. Its controller chooses to play a Dune Drake from hand. The other battlefield is Dragon Roost. When finalizing Dune Drake, they choose to pay the [A][A] additional cost from Dragon Roost. There are two competing mandatory requirements here: playing Dune Drake to Targon’s Peak, or playing it to Dragon Roost. Dune Drake’s controller must choose one of those requirements to satisfy, and ignore the rest. Example: If Here to Help were played from hand, and its controller controlled both battlefields, if they paid the [A][A] additional cost, they would have no choice but to play Dune Drake to Dragon Roost as it would satisfy both mandatory requirements.

355.17.b, new in 2026-10-09:

> If there are one or more restrictions on choices being made during this process, those restrictions must be followed. Failure to do so means the card will fail to finalize. Example: Perched Grimwyrm is a unit that reads “Play me only to a battlefield you conquered this turn.” If a player plays Perched Grimwyrm via Here to Help and they haven’t conquered a battlefield this turn, Perched Grimwyrm will fail to finalize. Although Here to Help presents a mandatory requirement, Perched Grimwyrm’s restriction on being played overrides it. Example: Mageseeker Warden is a unit that reads in part “While I'm at a battlefield, opponents can only play units to their base.” If a player attempts to play a Perched Grimwyrm to a battlefield they’ve conquered this turn while their opponent controls a Mageseeker Warden at a battlefield, the Perched Grimwyrm will fail to finalize.

811.1.d.5, 2026-10-09 (the text of 07-16 811.1.d.3, renumbered):

> If a hidden spell or a play effect of a hidden permanent causes you to play a unit, you must choose to play that unit at that battlefield.

The Warden's "only" is a restriction, and 10-09 says so in his own name: 355.17.b's second example
plays a Perched Grimwyrm against a Mageseeker Warden and it fails to finalize, the outcome 355.17.b
gives a restriction. The same paragraph's first example puts a restriction over a mandatory
requirement: "Although Here to Help presents a mandatory requirement, Perched Grimwyrm’s restriction
on being played overrides it." What decides the Warden half on 10-09 is which kind 811.1.d.1 is:

- As a restriction, the Warden half holds, now on a paragraph of its own. 811.1.d calls these choices
  *"restricted to the battlefield where it was hidden"*. Two restrictions that no location meets
  together leave the card unable to finalize, as the Grimwyrm under the Warden in 355.17.b's second
  example does, so it is not played.
- As a mandatory requirement, the Warden half stops nothing. 811.1.d.1's wording is "must be played
  to that battlefield". 355.17.a's first example counts "playing Dune Drake to Targon’s Peak", the
  battlefield Here to Help was played from facedown at, as one of two "competing mandatory
  requirements". The example names no paragraph. On its words, the one that puts the Drake at Targon's
  Peak is 811.1.d.5, a "must" paragraph under the same 811.1.d as 811.1.d.1. The rules never class
  811.1.d.1 itself, so reading it as a mandatory requirement too is an analogy. A mandatory
  requirement is followed only "if possible", and the restriction overrides it (355.17.b's first
  example). Base, unlike the Grimwyrm's conquered battlefield, is a location the Warden's restriction
  allows. So the unit would be played to base at no cost (422.3's example: "can be Played for [0]"),
  and would reach their battlefield a turn late, like any unit played to base.

This walk does not choose between them. The Warden half is walked on 07-16 only. The question is
posted on #865 with the Saboteur's, and the thinker moved both to #868.

One 10-09 addition was read for it. 811.1.d.3's third example lets a card's text send a unit played
from facedown to *"a battlefield other than the one where it was hidden"*. That example grants a
wider destination. The Warden only narrows one (*"can only play units to their base"*, 054.2), and a
facedown unit whose rules allow only that battlefield and whose opponent's Warden allows only base has
no legal destination. This walk does not read the example as letting the Warden turn the play into a
play to base. It is posted with the question for the ruling to confirm.

## Teemo and Diana

The issue asked whether either reads a FACEDOWN card as a card with [Hidden]; each was read step by
step against 10-09 811.5.a.

`teemo-strategist-swift-scout-hidden-flood` (verified, 07-16): step 1 builds the deck, step 2 hides
Evelynn from hand (Swift Scout's *"hide a card with [Hidden]"* reads her in hand, not facedown), step 3
plays her from facedown on 811.1.b's grant, step 4 is the Contested combat, step 5 counts [Hidden] on
the five cards revealed from the Main Deck (not facedown, 129.4, 355.9.a.3), step 6 repeats. Notables
5 and 6 touch facedown cards: the ambush takes [Reaction] from 811.1.b, and 323.7 trashes them. No
step or notable needs [Hidden] on a facedown card, so no citation was added.

`diana-lunari-showdown-scry` (verified, 07-16): steps 1 to 5 (play Diana, bank 1 Energy, open the
showdown, Predict, reveal the top card) never read [Hidden]; `grep -c -i hidden` on the entry prints
0. No citation was added.

## Out of scope

- Whether R33 = A also stops a 468.5.c or 323.6.a removal (a reveal of a facedown card that is not a
  play) is a question about R33 itself, not about 811.5.a, and the entry does not stand on it.
- The entry keeps the 07-16 numbers and the walk it had before the #852 move; nothing else in it was
  re-walked.

Verdict: needs a reading — held on 2026-07-16 (verified 2026-07-16 2026-07-16), 811.5.a cited in
the R33 notable, the question on #865 with readings A' and B' (moved to #868).
