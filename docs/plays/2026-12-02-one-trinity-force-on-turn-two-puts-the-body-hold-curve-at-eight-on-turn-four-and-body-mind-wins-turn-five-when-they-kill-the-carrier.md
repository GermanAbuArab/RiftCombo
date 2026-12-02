# Play — One Trinity Force on turn two puts the Body Hold curve at eight on turn four, and Body/Mind wins turn five when they kill the carrier

Issue #712 (a slice of #200), 2026-12-02. Constructed, Duel (487). Rules version 2026-10-09.
Card text verbatim from `data/corpus_flat.txt`; rules pasted from
`data/Riftbound-Core-Rules-2026-10-09.txt`. Read
[the unopposed clock](2026-09-12-the-unopposed-clock.md) for the baseline this is measured against,
[the coverage table](2026-10-27-identity-coverage-by-legend-pair.md) for why this pair, and
[Ahri lands on turn three](2026-11-16-ahri-lands-on-turn-three-and-a-power-nexus-pays-the-eighth-point-so-calm-order-wins-turn-four-unopposed-and-turn-five-when-they-take-b.md)
for the slice before, whose opponent's deck and draws this walk reuses.

**Subject: `two-sentries-trinity-force-turn-two-hold-curve-turn-four`**, a new CHAIN synthesized for this
slice. Body/Mind is the next legend pair of the identity-first pass. Its Hold baseline is T5, because
Body prints `UNL-111 Determined Sentry`, one of the pool's two units at Energy 1. Its catalogue holds
fifteen finishers and none that pays by T4 on the clock: its two BURSTs and four priced CHAINs clock T6
(§6). One CHAIN does pay by T4, and it needs no Mind card: **equip one `SFD-115 Trinity Force` to the
Sentry at battlefield A on T2, the turn the two Sentries Conquer.** The Hold curve stands at 2 after
T2. Trinity's *"When I hold, score 1 point"* then fires at the T3 Hold (5) and at the T4 Hold (8). The
four runes of T2 pay it exactly. The turn clock prints **T3 against the T5 baseline**, one turn too
soon, and the hand count is **T4** (§8). Walked as a game, going first, against the Calm/Order Radiant
Dawn deck of the two slices before, **it wins on T5**. The T2 gear leaves B to a lone Might-1 Sentry,
and their Daring Poro takes it on their T2. A `UNL-087 Blue Sentinel` on T3, the Mind half, makes the
carrier's T4 point fire twice, so T4 would be 7, and the third Sentry's Conquer of B would be the eighth
point. Their T3 attack kills the carrier instead, and the line wins on T5. If they do not attack, it
wins on T4. On the same board the free Hold curve does not reach 8 inside the walk. The cheapest break
is `OGN-213 Hidden Blade` or `UNL-159 Soul Harvest` on the carrier on their T2, one Power and two
Energy in their own identity. The cards are in hand in 1.15% of deals (§8).

---

## 1. Needs

| | |
|---|---|
| **Legend** | `VEN-149 Defender of Tomorrow` (Mind/Body, tag Jayce); its ability is never used |
| **Chosen Champion** | `VEN-088 Jayce, Hammer in Hand` (Body, E4 + 1 Power, M5), never played |
| **The bodies** | two `UNL-111 Determined Sentry` (Body, E1, M1) on T1 |
| **The payoff** | one `SFD-115 Trinity Force` (Body gear, E4, Might Bonus +2) on T2, equipped to the Sentry at A |
| **The walk adds** | a third Determined Sentry and `UNL-087 Blue Sentinel` (Mind unit, E4 + 1 Power, M4) on T3, a second Trinity Force on T4 |

The line pays no Energy beyond the two Sentries and the Trinity Force, and one Body Power on T2 for the
Equip. That Power comes from a rune on the board already exhausted for the Trinity Force, recycled:
**one Body rune among the four on the board on T2.** From the opponent it needs both battlefields to be
yours at the T3 and T4 Beginning Phases, with the carrier at A when each starts.

