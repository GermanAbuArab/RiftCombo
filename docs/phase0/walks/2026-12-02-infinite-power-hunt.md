# 2026-12-02 — An infinite-power route for the four needers that lost Lux's (#828)

Tournament Rules 505.2 at 2026-10-09 demoted `lux-infinite-power` to candidate (#810, walk
`docs/phase0/walks/2026-12-02-505-2-recycle-draw.md`, section 1). A composed line takes the worst status
of its pieces (`worst()` in `src/combos.ts`), so four entries that need `infinite-power` lost every
verified line. This document records the hunt for another producer inside their identity, and what it
found: **one route, entered as the candidate `empyrean-retreat-infinite-power`; no verified producer.**
The four needers therefore stay without a verified line until that candidate, or another route, is
hand-walked.

Card text is from `data/cards.json`. Rules are `data/Riftbound-Core-Rules-2026-10-09.txt` and
`data/Riftbound-Tournament-Rules-2026-10-09.txt`. Written 2026-12-02 on master `67cec7a`.

## The measurement

Each needer's verified multi-piece variants, from `generateVariants` over the catalogue at `67cec7a`
(a throwaway vitest file under `test/`, not committed; the script is the one in the issue body):

```
COUNT ashe-retreat-hand-strip 0
COUNT bottled-constellation-time-warp 1 bottled-constellation-time-warp+jhin-virtuoso-ekko-malzahar-vi
COUNT downstage-dramatics-lux-draws 1 downstage-dramatics-lux-draws+jhin-virtuoso-ekko-malzahar-vi
COUNT dragonstorm-brambleback-trinity-conquer 1 dragonstorm-brambleback-trinity-conquer+gemdragon-henge-vi-blind-fury
COUNT dragonstorm-confront-grand-plaza 1 dragonstorm-confront-grand-plaza+gemdragon-henge-vi-blind-fury
COUNT grand-plaza-loop-time-warp 0
COUNT jayce-mesmerize-renata 1 jayce-mesmerize-renata+jhin-virtuoso-ekko-malzahar-vi
COUNT renata-bubble-bot-ready 1 renata-bubble-bot-ready+jhin-virtuoso-ekko-malzahar-vi
COUNT renata-mastermind-points 0
COUNT swain-double-conquer 1 swain-double-conquer+jhin-virtuoso-ekko-malzahar-vi
COUNT time-warp-hold-burst 0
```

All four needers at 0 declare the same identity in their own `prerequisites.easy`: *"Legend domains
cover Mind and Order."* Domain Identity (103.2.b in the 2026-10-09 Core Rules, 103.1.b on 2026-07-16) therefore limits every producer they can compose with
to Mind, Order and colourless cards.

## The producers tried

### Catalogued producers of `infinite-power`

The domains are the union of each entry's `uses`, read from `data/cards.json`:

