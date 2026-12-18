# Play — Evelynn, In Control lands on turn two over a facedown card, so Calm/Chaos wins at the turn-four Hold unopposed, and a Daring Poro on the lone Steel Paws holds it to turn five

Issue #892 (a slice of #200), 2026-12-14. Constructed, Duel (487). Rules version 2026-10-09.
Card text verbatim from `data/corpus_flat.txt`; rules pasted from
`data/Riftbound-Core-Rules-2026-10-09.txt`. Read
[the unopposed clock](2026-09-12-the-unopposed-clock.md) for the baseline this is measured against,
[the coverage table](2026-10-27-identity-coverage-by-legend-pair.md) for why this pair,
[Chem-Baroness banks a Gold](2026-12-10-chem-baroness-banks-a-gold-for-the-fourth-power-nexus-rainbow-so-renata-glasc-scores-the-eighth-point-on-turn-four-and-mind-order-beats-the-free-curve-by-a-turn-unopposed.md)
for the slice before, whose opponent this play reuses, and
[Mister Root Accelerated and a Power Nexus](2026-12-09-mister-root-accelerated-and-a-power-nexus-let-yasuo-score-the-eighth-point-on-turn-four-so-chaos-mind-beats-the-free-curve-by-a-turn-unopposed-and-radiant-dawn-breaks-it-on-their-turn-two.md)
for the Yasuo line this pair also runs.

**Subject: the strongest Calm/Chaos line by turn four.** Calm/Chaos is the twelfth legend pair of the
identity-first pass. The clock gives it a **T5** Hold baseline, and the hand count agrees: two
`VEN-043 Steel Paws` (Calm, E1) on T1 take both battlefields on T2, so the free curve is 2, 4, 6, 8. A
Calm/Chaos line therefore counts only if it pays by T4. Of the pair's legal, priced INFINITEs, BURSTs and
CHAINs, only slice 7's mono-Calm Ahri line does, and only on a Power Nexus (§6). The synthesized line is
a CHAIN: **on the free curve, `RAD-109 Evelynn, In Control` (Chaos, E4 P1) lands on T2 at the battlefield
one Steel Paws took, over a card hidden there the same turn, and her hold trigger adds a point at the T3
and the T4 Holds.** That is **8 at the T4 Hold, a turn before the free curve, on any battlefield**, and
the clock prints it at T3 (§6 says why its T3 is the hand count's T4). It enters as a candidate. Walked
as a game against the Calm/Order Radiant Dawn deck of slices 7 to 11, their Daring Poro takes the
battlefield left to the lone Steel Paws on their T2, and the line stands at **7 after T4 and wins at the
T5 Hold**, the free curve's turn.

---

## 1. Needs

| | |
|---|---|
| **Legend** | any Calm/Chaos legend; the walk uses `OGN-259 Unforgiven` (tag Yasuo), whose move it spends on T4 |
| **Chosen Champion** | `OGN-205 Yasuo, Windrider`, never played |
| **The bodies** | two `VEN-043 Steel Paws` (Calm, E1, M0) on T1 |
| **The payoff** | `RAD-109 Evelynn, In Control` (Chaos, E4 P1, M4) on T2, at a battlefield you took that turn |
| **The facedown card** | any legal [Hidden] card, hidden at Evelynn's battlefield on T2; the walk hides `OGN-057 Block` |
| **The battlefield** | any; the line scores no battlefield's ability |
| **The walk adds** | `OGN-052 Stalwart Poro`, `UNL-036 Mutated Mouser` (T3) and `OGN-054 Sunlit Guardian` (T4), all Calm |

The cards' text, pasted. Evelynn, In Control: *"[Disarm] (When I attack, give an enemy unit here -1
:rb_might: this turn.) When I hold, if you control a facedown card here, score 1 point."* Steel Paws:
*"[Deflect] (Opponents must pay :rb_rune_rainbow: to choose me with a spell or ability.) [Empower]
:rb_energy_7: (:rb_energy_7:: Empower me. Use only if not Empowered.) [Empowered][>] I have +7
:rb_might:."* Block: *"[Hidden] (Hide now for :rb_rune_rainbow: to react with later for :rb_energy_0:.)
[Action] (Play on your turn or in showdowns.) Give a unit [Shield 3] and [Tank] this turn. (+3
:rb_might: while it's a defender. It must be assigned combat damage first.)"* Unforgiven:
*":rb_energy_2:, :rb_exhaust:: Move a friendly unit to or from its base."*

The line needs a Chaos rune on the board on T2 to recycle for Evelynn's Power; Steel Paws, the hide and
the walk's other units ask no Power of a domain. A Rune Deck of twelve Chaos runes makes that certain,
103.4.a.1: *"Cards in the Rune Deck must be of the Domain Identity of your Champion Legend."* It needs no
particular battlefield, so it asks nothing of 487.5: *"Setup: Each player randomly selects one (1) of
their three (3) Battlefields. The other two are removed and will not be used for this game. The selected
Battlefields are placed simultaneously in the Battlefield Zone."* From the opponent it needs both
battlefields to be yours at the T3 and T4 Beginning Phases, and Evelynn alive at hers with the facedown
card still there.

Steel Paws, Block and the walk's three units are mono-Calm and Evelynn is mono-Chaos, so each is in the
identity, 103.2.b.3: *"If a card has a single Domain, then that card is permitted in the Domain Identity
that corresponds to the same Domain."* Three copies is the cap, 103.3.b: *"Your Main Deck can include up
to 3 copies of the same named card."* None of the base codes (`OGN-259`, `OGN-205`, `VEN-043`,
`RAD-109`, `OGN-057`, `OGN-052`, `UNL-036`, `OGN-277`) is a Signature card (`signature` is false for every
printing in `data/cards.json`), and none is in `data/legality.json`. Of the twenty-two [Hidden] cards in
Calm/Chaos, two are banned, `OGN-077 Zhonya's Hourglass` and `OGN-168 Fight or Flight`, so twenty serve.