Defender of Tomorrow is Mind/Body and its tag is Jayce, so Jayce, Hammer in Hand can be the Chosen
Champion, 103.3.a.2: *"Must be a champion unit with a champion tag that matches the tag on your
Champion Legend. Example: Loose Cannon has the tag Jinx. Therefore, a player could choose Jinx, Rebel
or Jinx, Demolitionist as their Chosen Champion, because they also have the tag Jinx. Example: Tibbers
has the tag Annie, but it is a signature unit, not a champion unit. It cannot be your Chosen Champion,
even if your Champion Legend has the tag Annie."* The legend sets the identity, 103.2.b.2: *"Your deck’s
Domain Identity is dictated by the domains of your Champion Legend. In the default card frame, these
domains appear as symbols in the legend’s upper left corner."* Every card in the line and the walk is
mono-Body or mono-Mind, 103.2.b.3: *"If a card has a single Domain, then that card is permitted in the
Domain Identity that corresponds to the same Domain."* Three copies is the cap, 103.3.b: *"Your Main
Deck can include up to 3 copies of the same named card."* None of the line's or the walk's base codes
(`UNL-111`, `SFD-115`, `UNL-087`, `VEN-149`, `VEN-088`) is a Signature card (`signature` is false for
every printing in `data/cards.json`), and none is in `data/legality.json`.

**Why these cards.** Determined Sentry is the only Body or Mind unit at Energy 1, and two of them on T1
are what make the Body baseline T5. Trinity Force is the cheapest card in either domain that scores on a
Hold, and the only one that fits in T2's four runes: a unit that scores on a Hold would arrive
exhausted and could not reach A before T3, while a gear is attached on the turn it is played. The Blue
Sentinel is the Mind multiplier the rules notes name for this pair (`docs/rules-notes/rules-pairs.md`:
Body supplies the point, Mind the multiplier). It is not needed unopposed; it is what keeps the walk's
T4 alive after B falls (§4).

## 2. What the line does, and why each step is legal

**The Hold curve.** Determined Sentry: *"I can't move to base. [Tags: Yordle, Bandle City]"* Both are
played to base on T1 for the two runes; being played there is not a move. They enter exhausted, 143.4:
*"Units enter the Board exhausted."* T2's Awaken readies them, 315.1.b: *"1. The Turn Player readies
all Game Objects they control that are able to be readied. "*
Each walks onto an empty battlefield, which makes it Contested (190.3.a.1, reworded on
2026-10-09; Leads). 344.2: *"If Control of a Battlefield is Contested, there aren’t units
controlled by different players there, and the turn is in a Neutral Open State, a Showdown is opened
during the next Cleanup. See rule 318. Cleanups for more information."* 348.2.a.1: *"This results in a
Conquer if that player has not yet scored that Battlefield this turn."* Two Conquers, 471.1: *"Conquer:
A player gains Control of a Battlefield they did not yet Score this turn."* That is 2. The two moves are
two actions, because 144.3.a: *"When a Move like this is declared by a player, the units' Destination
must be the same."*, and the second waits for the first Showdown, 144.1.c: *"This action cannot be
performed during a Showdown or Combat."* On T3 and T4 the Beginning Phase Holds both, 315.2.b.2: *"1. The Turn Player Holds all Battlefields they Control."* and 471.2:
*"Hold: A player maintains Control of a Battlefield they did not yet Score this turn during their
Beginning Phase."* The [unopposed clock](2026-09-12-the-unopposed-clock.md) derives the same curve: 2,
4, 6, and 8 on T5.

**The Trinity Force, on T2.** *"[Equip] :rb_rune_body: (:rb_rune_body:: Attach this to a unit you
control.) [Effect] When I hold, score 1 point. [Tags: Equipment]"* After both Conquers, all four runes
pay its E4. It enters ready at base, 359.2.d: *"If it is a Non-Unit Gear, it enters the Board Ready at
the player's Base."* Equip is an activated ability with its own cost, 818.1.b: *"Equip has a cost to
activate and Attaches the card with Equip to a chosen Unit when the cost is paid. 818.1.b.1. Equip’s
choice is a Target."* The cost is one Body Power. One of the four runes, already exhausted for Energy,
is recycled for it by the rune's own Reaction (164.2.b), and 164.2.b.1: *"The Power added
this way corresponds to the Domain of the Rune that is being Recycled."* So that rune has to be a Body
one. The gear goes from base to the Sentry at A, and that is not a move, 448.1: *"A Permanent changing
its position from any space on the Board to another space on the Board is a Move, unless it is caused by
a corrective Recall or an Attached Permanent changing locations to or with its Top-Most Card."* 435.5: *"Attaching a card to another card does not modify either card’s
state except in making those cards Attached and the Top-Most Card, and causing the Attached card to
change locations. Example: An exhausted equipment being attached to a unit does not ready the
equipment."*

