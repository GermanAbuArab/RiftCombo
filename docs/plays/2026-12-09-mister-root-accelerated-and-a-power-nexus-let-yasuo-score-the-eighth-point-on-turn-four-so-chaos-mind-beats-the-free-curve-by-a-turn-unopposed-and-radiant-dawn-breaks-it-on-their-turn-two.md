# Play — Mister Root Accelerated and a Power Nexus let Yasuo score the eighth point on turn four, so Chaos/Mind beats the free curve by a turn unopposed, and Radiant Dawn breaks it on their turn two

Issue #882 (a slice of #200), 2026-12-09. Constructed, Duel (487). Rules version 2026-10-09.
Card text verbatim from `data/corpus_flat.txt`; rules pasted from
`data/Riftbound-Core-Rules-2026-10-09.txt`. Read
[the unopposed clock](2026-09-12-the-unopposed-clock.md) for the baseline this is measured against,
[the coverage table](2026-10-27-identity-coverage-by-legend-pair.md) for why this pair,
[one Accelerated Legion Rearguard](2026-12-03-one-accelerated-legion-rearguard-puts-the-fury-mind-hold-curve-at-turn-five-so-renata-glasc-only-ties-it-and-radiant-dawn-trades-her-away-on-turn-three.md)
for the slice before, whose free curve and opponent this play reuses, and
[Yasuo off the Hold curve](2026-10-31-yasuo-fires-on-turn-four-off-the-hold-curve-so-chaos-order-wins-turn-five-unopposed-and-their-free-turn-three-attack-makes-it-six.md)
for the Ride the Wind shuttle this line puts on a faster curve.

**Subject: the strongest Chaos/Mind line by turn four.** Chaos/Mind is the tenth legend pair of the
identity-first pass. The clock gives it a **T6** Hold baseline. Slice 9 found that it is **T5 by hand**:
`UNL-127 Mister Root` paid with its [Accelerate] on T2 enters ready and takes the second battlefield
that turn, so the free curve is 2, 4, 6, 8. A Chaos/Mind line therefore counts only if it pays by T4.
None of the pair's catalogued INFINITEs, BURSTs or CHAINs does (§6). The synthesized line is a CHAIN:
**on the accelerated curve, Yasuo, Windrider lands on T3, the T4 Hold of a Power Nexus scores a
seventh point, and Yasuo's third move of T4 the eighth.** Slice 6 put the same shuttle's T4 ceiling at
seven because its curve had no [Accelerate]. On this curve it is eight, **inside T4, a turn before the
free curve**, and the clock prints it at T5, a turn before its own T6. It enters as a candidate. Walked
as a game against the Calm/Order Radiant Dawn deck of slices 7 to 9, their Daring Poro kills Mister
Root on their T2, and the line stands at **5 after T4**.

---

## 1. Needs

| | |
|---|---|
| **Legend** | `UNL-197 Scorn of the Moon` (Mind/Chaos, tag Diana); its Energy is for showdowns only, and the line never uses it |
| **Chosen Champion** | `UNL-079 Diana, Lunari` (Mind, E3, M3), never played |
| **The body** | one `OGN-096 Watchful Sentry` (Mind, E2, M1) on T1; any Energy-2 unit does |
| **The accelerator** | `UNL-127 Mister Root` (Chaos, E2, M1), paid with [Accelerate] on T2 |
| **The payoff** | `OGN-205 Yasuo, Windrider` (Chaos, E5 P1, M4) on T3, `OGN-173 Ride the Wind` (Chaos, E2 P1) on T4 |
| **The battlefield** | `SFD-214 Power Nexus` (colourless) as your battlefield A |
| **The walk adds** | a second Watchful Sentry on T4 |

The cards' text, pasted. Mister Root: *"[Accelerate] (You may pay :rb_energy_1::rb_rune_chaos: as an
additional cost to have me enter ready.) When I move to a battlefield, gain 2 XP."* Yasuo, Windrider:
*"[Ganking] (I can move from battlefield to battlefield.) The third time I move in a turn, you score 1
point."* Ride the Wind: *"[Action] (Play on your turn or in showdowns.) Move a friendly unit and ready
it."* Power Nexus: *"When you hold here, you may pay
:rb_rune_rainbow::rb_rune_rainbow::rb_rune_rainbow::rb_rune_rainbow: to score 1 point."* Watchful
Sentry: *"[Deathknell] — Draw 1. (When I die, get the effect.)"*

