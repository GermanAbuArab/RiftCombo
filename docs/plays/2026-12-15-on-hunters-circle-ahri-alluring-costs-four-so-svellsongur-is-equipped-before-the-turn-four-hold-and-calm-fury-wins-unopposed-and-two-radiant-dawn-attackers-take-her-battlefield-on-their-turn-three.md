# Play — On Hunters' Circle, Ahri, Alluring costs four, so Svellsongur is equipped before the turn-four Hold and Calm/Fury wins unopposed, and two Radiant Dawn attackers take her battlefield on their turn three

Issue #913 (a slice of #200), 2026-12-15. Constructed, Duel (487). Rules version 2026-10-09.
Card text verbatim from `data/cards.json`; rules pasted from
`data/Riftbound-Core-Rules-2026-10-09.txt`. Read
[the unopposed clock](2026-09-12-the-unopposed-clock.md) for the baseline this is measured against,
[the coverage table](2026-10-27-identity-coverage-by-legend-pair.md) for why this pair,
[Blue Sentinel lands on turn two](2026-12-15-blue-sentinel-lands-on-turn-two-so-ahri-alluring-scores-twice-at-the-turn-four-hold-and-calm-mind-wins-unopposed-and-a-daring-poro-on-the-lone-steel-paws-holds-it-to-turn-five.md)
for slice 14, whose shape and opponent this play reuses and whose §6 found the one-rune gap this line
closes, and
[Ahri lands on turn three and a Power Nexus pays the eighth point](2026-11-16-ahri-lands-on-turn-three-and-a-power-nexus-pays-the-eighth-point-so-calm-order-wins-turn-four-unopposed-and-turn-five-when-they-take-b.md)
for slice 7's Ahri line, which this pair also runs.

**Subject: the strongest Calm/Fury line by turn four.** Calm/Fury is the fifteenth and last legend pair
of the identity-first pass. The clock gives it a **T5** Hold baseline, and the hand count agrees: two
`VEN-043 Steel Paws` (Calm, E1) on T1 take both battlefields on T2, so the free curve is 2, 4, 6, 8. A
Calm/Fury line therefore counts only if it pays by T4. Of the pair's legal, priced INFINITEs, BURSTs and
CHAINs, three print T4, and none of them pays by T4 in an ordinary Calm/Fury game (§6). The synthesized
line is a CHAIN: **on the free curve, `SFD-059 Svellsongur` (Calm gear, E3 P1) is played on T2 with the
runes the free curve leaves idle; on T3 `OGN-066 Ahri, Alluring` (Calm, E5 P1) is played onto `RAD-163
Hunters' Circle`, which takes one Energy off the first unit played there, and that one Energy is the
equip that slice 14 found missing; at the T4 Hold Svellsongur's copy of her text scores her point a second
time.** That is **8 at the T4 Hold, a turn before the free curve**, but only in a game where Hunters'
Circle is your battlefield: one game in three (487.5). It enters as a candidate. Walked as a game against
the Calm/Order Radiant Dawn deck of slices 7 to 14, their Daring Poro takes the battlefield left to a lone
Steel Paws on their T2, and on their T3 Trusty Ramhound and Sunlit Guardian take Ahri's battlefield at 6
Might against her 4: **3 points after T4 against their 5, and the line has nothing left to score with.**

---

## 1. Needs

| | |
|---|---|
| **Legend** | `VEN-139 Rogue Assassin` (Fury/Calm, tag Akali), the pair's only legend; its Chosen Champion is an Akali unit the line never plays, so Ahri is drawn |
| **The bodies** | two `VEN-043 Steel Paws` (Calm, E1, M0) on T1 |
| **The copier** | `SFD-059 Svellsongur` (Calm gear, E3 P1, Equipment) on T2, equipped on T3 |
| **The payoff** | `OGN-066 Ahri, Alluring` (Calm, E5 P1, M4), drawn, played on T3 |
| **The battlefield** | `RAD-163 Hunters' Circle` (colourless), your own battlefield A |
| **The walk adds** | `OGN-052 Stalwart Poro` and `OGN-054 Sunlit Guardian` (both Calm), on T4 |

