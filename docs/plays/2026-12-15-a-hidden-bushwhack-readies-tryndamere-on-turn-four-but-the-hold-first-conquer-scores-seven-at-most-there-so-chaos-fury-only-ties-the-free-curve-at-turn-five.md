# Play — A hidden Bushwhack readies Tryndamere on turn four, but the Hold-first Conquer scores seven at most there, so Chaos/Fury only ties the free curve at turn five

Issue #502 (the second Chaos/Fury lap of #200), 2026-12-15. Constructed, Duel (487). Rules version
2026-10-09. Card text verbatim from `data/corpus_flat.txt`; rules pasted from
`data/Riftbound-Core-Rules-2026-10-09.txt`. Read
[the unopposed clock](2026-09-12-the-unopposed-clock.md) for the baseline this is measured against,
[the coverage table](2026-10-27-identity-coverage-by-legend-pair.md) for why this pair,
[Seal of Rage and Upstage Comedy bring Tryndamere's nine to turn six](2026-10-27-seal-of-rage-and-upstage-comedy-bring-tryndameres-nine-to-turn-six-the-turn-the-free-hold-curve-wins-and-one-hextech-ray-holds-it-to-three.md)
for the lead this play walks (its Leads, the Hold-first finish), and
[Mister Root Accelerated and a Power Nexus](2026-12-09-mister-root-accelerated-and-a-power-nexus-let-yasuo-score-the-eighth-point-on-turn-four-so-chaos-mind-beats-the-free-curve-by-a-turn-unopposed-and-radiant-dawn-breaks-it-on-their-turn-two.md)
for the opponent this play reuses. The companion play,
[without a Power Nexus Yasuo tops Chaos/Fury at seven on turn four](2026-12-15-without-a-power-nexus-yasuo-tops-chaos-fury-at-seven-on-turn-four-and-draven-audacious-cannot-join-him-so-the-pair-has-no-new-chain-before-turn-five.md),
walks the CHAIN lead of the same issue.

**Subject: does the Hold-first Conquer finish reach 8 by turn four?** The Tryndamere play's Leads name a
finish that banks Hold points first: a body takes A on T2 and holds it, and on T5 `OGN-034 Tryndamere,
Barbarian` and two `UNL-029 Red Brambleback` conquer B for 1 + 3, **8 on T5**. Chaos/Fury holds Fury and
Chaos, so it is judged against the hand-walked accelerated curve, **T5** (#879), and a T5 line only ties
it. This play finds the ordering the lead did not try: a `SFD-004 Bushwhack` hidden on T2 is played free
on T4, so Tryndamere enters ready and attacks **on T4**, and the clock prices those cards at T4. **The
score does not follow the cards:** the conquest is worth 3 with one Brambleback, the Holds banked before
it are at most 4, and **T4 tops out at 7**. A count of Powers (§2) shows no ordering of the pair's cards
reaches 8 on T4. The line wins at the T5 Hold, the free curve's turn. **No entry.** Walked as a game
against the Calm/Order Radiant Dawn deck, their T3 attack on A removes the hidden Bushwhack with A, and
the line stands at **3 after T4**.

---

## 1. Needs

| | |
|---|---|
| **Legend** | `UNL-185 Bloodharbor Ripper` (Fury/Chaos, tag Pyke); its ability is never used |
| **Chosen Champion** | `UNL-028 Pyke, Dockside Butcher` (Fury, E3, M2), never played |
| **The body** | `OGN-013 Pouty Poro` (Fury, E2, M2, [Deflect]) on T1; any Energy-2 unit does |
| **The second body** | `OGN-010 Legion Rearguard` (Fury, E2, M2), played without its [Accelerate] on T2 |
| **The Power** | `OGN-040 Seal of Rage` (Fury gear, E0 P1) on T1 |
| **The readier** | `SFD-004 Bushwhack` (Fury, E2 P1, [Hidden]), hidden at A on T2, played free on T4 |
| **The payoff** | `UNL-029 Red Brambleback` (Fury, E4 P1, M4) on T3, `OGN-034 Tryndamere, Barbarian` (Fury, E7 P2, M8) on T4 |
| **The battlefield** | your A is `OGN-278 Bandle Tree` (colourless), whose text nobody uses |
| **Their board** | an enemy garrison at B of 3 Might or less when Tryndamere attacks it |

The cards' text, pasted. Tryndamere, Barbarian: *"When I conquer after an attack, if you assigned 5 or
more excess damage to enemy units, you score 1 point."* Red Brambleback: *"[Accelerate] (You may pay
:rb_energy_1::rb_rune_fury: as an additional cost to have me enter ready.) Your conquer effects for
conquering here trigger an additional time. When I conquer, [Buff] a friendly unit. (Give it a +1
:rb_might: buff if it doesn't have one.)"* Seal of Rage: *":rb_exhaust:: [Reaction] — [Add]
:rb_rune_fury:. (Abilities that add resources can't be reacted to.)"* Bushwhack: *"[Hidden] (Hide now
for :rb_rune_rainbow: to react with later for :rb_energy_0:.) Friendly units enter ready this turn. Play
a Gold gear token exhausted."* Pouty Poro: *"[Deflect] (Opponents must pay :rb_rune_rainbow: to choose
me with a spell or ability.)"* Legion Rearguard: *"[Accelerate] (You may pay
:rb_energy_1::rb_rune_fury: as an additional cost to have me enter ready.)"*

Legality: none of these codes is in an entry of `data/legality.json` (read 2026-12-15 by base code:
`OGN-034`, `UNL-029`, `OGN-040`, `SFD-004`, `OGN-013`, `OGN-010`, `UNL-185`, `UNL-028`). Identity: every
card is Fury or colourless, inside the legend's Fury/Chaos (103.1.b).

## 2. What the line does, and why no ordering reaches 8 on turn four

**The hide.** 811.1.b: *"It is functionally short for "While this card is in your hand or in your
Champion Zone on your turn during an Open State, you may pay [A] to hide this facedown at a battlefield
you control that doesn't already have a facedown card hidden there for as long as you control that
battlefield. Beginning on the next turn, this gains [Reaction] and you may play this, ignoring its base
cost.""* So Bushwhack costs one Power of any domain on T2 (Seal of Rage's Fury pays it) and nothing on
T4. Played first on T4, its *"Friendly units enter ready this turn."* covers Tryndamere, against 143.4:
*"Units enter the Board exhausted."*

**The Powers.** 164.2.b: *"[Reaction][>] Recycle this: Add [C]."* A recycled rune leaves the board, so
every Power paid by recycling before T4 is one rune fewer on T4. Seal of Rage costs one recycle and then
adds a Fury Power each turn without one.

**The unopposed score of this ordering, on the lead's board** (B theirs with a garrison of 3 Might or
less from their T2 on, nothing of theirs at A): Conquer A on T2 (1), Hold A on T3 (2) and T4 (3); on T4
Tryndamere, the Brambleback and the Rearguard attack B, at least 8 + 4 + 2 against at most 3, so the
excess is at least 11; Conquer B (4) and Tryndamere's trigger twice, once for itself and once for the
Brambleback (6). **6 after T4**, and the T5 Hold of A and B is 8: the free curve's turn. The clock agrees
on the cards and not on the score: `node scripts/adversarial-check.mjs --price
OGN-034:1,UNL-029:1,OGN-040:1,SFD-004:1 --bodies 1` printed `price OGN-034x1 UNL-029x1 OGN-040x1
SFD-004x1: all T4, last unit T4, unitLast false, pays T4, income 1, bodies OGN-010 of [OGN-010 Legion
Rearguard E2 [Accelerate], UNL-001 Arena Kingpin E5 enters ready], hidden SFD-004x1` on `00021b9`. It
counts the cards paid by T4; it does not count that the conquest is worth 3, not 8.

**Why no ordering reaches 8 on T4.** The only scoring conquer effect in the pair is Tryndamere's, and its
only multiplier is Red Brambleback (the Tryndamere play's §2 and Leads). A conquest of B on T4 is worth
1 + 2 with one Brambleback there and 1 + 3 with two. Before it, T4 can bank at most A on T2, T3 and T4,
and B on T2 and T3 (472: *"A player may only Score, from either method, once per Battlefield per
turn."*; B has to be theirs again by T4 for Tryndamere to conquer it). So 8 on T4 needs either **B
scored twice before T4 and one Brambleback**, or **B scored once before T4 and two Bramblebacks**. Both
fail on the same count:

- Tryndamere is E7, so T4 needs 7 runes on the board. 8 are channelled by T4 (2 a turn, 315.3.b), so
  **at most one rune is recycled on T1 to T3**.
- Tryndamere must attack on T4. Paid with Energy, any readier costs E2 on top of his E7
  (`UNL-009 Upstage Comedy`, `RAD-010 Forbidden Technique`, Bushwhack played from hand); that is 9 runes.
  So the readier is a hidden Bushwhack, **one Power on T2 or T3**. A Brambleback that attacks on T4 is
  bought by T3 (a T4 Brambleback is E4 beside Tryndamere's E7): **one Power on T2 or T3 each**.
- B scored twice before T4 means a unit at B on T2. The pair has no Energy-1 unit (§6), so the T1 body
  takes A and the T2 one needs its [Accelerate]: **one Fury or Chaos Power on T2** (805.1.b.1).
- Each finish therefore asks **three Powers before T4**: the hide, a Brambleback and the [Accelerate];
  or the hide and two Bramblebacks. Seal of Rage, bought with the one recycle, gives one Power on T2 and
  one on T3 (on T1 nothing can use it: no battlefield is yours to hide at, and the Energy has gone to the
  body). The third Power is a second recycle, or a second Seal bought with one, and T4 has 6 runes.
  `UNL-185 Bloodharbor Ripper`'s Gold costs E1 and enters exhausted, so its rainbow is first usable the
  turn after; on T2 the Energy is spent and on T3 the Gold would serve T4.

So **T4 tops out at 7** (B conquered by the Rearguard on T3 and taken back by their garrison, then one
Brambleback) and the Hold-first Conquer finish is a **T5** line in every ordering: the lead's own (8 in
the T5 Main Phase) and this one (8 at the T5 Hold). It ties the free curve; it does not beat it.

## 3. Their deck: Calm/Order Radiant Dawn

The same deck, in the same seat, with the same draws as in the walks of slices 7 to 14.
`OGN-261 Radiant Dawn` (Calm/Order) never triggers, because nothing in the walk stuns. The cards it
plays: `OGN-210 Daring Poro` (Order, E2, M2, [Assault], so 3 as an attacker), `SFD-159 Trusty Ramhound`
(Order, E2, M2: *"While you have another unit here, I have +1 :rb_might:."*), `OGN-054 Sunlit Guardian`
(Calm, E3, M3, [Shield] and [Tank]), `OGN-052 Stalwart Poro` (Calm, E2, M2, [Shield]) and `SFD-157 Royal
Guard` (Order, E4, M2, with a 2-Might Sand Soldier token). Going second, their runes are 3, 5, 7 and 9 on
their T1 to T4. Their battlefield is B, `OGN-282 Monastery of Hirana`, whose conquer trigger nobody uses.

## 4. The turns, going first

Your opening four are Pouty Poro, Seal of Rage, Legion Rearguard and Bushwhack; your draws are Red
Brambleback (T1), Tryndamere (T2) and cards the walk does not play. `R` is the runes on your board after
the Channel Phase.

```
turn      R   play                                                         points
T1        2   Pouty Poro (E2) to base; a Fury rune recycled for Seal of     0
              Rage. One rune stays.
their T1  3   Daring Poro (E2) to base.                                     0
T2        3   Pouty Poro walks to A, empty: Conquer, +1. Rearguard (E2)     1
              to base. Seal: a Fury Power hides Bushwhack at A. One left.
their T2  5   Trusty Ramhound (E2) and Sunlit Guardian (E3) to base.        1
              Daring Poro walks to B, empty: Conquer B.
T3        5   Hold A: +1. Red Brambleback (E4, Seal's Power) to base.       2
              One left.
their T3  7   Hold B. Royal Guard (E4, Sand Soldier in base) and            3
              Stalwart Poro (E2) to base. Ramhound and Guardian (3 + 3)
              attack A: Pouty Poro dies. Conquer A. Bushwhack goes.
T4        7   No Hold. Tryndamere (E7: Seal and one rune recycled) to       3
              base, exhausted. Rearguard and Brambleback (2 + 4) walk
              to B: Daring Poro dies, the Rearguard dies. Conquer B, +1.
```

**T1, 0.** Two runes. Pouty Poro to base for both; one of them, a Fury rune, recycled for Seal of Rage's
Power. One rune stays on the board: this is the line's one recycle before T4.

**Their T1, 0.** Daring Poro to base. Going second, it entered exhausted.

**T2, 1.** Three runes. Pouty Poro is ready and walks to A, which is empty: you conquer A. Legion
Rearguard for two runes, without its [Accelerate]: its Power would be a second recycle (§2). Seal of Rage
exhausts for a Fury Power, which pays Bushwhack's [A]: it is hidden at A, a battlefield you control.

**Their T2, 1.** Ramhound and Sunlit Guardian to base. Daring Poro walks to B, which nobody holds, and
they conquer it. That is the board the line wants: an enemy garrison at B of 2 Might.

**T3, 2.** Five runes. Hold A, +1. Red Brambleback for four runes and Seal of Rage's Power, to base. The
Rearguard stays in base: taking B now would leave nothing of theirs there for Tryndamere.

**Their T3, 3.** Seven runes. Hold B, +1. Royal Guard with its Sand Soldier and Stalwart Poro to base.
Ramhound (3 beside the Guardian) and Sunlit Guardian (3) attack A; Pouty Poro's 2 kills nothing and their
6 kills it. They conquer A. **This is the break**: 107.3.d, *"If a player loses Control of a Battlefield,
any cards in the Facedown Zone associated with that Battlefield are removed during the next Cleanup."*
Bushwhack goes with A, and Tryndamere will enter exhausted.

**T4, 3.** Seven runes. Nothing to Hold. Tryndamere for all seven, his two Powers from Seal of Rage and
one rune recycled; he enters exhausted (143.4) and cannot attack. Rearguard and Brambleback walk to B
(6 against the Daring Poro's 2, [Assault] counting only when it attacks): the Poro dies, and they assign
its 2 to the Rearguard, which dies. You conquer B, +1, and the Brambleback buffs itself. **3 after T4.**

The walk stops here. The line claims T5 at best (§2), and after T4 it stands at 3 against their 3, with A
theirs and their T4 board still to come; the 8 at T5 needed A held on T3, T4 and T5.

## 5. Breaks to

Priced against the target, as #491 asks. Pouty Poro has [Deflect], 809.1.c: *"It is functionally short
for "Spells and abilities an opponent controls that target [me/this] cost  an amount of Power equal to
[Deflect Value] more to play as an additional cost for each  time they choose [me/this].""* Nothing else
in the line has it.

- **An attack on A on their T2 or T3**, the break the walk shows. It needs no card: their T2 units are
  ready on their T3, and A's garrison is a 2-Might body. It costs a Hold of A and, through 107.3.d, the
  hidden Bushwhack: Tryndamere attacks on T5, not T4.
- **Removal on Pouty Poro at A before their T3 attack ends**: `OGN-213 Hidden Blade` (Order, E2 P1) at
  P2 with the [Deflect]; the same loss of A and Bushwhack.
- **`OGN-045 Defy` on Bushwhack** (Calm, E1 P1: *"Counter a spell that costs no more than :rb_energy_4:
  and no more than :rb_rune_rainbow:."*; Bushwhack prints E2 P1). Tryndamere enters exhausted.
- **`OGN-229 Vengeance` on Tryndamere** (Order, E4 P2, *"Kill a unit."*; no [Deflect] on him) on T4:
  the conquest is 1 + 0.
- **No enemy garrison at B, or one above 3 Might.** Unopposed there is nothing at B, so Tryndamere's
  trigger has no excess to count and the conquest is 1; with B held by them at 6 Might or more against
  14, the excess is under 5 once lethal damage is subtracted. The lead's board names the window.

## 6. Against the free Hold curve, and the floor this has to beat

**The baseline.** `npm run -s adversarial -- --turns` on `00021b9` prints the Chaos/Fury rows against
**T6**. The #879 ruling judges a pair holding Fury and Chaos against the hand-walked accelerated curve,
**T5**: an [Accelerate] body paid on T2 (`OGN-010 Legion Rearguard`, `UNL-127 Mister Root`) takes the
second battlefield that turn, so the free curve is 2, 4, 6, 8. A line beats it only at T4. The pair has
no Energy-1 unit: every Fury or Chaos unit in `data/cards.json` costs E2 or more (`OGN-013 Pouty Poro`,
`OGN-171 Mystic Poro` and their peers), so two T1 bodies are never paid.

**The pair's catalogued BURST and CHAINs**, read off the same run (the coverage table's Chaos/Fury row
counts BURST 1 and CHAIN 2). Read, not edited:

| entry | class | clock | by hand |
|---|---|---|---|
| tryndamere-brambleback-conquer | BURST | `T 7 vs T6 baseline  SLOWER  BURST    fury` | T6 with Seal of Rage (the Tryndamere play) |
| mister-root-accelerated-yasuo-power-nexus-turn-four | CHAIN | `T 5 vs T6 baseline          CHAIN    chaos` | T4 on a Power Nexus (slice 10) |
| yasuo-ride-the-wind-hold-curve-turn-five | CHAIN | `T 5 vs T6 baseline          CHAIN    chaos` | T5 (slice 6) |

**The floor** is therefore the mono-Chaos Power Nexus line at T4 by hand. This play's line is T5 in every
ordering (§2): it is under the floor and ties the free curve. **It enters no entry.** The lead's
ordering with two Bramblebacks on the clock, `node scripts/adversarial-check.mjs --price
OGN-034:1,UNL-029:2,OGN-040:1 --bodies 1`, printed `price OGN-034x1 UNL-029x2 OGN-040x1: all T4, last
unit T4, unitLast true, pays T5, income 1, bodies OGN-010 of [OGN-010 Legion Rearguard E2 [Accelerate],
UNL-001 Arena Kingpin E5 enters ready]`, the T5 the lead named.

## 7. Verdict

Lead 1 clocks **T5**. The hidden-Bushwhack ordering brings Tryndamere's attack to T4 and the clock's
price with it, but the conquest is worth 3 and T4 tops out at 7; three Powers are needed before T4 and
the one recycle that keeps Tryndamere's seven runes buys only two. The finish ties the free curve,
falls under the pair's Power Nexus floor, and enters nothing. Against Radiant Dawn their T3 attack on A
takes the Hold and the hidden Bushwhack, and the line stands at 3 after T4.

## 8. Not verified

- **"Excess damage"** has no paragraph in the 2026-10-09 rules (`grep -n -i excess` returns only deck
  and draw paragraphs). This play reads it as the Tryndamere play does: damage assigned beyond what kills
  the enemy units. On the lead's board the margin is wide (11 or more), so a stricter reading does not
  move the count; a garrison with [Shield] is not checked.
- **The Brambleback doubling Tryndamere's trigger** is taken from the Tryndamere play and the entry
  tryndamere-brambleback-conquer, not re-derived here (*"Your conquer effects for conquering here
  trigger an additional time."*).
- **One opponent.** The walk is against Radiant Dawn only, as in slices 6 to 14; no deck that holds Defy,
  Vengeance or Hidden Blade on curve is walked.
- **The free curve against the same deck** is not walked.
- **The simulation** draws with no mulligan, going first, from a deck with exactly the counts named in
  §1; it is not a deck list.

## Leads

- **The clock prices a conquest payoff by its cards, not its worth.** `--price
  OGN-034:1,UNL-029:1,OGN-040:1,SFD-004:1` says `pays T4`, and the line is 6 to 7 at T4. A clock row for a
  Hold-first Conquer would need the points banked before the conquest, which `scripts/adversarial-check.mjs`
  does not schedule. Staged for `docs/rules-notes/combos.md`: the Chaos/Fury Hold-first Conquer is a T5
  line in every ordering, by the Power count of this play's §2.
- **A hidden Bushwhack is the Fury readier that costs no Energy on the turn it fires**, so it is the one
  that moves an E7 attacker a turn earlier on a seven-rune T4. Not checked for other E7+ attackers.