The line needs a Chaos rune on the board to recycle on T2, on T3 and among the two channelled on T4. A
Rune Deck of twelve Chaos runes makes all three certain, 103.4.a.1: *"Cards in the Rune Deck must be of
the Domain Identity of your Champion Legend."* It needs Power Nexus to be the battlefield the game
uses, 487.5: *"Setup: Each player randomly selects one (1) of their three (3) Battlefields. The other
two are removed  and will not be used for this game. The selected Battlefields are placed simultaneously
in the  Battlefield Zone."* That is one game in three. From the opponent it
needs both battlefields to be yours at the T3 and T4 Beginning Phases.

Scorn of the Moon is Mind/Chaos, so every card here, each mono-Chaos or mono-Mind, is in the
identity, 103.2.b.3: *"If a card has a single Domain, then that card is permitted in the Domain
Identity that corresponds to the same Domain."* Power Nexus is colourless. Three copies is the cap,
103.3.b: *"Your Main Deck can include up to 3 copies of the same named card."* None of the base codes
(`UNL-197`, `UNL-079`, `OGN-096`, `UNL-127`, `OGN-205`, `OGN-173`, `SFD-214`) is a Signature card
(`signature` is false for every printing in `data/cards.json`), and none is in `data/legality.json`.

**How often the cards come.** Going first with no mulligan, the line needs an Energy-2 body among the
first 5 cards, Mister Root among 6 (a second one if the T1 body was a Root), Yasuo among 7 and Ride the
Wind among 8. A simulation of 1,000,000 deals from a 39-card draw pile holding 3 Mister Root, 6 other
Energy-2 bodies, 3 Yasuo and 3 Ride the Wind finds all four in **3.75%**; with Power Nexus as the
battlefield 487.5 picks, **1.25%**.

## 2. What the line does, and why each step is legal

**An Accelerated unit enters ready.** 805.1.b, pasted: *"Accelerate is functionally short for "As you
play me, you may pay [1][C] as an additional cost. If you do, I enter ready.""* Its Power is the
unit's own domain, 805.1.b.1: *"If the unit has one or more domains, the Power portion of the
Accelerate cost can be paid only with a Power that matches one of the domains of the unit."* Units
otherwise enter exhausted, 143.4: *"Units enter the Board exhausted."*

**A ready unit in base walks to a battlefield the turn it lands.** A Standard Move costs only the
exhaust, 144.2: *"Exhausting the Unit is the Cost for this action."* Its destinations, 144.4.a: *"Units
may move from their Base to a Battlefield."* and 144.4.b: *"Units may move from a Battlefield to their
Base."*

**The Power comes from a rune already spent on Energy.** 164.2.a: *"[Reaction][>] [E]: Add [1]."*
164.2.b: *"[Reaction][>] Recycle this: Add [C]."* 164.2.b.1: *"The Power added this way corresponds to
the Domain of the Rune that is being Recycled."* On T2 three runes are exhausted for Mister Root's
`:rb_energy_2:` plus the [Accelerate]'s `:rb_energy_1:`, and one of the three, a Chaos rune, is
recycled for the `:rb_rune_chaos:`. Recycled runes leave the board, 417.1.b: *"Runes are Recycled to
the Rune Deck."*

**The Nexus is paid at the Hold, before the Channel Phase.** The Beginning Phase scores first,
315.2.b.2: *"1. The Turn Player Holds all Battlefields they Control."* The Channel Phase comes after,
315.3.b: *"1. The Turn Player channels 2 runes from their Rune Deck."* The Nexus's *"you may pay"* is
the trigger's cost, 383.3.b.1: *"The cost must be paid in order to finalize the Triggered Ability to
the Chain."* A rune's recycle is a Reaction that adds resources, 445.2.c: *"Players may activate
abilities that Add resources with the Reaction keyword at any time that they are instructed to Pay
resources. Those abilities finalize and resolve immediately, ignoring normal restrictions."* So on T4
the four runes on the board pay the four rainbow, and the two channelled after it pay Ride the Wind.