**Why the Sentry scores.** Attached, the gear's Effect Text is the Sentry's, 136.2.c: *"The abilities in
the Effect Text section of a card are appended to the Rules Text of the card to which the card with the
Effect Text is Attached."* and 719.1: *"The Effect Text of all cards Attached to this card are appended
to the Rules Text of this card for as long as they remain Attached."* So *"When I hold"* is a hold
ability of a unit present at A, 383.4.d: *"Hold Effects are Triggered Abilities whose Condition includes
a Unit being present at a Battlefield during the Beginning phase when a player scores Victory Points from
Holding."* and 383.4.d.2.a: *"The Hold Abilities of Units are put on the Chain as Pending Items after the
Unit these effects correspond to are present at a Battlefield when a player maintains control of it and
Gains 1 Victory Point during their Beginning Phase from Holding."* Its point is a gain by a triggered
ability, 194.1.c: *"Spells, Triggered Abilities and Activated Abilities that instruct them to gain one or
more points."* It is not a second Score of A (R2 = A on #11), so 472 does not cap it: *"A player may
only Score, from either method, once per Battlefield per turn."*

**Why the eighth point counts.** The Final Point restriction applies only to a Conquer, 473.1.a.1:
*"Notably, points Gained from sources that are not Conquer are not beholden to these restrictions."* The
Holds and the trigger are not Conquers. You win at the next cleanup with 8 points and more than your opponent (474, reworded on 2026-10-09;
Leads).

**The arithmetic, unopposed:** 2 (T2 Conquers) + 2 (T3 Holds) + 1 (Trinity) + 2 (T4 Holds) + 1
(Trinity) = 8 at the T4 Beginning Phase. Equipped on T3 instead, the gear fires only on T4: 7, and the
T5 Hold wins, which is the baseline. **The T2 Equip is the whole line, and T2 has exactly the four runes
it costs.**

## 3. Their deck: Calm/Order Radiant Dawn

The same deck, in the same seat, with the same draws as in the Ahri walk of the slice before.
`OGN-261 Radiant Dawn` (Calm/Order): *"When you stun one or more enemy units, buff a friendly unit. (If
it doesn't have a buff, it gets a +1 :rb_might: buff.)"* Nothing in the walk stuns. Its Chosen Champion
is `OGN-238 Leona, Determined`, never played. The cards it plays:

- `OGN-210 Daring Poro` (Order, E2, M2): *"[Assault] (+1 :rb_might: while I'm an attacker.) [Tags:
  Poro]"* [Assault] with no value is 1, 807.1.c: *"It is functionally short for "While I am an
  attacker, I have +X [M].""*
- `SFD-159 Trusty Ramhound` (Order, E2, M2): *"While you have another unit here, I have +1
  :rb_might:. [Tags: Dog, Elite, Demacia]"*
- `OGN-054 Sunlit Guardian` (Calm, E3, M3): *"[Shield] (+1 :rb_might: while I'm a defender.) [Tank] (I
  must be assigned combat damage first.) [Tags: Shurima]"*
- `OGN-052 Stalwart Poro` (Calm, E2, M2): *"[Shield] (+1 :rb_might: while I'm a defender.) [Tags:
  Poro]"*
- `SFD-157 Royal Guard` (Order, E4, M2): *"When you play me, play a 2 :rb_might: Sand Soldier unit token
  here. [Tags: Shurima]"*
- `OGN-216 Soaring Scout` (Order, E2, M1): *"[Deathknell] — Channel 1 rune exhausted. (When I die, get
  the effect.) [Tags: Bird, Freljord]"*
