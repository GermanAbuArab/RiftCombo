# 2026-12-02 — Re-walk of `guerilla-warfare-ava-achiever-hidden-outside-facedown` against 10-09 Core 811.5.a (#844)

2026-10-09 rewrote Core 811.5.a. The 2026-07-16 text made [Hidden] a characteristic "independent of
the state of being facedown"; the 2026-10-09 text takes it away from a facedown card. The #718
re-read gave the paragraph no row (`data/rereads/core/811.5.a.json`), so its one citer stayed on
2026-07-16 with the pin `core 811.5.a deleted in 2026-10-09`. That citer is
`guerilla-warfare-ava-achiever-hidden-outside-facedown`, a `verified` ENGINE of `OGN-264 Guerilla
Warfare` and `OGN-107 Ava Achiever` whose name, first notable and step 2 are the 07-16 reading. This
walk reads every step of the entry against the 10-09 text.

Card text is from `data/cards.json` (Riot's gallery API through `scripts/build-cards.mjs`). The rules
are `data/Riftbound-Core-Rules-2026-10-09.txt`; each paragraph is quoted whole as `paragraphs()` in
`scripts/rules-editions.mjs` prints it, with its 2026-07-16 number where it moved
(`docs/rules-diff/2026-07-16-to-2026-10-09.md`; the 07-16 number is the paragraph with the same text
in `data/Riftbound-Core-Rules-2026-07-16.txt`). The FAQ is `data/Riftbound-FAQ-Origins-2025-10-16.txt`.

Walked 2026-12-02 (UTC). The file name carries 2026-12-03, the date #844 fixed for it.

## The cards

`OGN-264 Guerilla Warfare`, Mind/Chaos spell, 2 Energy, 1 Power, Signature, tag Teemo:

> Return up to two cards with [Hidden] from your trash to your hand. You can hide ignoring costs this turn.

`OGN-107 Ava Achiever`, Mind unit, 5 Energy, tag Yordle:

> When I attack, you may pay :rb_rune_mind: to play a card with [Hidden] from your hand, ignoring its cost. If it's a unit, play it here.

The other readers of "a card with [Hidden]" in the pool, from the sweep below:

`OGN-121 Teemo, Strategist`, Mind unit:

> [Hidden] (Hide now for :rb_rune_rainbow: to react with later for :rb_energy_0:.)
> When I defend, choose an enemy unit here and reveal the top 5 cards of your Main Deck. Deal 1 to that unit for each card with [Hidden] revealed this way, then recycle the revealed cards.

`OGN-263 Swift Scout`, Mind/Chaos legend (reprint `OGN-307`):

> You may pay :rb_energy_1: to hide a card with [Hidden] instead of :rb_rune_rainbow:.
> :rb_energy_1:, :rb_exhaust:: Put a Teemo unit you own into your hand from your Champion Zone or the board.

`RAD-103 Gutter Guardian`, Chaos unit:

> [Hidden] (Hide now for :rb_rune_rainbow: to react with later for :rb_energy_0:.)
> [Show Off] a card with [Hidden]. (As you play me, you may reveal such a card from hand or pick another friendly one on the board.)
> When you play me, if you showed off, [Add] :rb_rune_rainbow:.

## The rules

811.5 (same number and text in 2026-07-16):

> Hidden, and whether or not a card has Hidden, is a characteristic of the card and may be checked or referenced by other Game Effects.

811.5.a, 2026-07-16, the text the entry was walked on (#191):

> This is independent of the state of being facedown.

811.5.a, 2026-10-09:

> This is true as long as the card is not facedown. A facedown card is not a card with Hidden.

What "facedown" is. 129.4 (same):

> The term facedown is used to describe the state during regular play of having a card's back side presented on the Board. A facedown card’s front side is considered Private Information.

355.9.a.3 (same):

> “Facedown card” refers to a card in a Facedown Zone unless specified otherwise.

107.3.b (same):

> Each Facedown Zone has a maximum occupancy of one card.

129.3 (same):

> The back side of a card is presented to conceal information for Private and Secret information cards. For example, cards in the Main Deck and cards in hand have their back side presented.

130.5 and 130.6 (same):

> The term face up is used to describe the state during regular play of having a card's front face presented

> Cards are considered to be Public Information while in this state, even if obscured by other cards in a pile. Example: The Trash is Public Information because all cards there have their front face presented even while stacked.

108.2.d and 108.7.c (same):

> Cards in a player's Trash are Public Information. See rule 128. Privacy for more information.

> The cards in a player's hand are Private Information.

108.4.c (same), the one place the rules put "face-down" on a zone that is not on the Board:

> Primarily houses the face-down Main Deck during gameplay.

Hiding. 422.1 (2026-07-16 421.1):

> Hiding a card is the act of placing a card facedown at a Battlefield you control.

422.2.a (2026-07-16 421.2.a):

> The Hidden keyword allows a player to pay a cost to Hide a card any time they have a Hidden card in their hand or Champion Zone and meet the prerequisites. See rule 811. Hidden for more information.

422.3 (2026-07-16 421.3):

> Cards that are facedown at Battlefields have their gameplay properties and permissions defined by the effect that put them there. Example: Cards that players Hide with the Hidden keyword can be Played for [0] on any subsequent turn as a property of the Hidden keyword.

811.1.b (same):

> It is functionally short for "While this card is in your hand or in your Champion Zone on your turn during an Open State, you may pay [A] to hide this facedown at a battlefield you control that doesn't already have a facedown card hidden there for as long as you control that battlefield. Beginning on the next turn, this gains [Reaction] and you may play this, ignoring its base cost."

811.1.c.1 (same):

> Hide is not a subset of Play.

Playing a card with Hidden. 811.3 (same):

> Instead of being hidden, a card with Hidden may be played for its cost as normal, at its normal timing with no restrictions on targeting.

811.1.d (reworded: 2026-07-16 "from Hidden" is "from facedown"; #718 row):

> Some choices made while playing a card from facedown are restricted to the battlefield where it was hidden. A card cannot be played from facedown if it is a spell with no valid targets under these restrictions. See rule 355.6. Targeting for more information.

811.1.d.1 (same):

> A hidden permanent must be played to that battlefield.

2026-07-16 811.1.d.2 is split in two in 2026-10-09 (#718's split row). The spell half, 811.1.d.2, whole with its example:

> If a hidden spell chooses any targets, those targets must be chosen from among options at the battlefield it was played from, unless it explicitly restricts targeting in such a way that makes this impossible. Example: Emperor’s Divide is a spell with hidden that reads in part “Move any number of friendly units at a battlefield to their base.” When this spell is played from facedown, all units chosen for the spell must be located at the same battlefield it was played from.

The permanent half, 811.1.d.3, its rule sentence (the three examples are Blastcone Fae, Tideturner and a "can be played to any battlefield" spell, none of them in this entry):

> If a play effect of a hidden permanent chooses any targets, those targets must be chosen from among options at the battlefield it was played to, unless the ability explicitly restricts targeting in a way that makes this impossible.

811.6 (reworded, #718 row) and 811.6.a (same):

> A card that is Hidden gains Reaction the turn after it is hidden while facedown or played from facedown, and may be played any time a card with Reaction may be played as a result.

> The property is granted to the card in its facedown state, and is not publicly known.

811.4 (same):

> Multiple instances of Hidden are redundant.

359.3.f.2, reworded (10-09 adds "unless specified otherwise by the effect" and says "from facedown" for "from hidden" in the example), its rule sentence:

> Information referenced in an instruction in this way will be checked on execution of the instruction, unless specified otherwise by the effect.

487.4 (2026-07-16 485.4), under 487 "1v1 (Duel)":

> Battlefield Count: 2

Deck construction. 103.3.d.1 (2026-07-16 103.2.d.1), 103.3.d.2 (2026-07-16 103.2.d.2), 103.2.b (2026-07-16 103.1.b):

> Regardless of name, a deck may only contain a sum total of 3 Signature cards.

> All of the Signature cards must have the Champion tag that corresponds to the Champion Legend of the deck.

> This will dictate the Domain Identity of the deck.

## What 10-09 811.5.a changes: a card that is facedown, and nothing else

10-09 811.5.a removes [Hidden] from a card only while it is facedown. Facedown is a Board state:
129.4 defines it as *"having a card's back side presented on the Board"*, and 355.9.a.3 makes a
"Facedown card" a card in a Facedown Zone, the one-card zone of 107.3.b. So a card in the trash, in
hand or in the Main Deck is not facedown, and keeps [Hidden] under 10-09 exactly as under 07-16.

That is an inference from 129.4 and 355.9.a.3; no 10-09 paragraph says in so many words that a card
in hand is not facedown, and 129.3 says hand and deck cards present their back side. The second
instrument is 422.2.a and 811.1.b, the same in both editions (for the hand; the Main Deck is the
108.4.c note under "Out of scope", and this entry does not read the deck): the Hidden keyword is used *"any time
they have a Hidden card in their hand"*, and 811.1.b's hide runs *"While this card is in your hand"*.
If a card in hand were facedown, 10-09 811.5.a would take [Hidden] off every card in every hand and the
keyword could never be used. The rules cannot mean that, so the hand is not facedown.

A card that IS facedown loses [Hidden] under 10-09, and its play from facedown does not need it: 422.3
puts its *"gameplay properties and permissions"* on *"the effect that put them there"*, the Hidden
keyword it was hidden with, and 811.6.a grants Reaction *"to the card in its facedown state"*. The
Origins FAQ (2025-10-16, under the earlier rules) already kept the two apart for Pack of Wonders: it
gave the card a minor erratum from "[Hidden] card" to "facedown card", because the printed words also
reached a card with the keyword in the trash. That erratum was for clarity, not for 811.5.a, so it is
consistent with 10-09 and is not evidence for it.

10-09 811.6 opens *"A card that is Hidden gains Reaction"*, and gives that card Reaction *"while
facedown"*, which reads at first like a facedown card with [Hidden]. This walk reads "is Hidden" as
the state of having been hidden (422.1's act, 811.1.b's *"hide this facedown"*). It does not read it
as 811.5's characteristic "has Hidden", the keyword, which is what 811.5.a takes off a facedown card.
811.6.a says where the Reaction lives: *"The property is granted to the card in its facedown state"*.
That is a property of the state, as 422.3 has it, not of the keyword. On that reading the two
paragraphs do not collide. It is a reading, and no step of this entry turns on it: nothing here reads
[Hidden] on, or plays, a facedown card. The entry quotes 811.6 only for its Riot source.

## The entry, step by step

1. *"Play Hidden cards normally or from face down over the early turns; they end in the trash."* No
   rule here reads [Hidden]. A spell resolves to the trash and a unit dies to it; either way the card
   ends face up (130.6). Holds.
2. *"Play Guerilla Warfare ... so it can pick up to two of them."* Guerilla Warfare reads [Hidden] on
   cards in the trash. 130.6 presents every trash card's front face, 108.2.d makes them Public
   Information, and no trash card is on the Board or in a Facedown Zone, so 10-09 811.5.a's condition,
   *"as long as the card is not facedown"*, is met for every one of them. Under 07-16 they kept
   [Hidden] because it was independent of facedown; under 10-09 they keep it because they are not
   facedown. Same answer, new reason. Holds; the step is rewritten to the 10-09 reason.
3. *"Its second clause waives the hide cost ... at most one per battlefield."* The card returned to
   hand is not facedown, so it is *"a Hidden card in their hand"* (422.2.a) and 811.1.b lets it be
   hidden on your turn in an Open State, at a battlefield you control with no facedown card there
   (107.3.b). Guerilla Warfare has no Action or Reaction, so it is played in your own Open State and
   the hide follows in the same turn. Once hidden it is facedown and, under 10-09, no longer a card
   with [Hidden]; nothing in this step reads [Hidden] on it after that, and its later play from
   facedown rests on 422.3 and 811.1.b, not on 811.5. Holds.
4. *"... when she attacks, pay one Mind Power to play it from hand ignoring its cost, and 811.1.d
   never confines it because it was not hidden."* Ava reads [Hidden] on a card in hand, which is not
   facedown (above), so it is a card with [Hidden] under 10-09. 10-09 811.1.d restricts choices made
   *"while playing a card from facedown"*; Ava plays from hand, so neither 811.1.d.1 nor either half of
   the split 811.1.d.2 (spell: 811.1.d.2; permanent's play effect: 811.1.d.3) has anything to bind,
   and 811.3 lifts targeting restrictions for a card with Hidden played *"Instead of being hidden"*.
   Ava's payload can be a spell or a permanent, so the entry now cites both halves. Holds.
5. *"If the payload is a unit, her own text places it at her battlefield, and 359.3.f.2 reads 'here'
   at execution."* 10-09 adds *"unless specified otherwise by the effect"*; Ava's text specifies
   nothing otherwise, so "here" is still read at execution. The Origins FAQ, under "What does “here”
   mean?":

   > Ava’s restriction of “here” is meant to apply only to units.

   Holds.

The prerequisites and the other notables, read against the same text:

- Guerilla Warfare is Signature and tagged Teemo, so 103.3.d.2 (07-16 103.2.d.2) forces the Teemo
  legend, `OGN-263 Swift Scout` (reprint `OGN-307`), Mind/Chaos; Ava is mono-Mind, inside that
  identity (103.2.b, 07-16 103.1.b); three Guerilla Warfare fill 103.3.d.1's three-Signature cap
  (07-16 103.2.d.1). `grep -c 'OGN-264\|OGN-107' data/legality.json` prints `0`. Holds, renumbered.
- The ceiling: 811.1.b hides one card per battlefield you control and 487.4 (07-16 485.4) puts two on
  a Duel table. Holds, renumbered.
- Guerilla Warfare's two halves (811.1.b, 811.1.c.1) and the three "play from face down" watchers
  (`UNL-023`, `OGN-167`, `SFD-121`): neither reads [Hidden] on a facedown card. Holds.
- 811.6 is in the entry's Riot quote only; no step uses its timing (step 3 hides, and nothing in the
  entry plays the hidden card on the turn it was hidden). The quote takes the 10-09 words.

## The readers, swept again

`grep -n -i -E '(card|unit)s? with \[hidden\]' data/corpus_flat.txt` prints five names, one more
than the 2026-09-09 sweep the entry's second notable quotes: `OGN-107` (line 120), `OGN-121` (134),
`OGN-263` (276), `OGN-264` (277) and `RAD-103` (438). By the zone each reads:

- `OGN-107 Ava Achiever`: hand. Not facedown. Unchanged.
- `OGN-121 Teemo, Strategist`: the top five of the Main Deck, revealed. Not on the Board, so not
  facedown by 129.4; the Origins FAQ (line 1280): *"Teemo counts cards that have the Hidden keyword"*.
  Unchanged (see the 108.4.c note below).
- `OGN-263 Swift Scout`: a card being hidden, which 422.2.a takes from hand or the Champion Zone.
  Unchanged.
- `OGN-264 Guerilla Warfare`: the trash. Face up. Unchanged.
- `RAD-103 Gutter Guardian`: shows off a card from hand, or *"another friendly one on the board"*. The
  board half is the one read in the pool that can land on a facedown card, and 10-09 811.5.a says a
  facedown card is not a card with [Hidden], so it cannot be shown off. `grep -l 'RAD-103'
  data/combos/*.json` prints one entry, `evelynn-in-control-blue-sentinel-hold` (`candidate`), which
  names Gutter Guardian only as a Hidden card to hide, not as a show-off. Nothing in this entry uses it.

So under 10-09 the four readers the entry names still read cards that are not facedown, and the
fifth is the one 10-09 narrows.

## The `811.5.a` re-read file

The #844 body asks for a `to`/`from`/`as` row in `data/rereads/core/811.5.a.json`. The contract of
those rows in `scripts/rules-editions.mjs` is *"Paragraphs Riot reworded in 2026-10-09 that a re-read
found to mean what they meant in 2026-07-16"*, and 811.5.a does not: Gutter Guardian's board pick,
and on the reading below Noxus Saboteur, read [Hidden] on a facedown card, where 07-16 and 10-09
disagree. A row would also move any later 07-16 citer
of 811.5.a without a walk. The file stays a no-row record, now `by: "#844"`, saying that its one
citer was re-walked by hand to 2026-10-09 and holds; hand-walked entries are outside the remap
(`test/rule-refs.test.ts`, "hand-walked" block), so no ledger row moves this entry.

## Out of scope, sized

- `OGN-018 Noxus Saboteur` prints *"Your opponents' [Hidden] cards can't be revealed here."*, and
  `warden-saboteur-hidden-lock` (`verified`, rulesVersion 2026-10-09, walkedVersion 2026-07-16)
  stands on R33 = A, that it forbids playing the opponent's facedown card there. Under 10-09 811.5.a a
  facedown card is not a card with [Hidden], which reads as Saboteur reaching no facedown card at all.
  Riot moved Pack of Wonders from "[Hidden] card" to "facedown card" and left Saboteur as printed. The
  Origins FAQ (line 1281) says only that Saboteur does not itself have the keyword.
  `teemo-strategist-swift-scout-hidden-flood` (07-16) and `diana-lunari-showdown-scry` (07-16) also
  use `OGN-018`. Sent to the thinker as its own issue; this walk does not re-read R33.
- 108.4.c calls the Main Deck "face-down". This walk reads that as the 129.3 back-side sense, not the
  129.4 Board state, which is what keeps Teemo, Strategist's count alive under 10-09. No step of this
  entry reads the deck; a re-walk of a Teemo, Strategist entry owns it.
- The other citers of the 811.1.d.2 split are #845, which names this entry out of its scope.
- `docs/status.md`'s walk index is not in #844's Change list and is not updated here.

Verdict: holds — `verified 2026-10-09`.
