# Play — Hand of Noxus and a Seal of Rage accelerate a Legion Rearguard on turn one, so Shen scores the eighth point at the turn-four Hold unopposed, and a Daring Poro on the second Rearguard holds it to turn five

Issue #902 (a slice of #200), 2026-12-14. Constructed, Duel (487). Rules version 2026-10-09.
Card text verbatim from `data/corpus_flat.txt`; rules pasted from
`data/Riftbound-Core-Rules-2026-10-09.txt`. Read
[the unopposed clock](2026-09-12-the-unopposed-clock.md) for the baseline this is measured against,
[the coverage table](2026-10-27-identity-coverage-by-legend-pair.md) for why this pair,
[Evelynn, In Control lands on turn two](2026-12-14-evelynn-in-control-lands-on-turn-two-over-a-facedown-card-so-calm-chaos-wins-at-the-turn-four-hold-unopposed-and-a-daring-poro-on-the-lone-steel-paws-holds-it-to-turn-five.md)
for the slice before, whose opponent this play reuses, and
[one accelerated Legion Rearguard](2026-12-03-one-accelerated-legion-rearguard-puts-the-fury-mind-hold-curve-at-turn-five-so-renata-glasc-only-ties-it-and-radiant-dawn-trades-her-away-on-turn-three.md)
for the accelerated Fury curve this pair's free curve is.

**Subject: the strongest Fury/Order line by turn four.** Fury/Order is the thirteenth legend pair of the
identity-first pass. The clock gives it a **T6** Hold baseline; the hand count gives **T5**: a
`OGN-010 Legion Rearguard` (Fury, E2) to base on T1 and a second one accelerated on T2 take both
battlefields on T2, and the free curve is 0, 2, 4, 6, 8. A Fury/Order line therefore counts only if it
pays by T4. Of the pair's legal, priced INFINITEs, BURSTs and CHAINs, only `jhin-fiora-facebreaker-recall`
is clocked by T4, and only with a Grand Plaza or Azir to turn its loop into a win (§6). The synthesized
line is a CHAIN: **the legend `OGN-253 Hand of Noxus` and a `OGN-040 Seal of Rage` (Fury gear, E0 P1)
pay the Accelerate of a Legion Rearguard on T1, so it takes a battlefield a turn before the free curve;
a second Seal turns the legend on again on T3 and `VEN-138 Shen, Leader of the Kinkou Order` (Order, E6
P2) lands beside the first Rearguard, and his hold trigger is the eighth point.** That is 1, 3, 5, then
**8 at the T4 Hold, a turn before the free curve, on any battlefield**, and the clock prints it at T4
too. It enters as a candidate. Walked as a game against the Calm/Order Radiant Dawn deck of slices 7 to
12, their Daring Poro takes the second Rearguard's battlefield on their T2, and the line stands at
**7 after T4 and wins at the T5 Hold**, the free curve's turn.

---

## 1. Needs

| | |
|---|---|
| **Legend** | `OGN-253 Hand of Noxus` (Fury/Order, tag Darius); no other Fury/Order legend adds Energy on T1 |
| **Chosen Champion** | `OGN-027 Darius, Trifarian`, never played |
| **The bodies** | two `OGN-010 Legion Rearguard` (Fury, E2, M2), the first accelerated on T1, the second on T2 |
| **The gear** | two `OGN-040 Seal of Rage` (Fury, E0 P1), the first on T1, the second on T3; `OGN-245 Seal of Unity` (Order, E0 P1) serves as the second |
| **The payoff** | `VEN-138 Shen, Leader of the Kinkou Order` (Order, E6 P2, M7) on T3, at the first Rearguard's battlefield |
| **The battlefield** | any; the line scores no battlefield's ability |
| **The walk adds** | `SFD-029 Rek'Sai, Breacher` (T4) and a third Legion Rearguard (T4), both Fury |