- `OGN-218 Vanguard Captain` (Order, E3 P1, M3): *"[Legion] — When you play me, play two 1 :rb_might:
  Recruit unit tokens here. (Get the effect if you've played another card this turn.)"*
- `VEN-045 Helm of Suppression` (Calm gear, E4 P1), which only taxes spells, and the line casts none.

Going second, they channel an extra rune on T1, 487.7: *"First Turn Process: The player going second
channels an extra Rune from their Rune Deck during their first Channel Phase of the game."* Their runes
are 3, 5, 7 and 9 on their T1 to T4. Their opening four are Daring Poro, Trusty Ramhound, Soaring Scout
and Helm of Suppression; their draws are Sunlit Guardian (T1), Stalwart Poro (T2), Royal Guard (T3) and
Vanguard Captain (T4).

## 4. The turns, going first

Body/Mind against Calm/Order. Your battlefield is A; theirs is B, `OGN-282 Monastery of Hirana`
(*"When you conquer here, you may spend a buff to draw 1."*, and nobody spends one). Your opening four
are Determined Sentry, Determined Sentry, Trinity Force and Blue Sentinel. Your draws are Determined
Sentry (T1), Trinity Force (T2), Blue Sentinel (T3) and Trinity Force (T4). Your Rune Deck runs seven
Body and five Mind runes.

`R` is the runes on your board after the Channel Phase. A recycled rune leaves the board for the bottom
of the Rune Deck, so each recycle is one rune fewer from then on.

```
turn      R   play                                                         points
T1        2   Sentry 1 (E1) and Sentry 2 (E1) to base. None left.          0
their T1  3   Daring Poro (E2) to base. One left.                          0
T2        4   Sentry 1 walks to A, empty: Conquer, +1. Sentry 2 walks to   2
              B, empty: Conquer, +1. Trinity Force 1 (E4), a Body rune
              recycled for the Equip, onto Sentry 1 at A (M3). None
              left; three runes stay.
their T2  5   Trusty Ramhound (E2) and Sunlit Guardian (E3) to base.       1
              Daring Poro (3) attacks B: Sentry 2 dies. Conquer B.
T3        5   Hold A: +1. Trinity 1: +1. Blue Sentinel (E4, a Mind rune    4
              recycled for its Power) onto A. Sentry 3 (E1) to base.
              None left; four runes stay. A defends with 3 + 6.
their T3  7   Hold B. Royal Guard (E4, Sand Soldier to base) and           2
              Stalwart Poro (E2) to base. One left. Ramhound and
              Guardian (3 + 3) attack A: Sentry 1 dies, both of theirs
              die. Trinity 1 detaches and is recalled to base.
T4        6   Hold A: +1. Trinity 2 (E4) onto the Sentinel, Trinity 1      6
              onto Sentry 3, two Body runes recycled. Sentry 3 (M3)
              walks to B: the Poro dies, Conquer B, +1. Two left.
their T4  9   Soaring Scout (E2), Vanguard Captain (E3, [Legion] on, two   3
              Recruits), Helm (E4). Royal Guard, Sand Soldier and
              Stalwart Poro (2 + 2 + 2) attack B: Sentry 3 dies.
              Conquer B. A defends with 8; they leave it.
T5        8   Hold A: +1. Trinity 2 on the Sentinel, twice: +2. Nine.      9, win
```

**T1, 0 points.** Two runes, both Sentries to base. Hand: Trinity Force, Blue Sentinel, Sentry 3.

**Their T1, 0.** Three runes. Daring Poro to base.

**T2, 2.** Four runes. Both Sentries are ready (315.1.b). Sentry 1 walks to A, which is empty, and the
Showdown its move opens at the Cleanup ends with nobody contesting, so you conquer A (471.1). Then
Sentry 2 walks to B for the same. Then Trinity Force 1 for all four runes, and the Equip for one of them,
a Body rune, recycled: Sentry 1 is M3 at A, 137.3.a: *"The Might Bonus is applied while Attached and
stops applying as soon as the card with the Might Bonus is no longer Attached."* Three runes stay on the
board. B holds Sentry 2 alone, at Might 1. Hand: Blue Sentinel, Sentry 3, Trinity Force 2.

**Their T2, 1.** Five runes. Trusty Ramhound and Sunlit Guardian go to base. Then Daring Poro walks to
B. B is yours, so it is Contested and a combat follows. The Poro attacks with 2 + 1 = 3, Sentry 2
deals 1, and their 3 is lethal on it, 143.2.b: *"If a Unit ever has nonzero damage marked on it
equalling or exceeding its Might, it is Killed."* The Poro survives with 1 damage. They conquer B.
**This is the walk's first departure from the Ahri walk, and it is the line's own price:** there, B held
a Ramhound and the Poro stayed home; here the four T2 runes are all in the Trinity Force, so B holds one
Might-1 body and the Poro takes it for nothing.

**T3, 4.** Five runes: the three that stayed and two channelled. Hold A, 3. Sentry 1 is at A, and its
appended trigger fires: 4. Then the Blue Sentinel, *"[Shield 2] (+2 :rb_might: while I'm a defender.)
Your hold effects for holding here trigger an additional time. When I hold, [Add] :rb_rune_rainbow: at
the start of your next Main Phase. (Abilities that add resources can't be reacted to.) [Tags: Mount
Targon]"*: four runes exhausted for E4 and one of them, a Mind rune, recycled for its Power. It goes
onto A, 355.2.a: *"By default, Valid locations include the controller’s Base or a Battlefield the
controller controls."* The fifth rune pays Sentry 3 to base. Four runes stay. A holds Sentry 1 (M3) and
the Sentinel, which is M4 + 2 = 6 as a defender, 814.1.c: *"It is functionally short for "While I am a
defender, I have +X [M].""* Sentry 1 cannot go and take B back: a unit moves from battlefield to
battlefield only with Ganking, 144.4.c.1: *"Units with Ganking may use their Standard Move to Move from
Battlefield to Battlefield. See rule 810. Ganking for more information."*, and Sentry 3 entered
exhausted. Hand: Trinity Force 2, Blue Sentinel 2.

**Their T3, 2.** Seven runes. Hold B. Royal Guard goes to base with its Sand Soldier, and so does
Stalwart Poro: E4 + E2, one rune left. The Daring Poro is at B and cannot reach A (no Ganking). Then
Trusty Ramhound and Sunlit Guardian walk from base to A. The Ramhound has another unit here and attacks
with 3, and the Guardian's [Shield] counts only while it defends, so it attacks with 3: six.

**Why they attack, and why the carrier.** Without the attack, your T4 is Hold A (5), and Trinity 1 on
Sentry 1 fires twice, because the Sentinel is at A (R1 = A on #11: a multiplier adds one trigger
instance per copy): 7. Then Trinity Force 2 (E4 and a Body rune) on Sentry 3, which is ready, makes it
M3, and it walks into B against the Daring Poro (M2): the Poro dies, Sentry 3 lives, and the Conquer of
B is the eighth point. A Conquer at 7 is the Final Point, 473.1.b.1: *"If the player has Scored every
Battlefield this turn, that player Gains the Final Point. If the player has not Scored every Battlefield
this turn, that player draws a card instead."* Holding A and conquering B is scoring every battlefield in
a Duel (`docs/rules-notes/rules-findings.md`, the 2026-09-12 finding on a Hold-based seven), so **without
their attack the line wins on T4.**

The attack is how they stop it. Their 6 is assigned first, 467.2.c: *"Starting with the Attacker, each
player assigns an amount of damage equal to their summed Might among the other's Units."* and lethal in
full one unit at a time, 467.2.c.3: *"Units must have lethal damage assigned to them in full before
damage is assigned to a different Unit."* Sentry 1 takes 3, lethal, and the Sentinel 3, which is not
(6 as a defender). Your 3 + 6 = 9 must go to the Guardian first, 815.1.b: *"It is functionally short for
"I must be assigned lethal damage before any other unit with the same controller as me that does not
have [Tank] during the Combat Damage step.""* Three kill it and three more kill the Ramhound. Sentry 1
dies, and Trinity 1 stays on the board, 719.5: *"When a Top-Most Card changes zones from a board zone to
a non-board zone, all Attached cards Detach from it, remaining in their current zones."* At the cleanup
it goes home: an unattached non-Unit Gear at a battlefield during a cleanup is recalled to its
controller's base as a corrective action (149.3, reworded on 2026-10-09; Leads). The Sentinel
lives, so A stays yours. Putting the 6 on the Sentinel instead kills it and leaves the carrier: T4 is
then Hold A (5), one Trinity point (6) and the B Conquer (7), and T5 wins the same way.

**T4, 6.** Four runes stayed, and the Beginning Phase comes before the Channel Phase. Hold A: 5. The
Sentinel's own hold trigger fires twice and adds two rainbow at the start of the Main Phase; the walk
does not need them. No Trinity point: Trinity 1 is at base, unattached. 315.3.b channels two, *"1. The
Turn Player channels 2 runes from their Rune Deck. See rule 431. Channel for more information."*: six.
Trinity Force 2 takes four for Energy. Two of those four, both Body runes, are recycled for two Equips:
Trinity 2 onto the Sentinel at A, Trinity 1 onto Sentry 3 at base. Sentry 3 is ready (it was played on
T3) and M3. It walks to B and the Daring Poro defends alone with 2: it dies, Sentry 3 takes 2 and lives.
Conquer B: 6. Two runes stay unspent. A holds the Sentinel at M6, 8 as a defender.

**Their T4, 3.** Nine runes. They hold nothing. Soaring Scout goes to base, then Vanguard Captain with
[Legion] on (the Scout was played this turn), so two Recruits come with it, then the Helm: E2 + E3 + E4
and two Powers from recycled runes. Royal Guard, the Sand Soldier and Stalwart Poro (ready since their T4
Awaken) bring 2 + 2 + 2 = 6. Into A it is 6 against the Sentinel's 8, so it kills nothing. Into B it
kills Sentry 3 (M3) and they conquer B. Trinity 1 detaches and goes home again.

**T5, 9.** Hold A: **seven points.** Trinity 2 on the Sentinel fires twice: **nine. You win on T5.**

**The no-attack branch.** If their T3 attack does not come, T4 runs as above, but Trinity 1 is still on
Sentry 1 at A: Hold A (5) and two Trinity points (7) in the Beginning Phase. Trinity Force 2 goes onto
Sentry 3, which takes B from the Daring Poro: the Final Point. **On that branch the line wins on T4.**

## 5. Breaks to

Prices are against the target. The carrier is a Determined Sentry, M1 and M3 with the Trinity Force on
it, and the Blue Sentinel is M4; neither has [Deflect], so choosing either costs nothing extra (809.1.c:
*"Spells and abilities an opponent controls that target [me/this] cost an amount of Power equal to
[Deflect Value] more to play as an additional cost for each time they choose [me/this]."* applies to
neither).

- **A 2-Energy attacker on their T1, which the walk already pays.** The T2 Trinity Force spends all four
  runes, so the second battlefield holds one Might-1 Sentry. Daring Poro takes it on their T2 for no
  card and no Energy. Every T2 attacker with 2 Might or more does the same. That is why the walk's T4 is
  not the clock's.
- **`OGN-213 Hidden Blade` (Order, E2 P1, in their identity):** *"[Hidden] (Hide now for
  :rb_rune_rainbow: to react with later for :rb_energy_0:.) [Action] (Play on your turn or in
  showdowns.) Kill a unit at a battlefield. Its controller draws 2."* Played from hand on their T2, after
  the Poro takes B, it kills the carrier at A. A then has no unit of yours, 190.4.c: *"If a player has no
  Units at a Battlefield and the turn is in an Open state, they lose Control of that Battlefield in the
  following cleanup unless there is a Combat or Showdown ongoing there."* You hold nothing on T3, and you
  draw two. **Two Energy and one Power on their T2 end the line.** It cannot be hidden earlier: on their
  T1 neither battlefield is theirs (811.1.b: *"While this card is in your hand or in your Champion Zone
  on your turn during an Open State, you may pay [A] to hide this facedown at a battlefield you control
  that doesn't already have a facedown card hidden there for as long as you control that battlefield.
  Beginning on the next turn, this gains [Reaction] and you may play this, ignoring its base cost."*).
- **`UNL-159 Soul Harvest` (Order, E2 P1):** *"Kill a unit at a battlefield with 3 :rb_might: or less."*
  The Trinity Force makes the carrier M3, which is still in reach. The same result as Hidden Blade on
  their T2.
- **`OGN-229 Vengeance` (Order, E4 P2):** *"Kill a unit."* The same, for four Energy and two Power, on
  their T2's five runes.
- **`OGN-043 Charm` (Calm, E1 P1):** *"Move an enemy unit."* On their T2 or T3 it moves the carrier off
  A, so its next trigger is gone (the Sentry's *"I can't move to base"* leaves only B as the destination). On their T2 that
  also leaves A empty and lost at the cleanup (190.4.c). `UNL-038 Skyward Strike` (E2 P1) does the same.
- **`SFD-060 Tianna Crownguard` (Calm, E7 P2):** *"[Deflect] (Opponents must pay :rb_rune_rainbow: to
  choose me with a spell or ability.) While I'm at a battlefield, opponents can't gain points."* On
  their T3 they have seven runes and control B. Tianna onto B costs all seven and two recycles, and
  every point the line makes stops while she stands there.
- **The gear itself.** `OGN-224 Salvage` (Order, E2 P1): *"[Action] (Play on your turn or in
  showdowns.) You may kill up to one gear. Draw 1."* `SFD-032 Disarming Rake` (Calm, E3 P1, M2): *"When
  you play me, you may kill a gear. [Tags: Demacia]"* Both are in their identity and both fit their T2's
  five runes. The Trinity Force dies, the carrier is an M1 Sentry with no trigger, and the line is the
  T5 Hold curve again. Outside their identity, `SFD-005 Detonate`, `VEN-003 Brittle Steel` and
  `OGN-022 Thermo Beam` (Fury) and `SFD-077 Rocket Barrage` (Mind) do the same.