| entry | status | domains | inside Mind/Order? |
|---|---|---|---|
| `desert-call-vi-sand-soldier-plaza` | verified | Fury + Calm | no |
| `gemdragon-henge-vi-blind-fury` | verified | Body + Fury | no |
| `jhin-virtuoso-ekko-malzahar-vi` | verified | Fury + Mind (`UNL-181` legend, `UNL-009 Upstage Comedy` and `OGN-036` are Fury) | no |
| `reveler-svellsongur-jhin-infinite-power` | verified | Fury + Calm | no |
| `lux-infinite-power` | **candidate** (#810) | Order + Mind | yes, but candidate |

So the only catalogued producer inside Mind/Order was Lux's, and it is candidate.

### The #736 engine's output

The engine run on `32eeb45` (GitHub Actions run 46956736129, 2026-12-02T19:51Z, artifact `candidates`,
20,009 candidates kept of 2,000,000) was filtered to candidates whose domains are a subset of
{Mind, Order} and that carry an `add-power` or `ready-rune` edge:

```
n=86 classes=["ALT_WIN"] withPlaza=86 sources=["OGN-098","OGN-110","OGN-113","OGN-120","OGN-245","OGS-014","SFD-083","SFD-175","SFD-201","UNL-080","UNL-087"]
```

All 86 are ALT_WIN lines into `OGN-293` Grand Plaza, where the Power source pays for one move. None is a
resource loop: the engine ranks lines that end in a win or a point, so it does not search for an
unbounded `infinite-power` producer. Its source list is still useful as a list of the Mind/Order cards
that add Power or ready runes, and it agrees with the text search below.

### By hand: every Mind, Order or colourless card that adds Power, channels or readies runes

`jq` over `data/cards.json` (non-token, base printings, domains within Mind/Order/colourless, text
matching an `[Add]` of Power, `channel`, or a rune ready). The ones that could reset per pass:

- **`OGN-104 Retreat`** — *"[Reaction] (Play any time, even before spells and abilities resolve.) Return
  a friendly unit to its owner's hand. Its owner channels 1 rune exhausted."* The Power source of the Lux
  pass: recycle a rune for Power (164.2.b), and Retreat channels it back. The constraint is not Retreat,
  it is how Retreat gets back to hand each pass. That is where Lux failed, and where the route below
  closes.
- **`OGN-113 Malzahar, Fanatic`** — *"Kill a friendly unit or gear, :rb_exhaust:: [Action] — [Add]
  :rb_rune_rainbow::rb_rune_rainbow:."* Two Power per activation, and the energy loop makes a Recruit
  every pass to feed it. But it exhausts, and the readier `jhin-virtuoso-ekko-malzahar-vi` uses,
  `UNL-009 Upstage Comedy`, is Fury. The Mind/Order cards that ready a unit are each self-only, once a
  turn, or gated: `OGN-091 Pit Crew` (*"When you play a gear, ready me."*), `OGN-243 Darius, Executioner`
  (*"When you play me, ready me."*), `VEN-125 Hungry Wolf` (*":rb_rune_order:: Ready me and give me +1
  :rb_might: this turn. Use only if you've chosen an enemy unit this turn and only once each turn."*),
  `VEN-068 Jayce, Brilliant Inventor` (*"When you play me or the first time you play a non-token gear each
  turn, you may ready something besides me that's exhausted."*), and
  `SFD-180 Fiora, Worthy` (*"When a unit you control becomes [Mighty], you may pay :rb_rune_order: to
  ready it."*), whose condition needs Malzahar (3 Might) to become Mighty again on every pass. **Not walked
  to closure; an open lead, not a refutation.**
- **`OGN-120`/`SFD-229 Seal of Insight` and `OGN-245`/`SFD-238 Seal of Unity`** — *":rb_exhaust::
  [Reaction] — [Add] :rb_rune_mind:."* (Order for Unity). One Power per ready. Replaying one costs its own
  1 Power, so a bounce-and-replay nets 0; a repeatable gear ready inside Mind/Order was not found.
- **Gold gear tokens** (`RAD-052 Resource Extractor`, `RAD-157 Bandle Scouts' Academy`, `UNL-073 Deadly
  Flourish`), each *"[Reaction][>] Kill this, :rb_exhaust:: [Add] :rb_rune_rainbow:."* Resource Extractor
  makes one *"At the end of your turn"*; Deadly Flourish needs an enemy unit to die; Bandle Scouts' Academy
  makes one *"When you hide a card here"*, and hiding costs a rainbow Power (the [Hidden] reminder on `SFD-154 Guards!`: *"(Hide now for
  :rb_rune_rainbow: to react with later for :rb_energy_0:.)"*), so a hide-and-token pass nets 0.
- **Death channels** (`OGN-216 Soaring Scout`, `UNL-152 Black Rose Dignitary`, both *"Channel 1 rune
  exhausted"* on [Deathknell]): each needs a free kill and a way back from the trash every pass, which
  runs into the same draw budget as Retreat. Not walked to closure.
- `OGN-110 Ekko, Recurrent` and `UNL-080 Hwei, Brooding Painter` ready runes: that is Energy, not Power,
  because a rune gives Power only by being recycled (164.2.b).

## The route found: `empyrean-retreat-infinite-power` (candidate)

Lux's pass failed 505.2 because one draw took back one of two randomly ordered cards and the next step
played the other (`2026-12-02-505-2-recycle-draw.md`, section 1). Replace the one-card drawer with a
two-card drawer and the recycled pair is drawn whole before anything is played from it.

`RAD-060 The Empyrean` (Mind unit, 8 Energy, no Power cost, 8 Might):

> [Show Off] a card. (As you play me, you may reveal a card from hand or pick another friendly one.)
> When you play me, if you showed off a card, [Predict] equal to its Power cost, then draw 2. (Look at that many cards from your Main Deck. Recycle any of them and put the rest back in any order.)

`OGN-212 Forge of the Future` (Order gear, 2 Energy):

> When you play this, play a 1 :rb_might: Recruit unit token at your base.
> Kill this: Recycle up to 4 cards from trashes.

The rules the pass stands on, pasted from the 2026-10-09 Core Rules:

- 164.2.b — *"[Reaction][>] Recycle this: Add [C]."*
- 167 — *"Every player's Rune Pool empties at the start of each player's Main Phase and the end of each player's turn."*
- 417.5 — *"If 2 or more cards are Recycled to the Main Deck simultaneously, they are placed on the bottom of that deck in a random order."*
- 431.1 — *"Channeling is the action of taking one or more Runes from the top of a player's Rune Deck and putting them on the board."*
- 432.1.a — *"If a player must Draw cards in excess to the number of cards in their Main Deck, they will Draw as many as possible, perform this action, then Draw the remaining amount instructed."*
- 437.1 — *"Predicting a card is the act of looking at a single card from the top of the Main Deck and choosing whether or not to Recycle it."*
- 832.1.c — *"Show Off is functionally short for “As you play [me/this], you may reveal [Object] from your hand and/or pick [Object] from among friendly game objects on the board.”"*

**Start state** (the same as `lux-infinite-power`'s, with The Empyrean in place of Lecturing Yordle):
`lux-infinite-energy` running and between passes, so the Main Deck is empty, all twelve runes are on the
board (its own step: *"channel the recycled rune back exhausted (12 runes again)"*), and its hand holds
`OGN-110 Ekko, Recurrent` (5 Energy + 1 Mind Power); The Empyrean and Forge on the board; Retreat in hand.

| step | action | known? |
|---|---|---|
| 1 | Recycle a rune (164.2.b): +1 Power of its domain. The Rune Deck now holds that one rune | yes |
| 2 | Play Retreat (1 Energy) on The Empyrean: it returns to hand, and its owner channels the top rune of the Rune Deck (431.1), the one just recycled, exhausted. Retreat goes to the trash | yes |
| 3 | Kill Forge: recycle Forge and Retreat. Two cards at once, so 417.5 orders them at random. Deck = {Forge, Retreat} | the set yes, the order no |
| 4 | Play The Empyrean (8 Energy), showing off Ekko from hand: Predict 1 (Ekko's Power cost). Look at the top card and do **not** recycle it | yes: the action is the same whatever the card is |
| 5 | The Empyrean's trigger draws 2: the whole deck. Hand gains Forge and Retreat | yes |
| 6 | Play Forge (2 Energy): its play trigger makes a Recruit. Repeat from step 1 | yes |

End state: The Empyrean and Forge on the board, Retreat in hand, deck empty, all twelve runes on the board,
one more Power in the pool. **Net per pass: -11 Energy, +1 Power, +1 Recruit.** The Power stays in the
pool until the end of the turn (167), so with infinite Energy the pass repeats until the payoff is paid.

**The 505.2 test** (the two questions of the #810 walk):

1. *Where does an unknown order enter the Main Deck?* Step 3 only.
2. *Is any step chosen by what a draw returned?* No. Between step 3 and step 5 the only step is the
   Predict, which looks at one of the two cards and always recycles none: the same action on the same set
   of cards whichever card it shows. Step 5 then draws both cards, so the hand at step 6 is certain. This
   is the shape 505.2.a.2.a calls deterministic in its own words for a group of copies: what makes Lux's
   pass illegal (play a card that may not have been drawn) never happens here.

**Other orderings tried:**
- Show off nothing: no Predict and no draw (*"if you showed off a card"*), so Forge and Retreat stay in the
  deck. Fails.
- Show off a card with no Power cost (Shadow's Call or Sacrifice from the energy loop's hand): Predict 0.
  The draw still happens, but "Predict 0" is not a phrasing the rules define (437.3.a presumes 1 only when
  X is omitted). Avoided, not needed.
- Show off a friendly object on the board instead of a card in hand: a Recruit is a token, and whether a
  token is "a card" was not checked. Avoided, not needed.
- Recycle Retreat alone with Forge: Forge is stranded in the trash. Fails, as in the #810 walk.

**What keeps this a candidate.**
- No second reader has walked it, and nothing on this project promotes an entry on its author's walk
  (`docs/rules-notes/combos.md`).
- The composition with each needer's own pass (Ashe and Renata use their own Retreat; Grand Plaza and
  Time Warp share Forge and the empty deck) was not walked: each needer's recycle and draw budget with this
  pass beside it is that needer's walk, out of scope here (#828, "Out of scope").
- The Predict step looks at a randomly ordered card. This walk reads that as one identical action, not a
  branch, because the choice made is fixed; a reader who reads 505.2.a's *"may not rely on probability"*
  more strictly would want a ruling.

## `ashe-retreat-hand-strip`

Legend domains Mind and Order. Its two pieces, `UNL-169` (Order) and `OGN-104 Retreat` (Mind), need
`infinite-energy` and `infinite-power`. The catalogued producers outside Mind/Order (Fury, Calm, Body) are
closed by 103.2.b; Lux's is candidate (#810); the engine and the hand search found no other verified
producer. New route: `empyrean-retreat-infinite-power`, candidate. Verified composed lines: **0**.

## `grand-plaza-loop-time-warp`

Legend domains Mind and Order. Needs `infinite-energy` and `infinite-power`; its pieces (`OGN-293`,
`OGN-212`, `SFD-171`, `OGN-122`) already run on the Lux engine's Forge. Same producer table as above: no
verified producer in Mind/Order. New route: `empyrean-retreat-infinite-power`, candidate; it shares Forge
with this entry's own Recruit pass, and that sharing is not walked here. Verified composed lines: **0**.

## `renata-mastermind-points`

Legend domains Mind and Order. Needs `infinite-energy` and `infinite-power` to pay `SFD-088 Renata Glasc, Mastermind`'s
*":rb_energy_4::rb_rune_mind::rb_rune_mind::rb_rune_mind::rb_rune_mind:, :rb_exhaust:: Score 1 point."*
per point. Same producer table: no verified producer in Mind/Order. New route:
`empyrean-retreat-infinite-power`, candidate; it pays Mind Power only if the rune recycled at step 1 is a
Mind rune, which the pass allows (the recycled rune is the player's choice). Verified composed lines: **0**.

## `time-warp-hold-burst`

Legend domains Mind and Order. Needs `infinite-energy` and `infinite-power` for its three `OGN-122` Time
Warps and its clear. Same producer table: no verified producer in Mind/Order. New route:
`empyrean-retreat-infinite-power`, candidate. Verified composed lines: **0**.