The cards' text, pasted. Hand of Noxus: *":rb_exhaust:: [Reaction], [Legion] — [Add] :rb_energy_1:.
(Abilities that add resources can't be reacted to. Get the effect if you've played a card this turn.)"*
Seal of Rage: *":rb_exhaust:: [Reaction] — [Add] :rb_rune_fury:. (Abilities that add resources can't be
reacted to.)"* Seal of Unity is the same card with *"[Add] :rb_rune_order:"*. Legion Rearguard:
*"[Accelerate] (You may pay :rb_energy_1::rb_rune_fury: as an additional cost to have me enter ready.)"*
Shen, Leader of the Kinkou Order: *"[Shield] (+1 :rb_might: while I'm a defender.) When I hold, if there
is exactly one other unit you control here, you score 1 point."* Rek'Sai, Breacher: *"[Accelerate] (You
may pay :rb_energy_1::rb_rune_fury: as an additional cost to have me enter ready.) [Assault] (+1
:rb_might: while I'm an attacker.) Friendly units played from anywhere other than a player's hand have
[Accelerate]."*

The line needs a Fury rune among the two on the board on T1, to recycle for the first Seal, and two Order
runes among the five on the board on T3, to recycle for Shen's Power. A Rune Deck of six Fury and six
Order runes is the walk's, 103.4.a.1: *"Cards in the Rune Deck must be of the Domain Identity of your
Champion Legend."* It needs no particular battlefield, so it asks nothing of 487.5: *"Setup: Each player
randomly selects one (1) of their three (3) Battlefields. The other two are removed and will not be used
for this game. The selected Battlefields are placed simultaneously in the Battlefield Zone."* From the
opponent it needs both battlefields to be yours at the T3 and T4 Beginning Phases, and Shen alive at the
T4 Hold with exactly one other unit of yours beside him.

Legion Rearguard, Seal of Rage and Rek'Sai are mono-Fury and Shen and Seal of Unity are mono-Order, so
each is in the identity, 103.2.b.3: *"If a card has a single Domain, then that card is permitted in the
Domain Identity that corresponds to the same Domain."* Three copies is the cap, 103.3.b: *"Your Main Deck
can include up to 3 copies of the same named card."* Darius, Trifarian carries the Darius tag the legend
carries, 103.3.a.2: *"Must be a champion unit with a champion tag that matches the tag on your Champion
Legend."* None of the base codes (`OGN-253`, `OGN-027`, `OGN-010`, `OGN-040`, `OGN-245`, `VEN-138`,
`SFD-029`, `OGN-277`) is a Signature card (`signature` is false for every printing in `data/cards.json`),
and none is in `data/legality.json`.

**How often the cards come.** Going first with no mulligan, the line needs a Seal of Rage and a Rearguard
among the first 5 cards, a second Rearguard among the first 6, and Shen and a second Seal among the first
7. From a 39-card draw pile holding 3 Seal of Rage, 3 Seal of Unity, 3 Legion Rearguard and 3 Shen, all of
it comes in **0.163%** of deals, counted exactly turn by turn; with the runes of the six-and-six Rune Deck
(a Fury rune among the first two and two Order runes among the first six, 73.27%), **0.120%**. A
simulation of 1,000,000 deals (mulberry32, seed 902) reads 0.157% and 0.114%: about one game in 830. The
T1 half alone, a Seal of Rage and a Rearguard among the first 5 and a Fury rune among the first two, comes
in 7.93% (10.27% times 77.27%). The line asks no battlefield, so the one-in-three of 487.5 never enters.
**The line is rare; the walk's point is that it is legal and a turn faster, not that it is common.**

## 2. What the line does, and why each step is legal

**The first Seal is paid by a rune already spent on Energy.** 164.2.a: *"[Reaction][>] [E]: Add [1]."*
164.2.b: *"[Reaction][>] Recycle this: Add [C]."* 164.2.b.1: *"The Power added this way corresponds to the
Domain of the Rune that is being Recycled."* On T1 the Fury rune is exhausted for Energy and then
recycled for the Seal's `:rb_rune_fury:`, 163.2: *"Power is used to pay Domain-associated Power Costs."*
Recycled runes leave the board, 417.1.b: *"Runes are Recycled to the Rune Deck."*

**The Seal enters ready, so it pays the same turn.** 359.2.d: *"If it is a Non-Unit Gear, it enters the
Board Ready at the player's Base."* Exhausted, it adds the Fury Power the Rearguard's Accelerate asks.

