# Play — Chem-Baroness banks a Gold for the fourth Power Nexus rainbow, so Renata Glasc scores the eighth point on turn four and Mind/Order beats the free curve by a turn unopposed

Issue #889 (a slice of #200), 2026-12-10. Constructed, Duel (487). Rules version 2026-10-09.
Card text verbatim from `data/corpus_flat.txt`; rules pasted from
`data/Riftbound-Core-Rules-2026-10-09.txt`. Read
[the unopposed clock](2026-09-12-the-unopposed-clock.md) for the baseline this is measured against,
[the coverage table](2026-10-27-identity-coverage-by-legend-pair.md) for why this pair,
[Mister Root Accelerated and a Power Nexus](2026-12-09-mister-root-accelerated-and-a-power-nexus-let-yasuo-score-the-eighth-point-on-turn-four-so-chaos-mind-beats-the-free-curve-by-a-turn-unopposed-and-radiant-dawn-breaks-it-on-their-turn-two.md)
for the slice before, whose opponent this play reuses and whose §6 put Renata Glasc at 7 on T4, and
[one Accelerated Legion Rearguard](2026-12-03-one-accelerated-legion-rearguard-puts-the-fury-mind-hold-curve-at-turn-five-so-renata-glasc-only-ties-it-and-radiant-dawn-trades-her-away-on-turn-three.md)
for the accelerated free curve and the first Renata walk.

**Subject: the strongest Mind/Order line by turn four.** Mind/Order is the eleventh legend pair of
the identity-first pass. The clock gives it a **T6** Hold baseline. Slice 9 found that it is **T5 by
hand**: `UNL-082 Lillia, Fae Fawn` paid with its [Accelerate] on T2 enters ready and takes the second
battlefield that turn, so the free curve is 2, 4, 6, 8. A Mind/Order line therefore counts only if it
pays by T4. None of the pair's legal, priced INFINITEs, BURSTs or CHAINs does (§6). The synthesized
line is a CHAIN: **on the accelerated curve, `SFD-201 Chem-Baroness` turns the T3 Hold into a Gold,
Renata Glasc, Mastermind lands from the Champion Zone on T3, the Gold and three runes pay a Power
Nexus at the T4 Hold for a seventh point, and Renata's ability the eighth.** Slice 10 put Renata at 7
on T4 on this curve because the runes alone cannot pay both the Nexus and her; the Gold is the
missing rainbow. That is **8 inside T4, a turn before the free curve**, and the clock prints it at T4,
two turns before its own T6. It enters as a candidate. Walked as a game against the Calm/Order
Radiant Dawn deck of slices 7 to 10, their Daring Poro kills the T1 body on their T2 and they keep
that battlefield, and the line stands at **6 after T4**.

---

## 1. Needs

| | |
|---|---|
| **Legend** | `SFD-201 Chem-Baroness` (Mind/Order, tag Renata Glasc) |
| **Chosen Champion** | `SFD-088 Renata Glasc, Mastermind` (Mind, E5, M4), played from the Champion Zone on T3 |
| **The body** | one `OGN-096 Watchful Sentry` (Mind, E2, M1) on T1; any Energy-2 unit does |
| **The accelerator** | `UNL-082 Lillia, Fae Fawn` (Mind, E3, M3), paid with [Accelerate] on T2 |
| **The payoff** | Renata's second ability on T4, and the Power Nexus Hold point at the T4 Hold |
| **The battlefield** | `SFD-214 Power Nexus` (colourless) as your battlefield A |