The cards' text, pasted. Hunters' Circle: *"For each player, the first unit or gear they play here on their
turn costs :rb_energy_1: less."* Svellsongur: *"[Equip] :rb_energy_1::rb_rune_calm:
(:rb_energy_1::rb_rune_calm:: Attach this to a unit you control.) As this is attached to a unit, copy that
unit's text to this Equipment's effect text for as long as this is attached to it."* Ahri, Alluring:
*"When I hold, you score 1 point."* Steel Paws: *"[Deflect] (Opponents must pay :rb_rune_rainbow: to
choose me with a spell or ability.) [Empower] :rb_energy_7: (:rb_energy_7:: Empower me. Use only if not
Empowered.) [Empowered][>] I have +7 :rb_might:."* Rogue Assassin: *"[Empower]
:rb_energy_3::rb_rune_rainbow: (:rb_energy_3::rb_rune_rainbow:: Empower this. Use only if not Empowered.)
[Action][>] :rb_exhaust:: If it's your turn, move a friendly unit in a showdown to base and if I'm
[Empowered], ready it."* The legend plays no part in the line.

**The battlefield is one game in three.** 487.5: *"Setup: Each player randomly selects one (1) of their
three (3) Battlefields. The other two are removed and will not be used for this game. The selected
Battlefields are placed simultaneously in the Battlefield Zone."* A deck holds at most one Hunters'
Circle, 103.5.c: *"Cannot include more than one of a Battlefield of the same name when there are more than
one required for the deck."* So the line runs in one game in three, and a deck that also holds `SFD-214
Power Nexus` runs slice 7's Ahri line in a second game in three (§6).

The line needs three Calm Power before the T4 Hold, one each for Svellsongur, Ahri and the equip, and
nothing else asks Power. A Rune Deck of twelve Calm runes makes all three certain, 103.4.a.1: *"Cards in
the Rune Deck must be of the Domain Identity of your Champion Legend."* Calm is in Rogue Assassin's
identity, so twelve Calm is a legal Rune Deck. A mixed Rune Deck is not measured here.

Steel Paws, Svellsongur, Ahri, Stalwart Poro and Sunlit Guardian are mono-Calm, so each is in the
identity, 103.2.b.3: *"If a card has a single Domain, then that card is permitted in the Domain Identity
that corresponds to the same Domain."* Hunters' Circle has no domain, 103.2.b.5: *"If a card has no
Domain, then that card is permitted in decks of any Domain Identity."* Three copies is the cap, 103.3.b:
*"Your Main Deck can include up to 3 copies of the same named card."* None of the base codes (`VEN-139`,
`VEN-043`, `SFD-059`, `OGN-066`, `RAD-163`, `OGN-052`, `OGN-054`, `OGN-010`) is a Signature card
(`signature` is false for every printing in `data/cards.json`), and none is in `data/legality.json`.

**How often the cards come.** Going first with no mulligan, the line needs two Steel Paws among the
first 5 cards, a Svellsongur among the first 6 and an Ahri among the first 7. From a 39-card draw pile
holding 3 of each, all three come in **0.362%** of deals, counted exactly over the first seven cards; a
simulation of 1,000,000 deals reads 0.36%. With Hunters' Circle selected in one game in three (487.5),
the line is on in **0.121%** of games. Slice 14's line, which needs no battlefield and keeps Ahri in the
Champion Zone, is on in 1.154%: the price of a drawn Ahri and a named battlefield.

## 2. What the line does, and why each step is legal

**Two bodies on T1, two Conquers on T2.** Units enter exhausted, 143.4: *"Units enter the Board
exhausted."* The T2 Awaken readies them, 315.1.b: *"1. The Turn Player readies all Game Objects they
control that are able to be readied."* A Standard Move costs only the exhaust, 144.2: *"Exhausting the
Unit is the Cost for this action."*, and goes from base to a battlefield, 144.4.a: *"Units may move from
their Base to a Battlefield."* Each Steel Paws walks onto an empty battlefield and takes it, 471.1:
*"Conquer: A player gains Control of a Battlefield they did not yet Score this turn."*

**Svellsongur is played on T2 with the runes the free curve leaves idle.** It is a gear, so it goes to
base, 359.2.d: *"If it is a Non-Unit Gear, it enters the Board Ready at the player's Base."* Three of the
four T2 runes are exhausted for its `:rb_energy_3:`, and one of the four, a Calm rune, is recycled for its
`:rb_rune_calm:`. 164.2.a: *"[Reaction][>] [E]: Add [1]."* 164.2.b: *"[Reaction][>] Recycle this: Add
[C]."* 164.2.b.1: *"The Power added this way corresponds to the Domain of the Rune that is being
Recycled."* Recycled runes leave the board, 417.1.b: *"Runes are Recycled to the Rune Deck."* Three runes
stay. Hunters' Circle does not discount it: a gear is never played *"here"*, at a battlefield.

**Ahri costs four at Hunters' Circle.** She is played straight onto A, 355.2.a: *"By default, Valid
locations include the controller’s Base or a Battlefield the controller controls."* She is the first unit
or gear you play there that turn, so the Circle applies at the cost step, 356.4.a: *"Discounts may be
applied by the card being played or by any other card or effect."* After the T3 Channel the board holds
five runes: four are exhausted for her `:rb_energy_4:` and one of them is recycled for her
`:rb_rune_calm:`. Four runes stay, one of them ready.

**The fifth rune pays the equip.** Equip is an activated ability, 818.1.c.2: *"Equip is functionally short
for “[Cost]: Attach this gear to a unit you control.”"* The ready rune is exhausted for its
`:rb_energy_1:`, and a rune is recycled for its `:rb_rune_calm:`. Three runes stay. Its choice is a
target, 818.1.b.1: *"Equip’s choice is a Target."*, and Ahri is yours. This is the rune slice 14 found
missing: off the Circle Ahri takes all five T3 runes and the equip waits for T4, after the Hold that
would have paid it.

**Ahri now carries her own hold point twice.** Svellsongur's sentence copies her printed text into its
Effect Text, and an attached card's Effect Text is appended to the card it is attached to, 435.1.c: *"The
Top-Most card has all Effect Text of all cards Attached to it appended to its Rules Text."* The 2026-10-09
rules name that sentence a copy effect, 479.1.d: *"Effects for this layer can be identified by the phrase
"copy" in the text."* One Svellsongur on one unit gives that unit two instances of its text (R36 = B, #706:
v Svellsongur give v + 1 instances), so Ahri reads "When I hold, you score 1 point" twice.
`svellsongur-copy-hold`, verified, rests on the same reading with three copies.

**At the T4 Hold, Ahri scores twice.** The Beginning Phase scores first, 315.2.b.2: *"1. The Turn Player
Holds all Battlefields they Control."* 471.2: *"Hold: A player maintains Control of a Battlefield they did
not yet Score this turn during their Beginning Phase."* Each instance is a Hold Effect of a unit,
383.4.d.2.a: *"The Hold Abilities of Units are put on the Chain as Pending Items after the Unit these
effects correspond to are present at a Battlefield when a player maintains control of it and Gains 1
Victory Point during their Beginning Phase from Holding."* Her points are not Scores: they are 194.1.c,
*"Spells, Triggered Abilities and Activated Abilities that instruct them to gain one or more points."*
(R2 = A), so the once-per-battlefield cap does not reach them, 472: *"A player may only Score, from either
method, once per Battlefield per turn."*, and the Final Point rule does not either, 473.1.a.1: *"Notably,
points Gained from sources that are not Conquer are not beholden to these restrictions."*

**The game ends at the T4 Hold.** The Channel Phase comes after the scoring, 315.3.b: *"1. The Turn Player
channels 2 runes from their Rune Deck."*, and the eighth point is in by then. 194.2: *"A player wins the
game if, in a cleanup, they have points greater than or equal to the Victory Score and more points than
any other player."*

**Unopposed, going first:**

```
            free Hold curve                    the line
