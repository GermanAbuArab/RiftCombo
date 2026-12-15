# Play — Without a Power Nexus, Yasuo tops Chaos/Fury at seven on turn four, and Draven, Audacious cannot join him, so the pair has no new CHAIN before turn five

Issue #502 (the second Chaos/Fury lap of #200), 2026-12-15. Constructed, Duel (487). Rules version
2026-10-09. Card text verbatim from `data/corpus_flat.txt`; rules pasted from
`data/Riftbound-Core-Rules-2026-10-09.txt`. Read
[the unopposed clock](2026-09-12-the-unopposed-clock.md) for the baseline this is measured against,
[the coverage table](2026-10-27-identity-coverage-by-legend-pair.md) for why this pair,
[Seal of Rage and Upstage Comedy bring Tryndamere's nine to turn six](2026-10-27-seal-of-rage-and-upstage-comedy-bring-tryndameres-nine-to-turn-six-the-turn-the-free-hold-curve-wins-and-one-hextech-ray-holds-it-to-three.md)
for the lead this play walks (its Leads: *"A CHAIN was not searched"*),
[Mister Root Accelerated and a Power Nexus](2026-12-09-mister-root-accelerated-and-a-power-nexus-let-yasuo-score-the-eighth-point-on-turn-four-so-chaos-mind-beats-the-free-curve-by-a-turn-unopposed-and-radiant-dawn-breaks-it-on-their-turn-two.md)
for the Yasuo line this one strips of its Nexus, and the companion play,
[a hidden Bushwhack readies Tryndamere on turn four](2026-12-15-a-hidden-bushwhack-readies-tryndamere-on-turn-four-but-the-hold-first-conquer-scores-seven-at-most-there-so-chaos-fury-only-ties-the-free-curve-at-turn-five.md),
for the Conquer lead of the same issue.

**Subject: a Chaos/Fury CHAIN through `OGN-205 Yasuo, Windrider` or `SFD-148 Draven, Audacious` by
turn four.** The bar is the hand-walked accelerated curve, **T5** (#879), so a line counts only at T4.
The pair's Fury half adds a sturdier [Accelerate] body, `OGN-010 Legion Rearguard` (M2 against Mister
Root's M1), and nothing that scores. On that curve Yasuo, Windrider lands on T3 and his third move on T4
is the seventh point: **7 after T4, 8 at the T5 Hold**, the free curve's turn. The eighth point on T4
needs `SFD-214 Power Nexus`, which is slice 10's mono-Chaos entry, already catalogued and already
counted in this pair. Draven, Audacious scores only by winning a combat, which the unopposed board never
holds, and his E6 P1 does not fit beside Yasuo before T5. **No new entry.** Walked as a game against the
Calm/Order Radiant Dawn deck, the Rearguard trades with their Daring Poro on their T2 and the line stands
at **5 after T4**.

---

## 1. Needs

| | |
|---|---|
| **Legend** | `UNL-185 Bloodharbor Ripper` (Fury/Chaos, tag Pyke); its ability is never used |
| **Chosen Champion** | `UNL-028 Pyke, Dockside Butcher` (Fury, E3, M2), never played |
| **The body** | `OGN-013 Pouty Poro` (Fury, E2, M2, [Deflect]) on T1; any Energy-2 unit does |
| **The accelerator** | `OGN-010 Legion Rearguard` (Fury, E2, M2), paid with [Accelerate] on T2 |
| **The payoff** | `OGN-205 Yasuo, Windrider` (Chaos, E5 P1, M4) on T3, `OGN-173 Ride the Wind` (Chaos, E2 P1) on T4 |
| **The battlefield** | your A is `OGN-278 Bandle Tree` (colourless), whose text nobody uses |

The cards' text, pasted. Yasuo, Windrider: *"[Ganking] (I can move from battlefield to battlefield.) The
third time I move in a turn, you score 1 point."* Ride the Wind: *"[Action] (Play on your turn or in
showdowns.) Move a friendly unit and ready it."* Legion Rearguard: *"[Accelerate] (You may pay
:rb_energy_1::rb_rune_fury: as an additional cost to have me enter ready.)"* Draven, Audacious, checked
and not played: *"[Deflect] (Opponents must pay :rb_rune_rainbow: to choose me with a spell or ability.)
The first time I win a combat each turn, you score 1 point. When I die in combat, choose an opponent.
They score 1 point."*

Legality: none of `OGN-205`, `OGN-173`, `OGN-010`, `OGN-013`, `SFD-148`, `UNL-185` or `UNL-028` is in an
entry of `data/legality.json` (read 2026-12-15 by base code). Identity: every card is Fury, Chaos or
colourless, inside the legend's Fury/Chaos (103.1.b).

## 2. What the line does, and where it stops

**The curve.** 805.1.b: *"Accelerate is functionally short for "As you play me, you may pay [1][C] as an
additional cost. If you do, I enter ready.""* On T2 the Rearguard costs E2 + E1 and a Fury Power, three
of the four runes, one of them recycled (164.2.b: *"[Reaction][>] Recycle this: Add [C]."*); it enters
ready and takes B the turn the T1 body takes A. Unopposed: 2 on T2, 4 at the T3 Hold, 6 at the T4 Hold.

**Yasuo.** T3 has five runes; Yasuo is E5 P1, one rune recycled, so T4 has six. On T4 Yasuo walks from
base to a battlefield (move 1), Ride the Wind (E2 P1) moves him on and readies him (move 2), and he walks
again (move 3): +1, **7**. His point is not a battlefield Score, so 472 (*"A player may only Score, from
either method, once per Battlefield per turn."*) does not stop it after both Holds. Four runes are left
and nothing in the pair turns them into a point on T4:

- **`SFD-214 Power Nexus`** (*"When you hold here, you may pay
  :rb_rune_rainbow::rb_rune_rainbow::rb_rune_rainbow::rb_rune_rainbow: to score 1 point."*) pays at the
  Hold, before the Channel, from the four runes T3 left on the board: that is
  `mister-root-accelerated-yasuo-power-nexus-turn-four`, which is mono-Chaos plus a colourless
  battlefield, so it is legal here and already in this pair's count. With the Rearguard in Mister Root's
  slot the runes are the same (both cost E2 + E1 and one Power).
- **A second Yasuo** played on T4 enters exhausted (143.4: *"Units enter the Board exhausted."*) and
  needs three moves of his own.
- **Draven, Audacious** (E6 P1) needs a won combat. Unopposed there is no enemy unit to fight. Opposed,
  he is E6 beside Yasuo's E5 and Ride the Wind's E2 by T4, 13 Energy against the 2 + 4 + 5 + 6 a
  T2-accelerated curve has, after the bodies' 2 + 3.
- **`RAD-109 Evelynn, In Control`** (Chaos, E4 P1) is the other Chaos point card; on this curve she
  lands on T3 at the earliest (T2's four runes go to the Rearguard), so her first Hold point is T4's and
  the T4 Hold is 7 with nothing left for an eighth (§6).

So without the Nexus, **T4 tops out at 7** for a Yasuo or Draven CHAIN, and the line wins at the T5
Hold, tying the free curve.

**On the clock.** `node scripts/adversarial-check.mjs --price OGN-205:1,OGN-173:1,OGN-010:1 --bodies 1`
printed `price OGN-205x1 OGN-173x1 OGN-010x1: all T3, last unit T3, unitLast true, pays T4, income 0,
bodies OGN-010 of [OGN-010 Legion Rearguard E2 [Accelerate], UNL-001 Arena Kingpin E5 enters ready]` on
`00021b9`: the cards are paid by T4, and the score is 7 there. With Draven,
`--price OGN-205:1,SFD-148:1 --bodies 1` printed `price OGN-205x1 SFD-148x1: all T4, last unit T4,
unitLast true, pays T5, income 0, bodies UNL-127 of [UNL-127 Mister Root E2 [Accelerate]]`.

## 3. Their deck: Calm/Order Radiant Dawn

The same deck, in the same seat, with the same draws as in the walks of slices 7 to 14.
`OGN-261 Radiant Dawn` (Calm/Order) never triggers, because nothing in the walk stuns. The cards it
plays: `OGN-210 Daring Poro` (Order, E2, M2, [Assault], so 3 as an attacker), `SFD-159 Trusty Ramhound`
(Order, E2, M2: *"While you have another unit here, I have +1 :rb_might:."*), `OGN-054 Sunlit Guardian`
(Calm, E3, M3, [Shield] and [Tank]), `OGN-052 Stalwart Poro` (Calm, E2, M2, [Shield]) and `SFD-157 Royal
Guard` (Order, E4, M2, with a 2-Might Sand Soldier token). Going second, their runes are 3, 5, 7 and 9 on
their T1 to T4. Their battlefield is B, `OGN-282 Monastery of Hirana`, whose conquer trigger nobody uses.

## 4. The turns, going first

Your opening four are Pouty Poro, Legion Rearguard, Yasuo and Ride the Wind; your draws are cards the
walk does not play. `R` is the runes on your board after the Channel Phase.

```
turn      R   play                                                         points
T1        2   Pouty Poro (E2) to base. None left.                          0
their T1  3   Daring Poro (E2) to base.                                    0
T2        4   Pouty Poro walks to A, empty: Conquer, +1. Rearguard         2
              (E2 + E1, a Fury rune recycled) enters ready and walks to
              B, empty: Conquer, +1. Three runes stay.
their T2  5   Trusty Ramhound (E2) and Sunlit Guardian (E3) to base.       0
              Daring Poro (3) attacks B: the Rearguard and the Poro
              both die. B is nobody's.
T3        5   Hold A: +1. Yasuo (E5, a Chaos rune recycled) to base.       3
              None left; four runes stay.
their T3  7   Royal Guard (E4, Sand Soldier in base) and Stalwart Poro     1
              (E2) to base. Ramhound and Guardian (3 + 3) attack A:
              Pouty Poro dies. Conquer A.
T4        6   No Hold. Yasuo walks to B, empty: Conquer B, +1. Ride the     5
              Wind (E2, a Chaos rune recycled): Yasuo B to base, ready.
              Yasuo walks to B: third move, +1. Four left.
```

**T1, 0.** Two runes, Pouty Poro to base.

**Their T1, 0.** Daring Poro to base. Going second, it entered exhausted.

**T2, 2.** Four runes. Pouty Poro walks to A, which is empty: you conquer A. Legion Rearguard for its E2
plus the [Accelerate]'s E1, three runes exhausted and one of them, a Fury rune, recycled for the Fury
Power (805.1.b.1). It enters ready and walks to B, which is empty: you conquer B.

**Their T2, 0.** Ramhound and Sunlit Guardian to base. Daring Poro attacks B at 3; the Rearguard's 2
kills the 2-Might Poro and the Poro's 3 kills the Rearguard. Nobody has a unit at B, so you lose it in
the cleanup, 190.4.c: *"If a player has no Units at a Battlefield and the turn is in an Open state, they
lose Control of that Battlefield in the following cleanup unless there is a Combat or Showdown ongoing
there."* **This is the break**: Mister Root's M1 died alone here in slice 10; the Rearguard's M2 takes
the Poro with it, but B is still gone before your T3 Hold.

**T3, 3.** Five runes. Hold A, +1; B is nobody's. Yasuo for all five, a Chaos rune recycled, to base,
out of reach of their T3 attack.

**Their T3, 1.** Seven runes. Nothing to Hold. Royal Guard with its Sand Soldier and Stalwart Poro to
base. Ramhound (3 beside the Guardian) and Sunlit Guardian (3) attack A: Pouty Poro's 2 kills nothing
and their 6 kills it. They conquer A.

**T4, 5.** Six runes. Nothing to Hold. Yasuo walks to B, which is empty (move 1): you conquer B, +1.
Ride the Wind for two runes, a Chaos rune recycled for its Power: Yasuo moves from B to base and is
readied (move 2); B has no unit of yours and is lost in the cleanup (190.4.c). Yasuo walks to B again
(move 3) and takes it back; B is not scored twice (472), and Yasuo's third move scores, +1. **5 after
T4**, three short. Four runes stay for a card the walk does not need.

The walk stops here: the line claims at best a T5 Hold win unopposed, and after T4 it stands at 5 against
their 1, with A theirs and Yasuo alone at B in front of their four ready units.

## 5. Breaks to

Priced against the target, as #491 asks. Pouty Poro has [Deflect], 809.1.c: *"It is functionally short
for "Spells and abilities an opponent controls that target [me/this] cost  an amount of Power equal to
[Deflect Value] more to play as an additional cost for each  time they choose [me/this].""*; Yasuo and the
Rearguard do not. No body in the line stands at a battlefield with Might 1 or less, so `OGN-133 Flurry of
Blades` (Body, E1, *"Deal 1 to all units at battlefields."*) kills nothing here; it is named because it
is what breaks the Mister Root version of this curve.

- **A unit of theirs that attacks B on their T2**, the break the walk shows: it costs the T3 Hold of B.
- **An attack on A on their T2 or T3**: the same price for A.
- **`OGN-045 Defy` on Ride the Wind** (Calm, E1 P1: *"Counter a spell that costs no more than
  :rb_energy_4: and no more than :rb_rune_rainbow:."*; Ride the Wind is E2 P1): two moves, not three.
- **`OGN-229 Vengeance` on Yasuo** (Order, E4 P2, *"Kill a unit."*) on their T3: no Yasuo point.
- **`OGN-213 Hidden Blade` on Pouty Poro at A** (Order, E2 P1), at P2 with its [Deflect]: a Hold of A.

## 6. Against the free Hold curve, and the floor this has to beat

**The baseline.** `npm run -s adversarial -- --turns` on `00021b9` prints the Chaos/Fury rows against
**T6**; by the #879 ruling the pair is judged against the hand-walked **T5**. A line beats it only at T4.

**The pair's catalogued BURST and CHAINs** (the coverage table's Chaos/Fury row: BURST 1, CHAIN 2), read
off the same run, read and not edited:

| entry | class | clock | by hand |
|---|---|---|---|
| tryndamere-brambleback-conquer | BURST | `T 7 vs T6 baseline  SLOWER  BURST    fury` | T6 with Seal of Rage (the Tryndamere play) |
| mister-root-accelerated-yasuo-power-nexus-turn-four | CHAIN | `T 5 vs T6 baseline          CHAIN    chaos` | T4 on a Power Nexus (slice 10) |
| yasuo-ride-the-wind-hold-curve-turn-five | CHAIN | `T 5 vs T6 baseline          CHAIN    chaos` | T5 (slice 6) |

**The floor** is the Power Nexus line at T4 by hand. The Yasuo CHAIN without the Nexus is T5, and Draven
adds no point on the unopposed board, so **no new CHAIN beats T5**; the one that does is already the
pair's. Chaos/Fury's point cards, folded over `data/cards.json` by the text `score|point` with domains
inside {fury, chaos} or colourless, not legends: `OGN-028 Draven, Showboat` (no point), `OGN-034
Tryndamere, Barbarian`, `OGN-205 Yasuo, Windrider`, `RAD-109 Evelynn, In Control`, `SFD-148 Draven,
Audacious`, `VEN-109 Illaoi, Prophet of the Great Kraken` (no point: *"when I score"* is a trigger), and
the battlefields `SFD-214 Power Nexus`, `RAD-160 Cosmic Vista` (an empty Rune Deck), `OGN-290 The Arena's
Greatest` (banned), `OGN-276 Aspirant's Climb` and `SFD-209 Forgotten Monument` (no point for you), plus
`UNL-T03 Brush` (a token). The pair has no Energy-1 unit, so Evelynn cannot land on T2 beside a
second body the way slice 12's two Steel Paws let her in Calm/Chaos.

## 7. Verdict

Lead 2 clocks **T5** without a Power Nexus: Yasuo's third move adds one point on T4, for 7, and the T5
Hold wins with the free curve. Draven, Audacious cannot score unopposed and does not fit beside Yasuo by
T4. The eighth point on T4 is the Nexus, which is slice 10's mono-Chaos entry, already counted in
Chaos/Fury. **No entry.** Against Radiant Dawn the Rearguard trades with their Daring Poro on their T2,
and the line stands at 5 after T4.

## 8. Not verified

- **The Nexus line with the Rearguard.** The runes are the same as Mister Root's, so slice 10's 8 at T4
  should hold; it is not re-walked here.
- **Draven against a deck that contests B on their T3.** A won combat on T4 adds his point, but his E6
  leaves no room for Yasuo; a Draven-only CHAIN on the unaccelerated curve (Draven on T3 from six runes)
  is 1, 3, 6 by T4 with one won combat, not walked.
- **One opponent.** The walk is against Radiant Dawn only, as in slices 6 to 14.
- **The simulation** draws with no mulligan, going first, from a deck with exactly the counts named in
  §1; it is not a deck list.

## Leads

- **Seal of Rage and the Power Nexus.** `OGN-040 Seal of Rage`'s Fury Power is a [Reaction] add, so it
  might pay one of the Nexus's four rainbows at the Hold and loosen slice 10's *"exactly four runes"*
  condition. Whether an [Add] can be used while paying the Nexus's Hold trigger is not checked.
- **Staged for `docs/rules-notes/combos.md`:** in Chaos/Fury the Yasuo shuttle's T4 ceiling is 7 on the
  accelerated curve without a Power Nexus, and the Fury half adds no point card that fits T4.