The cards' text, pasted. Chem-Baroness: *"When you or an ally hold, you may exhaust me to play a Gold
gear token exhausted. While your score is within 3 points of the Victory Score, your Gold [Add] an
additional :rb_energy_1:."* Renata Glasc, Mastermind: *":rb_energy_1::rb_rune_mind:: Draw 1.
:rb_energy_4::rb_rune_mind::rb_rune_mind::rb_rune_mind::rb_rune_mind:, :rb_exhaust:: Score 1 point. Use
my abilities only while I'm at a battlefield."* Lillia, Fae Fawn: *"[Accelerate] (You may pay
:rb_energy_1::rb_rune_mind: as an additional cost to have me enter ready.) When I move from a location,
play a 3 :rb_might: Sprite unit token with [Temporary] there. (Kill it at the start of its controller's
Beginning Phase, before scoring.)"* Power Nexus: *"When you hold here, you may pay
:rb_rune_rainbow::rb_rune_rainbow::rb_rune_rainbow::rb_rune_rainbow: to score 1 point."* Watchful
Sentry: *"[Deathknell] — Draw 1. (When I die, get the effect.)"*

Renata is the Chosen Champion because Chem-Baroness carries her tag, 103.3.a.2: *"Must be a champion
unit with a champion tag that matches the tag on your Champion Legend."* She starts in the Champion
Zone, 103.3.a.1: *"This will be placed in the Champion Zone at the start of the game."*, and is played
from there, 108.3.d: *"The Chosen Champion can be played from here as normal, following the rules of
Playing a Card."* So she is never drawn.

The line needs a Mind rune on the board to recycle on T2, and four Mind runes on the board for Renata
on T4. A Rune Deck of twelve Mind runes makes both certain, 103.4.a.1: *"Cards in the Rune Deck must be
of the Domain Identity of your Champion Legend."* It needs Power Nexus to be the battlefield the game
uses, 487.5: *"Setup: Each player randomly selects one (1) of their three (3) Battlefields. The other
two are removed and will not be used for this game. The selected Battlefields are placed
simultaneously in the Battlefield Zone."* That is one game in three. From the opponent it needs both
battlefields to be yours at the T3 and T4 Beginning Phases, and Renata alive at a battlefield on T4.

Chem-Baroness is Mind/Order, so every card here, each mono-Mind, is in the identity, 103.2.b.3: *"If a
card has a single Domain, then that card is permitted in the Domain Identity that corresponds to the
same Domain."* Power Nexus is colourless. Three copies is the cap, 103.3.b: *"Your Main Deck can
include up to 3 copies of the same named card."* None of the base codes (`SFD-201`, `SFD-088`,
`UNL-082`, `OGN-096`, `SFD-214`) is a Signature card (`signature` is false for every printing in
`data/cards.json`), and none is in `data/legality.json`.

**How often the cards come.** Going first with no mulligan, the line needs an Energy-2 body among the
first 5 cards and Lillia among the first 6. Renata comes from the Champion Zone and Chem-Baroness is
the legend. A simulation of 1,000,000 deals from a 39-card draw pile holding 3 Lillia and 6 Energy-2
bodies finds both in **23.56%**; with Power Nexus as the battlefield 487.5 picks, **7.85%**.

## 2. What the line does, and why each step is legal

**An Accelerated unit enters ready.** 805.1.b, pasted: *"Accelerate is functionally short for "As you
play me, you may pay [1][C] as an additional cost. If you do, I enter ready.""* Its Power is the
unit's own domain, 805.1.b.1: *"If the unit has one or more domains, the Power portion of the
Accelerate cost can be paid only with a Power that matches one of the domains of the unit."* Units
otherwise enter exhausted, 143.4: *"Units enter the Board exhausted."*

**A ready unit in base walks to a battlefield the turn it lands.** A Standard Move costs only the
exhaust, 144.2: *"Exhausting the Unit is the Cost for this action."* Its destinations, 144.4.a: *"Units
may move from their Base to a Battlefield."* and 144.4.b: *"Units may move from a Battlefield to their
Base."* Lillia is played to base, 355.2.a: *"By default, Valid locations include the controller’s
Base or a Battlefield the controller controls."* Her move from base leaves a Sprite there, which dies
at the start of your T3 Beginning Phase, 816.1.b: *"It is functionally short for "At the start of this
permanent's controller's Beginning Phase, before scoring, kill this.""* The line never uses it.