turn  R     play                      points   play                                points
T1    2     two Steel Paws (E1) to       0     same                                   0
            base.
T2    4     Paws to A, Paws to B:        2     same: 2. Svellsongur (E3, a Calm       2
            two Conquers.                      rune recycled) to base: 3 stay.
T3    6/5   Hold A, Hold B.              4     Hold both: 4. Ahri to A at the         4
                                               Circle (E4, a Calm rune recycled).
                                               Equip (E1, a Calm rune recycled).
T4    8/5   Hold A, Hold B.              6     Hold both: 6. Ahri, twice: +2.         8 win
T5    10    Hold A, Hold B.              8 win
```

`R` is the runes on the board after the Channel Phase, the free curve's first and the line's second.
**The line spends T2's four runes and T3's five on three costs, and nothing after**: the free curve plus a
copier and a point card, bought with the runes the free curve leaves idle and the one Energy the Circle
gives back.

## 3. Their deck: Calm/Order Radiant Dawn

The same deck, in the same seat, with the same draws as in the walks of slices 7 to 14.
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

Calm/Fury against Calm/Order. Your battlefield is A, Hunters' Circle; theirs is B, `OGN-282 Monastery of
Hirana`, whose trigger nobody uses. Your opening four are two Steel Paws, Svellsongur and Ahri; your draws
are Stalwart Poro (T1), `OGN-010 Legion Rearguard` (Fury, E2, M2; T2), Sunlit Guardian (T3) and a card the
walk does not play (T4). Unlike slice 14's Nine-Tailed Fox, Rogue Assassin takes no Might off an attacker.
`R` is the runes on your board after the Channel Phase.

```
turn      R   play                                                         points
T1        2   Two Steel Paws (E1 each) to base. None left.                 0
their T1  3   Daring Poro (E2) to base. One left.                          0
T2        4   Paws 1 walks to A, Paws 2 to B, both empty: two Conquers.    2
              Svellsongur (E3, a Calm rune recycled) to base. Three
              runes stay.