**How often the cards come.** Going first with no mulligan, the line needs two Steel Paws among the
first 5 cards, and Evelynn and a [Hidden] card among the first 6. From a 39-card draw pile holding
3 Steel Paws, 3 Evelynn, 3 Block and 3 `OGN-053 Stand United`, all of it comes in **0.515%** of deals,
counted exactly over the first 5 cards and the sixth; a simulation of 1,000,000 deals reads 0.51%. The
two Steel Paws alone, which the free curve needs too, come in 3.83% (hypergeometric,
at least 2 of 3 copies in 5 cards of 39). The line asks no battlefield, so the one-in-three of 487.5
never enters.

## 2. What the line does, and why each step is legal

**Two bodies on T1, two Conquers on T2.** Units enter exhausted, 143.4: *"Units enter the Board
exhausted."* The T2 Awaken readies them, 315.1.b: *"1. The Turn Player readies all Game Objects they
control that are able to be readied."* A Standard Move costs only the exhaust, 144.2: *"Exhausting the
Unit is the Cost for this action."*, and goes from base to a battlefield, 144.4.a: *"Units may move from
their Base to a Battlefield."* Each Steel Paws walks onto an empty battlefield and takes it, 471.1:
*"Conquer: A player gains Control of a Battlefield they did not yet Score this turn."*

**Evelynn is played straight to the battlefield.** 355.2.a: *"By default, Valid locations include the
controller’s Base or a Battlefield the controller controls."* After the Conquer of A she goes to A, so
she is there for the T3 Hold without a move.