**The shuttle.** Yasuo starts T4 ready in base, 315.1.b: *"1. The Turn Player readies all Game Objects
they control that are able to be readied."* Move 1: a Standard Move from base to A. Move 2: Ride the
Wind moves him from A to base and readies him. Move 3: a Standard Move from base to A. Moving into a
battlefield you already control applies no Contested, 190.3.a.1: *"Units moving to or being played to
a battlefield apply Contested status if that Battlefield is not already Contested and that Unit’s
controller does not already control that battlefield."* The body at A keeps A yours while Yasuo is in
base, so nothing interrupts the third move.

**The three kinds of point.** 471.1: *"Conquer: A player gains Control of a Battlefield they did not yet
Score this turn."* 471.2: *"Hold: A player maintains Control of a Battlefield they did not yet Score
this turn during their Beginning Phase."* Yasuo's and the Nexus's points are neither: they are
194.1.c, *"Spells, Triggered Abilities and Activated Abilities that instruct them to gain one or more
points."* (R2 = A, `docs/rules-notes/rules-findings.md`). So the once-per-battlefield cap of 472 does
not reach them, and the Final Point's Conquer restriction does not either, 473.1.a.1: *"Notably, points
Gained from sources that are not Conquer are not beholden to these restrictions."* The game ends in the
cleanup after the eighth, 194.2: *"A player wins the game if, in a cleanup, they have points greater
than or equal to the Victory Score and more points than any other player."*

**Unopposed, going first:**

```
            free Hold curve, Accelerated          the line
turn  R     play                         points   play                              points
T1    2     Sentry (E2) to base.            0     same                                 0
T2    4->3  Sentry to A: Conquer.           2     same                                 2
            Mister Root (E2 + E1, a
            Chaos rune recycled) to B:
            Conquer.
T3    5     Hold A, Hold B.                 4     Hold both. Yasuo (E5, a Chaos        4
                                                  rune recycled) to base: 4 stay.
T4    7/2   Hold A, Hold B.                 6     Hold both: 6. Nexus: the four        8 win
                                                  runes recycled, +1: 7. Channel 2.
                                                  Ride the Wind (E2, a Chaos rune
                                                  recycled). Yasuo base to A, A to
                                                  base, base to A: +1.
T5    9     Hold A, Hold B.                 8 win
```

`R` is the runes on the board after the Channel Phase; on T4 the two columns differ, because Yasuo's
Power on T3 and the Nexus on T4 recycle five runes. **Nothing is left over and nothing is short**: the
two channelled on T4 are exactly Ride the Wind.

## 3. Their deck: Calm/Order Radiant Dawn

The same deck, in the same seat, with the same draws as in the walks of slices 7 to 9.
`OGN-261 Radiant Dawn` (Calm/Order) never triggers, because nothing in the walk stuns. The cards it
plays: `OGN-210 Daring Poro` (Order, E2, M2, [Assault], so 3 as an attacker), `SFD-159 Trusty Ramhound`
(Order, E2, M2: *"While you have another unit here, I have +1 :rb_might:."*), `OGN-054 Sunlit Guardian`
(Calm, E3, M3, [Shield] and [Tank]), `OGN-052 Stalwart Poro` (Calm, E2, M2, [Shield]), `SFD-157 Royal
Guard` (Order, E4, M2, with a 2-Might Sand Soldier token *"here"*), `OGN-216 Soaring Scout` (Order, E2,
M1), `OGN-218 Vanguard Captain` (Order, E3 P1, M3, [Legion] two 1-Might Recruits) and `VEN-045 Helm of
Suppression` (Calm gear, E4 P1).

Going second, their runes are 3, 5, 7 and 9 on their T1 to T4. Their opening four are Daring Poro,
Trusty Ramhound, Soaring Scout and Helm of Suppression; their draws are Sunlit Guardian (T1), Stalwart
Poro (T2), Royal Guard (T3) and Vanguard Captain (T4).

## 4. The turns, going first