their T2  5   Trusty Ramhound (E2) and Sunlit Guardian (E3) to base.       1
              Daring Poro (3) attacks B: Paws 2 dies. Conquer B.
T3        5   Hold A: +1. Ahri to A at the Circle (E4, a Calm rune         3
              recycled). Equip (E1, a Calm rune recycled). Three stay.
their T3  7   Hold B: +1. Royal Guard (E4, Sand Soldier in base) and       3
              Stalwart Poro (E2) to base. Ramhound (3) and Guardian (3)
              attack A's 4: Ahri and Paws 1 die. Conquer A: +1.
T4        5   No battlefield. Stalwart Poro (E2) and Sunlit Guardian       3
              (E3) to base. None left.
their T4  9   Hold A and B: +2. Soaring Scout, Vanguard Captain (two       5
              Recruits), Helm.
```

**T1, 0 points.** Two runes, both Steel Paws to base. Hand: Svellsongur, Ahri and Stalwart Poro.

**Their T1, 0.** Three runes. Daring Poro to base. Going second, it entered exhausted and cannot walk
onto a battlefield before your T2.

**T2, 2.** Four runes. Both Steel Paws are ready (315.1.b): Paws 1 walks to A and Paws 2 to B, both
empty, and you conquer both. Svellsongur for three runes and a fourth recycled for its Calm Power, to base
(359.2.d). Three runes stay. Legion Rearguard stays in hand: no rune is left.

**Their T2, 1.** Five runes. Ramhound and Sunlit Guardian to base, exhausted. Daring Poro, an attacker at
3, walks to B. Steel Paws deals 0, and 1 damage is already lethal to it, 142.4.b: *"Lethal Damage for a
Unit is a non-zero amount greater than or equal to that Unit’s Might."* It dies, and they conquer B. Both
battlefields hold a lone 0-Might Paws, so the Poro wins its combat at either; the walk sends it to B, their
own battlefield. On A instead it takes the Circle, the break §5 prices first.

**T3, 3.** Hold A, +1: 3. Five runes after the Channel. Ahri to A at the Circle for four runes and a
recycled Calm rune (355.2.a, 356.4.a); the equip for the fifth rune and a recycled Calm rune. Ahri carries
her hold point twice. A defends at 4: Steel Paws 0, Ahri 4. Stalwart Poro and Legion Rearguard stay in
hand.

**Their T3, 3.** Seven runes. Hold B, +1: 2. Royal Guard and its Sand Soldier to base, Stalwart Poro to
base, one rune left. Their ready units are Ramhound and Sunlit Guardian; the Daring Poro at B cannot reach
A without [Ganking] (144.4.c.1: *"Units with Ganking may use their Standard Move to Move from Battlefield
to Battlefield."*). Ramhound and Guardian walk to A together: Ramhound has another unit there, so 3, and
Guardian 3, **6 against A's 4**. This attack wins its combat, the walk's rule for an attack. Your 4 damage
must go to the [Tank] first: 3 kills the Guardian and 1 lands on Ramhound, which lives. Their 6 kills Ahri
(4) and Steel Paws (1 is lethal, 142.4.b). They conquer A, +1: 3. Svellsongur detaches where Ahri was,
436.4: *"When a card Detaches from a Top-Most Card, its location is the same as the Top-Most Card from
which it Detached."*, and goes back to base, 436.4.a: *"If the Detached card was a Gear and this causes it
to become present at a Battlefield, it will be Recalled during the next Cleanup."*

**T4, 3.** Five runes after the Channel. You control no battlefield, so you hold nothing: **3 after T4,
against the unopposed line's 8.** A unit can only be played to your base or a battlefield you control
(355.2.a), so Stalwart Poro and Sunlit Guardian go to base for all five runes. Svellsongur is at base with
nothing to copy.

**Their T4, 5.** Nine runes. Hold A and B, +2: 5. Soaring Scout, Vanguard Captain (two Recruits) and Helm
of Suppression. **The walk stops here: they lead 5 to 3 and hold both battlefields, and your line has no
point card left.** What follows is an ordinary board game the line does not decide.

## 5. Breaks to

Priced against the target, as #491 asks. Steel Paws has [Deflect], so a spell aimed at one costs a
rainbow more, 809.1.c: *"It is functionally short for "Spells and abilities an opponent controls that
target [me/this] cost an amount of Power equal to [Deflect Value] more to play as an additional cost for
each time they choose [me/this].""*, with X 1 when unprinted, 809.1.b.3: *"If X is omitted, it is
presumed to be 1."*, payable in any domain, 809.1.c.1: *"The Power used to pay this cost may always be of
any Domain."* Ahri and Svellsongur have no [Deflect].

- **A unit of theirs that attacks the Steel Paws on A on their T2.** It needs no card: going second, their
  T1 unit is ready on their T2, and either lone Paws holds its battlefield at 0 Might. On A it takes the
  Circle: Ahri costs five again, the equip waits for T4, and the line is slice 14's one-rune gap, 7 at
  best after T4. On B, the walk's choice, it costs B's Holds and leaves A's 4 open to their T3 attack.
- **Two ready units on their T3 against A's 4.** The walk's break. A holds 4 Might (Ahri 4, Paws 0) and
  the T3 runes all go to Ahri and the equip, so nothing else defends it. Radiant Dawn's T2 units, Trusty
  Ramhound and Sunlit Guardian, bring 6; losing A costs both Ahri points and A's Holds.
- **`OGN-224 Salvage` on Svellsongur** (Order, E2 P1: *"[Action] (Play on your turn or in showdowns.) You
  may kill up to one gear. Draw 1."*). On their T3, after the equip, it costs one of Ahri's T4 points: 7 at
  the T4 Hold. Before the equip, on their T2, it leaves Ahri scoring once: 7. `SFD-005 Detonate` (Fury,
  E1 P1, *"Kill a gear. Its controller draws 2."*) does the same for any deck with Fury, Calm/Fury's own
  among them. Neither is in the walked deck.
- **Removal on Ahri.** `OGN-213 Hidden Blade` (Order, E2 P1: *"Kill a unit at a battlefield. Its
  controller draws 2."*) and `OGN-229 Vengeance` (Order, E4 P2, *"Kill a unit."*) reach her with no
  surcharge. After the equip it costs both T4 points: 6, the free curve.
- **Removal on a Steel Paws.** `SFD-162 Blood Money` (Order, E2, *"Kill a unit at a battlefield with 2
  :rb_might: or less."*) and `UNL-159 Soul Harvest` (Order, E2 P1, 3 Might or less) cannot reach Ahri's 4,
  but either kills a Paws for one rainbow more. On B it costs that battlefield's Holds; on A before T3 it
  leaves A empty, and if A is not retaken the Circle is not yours to play Ahri onto.
- **`OGN-133 Flurry of Blades`** (Body, E1, no Power: *"[Reaction] (Play any time, even before spells and
  abilities resolve.) Deal 1 to all units at battlefields."*). It chooses nothing, so [Deflect] asks
  nothing, and its one damage kills both 0-Might Paws at once (142.4.b). Played from a rune left ready on their T1,
  in the showdown the second Paws' walk opens on your T2, it leaves B unconquered and A empty: 1 after T2, and Ahri has no
  battlefield of yours to be played onto on T3 without a retake. Ahri's 4 survives it. Body is outside the
  walked deck.
- **Not `OGN-045 Defy` and not `VEN-045 Helm of Suppression`.** Defy counters *"a spell that costs no
  more than :rb_energy_4: and no more than :rb_rune_rainbow:"*, and the Helm makes *"Opponents' spells
  cost :rb_energy_1: more."*; the line plays no spell.
- **The battlefield.** Off Hunters' Circle the line pays at the T5 Hold, the free curve's turn: two games
  in three by 487.5.

## 6. Against the free Hold curve, and the BURST and CHAIN shapes searched

**The baseline.** `npm run -s adversarial -- --turns` on `f5ccbbd` prints the Calm/Fury rows against
**T5**, and the hand count agrees (two Steel Paws on T1, §2). So the line has to pay by T4.

**The line on the clock, and why this slice goes by the hand count.** The full run on this slice's tree
prints the entry as
`T 5 vs T5 baseline          CHAIN    calm         steel-paws-svellsongur-ahri-alluring-hunters-circle-hold-curve-turn-four`.
The clock does not read Hunters' Circle's discount: it prices Ahri at E5, so the five T3 runes go to her,
the equip is paid on T4, and because the payoff is a Hold it charges one more Beginning Phase: T5. That is
the hand count **off** the Circle, where the equip lands in the T4 Main Phase, after the Hold it was meant
to double. **On** the Circle every cost is paid on T3 (§2) and the T4 Hold is the eighth point, so the
hand count is **T4, a turn ahead of the free curve's T5**, in the one game in three the Circle is your
battlefield. The entry is promoted on that hand count, and the coverage table's clocked column, which
reads the clock, does not list it (§2 of the coverage table says so). `node scripts/adversarial-check.mjs
--price VEN-043:2,SFD-059:1,OGN-066:1,RAD-163:1` prints `pays T4`, but that probe is told nothing about
the payoff's timing and charges a further Beginning Phase only when a unit is paid last, so it is not
evidence either way.

**The pair's catalogued INFINITEs, BURSTs and CHAINs**, read off `npm run -s adversarial -- --turns` at
`f5ccbbd`, before this slice's entry. The clock prints a mono-Calm or mono-Fury row against that domain's
own baseline; the column here is the turn.

| entry | class | clock | runs in Calm/Fury by T4? |
|---|---|---|---|
| ahri-alluring-power-nexus-hold-curve-turn-four | CHAIN | T4 | yes, with Ahri drawn (no Calm/Fury legend has the Ahri tag), but only on a Power Nexus: one game in three (487.5) |
| reveler-loop-nasus-brambleback-conquer | BURST | T4 | no: its fuel is threshold-reveler-infinite-energy's loop, and the clock's T4 needs two `VEN-046 Nasus, Ascended` (E8 P1 each) landed by T3, E16 P2 against the 12 Energy of T1 to T3 |
| threshold-reveler-infinite-energy | INFINITE | T4 | it runs in a Rogue Assassin deck (Akali is its legend), but only against an opponent who already controls `VEN-166 Threshold` with exactly one defender of 4 Might or more; it is energy, and scores nothing by itself |
| reveler-svellsongur-jhin-infinite-power | INFINITE | T5 | the same opponent-side need, and T5 |
| nasus-ascended-brambleback-conquer | BURST | T7 | two Nasus, Ascended by hand |
| tryndamere-brambleback-conquer | BURST | T7 | Tryndamere and Red Bramblebacks by hand |
| skyfall-ahri-conquer | BURST | T8 | a Skyfall conquer at T8 |

**No BURST reaches 8 by T4.** A BURST needs one scoring event worth eight. At a Hold with v Svellsongur
on one Ahri, her trigger fires v + 1 times (R36 = B), so the T4 Hold of A and B with one Ahri is worth
2 + (v + 1): one Svellsongur takes 6 to 8 (this line), but one scoring event worth eight by itself asks
v = 5, two past the three-copy cap (103.3.b), and five Svellsongur with their equips would be E20 P10
against the 12 Energy of T1 to T3. The Bramblebacks' conquer
BURSTs need Nasus or Tryndamere landed earlier, T7 by hand. The line's own T4 Hold is worth four, 4 to 8,
and the eight is reached across the T2, T3 and T4 scoring events, which is why it is a CHAIN.

**The cards checked for the missing rune off the Circle**, and why none closes it: off the Circle,
Svellsongur on T2 (E3 P1) and Ahri on T3 (E5 P1) take all nine runes, and the equip (E1 and Calm) has
none before the T4 Hold.

- The gap is one **Energy**, not Power: off the Circle the T3 costs are E6 (Ahri E5, the equip E1) and
  two Calm Power, and five ready runes give at most five Energy (164.2.a), while a recycled rune gives
  Power only (164.2.b). Every Calm or Fury card read for it returns Power, or an exhausted rune, or less
  Energy than it costs that turn: `RAD-029 Life from Stone` (Calm, E1, *"Draw 1 and channel 1 rune
  exhausted."*) and `OGN-047 Find Your Center` (Calm, E3, the same channel) pay Energy for a rune that
  arrives exhausted; `UNL-049 Honeyfruit` (Calm, E2, enters exhausted, adds a rainbow) and `OGN-040 Seal
  of Rage` (Fury, E0 P1, adds Fury Power) add Power only; `UNL-022 Jhin, Murderous Artist` (Fury, E4 P1)
  and `RAD-015 Akali, Brash` (Fury, E5 P1) add one Energy and a rainbow when they move, for four or five
  Energy first.
- `VEN-161 Piltovan Forge` (*"While you control this battlefield, the first friendly gear activated
  ability played each turn costs :rb_energy_1: less."*) would discount the equip itself, which also
  closes the gap. Whether an [Equip] is a "gear activated ability played" under the Forge's wording is not
  read here (§8), so it is a lead, not a second entry.
- `SFD-214 Power Nexus` does not close it, but slice 7's line wins on it the same turn.

**The two ALT_WINs that pay by T4** are flurry-of-feathers-grand-plaza-win (T4) and
frisky-hunter-grand-plaza (T4). Both are mono-Calm, so both run in a Calm/Fury deck, and both win only on
`OGN-293 The Grand Plaza`, one game in three (487.5). They do not count here because they end the game
without points: the coverage table counts ALT_WINs apart from the "clocked by T4" column, which reads
INFINITE, BURST and CHAIN only, and the slice-6 rule asks this slice for a BURST or CHAIN shape. This
slice re-walks neither, so it says nothing new about them. desert-call-vi-sand-soldier-plaza is T6 and
banned.

**So T4 tops out at 8 for Calm/Fury on a named battlefield only**: on Hunters' Circle with this line, on
a Power Nexus with slice 7's. A deck holding both runs a T4 line in two games in three. On the third
battlefield it is the free curve's T5.

## 7. Verdict

Unopposed, Calm/Fury wins at the T4 Hold with the free Hold curve, Svellsongur from T2, and Ahri,
Alluring played onto Hunters' Circle on T3 for four and equipped the same turn, her hold point scored
twice. That is a turn before the free curve's T5, in one game in three. **It enters as
`steel-paws-svellsongur-ahri-alluring-hunters-circle-hold-curve-turn-four`, `status: candidate`.**
Against Radiant Dawn it does not win: Daring Poro takes B on their T2, Ramhound and Sunlit Guardian take
A and Ahri with it on their T3, and the line stands at 3 after T4 against their 5. The count of pairs
without a line that beats its baseline stays at 0. Every card of the line is Calm or colourless, so the
entry counts in every pair with Calm.

## 8. Not verified

- **The free curve against the same deck.** Only the line is walked against Radiant Dawn. The free curve
  has the same T1 and T2 and the same lone 0-Might bodies; past that it is not walked.
- **The Daring Poro's choice of battlefield on their T2.** Both attacks win their combat; the walk sends
  it to B. The attack on A is priced in §5, not walked turn by turn.
- **One opponent.** The walk is against Radiant Dawn only, as in slices 6 to 14. No player who holds
  Hidden Blade, Vengeance, Salvage or Blood Money is walked.
- **Piltovan Forge on an [Equip].** Not read against 818 and the Forge's "gear activated ability" wording.
- **A mixed Rune Deck.** The line is walked with twelve Calm runes; the odds of three Calm Power by T3 with
  fewer are not measured.
- **The clock's T5 for this entry.** The T4 is the hand count of §2, not a clock reading.
- **The clock's open gaps** (#541, #548, #552, #187, #487, #539, #551) are not re-checked for this line.
- **The simulation** draws with no mulligan, going first, from a deck with exactly the counts named in
  §1; it is not a deck list.

## Leads

- **For `docs/rules-notes/combos.md`, staged here:** a one-Energy battlefield discount on the payoff unit
  is worth a whole activated ability that turn. On the free Hold curve, Svellsongur on T2 and Ahri on T3
  leave the equip one rune short before the T4 Hold; Hunters' Circle's first-unit discount gives that rune
  back, and the copied hold point is the eighth. Slices 12 and 14 spend the T2 runes on a multiplier unit;
  this one spends them on a copier gear.
- **The clock does not read a battlefield's cost discount.** It prints this entry at T5, the hand count
  off Hunters' Circle, where the hand count on it is T4. Filed as a side-finding on #913.
- **Piltovan Forge as a third battlefield.** If an [Equip] is a "gear activated ability played", a deck
  with Power Nexus, Hunters' Circle and Piltovan Forge runs a T4 line in every game whose cards come.