- **`OGN-133 Flurry of Blades` (Body, E1), from a Body opponent:** *"[Reaction] (Play any time, even
  before spells and abilities resolve.) Deal 1 to all units at battlefields."* Played on your T2 after
  both Conquers and before the Equip, it kills both M1 Sentries, so neither battlefield is held on T3.
- **Not breaks.** `SFD-162 Blood Money` (*"Kill a unit at a battlefield with 2 :rb_might: or less."*)
  cannot reach the carrier at M3. `OGN-045 Defy` counters a spell, and the line casts none; the Trinity
  Force is a gear played on your own turn. `SFD-045 Not So Fast` counters what chooses its caster's own
  unit or gear. The Helm taxes spells, and the line casts none.
- **The line's own answer.** `UNL-106 Repulse` (Body, E1 P1, in the line's identity): *"[Reaction] (Play
  any time, even before spells and abilities resolve.) Choose a friendly unit at a battlefield. Counter
  an enemy spell or ability that chooses it and no other friendly unit."* It counters Hidden Blade, Soul
  Harvest, Vengeance and Charm on the carrier. **It cannot be held on their T2**, the turn they matter
  most: T2's four runes are all in the Trinity Force. On their T3 the walk's one spare Energy (Sentry 3's)
  could hold it instead, at the price of the T4 Conquer of B.

## 6. Against the free Hold curve, and the BURST and CHAIN shapes searched

**The same deal without the line.** Play the free Hold curve with the same cards and the same
opponent: no Trinity Force at all. T2's four Energy buy the Blue Sentinel, the best defender in hand,
but it can stand at only one battlefield, so the Poro takes the other's lone Sentry on their T2 as in
the walk. Onto A, it meets their T3 six at A beside Sentry 1: they kill the Sentinel (6) and lose
both attackers, A stays yours with Sentry 1, and nothing in hand beats the Poro at B (Sentry 3 is M1).
Their T4 six from base then take A's lone Sentry. To base, it walks into B on T3 and takes it back, and
their T3 six take A's lone Sentry instead. **On this board the free curve is at 3 or 4 after T4 and
does not reach 8 inside the walk; the line wins it on T5. Unopposed it is T4 against T5, one turn
sooner.** On the branch where they do not attack on T3, the line wins on T4.

**BURST.** Body/Mind has two catalogued BURSTs, `blue-sentinel-trinity-force-hold` and
`veteran-poro-weaponmaster-trinity-sentinel-hold`, both verified, both on Blue Sentinel and three
Trinity Force, and the clock prices both at **T6** against the T5 baseline. A BURST reaches 8 in one
scoring event. The cheapest in the pair is one Hold with the Sentinel and Trinity Forces at one
battlefield; on a T4 Beginning Phase that must be 8 by itself or on top of the Hold curve's 6, which
needs two Trinity Force points doubled into four, and four Trinity Forces' worth of Energy (E16 + 4
Power for the gear alone) is not on the board by T3. **No BURST in the pair pays by T4.**