Chaos/Mind against Calm/Order. Your battlefield is A, Power Nexus; theirs is B, `OGN-282 Monastery of
Hirana`, whose conquer trigger nobody uses. Your opening four are Watchful Sentry, Mister Root, Yasuo
and Ride the Wind. Your draws are a second Watchful Sentry (T1) and cards the walk does not play (T2 to
T4, and the Sentry's Deathknell draw). `R` is the runes on your board after the Channel Phase.

```
turn      R   play                                                         points
T1        2   Sentry 1 (E2) to base. None left.                            0
their T1  3   Daring Poro (E2) to base. One left.                          0
T2        4   Sentry 1 walks to A, empty: Conquer, +1. Mister Root          2
              (E2 + E1, a Chaos rune recycled) enters ready and walks to
              B, empty: Conquer, +1. One left; three runes stay.
their T2  5   Trusty Ramhound (E2) and Sunlit Guardian (E3) to base.       1
              Daring Poro (3) attacks B: Mister Root dies, the Poro
              lives with 1 damage. Conquer B.
T3        5   Hold A: +1. The Nexus asks four runes and three are on the    3
              board before the Channel: no payment. Yasuo (E5, a Chaos
              rune recycled) to base. None left; four runes stay.
their T3  7   Hold B. Royal Guard (E4, Sand Soldier in base) and           3
              Stalwart Poro (E2) to base. One left. Ramhound and
              Guardian (3 + 3) attack A: Sentry 1 dies, you draw 1.
              Conquer A.
T4        6   No Hold. Yasuo walks to B: the Poro dies, Conquer B, +1.     5
              Ride the Wind (E2, a Chaos rune recycled): Yasuo B to base,
              ready. Yasuo walks to B: third move, +1. Sentry 2 (E2) to
              base. Two left; five runes stay.
their T4  9   Hold A. Soaring Scout, Vanguard Captain (two Recruits),      5
              Helm. Royal Guard, Sand Soldier and Stalwart Poro
              (2 + 2 + 2) attack B: Yasuo dies with the Royal Guard and
              the Sand Soldier. Conquer B.
```

**T1, 0 points.** Two runes, Watchful Sentry to base. Hand: Mister Root, Yasuo, Ride the Wind, Sentry 2.

**Their T1, 0.** Three runes. Daring Poro to base. Going second, it entered exhausted and cannot walk
onto B before your T2.

**T2, 2.** Four runes. Sentry 1 is ready (315.1.b) and walks to A, which is empty; nobody contests, and
you conquer A. Mister Root for its `:rb_energy_2:` plus the [Accelerate]'s `:rb_energy_1:`, three runes
exhausted, and one of them, a Chaos rune, recycled for the `:rb_rune_chaos:` (164.2.b). It enters ready
(805.1.b), walks to B (144.2, 144.4.a) and conquers it. Three runes stay on the board.

**Their T2, 1.** Five runes. Ramhound and Sunlit Guardian to base, exhausted. Daring Poro, an attacker
at 3, walks to B: Mister Root's 1 Might does not kill it, its 3 kills the Root, and they conquer B.
**This is the break**: the line needs B at the T3 and T4 Holds, and an M1 unit on B on T2 meets any
attacker they can walk in on their T2.

**T3, 3.** Five runes after the Channel. At the Hold, the Nexus triggers, and the three runes on the
board cannot pay four (the Channel Phase comes after, 315.3.b). Hold A, +1. Yasuo for all five, one
Chaos rune recycled, to base: in base he is out of reach of their T3 attack.

**Their T3, 3.** Seven runes. Hold B, +1. Royal Guard and its Sand Soldier to base, Stalwart Poro to
base. Ramhound (3 beside the Guardian) and Sunlit Guardian (3) attack A: Sentry 1's 1 goes to the Tank
and kills nothing; their 6 kills the Sentry, whose Deathknell draws you a card. They conquer A.

**T4, 5.** Six runes. Nothing to Hold, so neither a Hold nor the Nexus. Yasuo walks to B (move 1): the
Daring Poro defends at 2, Yasuo's 4 kills it, and you conquer B, +1. Ride the Wind for two runes, a
Chaos rune recycled for its Power: Yasuo moves from B to base and is readied (move 2). B has no unit of
yours, so you lose it in the cleanup, 190.4.c: *"If a player has no Units at a Battlefield and the turn
is in an Open state, they lose Control of that Battlefield in the following cleanup unless there is a
Combat or Showdown ongoing there."* Yasuo walks to B again (move 3), which is empty: you take it back,
and Yasuo's third move scores, +1. B is not scored a second time, 472: *"A player may only Score, from
either method, once per Battlefield per turn."* Sentry 2 to base for two of the four ready runes.
**5 after T4, three short of the line's eight.**

**Their T4, 5.** Nine runes. Hold A, +1. Soaring Scout, Vanguard Captain with its two Recruits, and
Helm of Suppression. Royal Guard, Sand Soldier and Stalwart Poro, 6 in all, attack B: Yasuo's 4 kills
the Royal Guard and the Sand Soldier, and their 6 kills him. They conquer B.

The walk stops here: the line claims T4, and after T4 it stands at 5, with the board behind: an
exhausted Sentry in base against their eight units and the Helm.

## 5. Breaks to

Priced against the target, as #491 asks. None of the line's units has [Deflect], so no spell aimed at
them carries a surcharge, 809.1.c: *"It is functionally short for "Spells and abilities an opponent
controls that target [me/this] cost  an amount of Power equal to [Deflect Value] more to play as an
additional cost for each  time they choose [me/this].""*

- **A unit of theirs that attacks B on their T2**, the break the walk shows. It needs no card: going
  second, their T1 unit is ready on their T2, and Mister Root holds B at 1 Might. It costs the T3 and
  T4 Holds of B and the T4 Nexus (two Holds are what put four runes on the board for it): 5 after T4.
- **An attack on A on their T2 or T3**, with the same price: the body at A is the Nexus's garrison.
- **Removal on the garrison of A or B before the T4 Hold**: `OGN-213 Hidden Blade` (Order, E2 P1, any
  unit at a battlefield), `SFD-162 Blood Money` (Order, E2, 2 Might or less) or `UNL-159 Soul Harvest`
  (Order, E2 P1, 3 Might or less). Each takes a Hold, and on A the Nexus too.
- **`OGN-045 Defy` on Ride the Wind** (Calm, E1 P1: *"Counter a spell that costs no more than
  :rb_energy_4: and no more than :rb_rune_rainbow:."*; Ride the Wind is E2 P1). Yasuo makes two moves,
  not three: 7 after T4, and the T5 Hold wins, the same turn as the free curve.
- **`OGN-229 Vengeance` on Yasuo** (Order, E4 P2, *"Kill a unit."*), anywhere, on their T3: 7 after T4,
  as above.
- **`VEN-045 Helm of Suppression` on the board by your T4**: *"Opponents' spells cost :rb_energy_1:
  more."* Ride the Wind then costs E3 P1 and the Channel brings two runes, so T4 pays either the Nexus
  or Ride the Wind: 7. In the walk they spend their T3 runes on units and play the Helm on T4.
- **Not the Nexus.** Two games in three, 487.5 removes it. The line is then the Hold curve plus one
  Yasuo point, 7 after T4, and wins at the T5 Hold with the free curve.

## 6. Against the free Hold curve, and the BURST and CHAIN shapes searched

**The baseline.** `npm run -s adversarial -- --turns` on `86c20b1` prints the Chaos/Mind rows against
**T6**. Slice 9 found the free curve is **T5 by hand** for every pair holding Fury, Chaos or Mind,
because an [Accelerate] body at Energy 3 or less paid on T2 takes the second battlefield that turn
(its §2 and §6); in Chaos/Mind those bodies are `UNL-127 Mister Root` (Chaos, E2), `RAD-105 Reckless
Innovator` (Chaos, E3) and `UNL-082 Lillia, Fae Fawn` (Mind, E3). So the line has to pay by T4.

**The line on the clock.** `node scripts/adversarial-check.mjs --price
OGN-205:1,OGN-173:1,UNL-127:1,SFD-214:1 --bodies 1` prints `price OGN-205x1 OGN-173x1 UNL-127x1
SFD-214x1: all T3, last unit T3, unitLast true, pays T4, income 0, bodies UNL-127 of [UNL-127 Mister
Root E2 [Accelerate]]`. The full run, `npm run -s adversarial -- --turns`, prints the entry as
`T 5 vs T6 baseline          CHAIN    chaos        mister-root-accelerated-yasuo-power-nexus-turn-four`:
it pays every card by T4 and then charges a Hold payoff one more Beginning Phase, since it cannot see
that only Ride the Wind is paid on T4, after the Hold. **The clock's T5 beats its own T6, and the hand
count's T4 beats the free curve's T5.**

**The pair's catalogued INFINITEs, BURSTs and CHAINs**, read off `npm run -s adversarial -- --turns` at
`86c20b1`, before this slice's entry:

| entry | class | clock | why it does not pay by T4 |
|---|---|---|---|
| renata-bubble-bot-ready | INFINITE | T4, unpriced | its fuel is missing in two domains (`NEEDS UNSATISFIABLE`), so the clock never counts it |
| jayce-mesmerize-renata | INFINITE | T5, unpriced | the same, and T5 |
| evelynn-in-control-blue-sentinel-hold | BURST | T6 | Evelynn, In Control (E4 P1) and Blue Sentinel (E4 P1) on one battlefield, with a facedown card there |
| yasuo-ride-the-wind-hold-curve-turn-five | CHAIN | T5 | slice 6's shuttle on the unaccelerated curve: 7 after T4 |
| power-nexus-atlas-sentinel-time-warp | CHAIN | T6 | Time Warp is E10 P4 |
| power-nexus-sentinel-renata-time-warp-chain | CHAIN | T6 | the same Time Warp |
| power-nexus-sentinel-three-time-warps | CHAIN | T6 | three Time Warps |
| swain-double-conquer | CHAIN | T7, unpriced | Swain, Visionary is E6 P1, and its condition asks a unit, a gear and a spell in one turn |
| bottled-constellation-time-warp | CHAIN | T10, unpriced | Bottled Constellation alone is E10 P2 |

**No BURST reaches 8 by T4.** A BURST needs one scoring event worth eight from at most the 2 on the
board after T2. The pair's only multiplier of a scoring event is Blue Sentinel (*"Your hold effects
for holding here trigger an additional time."*), and the Hold effects it doubles are Evelynn's point
and the Nexus's. Evelynn, In Control: *"When I hold, if you control a facedown card here, score 1
point."* On the accelerated curve, Evelynn (E4, a rune recycled) and a hide (one rainbow) fit T3's five
runes, and the T4 Hold is 6 + 1 = 7, with three runes on the board, too few for the Nexus or for Blue
Sentinel. Blue Sentinel beside her first fires on T5.

**The other point cards checked**, and why none adds the eighth point by T4:

- `SFD-088 Renata Glasc, Mastermind` (Mind, E5): her point costs E4 and four Mind Power on T4, so the
  accelerated curve tops out at 7 on T4 with her, as slice 9 walked; Yasuo does not fit beside her.
- `SFD-214 Power Nexus` with Yasuo is this line. With Renata or Evelynn instead, the four runes the
  Nexus takes at the T4 Hold leave two, too few for either.
- `UNL-087 Blue Sentinel` (E4 P1): it needs a Hold effect at its battlefield, and on the Nexus it
  doubles a four-rune payment T4 cannot make twice.
- `VEN-065 Swain, Visionary` (E6 P1), `OGN-112 Kai'Sa, Evolutionary` (E6 P1), `VEN-067 Bottled
  Constellation` (E10 P2), `RAD-069 Zero Point Inflection` (E9 P2, its point goes to an opponent) and
  `SFD-148 Draven, Audacious` (E6) cost more than T4's runes after a curve. `RAD-160 Cosmic Vista` needs
  an empty Rune Deck. `VEN-053 Otterpus` turns a first- or second-turn score into a draw, which slows
  the curve.

**The four ALT_WINs that pay by T4** are gutter-palace (T3), gutter-palace-chaos-dials (T4),
leblanc-temporary-plaza (T4) and up-from-the-deep-flow-grand-plaza (T4), all in the table's ALT_WIN
column. Each is legal in this pair: gutter-palace and leblanc-temporary-plaza are mono-Mind (plus The
Grand Plaza), up-from-the-deep-flow-grand-plaza is mono-Chaos (plus the Plaza), and
gutter-palace-chaos-dials, `UNL-088 Gutter Palace` with `OGS-011 Flash` and `OGN-169 Gust`, is the one
that needs both of the pair's domains. On the clock each one beats the T5 free curve. They do not
count here because they end the game without points: the coverage table counts ALT_WINs apart from the
"clocked by T4" column, which reads INFINITE, BURST and CHAIN only, and the slice-6 rule asks this
slice for a BURST or CHAIN shape. This slice re-walks none of them, so it says nothing new about them.
leblanc-temporary-plaza plays `UNL-081 Keeper of Masks`, a [Hidden] card; R39 = A′ and R40 (#868)
bear on facedown cards, and the line here hides nothing, so neither is applied.

**So T4 tops out at 8 for Chaos/Mind, with this line only**: 6 from the accelerated curve, one Nexus
point at the Hold and one Yasuo point in the Main Phase. That needs a Chaos rune deck and Power Nexus.

## 7. Verdict

Unopposed, Chaos/Mind wins inside T4 with the accelerated Hold curve, a Power Nexus Hold point and
Yasuo, Windrider's third move. That is a turn before the free curve's T5 by hand, and T5 against T6 on
the clock. **It enters as `mister-root-accelerated-yasuo-power-nexus-turn-four`, `status: candidate`.**
Against Radiant Dawn it does not win: Daring Poro kills Mister Root on their T2, which costs the line
both Holds of B and the Nexus, and it stands at 5 after T4. The count of pairs without a line that
beats its baseline goes from 1 back to 0. The line's cards are mono-Chaos plus a colourless
battlefield, so the entry counts in all five Chaos pairs.

## 8. Not verified

- **The free curve against the same deck.** Only the line is walked against Radiant Dawn. The free
  curve with the Accelerated Mister Root has the same T2 and loses B on their T2 in the same way; past
  that it is not walked.
- **`RAD-105 Reckless Innovator` in Mister Root's slot.** At E3 + E1 it takes all four T2 runes, which
  leaves the same three on the board, and at 3 Might it trades with Daring Poro instead of dying alone.
  Its *"When I become exhausted, choose one — • Play a Gold gear token exhausted. (It has
  "[Reaction][>] Kill this, :rb_exhaust:: [Add] :rb_rune_rainbow:.") • Pay :rb_rune_chaos: to draw
  1."* could add a rainbow for the Nexus. Not walked.
- **One opponent.** The walk is against Radiant Dawn only, as in slices 6 to 9. No player who holds
  Defy, Vengeance or Hidden Blade is walked.
- **The clock's open gaps** (#541, #548, #552, #187, #487, #539, #551) are not re-checked for this line.
  The clock's T5 for it comes from charging the Hold payoff after the last card, which this line pays
  after the Hold; that reading is not filed (see Leads).
- **The simulation** draws with no mulligan, going first, from a deck with exactly the counts named
  in §1; it is not a deck list.

## Leads

- **The clock gates a Hold payoff a turn after the last card, even when that card is paid after the
  Hold** (`beginningPhaseGated` in `scripts/adversarial-check.mjs`, out of this slice's scope). This
  entry's cards are paid by T4 (`all=4`), and the clock prints T5, because Power Nexus is a Hold
  payoff; but only Ride the Wind is paid on T4, after the Hold. A clock that gated only the cards
  needed before the Hold would print T4.
- **For `docs/rules-notes/combos.md`, staged here:** slice 6's ceiling of 7 on T4 for the Yasuo
  shuttle (5 + 1 + 1) is 8 on the accelerated curve (6 + 1 + 1) once a Power Nexus is the
  battlefield, with this play's §2 as the reference walk. The Nexus fits T4 only when T3 leaves exactly
  four runes on the board, which Yasuo's E5 P1 does on a curve with one [Accelerate].
