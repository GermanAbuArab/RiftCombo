# Play — Blue Sentinel lands on turn two, so Ahri, Alluring scores twice at the turn-four Hold and Calm/Mind wins unopposed, and a Daring Poro on the lone Steel Paws holds it to turn five

Issue #905 (a slice of #200), 2026-12-15. Constructed, Duel (487). Rules version 2026-10-09.
Card text verbatim from `data/corpus_flat.txt`; rules pasted from
`data/Riftbound-Core-Rules-2026-10-09.txt`. Read
[the unopposed clock](2026-09-12-the-unopposed-clock.md) for the baseline this is measured against,
[the coverage table](2026-10-27-identity-coverage-by-legend-pair.md) for why this pair,
[Evelynn, In Control lands on turn two](2026-12-14-evelynn-in-control-lands-on-turn-two-over-a-facedown-card-so-calm-chaos-wins-at-the-turn-four-hold-unopposed-and-a-daring-poro-on-the-lone-steel-paws-holds-it-to-turn-five.md)
for slice 12, whose shape and opponent this play reuses, and
[Ahri lands on turn three and a Power Nexus pays the eighth point](2026-11-16-ahri-lands-on-turn-three-and-a-power-nexus-pays-the-eighth-point-so-calm-order-wins-turn-four-unopposed-and-turn-five-when-they-take-b.md)
for slice 7's Ahri line, which this pair also runs.

**Subject: the strongest Calm/Mind line by turn four.** Calm/Mind is the fourteenth legend pair of the
identity-first pass. The clock gives it a **T5** Hold baseline, and the hand count agrees: two
`VEN-043 Steel Paws` (Calm, E1) on T1 take both battlefields on T2, so the free curve is 2, 4, 6, 8. A
Calm/Mind line therefore counts only if it pays by T4. Of the pair's legal, priced INFINITEs, BURSTs and
CHAINs, only slice 7's mono-Calm Ahri line does, and only on a Power Nexus (§6). The synthesized line is
a CHAIN: **on the free curve, `UNL-087 Blue Sentinel` (Mind, E4 P1) lands on T2 at the battlefield one
Steel Paws took; its T3 hold trigger adds the rainbow that pays `OGN-066 Ahri, Alluring` (Calm, E5 P1)
from the Champion Zone onto the same battlefield on T3; and at the T4 Hold the Sentinel makes Ahri's hold
point fire twice.** That is **8 at the T4 Hold, a turn before the free curve, on any battlefield**, and
the clock prints it at T4. It enters as a candidate. Walked as a game against the Calm/Order Radiant
Dawn deck of slices 7 to 13, their Daring Poro takes the battlefield left to the lone Steel Paws on their
T2, and the line stands at **7 after T4 and wins at the T5 Hold**, the free curve's turn.

---

## 1. Needs

| | |
|---|---|
| **Legend** | `OGN-255 Nine-Tailed Fox` (Calm/Mind, tag Ahri), so Ahri is the Chosen Champion and is never drawn; any other Calm/Mind legend runs the line with Ahri drawn |
| **Chosen Champion** | `OGN-066 Ahri, Alluring` (Calm, E5 P1, M4), played from the Champion Zone on T3 |
| **The bodies** | two `VEN-043 Steel Paws` (Calm, E1, M0) on T1 |
| **The multiplier** | `UNL-087 Blue Sentinel` (Mind, E4 P1, M4) on T2, at a battlefield you took that turn |
| **The battlefield** | any; the line scores no battlefield's ability |
| **The walk adds** | `UNL-082 Lillia, Fae Fawn` (Mind) and `OGN-054 Sunlit Guardian` (Calm), both on T4 |