**The legend waits for a first card, and the Seal is that card.** 812.1.b.1: *"Legion is functionally
short for “If you have played another card this turn, this card gains [Text].”"* 812.1.c: *"As long as a
card different than the one with the Legion ability has been Finalized by you on the same turn then the
Dependent Ability is Active on the card with Legion."* The legend's Energy cannot pay for the turn's
first card, so on T1 and on T3 a Seal goes first, and on T2 the legend is idle.

**The Rearguard enters ready.** Units enter exhausted, 143.4: *"Units enter the Board exhausted."*
Accelerate replaces that, 805.1.b: *"Accelerate is functionally short for "As you play me, you may pay
[1][C] as an additional cost. If you do, I enter ready.""* 805.6: *"Accelerate generates a delayed
replacement effect that replaces a unit entering the board exhausted with it entering ready. It does not
enter exhausted and then become ready."* Its Power has to be Fury, 805.1.b.1: *"If the unit has one or
more domains, the Power portion of the Accelerate cost can be paid only with a Power that matches one of
the domains of the unit."* The Seal of Rage adds exactly that. So T1 pays E2 and the Accelerate's E1 with
the Fury rune's Energy, the other rune's and the legend's, and the Fury Power with the Seal: four
resources from two runes, where two runes alone give three.

**It walks onto an empty battlefield the turn it is played.** A Standard Move costs only the exhaust,
144.2: *"Exhausting the Unit is the Cost for this action."*, and goes from base to a battlefield, 144.4.a:
*"Units may move from their Base to a Battlefield."* It takes the battlefield, 471.1: *"Conquer: A player
gains Control of a Battlefield they did not yet Score this turn."* That is the point the free curve does
not have on T1. Nothing is banked for later, 167: *"Every player's Rune Pool empties at the start of each
player's Main Phase and the end of each player's turn."*

**T2 repeats it from three runes.** The Beginning Phase scores first, 315.2.b.2: *"1. The Turn Player
Holds all Battlefields they Control."* 471.2: *"Hold: A player maintains Control of a Battlefield they did
not yet Score this turn during their Beginning Phase."* The Channel Phase follows, 315.3.b: *"1. The Turn
Player channels 2 runes from their Rune Deck."* The Seal is ready again, 315.1.b: *"1. The Turn Player
readies all Game Objects they control that are able to be readied."* Three runes give the second
Rearguard's E2 and E1, the Seal its Fury Power, and it walks to the other empty battlefield and takes it.
No rune is recycled, so all three stay.

**T3 lands Shen beside the first Rearguard.** Five runes. The first Seal's Fury Power pays the second Seal,
which turns the legend on; the five runes exhausted and the legend give E6, and two Order runes,
already exhausted, are recycled for his two `:rb_rune_order:`. He is played straight to the battlefield,
355.2.a: *"By default, Valid locations include the controller’s Base or a Battlefield the controller
controls."* Three runes stay.

**His point fires at the T4 Hold.** His *"if there is exactly one other unit you control here"* is part
of when the trigger fires, not of what it does, 383.2.a.1: *"Any additional conditional statement
immediately after the Condition must be true in order for the Condition to be fulfilled. Such a
conditional statement is part of the Trigger Condition and not the Effect."* The first Rearguard is that
one unit. 383.4.d.2.a: *"The Hold Abilities of Units are put on the Chain as Pending Items after the Unit
these effects correspond to are present at a Battlefield when a player maintains control of it and Gains
1 Victory Point during their Beginning Phase from Holding."* His point is not a Score: it is 194.1.c,
*"Spells, Triggered Abilities and Activated Abilities that instruct them to gain one or more points."*
(R2 = A), so the once-per-battlefield cap does not reach it, 472: *"A player may only Score, from either
method, once per Battlefield per turn."*

**The game ends at the T4 Hold.** The two Holds make 7 and Shen the eighth, before the Channel Phase.
194.2: *"A player wins the game if, in a cleanup, they have points greater than or equal to the Victory
Score and more points than any other player."*

**Unopposed, going first:**