**The Power comes from a rune already spent on Energy.** 164.2.a: *"[Reaction][>] [E]: Add [1]."*
164.2.b: *"[Reaction][>] Recycle this: Add [C]."* 164.2.b.1: *"The Power added this way corresponds to
the Domain of the Rune that is being Recycled."* On T2 all four runes are exhausted for Lillia's
`:rb_energy_3:` plus the [Accelerate]'s `:rb_energy_1:`, and one of the four, a Mind rune, is recycled
for the `:rb_rune_mind:`. Recycled runes leave the board, 417.1.b: *"Runes are Recycled to the Rune
Deck."* Three stay.

**The Gold is banked across a turn.** 187.5: *"A Gold gear token is a domainless gear token with
“[Reaction][>] Kill this, [E]: [Add] [A].”"* Chem-Baroness plays it exhausted at the T3 Hold, so it is
no mana on T3; the T4 Awaken readies it with everything else, 315.1.b: *"1. The Turn Player readies
all Game Objects they control that are able to be readied."* Her second sentence is read when the Gold
is used, not when it is made (`docs/rules-notes/rules-findings.md`, #170 batch 3). Unopposed, the
score is 6 when the Nexus is paid, so the Gold also adds the additional `:rb_energy_1:`; the Nexus
asks no Energy, so it is lost when the Rune Pool empties (316.3), and the line does not count on it.

**The Nexus is paid at the Hold, before the Channel Phase.** The Beginning Phase scores first,
315.2.b.2: *"1. The Turn Player Holds all Battlefields they Control."* The Channel Phase comes after,
315.3.b: *"1. The Turn Player channels 2 runes from their Rune Deck."* The Nexus's *"you may pay"* is
the trigger's cost, 383.3.b.1: *"The cost must be paid in order to finalize the Triggered Ability to
the Chain."* The Gold's ability and a rune's recycle are Reactions that add resources, 445.2.c:
*"Players may activate abilities that Add resources with the Reaction keyword at any time that they
are instructed to Pay resources. Those abilities finalize and resolve immediately, ignoring normal
restrictions."* So on T4 the Gold and three of the five runes on the board pay the four rainbow, and
two runes stay.

**Renata's point.** She is at A from T3 and ready on T4 (315.1.b). The two runes left after the
Nexus and the two the Channel Phase brings are exhausted for `:rb_energy_4:` and recycled for the four
`:rb_rune_mind:`; her own `:rb_exhaust:` is the rest of the cost. Nothing is left in the Rune Pool,
which empties at the start of the Main Phase anyway, 316.3: *"1. Each player's Rune Pool empties. Any
unspent Energy and Power are lost."*

**The three kinds of point.** 471.1: *"Conquer: A player gains Control of a Battlefield they did not
yet Score this turn."* 471.2: *"Hold: A player maintains Control of a Battlefield they did not yet
Score this turn during their Beginning Phase."* Renata's and the Nexus's points are neither: they are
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
T2    4->3  Sentry to B: Conquer.           2     same                                 2
            Lillia (E3 + E1, a Mind
            rune recycled) to A:
            Conquer.
T3    5     Hold A, Hold B.                 4     Hold both. Chem-Baroness: a Gold,    4
                                                  exhausted. Renata (E5) from the
                                                  Champion Zone to A: 5 stay.
T4    7/4   Hold A, Hold B.                 6     Hold both: 6. Nexus: the Gold and    8 win
                                                  three runes recycled, +1: 7.
                                                  Channel 2. Renata: E4 and four
                                                  Mind from the four runes, her
                                                  exhaust: +1.
T5    9     Hold A, Hold B.                 8 win
```

`R` is the runes on the board after the Channel Phase; on T4 the two columns differ, because the
Nexus recycles three runes at the Hold. **Nothing is left over and nothing is short**: the Nexus takes
the Gold and three of five, Renata the other two and the two channelled.

## 3. Their deck: Calm/Order Radiant Dawn

The same deck, in the same seat, with the same draws as in the walks of slices 7 to 10.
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

Mind/Order against Calm/Order. Your battlefield is A, Power Nexus; theirs is B, `OGN-282 Monastery of
Hirana`, whose conquer trigger nobody uses. Your opening four are Watchful Sentry, Lillia and two cards
the walk does not play; your draws are cards the walk does not play, and Renata waits in the Champion
Zone. `R` is the runes on your board after the Channel Phase.

**Where the two bodies go.** The T2 Conquers put one body on each battlefield, and the one on A is the
Nexus's garrison for both Holds. Lillia (M3) goes to A and the Sentry (M1) to B: any unit they have
on their T2 kills an M1 garrison, so the weaker body stands on the battlefield the line can lose more
cheaply. With the bodies the other way round their Daring Poro takes A and the Nexus with it.

```
turn      R   play                                                         points
T1        2   Sentry (E2) to base. None left.                              0
their T1  3   Daring Poro (E2) to base. One left.                          0
T2        4   Sentry walks to B, empty: Conquer, +1. Lillia (E3 + E1, a    2
              Mind rune recycled) enters ready and walks to A, empty:
              Conquer, +1; her Sprite stays in base. None left; three
              runes stay.
their T2  5   Trusty Ramhound (E2) and Sunlit Guardian (E3) to base.       1
              Daring Poro (3) attacks B: the Sentry dies, you draw 1;
              the Poro lives with 1 damage. Conquer B.
T3        5   The Sprite dies. Hold A: +1. Chem-Baroness: a Gold,          3
              exhausted. The Nexus asks four and three runes are on the
              board: no payment. Renata (E5) from the Champion Zone to
              A. None left; five runes stay.
their T3  7   Hold B. Royal Guard (E4, Sand Soldier in base) and           2
              Stalwart Poro (E2) to base. One left. No attack: Ramhound
              and Guardian (3 + 3) into Lillia and Renata (3 + 4) lose
              both.
T4        4   Hold A: +1. Chem-Baroness: a second Gold, exhausted.         6
              Nexus: the first Gold and three runes, +1. Channel 2.
              Renata: E4, four Mind, her exhaust, +1. None left; no
              runes stay.
their T4  9   Hold B. Soaring Scout, Vanguard Captain (two Recruits),      4
              Helm. Royal Guard, Sand Soldier, Stalwart Poro, Ramhound
              and Guardian (2 + 2 + 2 + 3 + 3) attack A: Lillia and
              Renata die, with the Guardian and the Ramhound. Conquer A.
```

**T1, 0 points.** Two runes, Watchful Sentry to base. Hand: Lillia and three cards the walk does not
play.

**Their T1, 0.** Three runes. Daring Poro to base. Going second, it entered exhausted and cannot walk
onto B before your T2.

**T2, 2.** Four runes. The Sentry is ready (315.1.b) and walks to B, which is empty; nobody contests,
and you conquer B. Lillia for her `:rb_energy_3:` plus the [Accelerate]'s `:rb_energy_1:`, all four
runes exhausted, and one of them, a Mind rune, recycled for the `:rb_rune_mind:` (164.2.b). She enters
ready (805.1.b) in base, leaves a Sprite there as she walks to A (144.2, 144.4.a), and conquers A.
Three runes stay on the board.

**Their T2, 1.** Five runes. Ramhound and Sunlit Guardian to base, exhausted. Daring Poro, an attacker
at 3, walks to B: the Sentry's 1 does not kill it, its 3 kills the Sentry, whose Deathknell draws you a
card, and they conquer B. **This is the break**: the line needs B at the T3 and T4 Holds, and an M1
unit on B on T2 meets any attacker they can walk in on their T2. The Poro on A instead would meet
Lillia's 3 and die with her, which takes A from both players and gives them nothing.

**T3, 3.** At the start of the Beginning Phase the Sprite dies (816.1.b). Hold A, +1. Chem-Baroness
is exhausted for a Gold, which enters exhausted. The Nexus triggers, and the three runes on the board
cannot pay four (the Channel Phase comes after, 315.3.b; the Gold is exhausted). Five runes after the
Channel. Renata for all five from the Champion Zone (108.3.d) to A, which you control (355.2.a). All
five runes stay on the board.

**Their T3, 2.** Seven runes. Hold B, +1. Royal Guard and its Sand Soldier to base, Stalwart Poro to
base. A holds Lillia and Renata, 7 Might; their ready units are Ramhound (3 beside the Guardian) and
Sunlit Guardian (3), 6, and the Daring Poro at B cannot reach A without [Ganking] (144.4.a and 144.4.b
are its only moves). Into A they would lose both units for one of yours, so the walk keeps them home,
as the attacks of slices 7 to 10 were chosen: an attack that wins its combat. The trade is in §5.

**T4, 6.** Hold A, +1: 4. B is theirs, so one Hold. Chem-Baroness makes a second Gold, exhausted. The
Nexus at A: the first Gold's rainbow (it is ready since the Awaken) and three of the five runes,
recycled, +1: 5. Two runes stay; the Channel brings two. Renata is at A and ready: the four runes
exhausted for `:rb_energy_4:` and recycled for four `:rb_rune_mind:`, and her exhaust, +1: **6 after
T4, two short of the line's eight**: the T3 and T4 Holds of B are the two points the Poro took.

**Their T4, 4.** Nine runes. Hold B, +1. Soaring Scout, then Vanguard Captain, whose [Legion] sees the
Scout and plays two Recruits, and Helm of Suppression. Royal Guard, Sand Soldier, Stalwart Poro,
Ramhound (3 beside the others) and Sunlit Guardian walk to A: 12 Might against Lillia and Renata's 7.
Every unit of yours at A is a defender, exhausted or not, 466.2.c.3: *"The attacker and defender gain
the Attacker or Defender designation now, as appropriate. Units at the Contested Battlefield controlled
by the Attacker or Defender gain the Attacker or Defender designation now, as appropriate."* Your 7
must be assigned to the Guardian first, 815.1.b: *"I must be assigned lethal damage before any other
unit with the same controller as me that does not have [Tank] during the Combat Damage step."*, so it
kills the Guardian (3) and the Ramhound (3) and puts 1 on a third body; their 12 kills Lillia and
Renata. They conquer A, +1.

The walk stops here: the line claims T4, and after T4 it stands at 6 to their 2, and at 6 to 4 after
their T4, with no unit of yours on the board.

## 5. Breaks to

Priced against the target, as #491 asks. Neither Lillia nor Renata has [Deflect], so no spell aimed at
them carries a surcharge, 809.1.c: *"It is functionally short for "Spells and abilities an opponent
controls that target [me/this] cost an amount of Power equal to [Deflect Value] more to play as an
additional cost for each time they choose [me/this].""*

- **A unit of theirs that attacks B on their T2**, the break the walk shows. It needs no card: going
  second, their T1 unit is ready on their T2, and the T1 body holds B at 1 Might. It costs the T3 and
  T4 Holds of B: 6 after T4. An E2 body with 3 Might in the T1 slot would trade with the Poro rather
  than die alone, which still leaves B empty and lost in the cleanup, 190.4.c: *"If a player has no
  Units at a Battlefield and the turn is in an Open state, they lose Control of that Battlefield in the
  following cleanup unless there is a Combat or Showdown ongoing there."*
- **An attack on Lillia at A on their T2** that trades with her (the Poro's 3 against her 3): A is
  lost in the same cleanup, which costs both Holds of A and the Nexus. The Gold then comes from the
  Hold of B and has nothing to pay: Hold B twice and Renata at B is 5 after T4.
- **Removal on Renata before her T4 activation.** `OGN-213 Hidden Blade` (Order, E2 P1: *"Kill a unit
  at a battlefield. Its controller draws 2."*) reaches her wherever the ability can be used, since
  *"Use my abilities only while I'm at a battlefield"*; `OGN-229 Vengeance` (Order, E4 P2, *"Kill a
  unit."*) reaches her anywhere. Either costs the eighth point: 7 after T4, and the T5 Hold wins, the
  same turn as the free curve.
- **A trade into A on their T3 that kills Renata**, the attack §4 keeps home: Ramhound and Guardian
  assign 4 to Renata and 2 to Lillia (467.2.c.3: *"Units must have lethal damage assigned to them in
  full before damage is assigned to a different Unit."*) and lose both to your 7. It costs the same
  eighth point.
- **Removal on a garrison before the T4 Hold**: `UNL-159 Soul Harvest` (Order, E2 P1, 3 Might or less)
  takes Lillia or the T1 body, `SFD-162 Blood Money` (Order, E2, 2 Might or less) the T1 body. Each
  takes a Hold; on A, while Renata is not yet there, the Nexus too.
- **Not `OGN-045 Defy` and not `VEN-045 Helm of Suppression`.** Defy counters *"a spell that costs no
  more than :rb_energy_4: and no more than :rb_rune_rainbow:"*, and the Helm makes *"Opponents' spells
  cost :rb_energy_1: more."*; the line plays no spell. Slice 10's Ride the Wind was the target of both.
- **Not the Nexus.** Two games in three, 487.5 removes it. The line is then the Hold curve plus one
  Renata point, 7 after T4, and wins at the T5 Hold with the free curve.

## 6. Against the free Hold curve, and the BURST and CHAIN shapes searched

**The baseline.** `npm run -s adversarial -- --turns` on `476439a` prints the Mind/Order rows against
**T6**. Slice 9 found the free curve is **T5 by hand** for every pair holding Fury, Chaos or Mind,
because an [Accelerate] body at Energy 3 or less paid on T2 takes the second battlefield that turn
(its §2 and §6); in Mind/Order that body is Mind's only one, `UNL-082 Lillia, Fae Fawn` (E3). So the
line has to pay by T4.

**The line on the clock.** `node scripts/adversarial-check.mjs --price
SFD-088:1,UNL-082:1,SFD-214:1,SFD-201:1 --bodies 1` prints `price SFD-088x1 UNL-082x1 SFD-214x1
SFD-201x1: all T3, last unit T3, unitLast true, pays T4, income 0, bodies OGN-096 of [OGN-096 Watchful
Sentry E2, UNL-082 Lillia, Fae Fawn E3 [Accelerate]]`. The full run, `npm run -s adversarial --
--turns`, prints the entry as
`T 4 vs T6 baseline          CHAIN    mind/order   lillia-accelerated-chem-baroness-gold-power-nexus-renata-turn-four`:
it pays every card by T3 and charges the Hold payoff one more Beginning Phase, which lands on T4. It
does not price Renata's activation or the Gold, so its T4 is a lower bound, and the hand count
matches it. **The clock's T4 beats its own T6, and the hand count's T4 beats the free curve's T5.**

**The pair's catalogued INFINITEs, BURSTs and CHAINs**, read off `npm run -s adversarial -- --turns` at
`476439a`, before this slice's entry:

| entry | class | clock | why it does not pay by T4 |
|---|---|---|---|
| lux-infinite-power | INFINITE | T3, unpriced | its fuel is missing in two domains (`NEEDS UNSATISFIABLE`) and it has no legal consumer, so the clock never counts it |
| renata-mastermind-points | INFINITE | T4, unpriced | its fuel is missing in two domains, so the clock never counts it |
| renata-bubble-bot-ready | INFINITE | T4, unpriced | the same; its Mind/Order fuel was lux-infinite-energy, banned |
| jayce-mesmerize-renata | INFINITE | T5, unpriced | the same, and T5 |
| lux-infinite-energy | INFINITE | T5 | banned in Constructed since 2026-11-23 (#669) |
| empyrean-retreat-infinite-power | INFINITE | T6, unpriced | its fuel and its consumer are missing in two domains |
| garen-fiora-malzahar-facebreaker-recruits | INFINITE | T6 | six cards, with ready-recruits-grand-plaza as its payoff |
| lady-luminosity-loop-comet | INFINITE | T6 | banned |
| ivern-arena-sentinel-hold | BURST | T6 | Ivern, Friend to All is E6 |
| ivern-sentinel-hold | BURST | T7 | the same |
| power-nexus-atlas-sentinel-time-warp | CHAIN | T6 | Time Warp is E10 P4 |
| power-nexus-benefactor-sentinel-time-warp | CHAIN | T6 | the same Time Warp |
| power-nexus-sentinel-renata-time-warp-chain | CHAIN | T6 | the same Time Warp |
| power-nexus-sentinel-three-time-warps | CHAIN | T6 | three Time Warps |
| shen-sentinel-time-warp-chain | CHAIN | T6 | Shen, Leader of the Kinkou Order (E6 P2) and Time Warp |
| ivern-bard-four-tag-double-conquer | CHAIN | T6 | Ivern is E6 |
| renata-time-warp-ekko-refresh | CHAIN | T7 | banned |
| swain-double-conquer | CHAIN | T7, unpriced | Swain, Visionary is E6 P1, and its condition asks a unit, a gear and a spell in one turn |
| time-warp-hold-burst | CHAIN | T9, unpriced | Time Warp, and its fuel is missing in two domains |
| bottled-constellation-time-warp | CHAIN | T10, unpriced | Bottled Constellation alone is E10 P2 |

**No BURST reaches 8 by T4.** A BURST needs one scoring event worth eight from at most the 2 on the
board after T2. The pair's only multiplier of a Hold is `UNL-087 Blue Sentinel` (Mind, E4 P1), and its
two BURSTs pair it with `UNL-177 Ivern, Friend to All` (Order, E6): *"When I conquer or hold, score 1
point if your units have all of the following tags among them — Bird, Cat, Dog, and Poro."* On the
accelerated curve Ivern lands on T4 at the earliest (six runes), so his first Hold is T5. A Blue
Sentinel on the Nexus doubles a four-rainbow payment that T4 cannot make twice, and it adds nothing on
Chem-Baroness's trigger, which exhausts her the first time (rules-findings, #160 walk).

**The other point cards checked**, and why none adds the eighth point by T4:

- `SFD-088 Renata Glasc, Mastermind` (Mind, E5) is this line. Without the Gold the accelerated curve
  tops out at 7 on T4 with her, as slice 10's §6 found.
- `SFD-214 Power Nexus` without Renata: the Hold curve plus the Nexus is 7 on T4.
- `VEN-138 Shen, Leader of the Kinkou Order` (Order, E6 P2: *"When I hold, if there is exactly one other
  unit you control here, you score 1 point."*): six runes and two Power on T3 are out of reach, so his
  first Hold is T5.
- `VEN-065 Swain, Visionary` (E6 P1), `OGN-112 Kai'Sa, Evolutionary` (E6 P1), `VEN-067 Bottled
  Constellation` (E10 P2) and `RAD-069 Zero Point Inflection` (E9 P2, its point goes to an opponent)
  cost more than T4's runes after a curve. `RAD-160 Cosmic Vista` needs an empty Rune Deck.
  `VEN-053 Otterpus` turns a first- or second-turn score into a draw, which slows the curve.
- The other four Mind/Order legends (`OGN-265 Herald of the Arcane`, `OGS-021 Lady of Luminosity`,
  `RAD-151 Starry-Eyed Songstress`, `UNL-199 Deceiver`) give neither a Gold nor a point; with any of
  them Renata is back at 7 on T4.

**The five ALT_WINs that pay by T4** are gutter-palace (T3), heimerdinger-ultrasoft-poro-plaza (T4),
leblanc-temporary-plaza (T4), ready-recruits-grand-plaza (T4) and vanguard-captain-manufactor-plaza
(T4), all in the table's ALT_WIN column. Each is legal in this pair: gutter-palace and
leblanc-temporary-plaza are mono-Mind (plus The Grand Plaza), ready-recruits-grand-plaza and
vanguard-captain-manufactor-plaza are mono-Order (plus the Plaza), and heimerdinger-ultrasoft-poro-plaza
is the one that needs both of the pair's domains. On the clock each one beats the T6 baseline and the
T5 free curve. They do not count here because they end the game without points: the coverage table
counts ALT_WINs apart from the "clocked by T4" column, which reads INFINITE, BURST and CHAIN only, and
the slice-6 rule asks this slice for a BURST or CHAIN shape. This slice re-walks none of them, so it
says nothing new about them. leblanc-temporary-plaza plays `UNL-081 Keeper of Masks`, a [Hidden] card;
R39 = A′ and R40 (#868) bear on facedown cards, and the line here hides nothing, so neither is applied.
R36 = B is about Svellsongur, which the line does not use.

**So T4 tops out at 8 for Mind/Order, with this line only**: 6 from the accelerated curve, one Nexus
point at the Hold and one Renata point in the Main Phase. That needs Chem-Baroness as the legend, a
Mind rune deck and Power Nexus.

## 7. Verdict

Unopposed, Mind/Order wins inside T4 with the accelerated Hold curve, a Power Nexus Hold point paid
partly with a Chem-Baroness Gold, and Renata Glasc, Mastermind's point. That is a turn before the free
curve's T5 by hand, and T4 against T6 on the clock. **It enters as
`lillia-accelerated-chem-baroness-gold-power-nexus-renata-turn-four`, `status: candidate`.** Against
Radiant Dawn it does not win: Daring Poro kills the T1 body on B on their T2, which costs the line
both Holds of B, and it stands at 6 after T4. The count of pairs without a line that beats its
baseline stays at 0. The line needs Chem-Baroness, so the entry counts in Mind/Order only.

## 8. Not verified

- **The free curve against the same deck.** Only the line is walked against Radiant Dawn. The free
  curve with the Accelerated Lillia has the same T2 and loses B on their T2 in the same way; past that
  it is not walked.
- **Their T3 trade.** §4 keeps Ramhound and Guardian home because their attack on A loses its combat;
  a player who reads Renata's ability may trade them for her (§5). Not walked past T4 either way.
- **One opponent.** The walk is against Radiant Dawn only, as in slices 6 to 10. No player who holds
  Hidden Blade, Vengeance or Soul Harvest is walked.
- **The clock's open gaps** (#541, #548, #552, #187, #487, #539, #551) are not re-checked for this line.
  The clock does not price Renata's activation or the Gold; its T4 agrees with the hand count, which is
  the count this play rests on.
- **The simulation** draws with no mulligan, going first, from a deck with exactly the counts named
  in §1; it is not a deck list.

## Leads

- **For `docs/rules-notes/combos.md`, staged here:** slice 10's ceiling of 7 on T4 for Renata Glasc,
  Mastermind on the accelerated curve with a Power Nexus is 8 when the legend is `SFD-201
  Chem-Baroness`: her T3 Hold Gold is the one rainbow the T4 runes are short, and her tag makes Renata
  the Chosen Champion, so neither card is drawn. This play's §2 is the reference walk.
- **The T1 body is the weak point of every accelerated-curve line walked so far** (slices 9 to 11):
  an M1 garrison on the second battlefield meets the opponent's T1 unit on their T2. An E2 body with
  3 Might would trade instead, which still loses the battlefield in the cleanup (190.4.c). Not filed.