The cards' text, pasted. Blue Sentinel: *"[Shield 2] (+2 :rb_might: while I'm a defender.) Your hold
effects for holding here trigger an additional time. When I hold, [Add] :rb_rune_rainbow: at the start of
your next Main Phase. (Abilities that add resources can't be reacted to.)"* Ahri, Alluring: *"When I hold,
you score 1 point."* Nine-Tailed Fox: *"When an enemy unit attacks a battlefield you control, give it -1
:rb_might: this turn, to a minimum of 1 :rb_might:."* Steel Paws: *"[Deflect] (Opponents must pay
:rb_rune_rainbow: to choose me with a spell or ability.) [Empower] :rb_energy_7: (:rb_energy_7:: Empower
me. Use only if not Empowered.) [Empowered][>] I have +7 :rb_might:."* Lillia, Fae Fawn: *"[Accelerate]
(You may pay :rb_energy_1::rb_rune_mind: as an additional cost to have me enter ready.) When I move from a
location, play a 3 :rb_might: Sprite unit token with [Temporary] there. (Kill it at the start of its
controller's Beginning Phase, before scoring.)"*

Ahri comes from the Champion Zone. 103.3.a.1: *"This will be placed in the Champion Zone at the start of
the game."* 103.3.a.2: *"Must be a champion unit with a champion tag that matches the tag on your
Champion Legend."* Nine-Tailed Fox carries the tag Ahri, and Riot's gallery API (the source
`scripts/build-cards.mjs` reads, fetched 2026-12-15) gives `OGN-066` the supertype `champion`. 108.3.d:
*"The Chosen Champion can be played from here as normal, following the rules of Playing a Card."*

The line needs a Mind rune on the board on T2 to recycle for the Sentinel's Power; Ahri's Calm Power is
the Sentinel's rainbow, and Steel Paws asks no Power. A Rune Deck of twelve Mind runes makes that certain,
103.4.a.1: *"Cards in the Rune Deck must be of the Domain Identity of your Champion Legend."* (With six
Mind and six Calm, a Mind rune is among the first four in 1 − C(6,4)/C(12,4) = 96.97%.) It needs no
particular battlefield, so it asks nothing of 487.5: *"Setup: Each player randomly selects one (1) of
their three (3) Battlefields. The other two are removed and will not be used for this game. The selected
Battlefields are placed simultaneously in the Battlefield Zone."* From the opponent it needs both
battlefields to be yours at the T3 and T4 Beginning Phases, and the Sentinel alive at its battlefield at
both, with Ahri beside it at the second.

Steel Paws, Ahri and Sunlit Guardian are mono-Calm and Blue Sentinel and Lillia are mono-Mind, so each is
in the identity, 103.2.b.3: *"If a card has a single Domain, then that card is permitted in the Domain
Identity that corresponds to the same Domain."* Three copies is the cap, 103.3.b: *"Your Main Deck can
include up to 3 copies of the same named card."* None of the base codes (`OGN-255`, `OGN-066`, `VEN-043`,
`UNL-087`, `UNL-082`, `OGN-054`, `OGN-052`, `UNL-036`, `OGN-277`) is a Signature card (`signature` is
false for every printing in `data/cards.json`), and none is in `data/legality.json`.

**How often the cards come.** Going first with no mulligan, the line needs two Steel Paws among the
first 5 cards and a Blue Sentinel among the first 6; Ahri waits in the Champion Zone. From a 39-card draw
pile holding 3 Steel Paws and 3 Blue Sentinel, both come in **1.154%** of deals, counted exactly over the
first 5 cards and the sixth; a simulation of 1,000,000 deals reads 1.15%. The two Steel Paws alone, which
the free curve needs too, come in 3.83% (hypergeometric, at least 2 of 3 copies in 5 cards of 39). The
line asks no battlefield, so the one-in-three of 487.5 never enters.

## 2. What the line does, and why each step is legal

**Two bodies on T1, two Conquers on T2.** Units enter exhausted, 143.4: *"Units enter the Board
exhausted."* The T2 Awaken readies them, 315.1.b: *"1. The Turn Player readies all Game Objects they
control that are able to be readied."* A Standard Move costs only the exhaust, 144.2: *"Exhausting the
Unit is the Cost for this action."*, and goes from base to a battlefield, 144.4.a: *"Units may move from
their Base to a Battlefield."* Each Steel Paws walks onto an empty battlefield and takes it, 471.1:
*"Conquer: A player gains Control of a Battlefield they did not yet Score this turn."*

**Blue Sentinel is played straight to the battlefield.** 355.2.a: *"By default, Valid locations include
the controller’s Base or a Battlefield the controller controls."* After the Conquer of A it goes to A, so
it is there for the T3 Hold without a move.

**Its Power comes from a rune already spent on Energy.** 164.2.a: *"[Reaction][>] [E]: Add [1]."*
164.2.b: *"[Reaction][>] Recycle this: Add [C]."* 164.2.b.1: *"The Power added this way corresponds to
the Domain of the Rune that is being Recycled."* On T2 all four runes are exhausted for its
`:rb_energy_4:`, and one of the four, a Mind rune, is recycled for the `:rb_rune_mind:`. Recycled runes
leave the board, 417.1.b: *"Runes are Recycled to the Rune Deck."* Three runes stay.