```
            free Hold curve                    the line
turn  R     play                      points   play                                points
T1    2     Rearguard 1 (E2) to base.    0     Seal of Rage, a Fury rune recycled.    1
                                               Rearguard 1 accelerated (legend,
                                               rune, Seal) walks to A: Conquer.
T2    4/3   Rearguard 1 to A. Rearguard  2     Hold A. Rearguard 2 accelerated        3
            2 accelerated to B: two            (three runes, Seal) walks to B:
            Conquers.                          Conquer.
T3    5     Hold A, Hold B.              4     Hold both: 5. Seal 2 (Seal 1's         5
                                               Power), legend, five runes, two Order
                                               recycled: Shen to A. Three stay.
T4    7/5   Hold A, Hold B.              6     Hold both: 7. Shen: +1.                8 win
T5    9     Hold A, Hold B.              8 win
```

`R` is the runes on the board after the Channel Phase, the free curve's first and the line's second.
**Both halves are load-bearing.** Without the T1 trick the curve is the free 0, 2, 4, 6, and Shen on T3
makes 7 at the T4 Hold. Without Shen the trick's curve is 1, 3, 5, 7, and the T5 Hold wins, as the free
curve does.

## 3. Their deck: Calm/Order Radiant Dawn

The same deck, in the same seat, with the same draws as in the walks of slices 7 to 12.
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

Fury/Order against Calm/Order. Your battlefield is A, `OGN-277 Back-Alley Bar`; theirs is B, `OGN-282
Monastery of Hirana`; nobody uses either one's trigger. Your opening four are a Seal of Rage, two Legion
Rearguards and Shen; your draws are Seal of Unity (T1), Rek'Sai, Breacher (T2), a third Legion Rearguard
(T3) and a card the walk does not play (T4). Your runes come Fury, Order on T1, Fury, Order on T2,
Order, Fury on T3 and Fury, Order on T4. Darius waits in the Champion Zone. `R` is the runes on your board
after the Channel Phase.

```
turn      R   play                                                         points
T1        2   Seal of Rage (the Fury rune, exhausted, then recycled).      1
              Rearguard 1 accelerated (legend, Order rune, Seal) walks
              to A, empty: Conquer. One rune stays.
their T1  3   Daring Poro (E2) to base. One left.                          0
T2        3   Hold A: +1. Rearguard 2 accelerated (three runes, Seal)      3
              walks to B, empty: Conquer. Three runes stay.
their T2  5   Trusty Ramhound (E2) and Sunlit Guardian (E3) to base.       1
              Daring Poro (3) attacks B: Rearguard 2 dies, the Poro
              lives with 2 damage. Conquer B.
T3        5   Hold A: +1. Seal of Unity, legend, Shen to A. Three runes    4
              stay. A holds Rearguard 1 2 and Shen 8 as defenders.
their T3  7   Hold B. Royal Guard (E4, Sand Soldier in base) and           2
              Stalwart Poro (E2) to base. One left. No attack: Ramhound
              and Guardian (3 + 3) into A's 10 lose both.
T4        5   Hold A: +1. Shen: +1. Rek'Sai accelerated (four runes,       7
              Seal) walks to B: it kills the Daring Poro and lives.
              Conquer B. Rearguard 3 (legend, last rune) to B.
their T4  9   Soaring Scout, Vanguard Captain (two Recruits), Helm.        3
              Ramhound and Guardian (3 + 3) attack B: Rek'Sai and
              Rearguard 3 die, the Ramhound lives. Conquer B. A's 10
              stand.
T5        7   Hold A: +1, 8. Shen: +1. The cleanup wins the game.          9 win
```

**T1, 1 point.** Two runes. The Fury rune is exhausted for E1 and recycled for the Fury Power that pays
the Seal of Rage, which enters ready (359.2.d). The legend, its [Legion] on now, adds E1; the Order rune
adds E1; the Seal adds the Fury Power. Rearguard 1 enters ready (805.6), walks to A, empty, and you
conquer it. One rune stays, exhausted. Hand: Rearguard 2, Shen and Seal of Unity.

**Their T1, 0.** Three runes. Daring Poro to base. Going second, it entered exhausted and cannot walk
onto a battlefield before your T2.