**Her Power comes from a rune already spent on Energy.** 164.2.a: *"[Reaction][>] [E]: Add [1]."*
164.2.b: *"[Reaction][>] Recycle this: Add [C]."* 164.2.b.1: *"The Power added this way corresponds to
the Domain of the Rune that is being Recycled."* On T2 all four runes are exhausted for her
`:rb_energy_4:`, and one of the four, a Chaos rune, is recycled for the `:rb_rune_chaos:`. Recycled runes
leave the board, 417.1.b: *"Runes are Recycled to the Rune Deck."*

**The facedown card is hidden the same turn, for a second recycled rune.** 811.1.b: *"It is functionally
short for "While this card is in your hand or in your Champion Zone on your turn during an Open State,
you may pay [A] to hide this facedown at a battlefield you control that doesn't already have a facedown
card hidden there for as long as you control that battlefield. Beginning on the next turn, this gains
[Reaction] and you may play this, ignoring its base cost.""* 422.1: *"Hiding a card is the act of placing
a card facedown at a Battlefield you control."* A second rune, already exhausted, is recycled for the
`:rb_rune_rainbow:`. Two runes stay. The card is never played: Evelynn asks only that it is there.

**One facedown card is the whole condition.** 107.3.b: *"Each Facedown Zone has a maximum occupancy of
one card."* (#733: one card answers every *"if you control a facedown card here"* at its battlefield.)
R39 = A′ and R40 (#868, `docs/rules-notes/rules-findings.md`) were read before this line was written, and
neither bears: R39 is about a card's *"[Hidden] cards"*, and Evelynn names *"a facedown card"*, which
811.5.a keeps apart from the keyword: *"This is true as long as the card is not facedown. A facedown card
is not a card with Hidden."* R40 is about playing a hidden permanent, and the line plays nothing from
facedown.

**Her point fires at each Hold.** The Beginning Phase scores first, 315.2.b.2: *"1. The Turn Player Holds
all Battlefields they Control."* 471.2: *"Hold: A player maintains Control of a Battlefield they did not
yet Score this turn during their Beginning Phase."* Her trigger is a Hold Effect, 383.4.d: *"Hold Effects
are Triggered Abilities whose Condition includes a Unit being present at a Battlefield during the
Beginning phase when a player scores Victory Points from Holding."* and 383.4.d.2.a: *"The Hold Abilities
of Units are put on the Chain as Pending Items after the Unit these effects correspond to are present at a
Battlefield when a player maintains control of it and Gains 1 Victory Point during their Beginning Phase
from Holding."* Her point is not a Score: it is 194.1.c, *"Spells, Triggered Abilities and Activated
Abilities that instruct them to gain one or more points."* (R2 = A), so the once-per-battlefield cap does
not reach it, 472: *"A player may only Score, from either method, once per Battlefield per turn."*

**The game ends at the T4 Hold.** The Channel Phase comes after the scoring, 315.3.b: *"1. The Turn
Player channels 2 runes from their Rune Deck."*, and the eighth point is in by then. 194.2: *"A player
wins the game if, in a cleanup, they have points greater than or equal to the Victory Score and more
points than any other player."*

**Unopposed, going first:**

```
            free Hold curve                    the line
turn  R     play                      points   play                                points
T1    2     two Steel Paws (E1) to       0     same                                   0
            base.
T2    4     Paws to A, Paws to B:        2     same: 2. Evelynn (E4, a Chaos rune     2
            two Conquers.                      recycled) to A. Block hidden at A
                                               for a second rune: 2 stay.
T3    6/4   Hold A, Hold B.              4     Hold both: 4. Evelynn, a facedown      5
                                               card at A: +1.
T4    8/6   Hold A, Hold B.              6     Hold both: 7. Evelynn: +1.             8 win
T5    10    Hold A, Hold B.              8 win
```

`R` is the runes on the board after the Channel Phase, the free curve's first and the line's second.
**The line spends nothing after T2**: it is the free curve plus one card bought with the T2 runes the
free curve leaves idle.

## 3. Their deck: Calm/Order Radiant Dawn

The same deck, in the same seat, with the same draws as in the walks of slices 7 to 11.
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

Calm/Chaos against Calm/Order. Your battlefield is A, `OGN-277 Back-Alley Bar`; theirs is B, `OGN-282
Monastery of Hirana`; nobody uses either one's trigger. Your opening four are two Steel Paws, Evelynn and
Block; your draws are Stalwart Poro (T1), Mutated Mouser (T2), Sunlit Guardian (T3) and a card the walk
does not play (T4). Yasuo waits in the Champion Zone. `R` is the runes on your board after the Channel
Phase.

```
turn      R   play                                                         points
T1        2   Two Steel Paws (E1 each) to base. None left.                 0
their T1  3   Daring Poro (E2) to base. One left.                          0
T2        4   Paws 1 walks to A, Paws 2 to B, both empty: two Conquers.    2
              Evelynn (E4, a Chaos rune recycled) to A. Block hidden
              at A, a second rune recycled. None left; two runes stay.
their T2  5   Trusty Ramhound (E2) and Sunlit Guardian (E3) to base.       1
              Daring Poro (3) attacks B: Paws 2 dies. Conquer B.
T3        4   Hold A: +1. Evelynn, Block facedown at A: +1. Stalwart       4
              Poro (E2) and Mutated Mouser (E2) to A. None left.
their T3  7   Hold B. Royal Guard (E4, Sand Soldier in base) and           2
              Stalwart Poro (E2) to base. One left. No attack: Ramhound
              and Guardian (3 + 3) into A's 10 lose both.
T4        6   Hold A: +1. Evelynn: +1. Sunlit Guardian (E3) to base;       7
              Unforgiven (E2) moves it to B: it kills the Daring Poro
              and lives. Conquer B. One left.
their T4  9   Soaring Scout, Vanguard Captain (two Recruits), Helm.        3
              Ramhound and Royal Guard (3 + 2) attack B: the Guardian
              dies with the Ramhound. Conquer B. A's 10 stand.
T5        8   Hold A: +1, 8. Evelynn: +1. The cleanup wins the game.       9 win
```

**T1, 0 points.** Two runes, both Steel Paws to base. Hand: Evelynn, Block and Stalwart Poro.

**Their T1, 0.** Three runes. Daring Poro to base. Going second, it entered exhausted and cannot walk
onto a battlefield before your T2.

**T2, 2.** Four runes. Both Steel Paws are ready (315.1.b): Paws 1 walks to A and Paws 2 to B, both
empty, and you conquer both. Evelynn for all four runes, one of them, a Chaos rune, recycled for her
Power (164.2.b), to A (355.2.a). Block hidden at A for a second rune, recycled (811.1.b). Two runes stay
on the board, both exhausted.

**Their T2, 1.** Five runes. Ramhound and Sunlit Guardian to base, exhausted. Daring Poro, an attacker
at 3, walks to B. Steel Paws deals 0, and 1 damage is already lethal to it, 142.4.b: *"Lethal Damage for
a Unit is a non-zero amount greater than or equal to that Unit’s Might."* It dies, and they conquer B.
**This is the break**: T2's four runes all went to Evelynn and the hide, so B has only a 0-Might body,
and any unit they can walk in on their T2 takes it. The Block cannot help: it is hidden at A, and a
hidden spell aims only at its own battlefield, 811.1.d.2: *"If a hidden spell chooses any targets, those
targets must be chosen from among options at the battlefield it was played from, unless it explicitly
restricts targeting in such a way that makes this impossible."* The Poro on A instead would meet
Evelynn's 4 and die alone.

**T3, 4.** Hold A, +1: 3. Evelynn's trigger, with Block facedown at A, +1: 4. B is theirs, so one Hold.
Four runes after the Channel. Stalwart Poro and Mutated Mouser to A (355.2.a), exhausted. A now defends
at 10: Steel Paws 0, Evelynn 4, Stalwart Poro 3 with [Shield], Mutated Mouser 3 with [Shield 2].

**Their T3, 2.** Seven runes. Hold B, +1. Royal Guard and its Sand Soldier to base, Stalwart Poro to
base. Their ready units are Ramhound (3 beside the Guardian) and Sunlit Guardian (3), 6 against A's 10,
and the Daring Poro at B cannot reach A without [Ganking] (144.4.a and 144.4.b are its only moves). The
walk keeps them home, as the attacks of slices 7 to 11 were chosen: an attack that wins its combat.

**T4, 7.** Hold A, +1: 5. Evelynn, +1: **6 at the T4 Hold, two short of the line's eight**: the Holds
of B on T3 and T4 are the two points the Poro took. Six runes after the Channel. No unit at A can reach B
(144.4.c.1: *"Units with Ganking may use their Standard Move to Move from Battlefield to Battlefield."*),
and the line's units stay at A anyway. Sunlit Guardian to base for three runes, exhausted. Unforgiven, for
two runes and its exhaust, moves it to B: an effect can move a unit, 451: *"Spells, Abilities, or other
effects may cause a Move to occur."*, where 451.1 lets the card set the destination: *"The source of the
Move will provide details on any restrictions on legality for Destination."* B becomes contested, 452:
*"The Destination becomes Contested if it is an Uncontested Battlefield not controlled by the controller
of the Unit or Units that moved."* The Guardian attacks at 3 ([Shield] counts only while it defends)
against the Daring Poro's 2 ([Assault] counts only while it attacks): the Poro dies, the Guardian takes 2
and lives. Conquer B, +1: **7 after T4**. One rune stays.

**Their T4, 3.** Nine runes. B is yours, so they hold nothing. Soaring Scout, then Vanguard Captain,
whose [Legion] sees the Scout and plays two Recruits, and Helm of Suppression. The Guardian's damage is
gone, 143.3.b.1: *"At the end of each player's turn."* To stop the T5 win they need both battlefields,
and their five ready units have 12 Might: B takes 5 (the Guardian defends at 4) and A takes 11 (10, and
13 once Block is played from facedown), 16 in all. The walk sends Ramhound and Royal Guard (3 + 2) to B,
the attack that wins its combat: the Guardian's 4 kills the Ramhound and puts 1 on the Royal Guard, as
467.2.c.3 orders it: *"Units must have lethal damage assigned to them in full before damage is assigned
to a different Unit."* Their 5 kills the Guardian, and they conquer B, +1. Sunlit Guardian, Sand Soldier
and Stalwart Poro (3 + 2 + 2) stay home against A's 10.

**T5, 9.** Hold A, +1: **8**. Evelynn, +1: 9. The cleanup wins the game (194.2): **the T5 Hold, the
free curve's turn.** Had they sent all five to A instead, Block from facedown (it has [Reaction] since
T3, 811.6: *"A card that is Hidden gains Reaction the turn after it is hidden while facedown or played
from facedown, and may be played any time a card with Reaction may be played as a result."*) puts
Evelynn at 7 and A at 13 against 12, A stands, and the Hold of B is the eighth point at T5.

## 5. Breaks to

Priced against the target, as #491 asks. Steel Paws has [Deflect], so a spell aimed at one costs a
rainbow more, 809.1.c: *"It is functionally short for "Spells and abilities an opponent controls that
target [me/this] cost an amount of Power equal to [Deflect Value] more to play as an additional cost for
each time they choose [me/this].""*, with X 1 when unprinted, 809.1.b.3: *"If X is omitted, it is
presumed to be 1."*, payable in any domain, 809.1.c.1: *"The Power used to pay this cost may always be of
any Domain."* Evelynn has no [Deflect].

- **A unit of theirs that attacks the lone Steel Paws on their T2**, the break the walk shows. It needs no
  card: going second, their T1 unit is ready on their T2, and the lone Paws holds its battlefield at 0
  Might. It costs the T3 and T4 Holds of that battlefield: 6 at the T4 Hold, and a retake on T4 makes 7.
- **An attack on A that forces the Block out.** Played from facedown, the card is gone, and Evelynn's
  next point with it. On their T2 the Poro's 3 cannot beat Evelynn's 4, so this needs a second unit at A
  that turn, which going second they do not have ready.
- **Losing A.** The card goes with it, 107.3.d: *"If a player loses Control of a Battlefield, any cards in
  the Facedown Zone associated with that Battlefield are removed during the next Cleanup."* That costs
  both Evelynn's points and the Holds of A.
- **Removal on Evelynn before the T4 Hold.** `OGN-213 Hidden Blade` (Order, E2 P1: *"Kill a unit at a
  battlefield. Its controller draws 2."*) and `OGN-229 Vengeance` (Order, E4 P2, *"Kill a unit."*) reach
  her with no surcharge. Before the T3 Hold it costs both her points (6 at the T4 Hold), after it one (7).
- **Removal on a Steel Paws.** `SFD-162 Blood Money` (Order, E2, *"Kill a unit at a battlefield with 2
  :rb_might: or less."*) and `UNL-159 Soul Harvest` (Order, E2 P1, 3 Might or less) cannot reach Evelynn's
  4, but either kills a Paws for one rainbow more: E2 and a rainbow, or E2 P2. On B, the lone Paws, it
  costs that battlefield's Holds, as the attack does; on A, Evelynn is still there and A stays yours.
  Hidden Blade on a Paws costs E2 P2 the same way.
- **Not `OGN-045 Defy` and not `VEN-045 Helm of Suppression`.** Defy counters *"a spell that costs no
  more than :rb_energy_4: and no more than :rb_rune_rainbow:"*, and the Helm makes *"Opponents' spells
  cost :rb_energy_1: more."*; the line plays no spell.
- **Not the battlefield.** Unlike slices 7, 10 and 11, nothing here needs a Power Nexus, so 487.5 cannot
  take the line away.

## 6. Against the free Hold curve, and the BURST and CHAIN shapes searched

**The baseline.** `npm run -s adversarial -- --turns` on `2a606c5` prints the Calm/Chaos rows against
**T5**, and the hand count agrees (two Steel Paws on T1, §2). Slice 9's accelerated free curve is the
same 2, 4, 6, 8 here. So the line has to pay by T4.

**The line on the clock.** `node scripts/adversarial-check.mjs --price VEN-043:2,RAD-109:1` prints
`price VEN-043x2 RAD-109x1: all T2, last unit T2, unitLast true, pays T3, income 0`. The full run on this
slice's tree prints the entry as
`T 3 vs T5 baseline          CHAIN    calm/chaos   steel-paws-evelynn-in-control-facedown-hold-curve-turn-four`:
it pays every card by T2 and charges the Hold payoff one more Beginning Phase, which lands on T3. T3 is
the first Hold that pays Evelynn, the hand count's 5, not the eighth point, which is the second, at T4.
**The clock's T3 is a lower bound that the hand count puts at T4, and T4 beats the free curve's T5.**
By hand no Calm/Chaos line found here reaches 8 on T3: the T3 Hold makes 4, and T2's four runes buy one
point card.

**The pair's catalogued INFINITEs, BURSTs and CHAINs**, read off `npm run -s adversarial -- --turns` at
`2a606c5`, before this slice's entry. The clock prints a mono-Chaos or mono-Calm row against that
domain's own baseline; the column here is the turn.

| entry | class | clock | why it does not pay by T4 |
|---|---|---|---|
| ahri-alluring-power-nexus-hold-curve-turn-four | CHAIN | T4 | it does pay by T4, but only on a Power Nexus: one game in three (487.5) |
| mister-root-accelerated-yasuo-power-nexus-turn-four | CHAIN | T5 | slice 10's line is mono-Chaos and runs here; it is T4 by hand only on a Power Nexus, one game in three, and the clock's T5 ties this pair's baseline |
| yasuo-ride-the-wind-hold-curve-turn-five | CHAIN | T5 | the Hold curve plus one Yasuo point on T4 is 7 after T4, and the T5 Hold is the eighth |
| yasuo-windrider-ride-the-wind-chain | CHAIN | T5 | it wins inside one turn from 5 points, and the clock schedules that turn at T5 |
| ahri-draven-wildclaw-calm-chaos-opposite-boards | CHAIN | T9, unpriced | its payoff has no legal consumer in two domains |

**No BURST reaches 8 by T4, and the pair has none.** A BURST needs one scoring event worth eight from
the 2 on the board after T2. The pool's one multiplier of a Hold, `UNL-087 Blue Sentinel` (*"Your hold
effects for holding here trigger an additional time."*), is Mind, and so is the pool's only Evelynn
BURST, `evelynn-in-control-blue-sentinel-hold` (Chaos/Mind, T6 on the clock).

**The other point cards checked**, and why none gives the eighth point by T4 the way Evelynn does:

- `OGN-066 Ahri, Alluring` (Calm, E5 P1: *"When I hold, you score 1 point."*) runs in Calm/Chaos: only the
  Chosen Champion has to match the legend, and she is a Calm card in a Calm/Chaos deck. On the free
  curve she costs five runes, so she lands on T3 and pays one Hold by T4, 7. Slice 7's Nexus is the
  eighth point, one game in three.
- `OGN-205 Yasuo, Windrider` (Chaos, E5 P1: *"The third time I move in a turn, you score 1 point."*)
  with `OGN-173 Ride the Wind` on Unforgiven is the shuttle this slice drafted first. `node
  scripts/adversarial-check.mjs --price VEN-043:2,OGN-205:1,OGN-173:1,SFD-214:1` prints `all T3, last
  unit T3, unitLast true, pays T4, income 0`, and with the entry in the catalogue the full run printed
  `T 5 vs T5 baseline          CHAIN    calm/chaos   steel-paws-hold-curve-yasuo-power-nexus-turn-four`:
  a tie on the clock, so it was not entered. By hand it reaches T4 with the Nexus only. The 2026-12-10
  draft of that entry (`c5c869d` on this branch, id steel-paws-yasuo-power-nexus-calm-chaos-turn-four)
  printed `T 4 vs T5 baseline` because its one step was a placeholder: the clock orders a spell after
  the unit a step aims it at (`aimsOf` in `scripts/adversarial-check.mjs`), and with no aim named it
  bought Ride the Wind on T3, before Yasuo was on the board. With the walked steps the same cards
  print T5; with only the clause "Yasuo: Standard Move" reworded, so that no aim is named, they print
  T4 again (`RC_DBG` reads `all=4` against `all=3`).
- Evelynn on T3 with a Power Nexus is dominated: she lands a turn later than this line for the same
  T4 and asks the battlefield.
- `SFD-148 Draven, Audacious` (Chaos, E6 P1) needs six runes and a won combat. `VEN-046 Nasus, Ascended`
  (Calm, E8 P1, and an [Empower] of E8) is out of reach. `RAD-160 Cosmic Vista` needs an empty Rune Deck.
  `SFD-214 Power Nexus` is not needed here and does not help: the T3 Hold comes in the Beginning Phase,
  before the Channel Phase (315.2, 315.3), when the board holds only the two runes T2 left, short of the
  Nexus's four rainbow, and by the T4 Hold Evelynn's point has already made 8.
- The four Calm/Chaos legends, `OGN-259 Unforgiven`, `RAD-149 The Exile`, `SFD-195 Blade Dancer` and
  `UNL-193 Gloomist`, give no point: Gloomist draws on a Hold, and The Exile's ready units and Blade
  Dancer's ready add a move, which on this curve takes no battlefield the Steel Paws do not. None carries
  the Evelynn tag, so she is drawn, never the Chosen Champion.

**The three ALT_WINs that pay by T4** are flurry-of-feathers-grand-plaza-win (T4, Calm),
frisky-hunter-grand-plaza (T4, Calm) and up-from-the-deep-flow-grand-plaza (T4, Chaos), all in the
table's ALT_WIN column; spiderling-swarm-grand-plaza is T5. Each is legal in this pair. On the clock each
of the three ties this line's hand count and beats the T5 baseline, and each wins only on
`OGN-293 The Grand Plaza` ("When you hold here, if you have 7+ units here, you win the game."), a
battlefield 487.5 gives one game in three, where this line asks none. They do not count here because they
end the game without points: the coverage table counts ALT_WINs apart from the "clocked by T4" column,
which reads INFINITE, BURST and CHAIN only, and the slice-6 rule asks this slice for a BURST or CHAIN
shape. This slice re-walks none of them.

**So T4 tops out at 8 for Calm/Chaos on any battlefield with this line only**: 6 from the free curve
and two Evelynn points, bought with the two T2 runes the free curve leaves idle and two more.

## 7. Verdict

Unopposed, Calm/Chaos wins at the T4 Hold with the free Hold curve and Evelynn, In Control over a
facedown card from T2. That is a turn before the free curve's T5, and T3 against T5 on the clock, on any
battlefield. **It enters as `steel-paws-evelynn-in-control-facedown-hold-curve-turn-four`, `status:
candidate`.** Against Radiant Dawn it does not win on T4: Daring Poro takes the battlefield left to the
lone Steel Paws on their T2, which costs the line two Holds, and it stands at 7 after T4 and wins at the
T5 Hold, the free curve's turn. The count of pairs without a line that beats its baseline stays at 0.
Steel Paws is Calm and Evelynn is Chaos, so on the free curve the entry counts in Calm/Chaos only.

## 8. Not verified

- **The free curve against the same deck.** Only the line is walked against Radiant Dawn. The free curve
  has the same T1 and T2 and the same lone 0-Might body on B; past that it is not walked.
- **Their T4 split.** §4 sends Ramhound and Royal Guard to B; the count of 16 Might asked against 12 on
  their board is why no split takes both battlefields. Other splits are not walked one by one.
- **One opponent.** The walk is against Radiant Dawn only, as in slices 6 to 11. No player who holds
  Hidden Blade, Vengeance or Blood Money is walked.
- **The clock's open gaps** (#541, #548, #552, #187, #487, #539, #551) are not re-checked for this line.
  The clock does not price the hide's rainbow; the hand count is the count this play rests on.
- **The simulation** draws with no mulligan, going first, from a deck with exactly the counts named in
  §1; it is not a deck list.

## Leads

- **For `docs/rules-notes/combos.md`, staged here:** on the free Hold curve the T2 runes are idle, and a
  Hold-trigger point unit that costs four lands on T2 and scores at both the T3 and the T4 Holds: 8 at the
  T4 Hold. `RAD-109 Evelynn, In Control` is the one such unit in the pool; Ahri, Alluring costs five.
- **The clock's T3 is the hand count's T4.** `beginningPhaseGated` charges the first Hold after the last
  card, and a line whose payoff pays one point a Hold needs two. Slice 8's two-sentries entry showed the
  same gap. Not filed.
- **Body/Chaos runs the same line from the Champion Zone.** `RAD-153 Agony's Embrace` (Body/Chaos) carries
  the Evelynn tag, so Evelynn, In Control can be its Chosen Champion (103.3.a.2) and is never drawn, and
  `UNL-111 Determined Sentry` (Body, E1, M1: *"I can't move to base."*) is a T1 body. Not walked.
- **A second seat keeps Evelynn's card while a Block is spent.** `OGN-278 Bandle Tree` (*"You may hide an
  additional card here."*) and `RAD-108 Bushwhack Trap` raise the seat count; the break "an attack that
  forces the Block out" would then cost nothing. Not walked.