**The Sentinel's rainbow lands after the pool empties, and pays Ahri's Calm Power.** Its hold trigger is
a Hold Effect, 383.4.d: *"Hold Effects are Triggered Abilities whose Condition includes a Unit being
present at a Battlefield during the Beginning phase when a player scores Victory Points from Holding."*
The Main Phase empties the pool first and then runs its start-of-phase effects, 316.2: *"The following
Tasks become Outstanding in the specified order:"*, 316.3: *"1. Each player's Rune Pool empties. Any
unspent Energy and Power are lost."*, 316.4: *"2. At the start of Main Phase game effects take place."*
So the rainbow is in the pool for the T3 Main Phase, and it pays a Power of any domain, 135.2.e.5.b:
*"When Added to a player’s Rune Pool, [A] can be spent to pay a Power cost of any Domain."* After the T3
Channel the board holds five runes; all five are exhausted for Ahri's `:rb_energy_5:` and the rainbow
pays her `:rb_rune_calm:`. She goes to A (355.2.a). The line needs one rainbow; whether the Sentinel's
own trigger is doubled by its first ability is not asked here.

**At the T4 Hold, Ahri's point fires twice.** The Beginning Phase scores first, 315.2.b.2: *"1. The Turn
Player Holds all Battlefields they Control."* 471.2: *"Hold: A player maintains Control of a Battlefield
they did not yet Score this turn during their Beginning Phase."* Ahri's trigger is a Hold Effect of a
unit, 383.4.d.2.a: *"The Hold Abilities of Units are put on the Chain as Pending Items after the Unit
these effects correspond to are present at a Battlefield when a player maintains control of it and Gains
1 Victory Point during their Beginning Phase from Holding."* The Sentinel adds one trigger instance per
copy (R1 = A, issue #11; `ahri-blue-sentinel-hold`, verified, rests on the same reading). Her point is
not a Score: it is 194.1.c, *"Spells, Triggered Abilities and Activated Abilities that instruct them to
gain one or more points."* (R2 = A), so the once-per-battlefield cap does not reach it, 472: *"A player
may only Score, from either method, once per Battlefield per turn."*, and the Final Point rule does not
either, 473.1.a.1: *"Notably, points Gained from sources that are not Conquer are not beholden to these
restrictions."*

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
T2    4     Paws to A, Paws to B:        2     same: 2. Blue Sentinel (E4, a Mind     2
            two Conquers.                      rune recycled) to A: 3 stay.
T3    6/5   Hold A, Hold B.              4     Hold both: 4. Sentinel: a rainbow at   4
                                               the Main Phase. Ahri (E5, the rainbow)
                                               from the Champion Zone to A.
T4    8/7   Hold A, Hold B.              6     Hold both: 6. Ahri, twice: +2.         8 win
T5    10    Hold A, Hold B.              8 win
```

`R` is the runes on the board after the Channel Phase, the free curve's first and the line's second.
**The line spends T2's four runes and T3's five on two cards, and nothing after**: the free curve plus a
multiplier and a point card bought with the runes the free curve leaves idle.

## 3. Their deck: Calm/Order Radiant Dawn

The same deck, in the same seat, with the same draws as in the walks of slices 7 to 13.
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

Calm/Mind against Calm/Order. Your battlefield is A, `OGN-277 Back-Alley Bar`; theirs is B, `OGN-282
Monastery of Hirana`; nobody uses either one's trigger. Your opening four are two Steel Paws, Blue
Sentinel and Lillia, Fae Fawn; your draws are `OGN-052 Stalwart Poro` (T1), `UNL-036 Mutated Mouser` (T2),
Sunlit Guardian (T3) and a card the walk does not play (T4). Ahri waits in the Champion Zone. Nine-Tailed
Fox gives every unit that attacks a battlefield of yours -1 Might, to a minimum of 1. `R` is the runes on
your board after the Channel Phase.

```
turn      R   play                                                         points
T1        2   Two Steel Paws (E1 each) to base. None left.                 0
their T1  3   Daring Poro (E2) to base. One left.                          0
T2        4   Paws 1 walks to A, Paws 2 to B, both empty: two Conquers.    2
              Blue Sentinel (E4, a Mind rune recycled) to A. None left;
              three runes stay.
their T2  5   Trusty Ramhound (E2) and Sunlit Guardian (E3) to base.       1
              Daring Poro (3, Fox: 2) attacks B: Paws 2 dies. Conquer B.
T3        5   Hold A: +1. Sentinel: a rainbow at the Main Phase. Ahri      3
              (E5, the rainbow for her Power) from the Champion Zone
              to A. None left.
their T3  7   Hold B. Royal Guard (E4, Sand Soldier in base) and           2
              Stalwart Poro (E2) to base. One left. No attack: Ramhound
              and Guardian (2 + 2 after Fox) into A's 10 lose both.
T4        7   Hold A: +1. Ahri, twice: +2. Lillia, Accelerated (E4, the    7
              rainbow for her Mind Power), to base and on to B: she kills
              the Daring Poro and lives. Conquer B. Sunlit Guardian (E3)
              to B. None left.
their T4  9   Soaring Scout, Vanguard Captain (two Recruits), Helm.        2
              No attack: their five ready units bring 7 after Fox, and
              A defends at 10.
T5        9   Hold A: +1, 8. Hold B, Ahri twice. The cleanup wins.         11 win
```

**T1, 0 points.** Two runes, both Steel Paws to base. Hand: Blue Sentinel, Lillia and Stalwart Poro.

**Their T1, 0.** Three runes. Daring Poro to base. Going second, it entered exhausted and cannot walk
onto a battlefield before your T2.

**T2, 2.** Four runes. Both Steel Paws are ready (315.1.b): Paws 1 walks to A and Paws 2 to B, both
empty, and you conquer both. Blue Sentinel for all four runes, one of them, a Mind rune, recycled for its
Power (164.2.b), to A (355.2.a). Three runes stay on the board, all exhausted.

**Their T2, 1.** Five runes. Ramhound and Sunlit Guardian to base, exhausted. Daring Poro, an attacker
at 3, walks to B, and Nine-Tailed Fox takes it to 2. Steel Paws deals 0, and 1 damage is already lethal
to it, 142.4.b: *"Lethal Damage for a Unit is a non-zero amount greater than or equal to that Unit’s
Might."* It dies, and they conquer B. **This is the break**: T2's four runes all went to the Sentinel, so
B has only a 0-Might body, and any unit they can walk in on their T2 takes it. The Poro on A instead
would meet the Sentinel's 6 as a defender and die alone.

**T3, 3.** Hold A, +1: 3. B is theirs, so one Hold. The Sentinel's hold trigger: a rainbow at the start of
the Main Phase (316.4). Five runes after the Channel. Ahri from the Champion Zone (108.3.d) for all five
runes and the rainbow, to A (355.2.a), exhausted. A now defends at 10: Steel Paws 0, Blue Sentinel 6 with
[Shield 2], Ahri 4. Stalwart Poro and Mutated Mouser stay in hand: no rune is left.

**Their T3, 2.** Seven runes. Hold B, +1. Royal Guard and its Sand Soldier to base, Stalwart Poro to
base. Their ready units are Ramhound (3 beside another unit of theirs) and Sunlit Guardian (3), 2 and 2
once Nine-Tailed Fox has taken its point from each, against A's 10, and the Daring Poro at B cannot reach
A without [Ganking] (144.4.c.1: *"Units with Ganking may use their Standard Move to Move from
Battlefield to Battlefield."*). The walk keeps them home, as the attacks of slices 7 to 13 were chosen:
an attack that wins its combat.

**T4, 7.** Hold A, +1: 4. Ahri's hold trigger, twice with the Sentinel at A: **6 at the T4 Hold, two
short of the line's eight**: the Holds of B on T3 and T4 are the two points the Poro took. The Sentinel's
trigger adds a rainbow at the Main Phase again. Seven runes after the Channel. Lillia, Fae Fawn for E3
and her [Accelerate], E1 and the rainbow for its Mind Power, 805.1.b: *"Accelerate is functionally short
for "As you play me, you may pay [1][C] as an additional cost. If you do, I enter ready.""*, to base. She
walks to B (144.4.a); B becomes contested, 452: *"The Destination becomes Contested if it is an
Uncontested Battlefield not controlled by the controller of the Unit or Units that moved."* Her move from
base plays a 3-Might Sprite there, which dies at the start of your next Beginning Phase and plays no
part. She attacks at 3 against the Daring Poro's 2 ([Assault] counts only while it attacks): the Poro
dies, Lillia takes 2 and lives. Conquer B, +1: **7 after T4**. Sunlit Guardian for the last three runes,
to B (355.2.a).

**Their T4, 2.** Nine runes. B is yours, so they hold nothing. Soaring Scout, then Vanguard Captain,
whose [Legion] sees the Scout and plays two Recruits, and Helm of Suppression. Lillia's damage is gone,
143.3.b.1: *"At the end of each player's turn."* At the T5 Hold, A alone is the eighth point, so to stop
the win they need A. Their five ready units (Ramhound, Sunlit Guardian, Royal Guard, Sand Soldier,
Stalwart Poro) have 12 Might and 7 once Nine-Tailed Fox has taken a point from each, against A's 10. No
attack takes A; the walk keeps them home.

**T5, 11.** Hold A, +1: **8**. Hold B, +1, and Ahri twice: 11. The cleanup wins the game (194.2): **the
T5 Hold, the free curve's turn.**

## 5. Breaks to

Priced against the target, as #491 asks. Steel Paws has [Deflect], so a spell aimed at one costs a
rainbow more, 809.1.c: *"It is functionally short for "Spells and abilities an opponent controls that
target [me/this] cost an amount of Power equal to [Deflect Value] more to play as an additional cost for
each time they choose [me/this].""*, with X 1 when unprinted, 809.1.b.3: *"If X is omitted, it is
presumed to be 1."*, payable in any domain, 809.1.c.1: *"The Power used to pay this cost may always be of
any Domain."* Blue Sentinel and Ahri have no [Deflect].

- **A unit of theirs that attacks the lone Steel Paws on their T2**, the break the walk shows. It needs no
  card: going second, their T1 unit is ready on their T2, and the lone Paws holds its battlefield at 0
  Might, which Nine-Tailed Fox's -1 cannot save. It costs the T3 and T4 Holds of that battlefield: 6 at
  the T4 Hold, and a retake on T4 makes 7.
- **Removal on Blue Sentinel before the T3 Hold.** `OGN-213 Hidden Blade` (Order, E2 P1: *"Kill a unit at
  a battlefield. Its controller draws 2."*) and `OGN-229 Vengeance` (Order, E4 P2, *"Kill a unit."*)
  reach it with no surcharge. No rainbow comes, and a twelve-Mind Rune Deck has no Calm rune for Ahri's
  Power, so she is not played on T3 and the line is the free curve: 6 at the T4 Hold.
- **Removal on Blue Sentinel or Ahri after Ahri lands.** The same two cards. On the Sentinel it costs one
  of Ahri's two T4 points (7); on Ahri, both (6).
- **Removal on a Steel Paws.** `SFD-162 Blood Money` (Order, E2, *"Kill a unit at a battlefield with 2
  :rb_might: or less."*) and `UNL-159 Soul Harvest` (Order, E2 P1, 3 Might or less) cannot reach the
  Sentinel's or Ahri's 4, but either kills a Paws for one rainbow more: E2 and a rainbow, or E2 P2. On B,
  the lone Paws, it costs that battlefield's Holds, as the attack does; on A, the Sentinel is still there
  and A stays yours. Hidden Blade on a Paws costs E2 P2 the same way.
- **Losing A.** It costs both Ahri's points and the Holds of A: Ahri and the Sentinel score only for
  holding the battlefield they are at.
- **Not `OGN-045 Defy` and not `VEN-045 Helm of Suppression`.** Defy counters *"a spell that costs no
  more than :rb_energy_4: and no more than :rb_rune_rainbow:"*, and the Helm makes *"Opponents' spells
  cost :rb_energy_1: more."*; the line plays no spell.
- **Not the battlefield.** Unlike slices 7, 10 and 11, nothing here needs a Power Nexus, so 487.5 cannot
  take the line away.

## 6. Against the free Hold curve, and the BURST and CHAIN shapes searched

**The baseline.** `npm run -s adversarial -- --turns` on `db87d63` prints the Calm/Mind rows against
**T5**, and the hand count agrees (two Steel Paws on T1, §2). So the line has to pay by T4.

**The line on the clock.** `node scripts/adversarial-check.mjs --price VEN-043:2,UNL-087:1,OGN-066:1`
prints `price VEN-043x2 UNL-087x1 OGN-066x1: all T3, last unit T3, unitLast true, pays T4, income 0`. The
full run on this slice's tree prints the entry as
`T 4 vs T5 baseline          CHAIN    calm/mind    steel-paws-blue-sentinel-ahri-alluring-hold-curve-turn-four`:
it pays every card by T3 and charges the Hold payoff one more Beginning Phase, which lands on T4, the
hand count's turn. **T4 beats the free curve's T5.** By hand no Calm/Mind line found here reaches 8 on
T3: the T3 Hold makes 4, and the pair's cheapest Hold-scorer, Ahri, costs five runes, which T2 does not
have.

**The pair's catalogued INFINITEs, BURSTs and CHAINs**, read off `npm run -s adversarial -- --turns` at
`db87d63`, before this slice's entry. The clock prints a mono-Calm or mono-Mind row against that
domain's own baseline; the column here is the turn.

| entry | class | clock | why it does not pay by T4 |
|---|---|---|---|
| ahri-alluring-power-nexus-hold-curve-turn-four | CHAIN | T4 | it does pay by T4, but only on a Power Nexus: one game in three (487.5) |
| renata-bubble-bot-ready | INFINITE | T4, unpriced | its fuel is missing in two domains (`NEEDS UNSATISFIABLE`), so the clock never counts it |
| jayce-mesmerize-renata | INFINITE | T5, unpriced | the same, and T5 |
| power-nexus-atlas-sentinel-time-warp | CHAIN | T6 | a mono-Mind Time Warp chain on a Power Nexus |
| power-nexus-sentinel-renata-time-warp-chain | CHAIN | T6 | the same |
| power-nexus-sentinel-three-time-warps | CHAIN | T6 | the same |
| swain-shurelya-double-conquer | CHAIN | T6 | Swain, Visionary (E6 P1) and the cards his conquer point asks for |
| swain-double-conquer | CHAIN | T7, unpriced | its fuel is missing in two domains |
| bottled-constellation-time-warp | CHAIN | T10, unpriced | Bottled Constellation alone is E10 P2 |
| ahri-blue-sentinel-hold | BURST | T6 | three Ahri and two Sentinels at one battlefield, 23 Energy and 5 Power |
| svellsongur-copy-hold | BURST | T6 | three Svellsongur on Ahri beside a Sentinel |
| nasus-ascended-sentinel-arena-hold | BURST | T7 | Nasus, Ascended is E8 P1, and Reckoner's Arena is one game in three |

**No BURST reaches 8 by T4.** A BURST needs one scoring event worth eight, and at a battlefield with the
Sentinel one Hold is worth 1 + 2N for N Ahri, plus the other battlefield's Hold: eight asks three Ahri
(1 + 6 + 1), E15 P3 beside the Sentinel's E4 P1, against the 12 Energy that the runes of T1 to T3 give
(2 + 4 + 6) before the T4 Hold. The line's
own T4 Hold is worth four, 4 to 8, and the eight is reached across the T2, T3 and T4 scoring events,
which is why it is a CHAIN.

**The other point cards checked**, and why none gives the eighth point by T4 the way Ahri does here:

- `SFD-088 Renata Glasc, Mastermind` (Mind, E5: *":rb_energy_4::rb_rune_mind::rb_rune_mind::rb_rune_mind:
  :rb_rune_mind:, :rb_exhaust:: Score 1 point. Use my abilities only while I'm at a battlefield."*) lands
  on T3 for five runes, enters exhausted, and scores once on T4: 7 after T4. Her point is card text on an
  activated ability, so the Sentinel does not reach it.
- `SFD-059 Svellsongur` (Calm gear, E3 P1, and an [Equip] of E1 and a Calm Power) on Ahri copies her hold
  point, but Svellsongur on T2 and Ahri on T3 leave no rune for the equip before the T4 Hold, so Ahri
  scores once: 7.
- `SFD-214 Power Nexus` (*"When you hold here, you may pay :rb_rune_rainbow::rb_rune_rainbow:
  :rb_rune_rainbow::rb_rune_rainbow: to score 1 point."*) is a hold effect the Sentinel doubles, but at
  the T3 Hold the board holds three runes, short of one trigger's four. It is not needed here, and on a
  Nexus this line wins the same way.
- `VEN-046 Nasus, Ascended` (Calm, E8 P1, and an [Empower] of E8), `VEN-065 Swain, Visionary` (Mind,
  E6 P1, a conquer point that asks a unit, a gear and a spell played that turn) and `VEN-067 Bottled
  Constellation` (Mind gear, E10 P2) are out of reach by T3. `RAD-160 Cosmic Vista` needs an empty Rune
  Deck.
- The five Calm/Mind legends, `OGN-255 Nine-Tailed Fox`, `RAD-145 Lady of Clockwork`, `SFD-189 Fire Below
  the Mountain`, `UNL-189 Bashful Bloom` and `VEN-145 Curator of the Sands`, give no point. Nine-Tailed
  Fox is the one with the Ahri tag, which is what puts her in the Champion Zone.

**The six ALT_WINs that pay by T4** are gutter-palace (T3), keeper-of-masks-flurry-plaza-window (T3),
flurry-of-feathers-grand-plaza-win (T4), frisky-hunter-grand-plaza (T4),
leblanc-bashful-bloom-trevor-plaza (T4) and leblanc-temporary-plaza (T4), all in the table's ALT_WIN
column. Each is legal in this pair: gutter-palace and leblanc-temporary-plaza are mono-Mind,
flurry-of-feathers-grand-plaza-win and frisky-hunter-grand-plaza mono-Calm, and the two that name
`UNL-189 Bashful Bloom` need it as the legend. All but gutter-palace win only on `OGN-293 The Grand
Plaza`, one game in three (487.5). They do not count here because they end the game without points: the
coverage table counts ALT_WINs apart from the "clocked by T4" column, which reads INFINITE, BURST and
CHAIN only, and the slice-6 rule asks this slice for a BURST or CHAIN shape. This slice re-walks none of
them, so it says nothing new about them.

**So T4 tops out at 8 for Calm/Mind on any battlefield with this line only**: 6 from the free curve and
two Ahri points, bought with the four T2 runes and the five T3 runes the free curve leaves idle.

## 7. Verdict

Unopposed, Calm/Mind wins at the T4 Hold with the free Hold curve, Blue Sentinel from T2 and Ahri,
Alluring from the Champion Zone on T3, her hold point fired twice. That is a turn before the free
curve's T5, and T4 against T5 on the clock, on any battlefield. **It enters as
`steel-paws-blue-sentinel-ahri-alluring-hold-curve-turn-four`, `status: candidate`.** Against Radiant
Dawn it does not win on T4: Daring Poro takes the battlefield left to the lone Steel Paws on their T2,
which costs the line two Holds, and it stands at 7 after T4 and wins at the T5 Hold, the free curve's
turn. The count of pairs without a line that beats its baseline stays at 0. Steel Paws and Ahri are
Calm and Blue Sentinel is Mind, so the entry counts in Calm/Mind only.

## 8. Not verified

- **The free curve against the same deck.** Only the line is walked against Radiant Dawn. The free curve
  has the same T1 and T2 and the same lone 0-Might body on B; past that it is not walked.
- **Their T4 attacks.** §4 keeps them home because A, the battlefield whose Hold is the eighth point,
  defends at 10 against their 7. Attacks on B are not walked one by one: B's Hold is not needed on T5.
- **One opponent.** The walk is against Radiant Dawn only, as in slices 6 to 13. No player who holds
  Hidden Blade, Vengeance or Blood Money is walked.
- **The clock's open gaps** (#541, #548, #552, #187, #487, #539, #551) are not re-checked for this line.
- **Whether the Sentinel doubles its own rainbow.** The line needs one rainbow on T3 and one on T4, and
  reads no second.
- **The simulation** draws with no mulligan, going first, from a deck with exactly the counts named in
  §1; it is not a deck list.

## Leads

- **For `docs/rules-notes/combos.md`, staged here:** on the free Hold curve the T2 runes are idle, and
  a four-cost hold multiplier bought with them pays a five-cost Hold-scorer's Power with its own T3
  rainbow; the scorer's point then fires twice at the T4 Hold: 8. Slice 12's Evelynn, In Control is the
  other way to spend those runes, one four-cost scorer paid twice.
- **The Sentinel's rainbow pays any Power.** In a twelve-Mind Rune Deck it is the only Calm Power the line
  has on T3, so removal on the Sentinel before the T3 Hold also strands Ahri. A mixed Rune Deck trades the
  T2 Mind certainty (96.97% with six of each) for a Calm rune on T3. Not measured.
- **Bashful Bloom is a second Chosen-Champion route.** `UNL-189 Bashful Bloom` (Calm/Mind) carries the
  Lillia tag; it names no point card. Not walked.