**T2, 3.** Hold A, +1. Three runes after the Channel. They give E3, the Seal the Fury Power: Rearguard 2
enters ready and walks to B, empty: Conquer, +1. The legend is idle: Rearguard 2 is the turn's only card.
No rune is recycled; three stay, all exhausted.

**Their T2, 1.** Five runes. Ramhound and Sunlit Guardian to base, exhausted. Daring Poro, an attacker at
3, walks to B. Rearguard 2 deals it 2 and takes 3, which is lethal, 142.4.b: *"Lethal Damage for a Unit is
a non-zero amount greater than or equal to that Unit’s Might."* It dies, the Poro lives with 2 damage, as
in slice 9's walk, and they conquer B. **This is the break**: each Rearguard stands alone on its
battlefield at 2 Might, and any unit of 3 they can walk in on their T2 takes one. On A instead, the Poro
kills Rearguard 1 and Shen lands at B beside Rearguard 2: the same count.

**T3, 4.** Hold A, +1: 4. B is theirs, so one Hold. Five runes after the Channel: Order, Fury, Order,
Order, Fury. An Order rune is exhausted for E1 and recycled for the Order Power that pays Seal of Unity,
which enters ready; the legend adds E1; Seal of Unity adds Order Power; the other four runes add E4. That
is E6, and a second Order rune, already exhausted, is recycled for the second Order Power: Shen to A
(355.2.a). Three runes stay. Seal of Rage is not used. A now defends at 10: Rearguard 1 2, Shen 7 and
[Shield] 1.

**Their T3, 2.** Seven runes. Hold B, +1. Royal Guard and its Sand Soldier to base, Stalwart Poro to base.
Their ready units are Ramhound (3 beside the Guardian) and Sunlit Guardian (3), 6 against A's 10, and the
Daring Poro at B cannot reach A without [Ganking] (144.4.c.1: *"Units with Ganking may use their Standard
Move to Move from Battlefield to Battlefield."*). The walk keeps them home, as the attacks of slices 7 to
12 were chosen: an attack that wins its combat.

**T4, 7.** Hold A, +1: 5. Shen, with exactly one other unit at A, +1: **6 at the T4 Hold, two short of
the line's eight**: the Holds of B on T3 and T4 are the two points the Poro took. Five runes after the
Channel. Rek'Sai for four runes and the Seal of Rage's Fury Power enters ready and walks to B. It attacks
at 4 against the Daring Poro's 2 ([Assault] counts only while it attacks, and the Poro's damage cleared at
the end of their T2, 143.3.b.1: *"At the end of each player's turn."*): the Poro dies, Rek'Sai takes 2 and
lives. Conquer B, +1: **7 after T4**. The legend, on since Rek'Sai, adds E1, and the last rune E1:
Rearguard 3 to B (355.2.a), exhausted. Not to A: a second unit beside Rearguard 1 would turn Shen off.
B now defends at 5: Rek'Sai 3 and Rearguard 3 2.

**Their T4, 3.** Nine runes. B is yours, so they hold nothing. Soaring Scout, then Vanguard Captain, whose
[Legion] sees the Scout and plays two Recruits, and Helm of Suppression. To stop the T5 win they need both
battlefields, and their five ready units have 12 Might: A takes 11 and B takes 6, 17 in all. The walk
sends Ramhound and Sunlit Guardian (3 + 3) to B, the attack that wins its combat. The Guardian has [Tank],
so your 5 goes to it first: 3 kills it, as 467.2.c.3 orders it: *"Units must have lethal damage assigned
to them in full before damage is assigned to a different Unit."*, and 2 on the Ramhound leaves it alive.
Their 6 kills Rek'Sai and Rearguard 3, and they conquer B, +1. Royal Guard, Sand Soldier and Stalwart Poro
(2 + 2 + 2) stay home against A's 10.

**T5, 9.** Hold A, +1: **8**. Shen, +1: 9. The cleanup wins the game (194.2): **the T5 Hold, the free
curve's turn.**

## 5. Breaks to