**CHAIN.** The pair's catalogued CHAINs clock T6 (`power-nexus-atlas-sentinel-time-warp`,
`power-nexus-sentinel-renata-time-warp-chain`, `power-nexus-sentinel-three-time-warps`,
`sentinel-trinity-time-warp-chain`) or print a turn for their own cards only, because the fuel they
were priced with is now banned (`bottled-constellation-time-warp` T10 and `swain-double-conquer` T7;
`OGN-110` is banned in Constructed since 2026-11-23, so `lux-infinite-energy` no longer feeds them). This
line is a CHAIN: several scoring events (two Conquers, four Holds, two triggers). The T4 ceiling on the
Body Hold curve is its 6 plus one point per Hold trigger that is at a held battlefield at the T3 and T4
Beginning Phases. Only a gear can be at A on T2, because a unit played on T2 is exhausted (143.4) and
cannot reach a battlefield before T3 except by being played there, and T2's four runes cover the Trinity
Force and nothing else. A Blue Sentinel and a Trinity Force both on the board by T3 (E8 + 2 Power, the
whole of T2 and four of T3's five runes) also reach 8 on T4, by the doubled T4 trigger, but no sooner
and dearer, so the Sentinel is in the walk, not in the entry.

## 7. Verdict

Candidate, promoted because it beats the baseline on the clock: **T3 on the clock and T4 by the hand
count, against T5.** Walked once, going first, against the Radiant Dawn deck, it wins on **T5**: the
T2 gear leaves B to the Daring Poro, and their T3 attack kills the carrier, so T4 is 6. That ties the
baseline turn, as the slice 6 and slice 7 walks did. If they do not make that attack, it wins on T4. On
the board the walk produced, the free Hold curve does not reach 8 inside the walk. The line needs two
Sentries by T1, a Trinity Force by T2 and a Body rune among T2's four, and it loses everything to a
two-Energy kill spell on the carrier on their T2. It is mono-Body, so it is legal in all five Body
legend pairs, each with a T5 baseline; the Blue Sentinel that saves the walk's T5 is the Mind half.

## 8. Not verified

- **The turn clock prints T3, one turn too soon.** `npm run -s adversarial -- --turns` prints
  `T 3 vs T5 baseline          CHAIN    body         two-sentries-trinity-force-turn-two-hold-curve-turn-four`.
  `node scripts/adversarial-check.mjs --price UNL-111:2,SFD-115:1` prints `all T2, last unit T2, unitLast
  false, pays T2, income 0`: it prices when the cards are deployed, not whether the points sum to 8. The
  points reach 8 at the T4 Beginning Phase (§2), which is a hand count. The coverage table counts the
  entry by the clock's T3; both are by T4.
- **None of the open clock gaps touches the entry.** It declares no [Hidden] card (#541), no
  effect-only anchor (#548) and no targeted spell (#552; Equip's choice is a Target, but it is an
  ability, not a spell). No [Repeat] (#187), Quick-Draw (#487) or 709 effect (#539) is in the line. Both
  T2 Conquers are on battlefields not yet scored that turn (#551).
- **How often.** Going first with no mulligan, two Determined Sentry among the first 5 cards and a
  Trinity Force among the first 6, with three of each in a 39-card draw pile: **1.154%** exactly, and
  1.16% of 2,000,000 simulated deals (`/tmp` script, seed 712, a partial Fisher-Yates over the first six
  positions). With a 7 Body / 5 Mind Rune Deck, a Body rune among the first four channelled misses only
  when all four are Mind (5 of 495 four-rune sets): **1.142%**. The walk's other cards (a third Sentry by
  T3, the Sentinel and a Mind rune by T3, a second Trinity Force and two Body runes by T4) are not in it.
- **One opponent, one deal.** The walk plays the deck and draws of slices 6 and 7. A deck holding Hidden Blade,
  Soul Harvest or Vengeance on its T2 breaks the line every time (§5). Their T2 Poro attack and their T3
  choice to kill the carrier are the walk's judgement of a sensible player, not a rule.
- **The B Conquer as the eighth point** rests on the 2026-09-12 finding that holding one battlefield and
  conquering the other is scoring every battlefield for 473.1.b.1. The walk's win on T5 does not use it:
  T5 is a Hold and two trigger points. Only the no-attack branch's T4 does.

## Leads

- **`scripts/check-walk-quotes.mjs` reads only the 2026-07-16 Core Rules**, so a verbatim quote of a
  rule reworded on 2026-10-09 is flagged. This doc first quoted seven 2026-10-09 passages verbatim and
  the checker flagged all seven (81 against master's 74); the same script with
  `data/Riftbound-Core-Rules-2026-10-09.txt` added to its sources printed 74. The three whose only
  change is a "See rule" pointer are quoted without it; the four reworded ones (190.3.a.1, 164.2.b, 474,
  149.3) are cited by number, not quoted. The fix is the checker's source list, out of this slice's
  scope.

- **The clock does not sum points**, and here it errs early: T3 for a line whose eighth point comes at
  the T4 Beginning Phase. Slice 7 staged the same lead from the other side (T4 printed with the Power
  Nexus removed). A check that sums a CHAIN's point events by turn against 8 would catch both. Staged
  here rather than filed, since the clock is out of this slice's scope.
- **The same T2 Equip in every Body pair.** The entry is mono-Body, so it now counts as paying by T4 in
  Body/Calm, Body/Chaos, Body/Fury and Body/Order too, each walked by an earlier slice on a Grand Plaza
  line. A walk of this line in one of those pairs, with that pair's own T3 defender in place of the Blue
  Sentinel, would say whether the T5 of this walk is the Sentinel's or the line's.
- **Repulse on their T2.** Going second, T2 has five runes, and the Trinity Force plus a held Repulse
  (E1 P1) fits in them. Going second the line's T4 is a later turn number, so the clock comparison is a
  different one; worth a walk.