Priced against the target, as #491 asks. No unit of the line has [Deflect], so no spell aimed at one pays
the surcharge of 809.1.c: *"It is functionally short for "Spells and abilities an opponent controls that
target [me/this] cost an amount of Power equal to [Deflect Value] more to play as an additional cost for
each time they choose [me/this].""*, which is a rainbow when unprinted, 809.1.b.3: *"If X is omitted, it
is presumed to be 1."*, in any domain, 809.1.c.1: *"The Power used to pay this cost may always be of any
Domain."* Every price below is the printed one.

- **A unit of theirs that attacks a lone Rearguard on their T2**, the break the walk shows. It needs no
  card: going second, their T1 unit is ready on their T2, and a Rearguard holds its battlefield at 2
  Might. It costs the T3 and T4 Holds of that battlefield: 6 at the T4 Hold, and a retake on T4 makes 7.
- **Removal on a Rearguard.** `SFD-162 Blood Money` (Order, E2: *"Kill a unit at a battlefield with 2
  :rb_might: or less."*) and `UNL-159 Soul Harvest` (Order, E2 P1, 3 Might or less) cost what the attack
  costs, a battlefield and its Holds. On Rearguard 1 after Shen lands it also leaves Shen alone, and his
  *"exactly one other unit"* is not met: 7 at the T4 Hold.
- **Removal on Shen before the T4 Hold.** `OGN-213 Hidden Blade` (Order, E2 P1: *"Kill a unit at a
  battlefield. Its controller draws 2."*) and `OGN-229 Vengeance` (Order, E4 P2, *"Kill a unit."*) take the
  eighth point: 7 at the T4 Hold.
- **Gear removal on the Seal of Rage before your T2.** `OGN-224 Salvage` (Order, E2 P1: *"You may kill up
  to one gear. Draw 1."*), `RAD-124 Burn Away` (Order, E3 P1, a unit of 3 Might or less or a gear) and
  `SFD-032 Disarming Rake` (Calm, E3 P1: *"When you play me, you may kill a gear."*) each fit their T1's
  three runes. Then T2 recycles a rune for Rearguard 2's Fury Power, T3 has four runes, and the legend and
  four runes are E5 against Shen's E6: no Shen on T3, 7 at the T4 Hold. On their T2 instead it costs only a
  third recycled rune on T3, and Shen still lands.
- **A second unit of yours at A.** Shen asks for exactly one, so the line never plays another unit there.
- **Not `OGN-045 Defy` and not `VEN-045 Helm of Suppression`.** Defy counters *"a spell that costs no
  more than :rb_energy_4: and no more than :rb_rune_rainbow:"*, and the Helm makes *"Opponents' spells
  cost :rb_energy_1: more."*; the line plays no spell.
- **Not the battlefield.** Nothing here needs a Power Nexus or a Grand Plaza, so 487.5 cannot take the
  line away.

## 6. Against the free Hold curve, and the BURST and CHAIN shapes searched

**The baseline.** `npm run -s adversarial -- --turns` on `d197e31` prints the Fury/Order rows against
**T6**. The hand count is T5: slice 9's accelerated Rearguard curve (#879's note) is 0, 2, 4, 6, 8, and it
is mono-Fury, so it runs here. So the line has to pay by T4 to beat both.

**The line on the clock.** `node scripts/adversarial-check.mjs --price
OGN-253:1,OGN-040:2,OGN-010:2,VEN-138:1` prints `price OGN-253x1 OGN-040x2 OGN-010x2 VEN-138x1: all T3,
last unit T3, unitLast true, pays T4, income 2, legend OGN-253 [Add] [Legion] E1 once a card was played`.
The full run on this slice's tree prints the entry as
`T 4 vs T6 baseline          CHAIN    fury/order   hand-of-noxus-seal-of-rage-turn-one-rearguard-shen-hold-turn-four`.
**The clock and the hand count agree on T4**, against the clock's T6 and the free curve's T5. By hand no
Fury/Order line found here reaches 8 on T3: the T3 Hold makes 5 at best, and one point card in T3's main
phase pays at the T4 Hold at the earliest.

**The pair's catalogued INFINITEs and BURSTs**, read off `npm run -s adversarial -- --turns` at `d197e31`,
before this slice's entry. The pair had no CHAIN. The clock prints a mono-Fury row against Fury's own
baseline; the column here is the turn.

| entry | class | clock | why it does not pay by T4 the way this line does |
|---|---|---|---|
| jhin-fiora-facebreaker-recall | INFINITE | T4 | it runs in this pair's deck: `UNL-022 Jhin, Murderous Artist` and `SFD-009 Serrated Dirk` are Fury, `SFD-180 Fiora, Worthy`, `OGN-220 Facebreaker` and `SFD-153 Eye of the Herald` are Order (103.2.b.3). But its loop needs an enemy unit of 2+ Might defending a battlefield they already control, and it ends with unbounded Recruits in base, which win only through `SFD-177 Azir, Sovereign`, Sergeant XP or a Grand Plaza hold; the clock's T4 is printed with `[payoff: + ready-recruits-grand-plaza]`, the Plaza, one game in three (487.5) |
| twilight-reveler-eye-facebreaker-recruits | INFINITE | T5 | ties the free curve, and wins the same way: Azir or a Grand Plaza hold |
| ivern-brambleback-conquer-burst | BURST | T6 | ten points in one scoring event for E28 and 2 Fury Power |
| tryndamere-brambleback-conquer | BURST | T7 | mono-Fury, slower than the baseline |

**No BURST reaches 8 by T4.** A BURST needs one scoring event worth eight from the 3 on the board after
T2 of this line's curve. The pair's two are `UNL-029 Red Brambleback` multipliers of a Conquer, and both
cost more than four turns of runes; `UNL-177 Ivern, Friend to All` (Order, E6) also asks the Bird, Cat,
Dog and Poro tags among your units. **The shape searched is a CHAIN**: the T1 trick, the free curve, and
one Hold-trigger point unit bought with the T3 runes.

**The other point cards and engines checked:**

- `OGN-034 Tryndamere, Barbarian` (Fury, E7 P2: *"When I conquer after an attack, if you assigned 5 or
  more excess damage to enemy units, you score 1 point."*) needs seven runes and an enemy unit to beat by
  5: not by T4, and not against an empty battlefield.
- `UNL-177 Ivern, Friend to All` needs four tags among your units; the line's are Trifarian, Noxus, Shen
  and Ionia.
- `OGN-028 Draven, Showboat` (*"My Might is increased by your points."*) gives Might, not points. `RAD-160 Cosmic Vista` needs an empty
  Rune Deck. `OGN-290 The Arena's Greatest` and `OGN-276 Aspirant's Climb` are banned.
- `SFD-214 Power Nexus` (*"When you hold here, you may pay
  :rb_rune_rainbow::rb_rune_rainbow::rb_rune_rainbow::rb_rune_rainbow: to score 1 point."*) gives a second
  route to 8 at the T4 Hold with the T1 trick: 7 from the Holds and the Nexus point from the five runes on
  the board in the T4 Beginning Phase, with no Shen and no second Seal. It needs the Nexus, one game in
  three (487.5): its cards come in 1.446% of deals, times a Fury rune among the first two (77.27%) is
  1.118%, times one game in three is **0.373%**, against this line's 0.120%. It is not entered: the
  slice enters the line that asks no battlefield, and stages the Nexus variant under Leads.
- **The legends.** Hand of Noxus is the only Fury/Order legend that adds Energy on T1.
  `RAD-143 Iron Revenant` (*"[Reaction][>] Banish a unit or gear from your trash, :rb_exhaust:: [Add]
  :rb_rune_rainbow:. Spend this Power only to play units or gear."*) needs a card in the trash, which is
  empty on T1; `SFD-187 Void Burrower` and `UNL-187 Piltover Enforcer` act only when you conquer, after
  the Accelerate is paid.
- `OGN-027 Darius, Trifarian` (Fury, E5 P1: *"When you play your second card in a turn, give me +2
  :rb_might: this turn and ready me."*) is the Chosen Champion and adds no point.

**jhin-fiora-facebreaker-recall runs in this pair's deck**: all five of its cards are mono-Fury or
mono-Order, and Domain Identity (103.2.b, the paragraph the issue names by its 07-16 number 103.1.b) asks
no more, 103.2.b.1: *"Cards included in your deck must abide by your Domain Identity."* It is the pair's only INFINITE clocked by T4, and it does not count the way this line does
because its win is not its own: it needs a defended enemy battlefield to loop on and the Plaza or Azir to
finish.

**The two ALT_WINs that pay by T4** are ready-recruits-grand-plaza (T4, Order) and
vanguard-captain-manufactor-plaza (T4, Order), both in the table's ALT_WIN column; grand-plaza-recruit-vanguard
is T5, and ferrous-forerunner-karthus-mech-plaza and karthus-machine-evangel-renata-plaza are T6. Each is
legal in this pair. On the clock each of the two ties this line's T4 and beats the T6 baseline, and each
wins only on `OGN-293 The Grand Plaza` (*"When you hold here, if you have 7+ units here, you win the
game."*), a battlefield 487.5 gives one game in three, where this line asks none. They do not count here
because they end the game without points: the coverage table counts ALT_WINs apart from the "clocked by
T4" column, which reads INFINITE, BURST and CHAIN only, and the slice-6 rule asks this slice for a BURST or
CHAIN shape. This slice re-walks none of them.

**So T4 tops out at 8 for Fury/Order on any battlefield with this line only**: 7 from the turn-one curve
and one Shen point, bought with the T3 runes and a second Seal.

## 7. Verdict

Unopposed, Fury/Order wins at the T4 Hold with Hand of Noxus and a Seal of Rage accelerating a Legion
Rearguard on T1, a second Rearguard on T2, and Shen beside the first on T3. That is a turn before the free
curve's T5, and T4 against T6 on the clock, on any battlefield. **It enters as
`hand-of-noxus-seal-of-rage-turn-one-rearguard-shen-hold-turn-four`, `status: candidate`.** Against
Radiant Dawn it does not win on T4: Daring Poro takes the second Rearguard's battlefield on their T2, which
costs the line two Holds, and it stands at 7 after T4 and wins at the T5 Hold, the free curve's turn. The
count of pairs without a line that beats its baseline stays at 0. The line needs the Fury/Order legend
Hand of Noxus, so it counts in Fury/Order only.

## 8. Not verified

- **The free curve against the same deck.** Only the line is walked against Radiant Dawn. The free curve
  has no T1 body on a battlefield and the same lone Rearguards from T2; past that it is not walked.
- **The Daring Poro's 2 damage.** §4 follows slice 9's walk, where the Poro lives with 2 damage after its
  attack. If its [Assault] drop makes the 2 lethal once the combat ends, it dies, B is nobody's, their T3
  Hold of B is gone, and the line is a point ahead of the walk.
- **Their T4 split.** §4 sends Ramhound and Guardian to B; the count of 17 Might asked against 12 on their
  board is why no split takes both battlefields. Other splits are not walked one by one.
- **One opponent.** The walk is against Radiant Dawn only, as in slices 6 to 12. No player who holds
  Hidden Blade, Vengeance, Blood Money or a gear removal is walked.
- **The clock's open gaps** (#541, #548, #552, #187, #487, #539, #551) are not re-checked for this line.
- **The simulation** draws with no mulligan, going first, from a deck with exactly the counts named in
  §1; it is not a deck list.

## Leads

- **For `docs/rules-notes/combos.md`, staged here:** Hand of Noxus and a Seal of Rage pay a Fury
  [Accelerate] on T1 from two runes (a Fury rune exhausted and recycled for the Seal, which enters ready;
  the Seal is the first card, so the legend's [Legion] is on). Any E2 Fury unit with [Accelerate] walks
  onto a battlefield on T1 that way, a point the free curve does not have.
- **The Power Nexus variant** (§6): the T1 trick, the free curve, and the Nexus paid at the T4 Hold, 0.373%
  of games against this line's 0.120%, on one battlefield in three. Not entered.
- **No Fury or Order unit costs E1 or less** in the pool (the cheapest cost E2), so the trick's T1 body is
  an E2 unit with [Accelerate], and no T1 body walks out without one. Not filed.
