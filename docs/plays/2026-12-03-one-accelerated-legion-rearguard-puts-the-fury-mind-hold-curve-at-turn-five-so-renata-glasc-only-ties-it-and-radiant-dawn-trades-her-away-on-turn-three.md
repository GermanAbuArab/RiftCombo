# Play — One Accelerated Legion Rearguard puts the Fury/Mind Hold curve at turn five, so Renata Glasc only ties it, and Radiant Dawn trades her away on turn three

Issue #879 (a slice of #200), 2026-12-03. Constructed, Duel (487). Rules version 2026-10-09.
Card text verbatim from `data/corpus_flat.txt`; rules pasted from
`data/Riftbound-Core-Rules-2026-10-09.txt`. Read
[the unopposed clock](2026-09-12-the-unopposed-clock.md) for the baseline this is measured against,
[the coverage table](2026-10-27-identity-coverage-by-legend-pair.md) for why this pair, and
[one Trinity Force on turn two](2026-12-02-one-trinity-force-on-turn-two-puts-the-body-hold-curve-at-eight-on-turn-four-and-body-mind-wins-turn-five-when-they-kill-the-carrier.md)
for the slice before, whose opponent's deck and draws this walk reuses.

**Subject: the strongest Fury/Mind line by turn five, and a negative result.** Fury/Mind is the next
legend pair of the identity-first pass. The turn clock gives it a **T6** Hold baseline, because neither
Fury nor Mind prints a unit at Energy 1. Its catalogue holds fifteen finishers. Its two BURSTs and its
three Swain or Bottled Constellation CHAINs clock T7 to T10, and its three Power Nexus CHAINs clock T6
(§6). The INFINITE lines that read T5 or sooner are banned or carry fuel the clock cannot pay, and its
two ALT_WINs that pay by T4 end the game without points, so the coverage table counts them apart. The synthesized line is **Renata
Glasc, Mastermind on the Hold curve**: two Energy-2 bodies take both battlefields, Renata lands on T3,
her *"Score 1 point"* ability adds one point on T4, and the Hold at the start of T5 is the eighth and
ninth. The clock prices Renata as paid on **T4**. But the walk turns up what makes it a tie and not a
win: **`OGN-010 Legion Rearguard` paid with its [Accelerate] on T2 enters ready and takes the second
battlefield the same turn, so the free Fury Hold curve is already 2, 4, 6, 8 and wins at the start of
T5.** Renata's line wins at the start of T5 too, one point over. So it beats the clock's T6 baseline
and only ties the curve a player gets for nothing. Walked as a game, going first, against the Calm/Order
Radiant Dawn deck of the slices before, their T3 attack trades two units for Renata and the Rearguard
beside her, and the line stands at **6 after T5**. **No entry is promoted.** The T6 baseline is a turn
late for every pair that holds Fury, Chaos or Mind (§6).

---

## 1. Needs

| | |
|---|---|
| **Legend** | `OGN-247 Daughter of the Void` (Fury/Mind, tag Kai'Sa); its ability adds Power only for spells, and the line casts none |
| **Chosen Champion** | `OGN-039 Kai'Sa, Survivor` (Fury, E4, M4), never played |
| **The bodies** | two `OGN-010 Legion Rearguard` (Fury, E2, M2), the second paid with [Accelerate] on T2 |
| **The payoff** | `SFD-088 Renata Glasc, Mastermind` (Mind, E5, M4) on T3, its point ability on T4 |
| **The walk adds** | `UNL-082 Lillia, Fae Fawn` (Mind, E3, M3, [Accelerate]) and a third Legion Rearguard on T4, a second Renata on T5 |

Renata's point costs `:rb_energy_4::rb_rune_mind::rb_rune_mind::rb_rune_mind::rb_rune_mind:` and an
exhaust, so the line needs **four Mind runes among the seven on the board on T4**, and one Fury rune
on the board on T2 to recycle for the Rearguard's [Accelerate]. A Rune Deck of six Fury and six Mind
runes holds both. From the opponent it needs both battlefields to be yours at the T4 and T5 Beginning
Phases, with Renata at one of them on T4.

Daughter of the Void is Fury/Mind, so every card in the line and the walk, each mono-Fury or mono-Mind,
is in the identity. Three copies is the cap, 103.3.b: *"Your Main Deck can include up to 3 copies of
the same named card."* None of the base codes (`OGN-010`, `SFD-088`, `UNL-082`, `OGN-247`, `OGN-039`)
is a Signature card (`signature` is false for every printing in `data/cards.json`), and none is in
`data/legality.json`.

**Why these cards.** Renata is the only Fury or Mind permanent that scores a point on its controller's
own turn, with no condition, inside the runes of T4: every other point card the pair prints is checked
and set aside in §6. The Legion Rearguard is the cheapest Fury body that carries [Accelerate], so it is
the body that moves the second battlefield from T3 to T2. Lillia is the Mind body that does the same
for one Energy more.

## 2. What the line does, and why each step is legal

**An Accelerated unit enters ready.** 805.1.b, pasted: *"Accelerate is functionally short for "As you
play me, you may pay [1][C] as an additional cost. If you do, I enter ready.""* The Rearguard's own
reminder text: *"[Accelerate] (You may pay :rb_energy_1::rb_rune_fury: as an additional cost to have me
enter ready.)"* Units otherwise enter exhausted, 143.4: *"Units enter the Board exhausted."*

**A ready unit in base walks to a battlefield the turn it lands.** A Standard Move costs only the
exhaust, 144.2: *"Exhausting the Unit is the Cost for this action."* Its destination, 144.4.a: *"Units
may move from their Base to a Battlefield."*

**The Power comes from a rune already spent on Energy.** A Basic Rune's two abilities are separate,
164.2.a: *"[Reaction][>] [E]: Add [1]."* and 164.2.b: *"[Reaction][>] Recycle this: Add [C]."* The
recycle asks for no exhaust, so on T2 three runes are exhausted for the Rearguard's
`:rb_energy_2:` plus the [Accelerate]'s `:rb_energy_1:`, and one of the three, a Fury rune, is recycled
for the `:rb_rune_fury:`. The fourth rune stays ready and unspent. A recycled rune leaves the board,
so the line plays every later turn one rune short.

**Renata is played straight onto a battlefield you hold.** 355.2.a: *"By default, Valid locations
include the controller’s Base or a Battlefield the controller controls."* Her abilities work only
there: *"Use my abilities only while I'm at a battlefield."* She enters exhausted on T3, is readied at
the T4 Awaken, and her point ability exhausts her, so it fires once a turn from T4.

**The two scores.** 471.1: *"Conquer: A player gains Control of a Battlefield they did not yet Score
this turn."* 471.2: *"Hold: A player maintains Control of a Battlefield they did not yet Score this turn
during their Beginning Phase."* Renata's point is neither, so the Final Point's Conquer restriction does
not touch it, 473.1.a.1: *"Notably, points Gained from sources that are not Conquer are not beholden to
these restrictions."* The eighth point in both curves below is a Hold, which is not a Conquer either.

**Unopposed, going first:**

```
            free Hold curve, Accelerated          Renata on the same curve
turn  R     play                         points   play                              points
T1    2     Rearguard 1 (E2) to base.       0     same                                 0
T2    4->3  Rearguard 1 to A: Conquer.      2     same                                 2
            Rearguard 2 (E3 + Fury rune
            recycled) to B: Conquer.
T3    5     Hold A, Hold B.                 4     Hold both. Renata (E5) onto A.       4
T4    7     Hold A, Hold B.                 6     Hold both. Renata: E4 + 4 Mind       7
                                                  (four Mind runes recycled), +1.
T5    9/5   Hold A, Hold B.                 8 win Hold both.                       9 win
```

`R` is the runes on the board after the Channel Phase; from T5 the two columns differ, because Renata's
point recycles four runes on T4.

Without the [Accelerate], the clock's own curve is 0, 1, 3, 5, 7 and 9 on T1 to T6, and Renata on it
is 0, 1, 3, 6 and 8 on T1 to T5: she wins T5 there as well. **Renata's whole gain over the unpaid curve
is the turn that one Accelerated Rearguard gives for nothing**, and over the Accelerated curve she adds
one point of margin and no turn.

## 3. Their deck: Calm/Order Radiant Dawn

The same deck, in the same seat, with the same draws as in the Trinity Force walk of the slice before.
`OGN-261 Radiant Dawn` (Calm/Order) never triggers, because nothing in the walk stuns. The cards it
plays: `OGN-210 Daring Poro` (Order, E2, M2, [Assault], so 3 as an attacker), `SFD-159 Trusty Ramhound`
(Order, E2, M2: *"While you have another unit here, I have +1 :rb_might:."*), `OGN-054 Sunlit Guardian`
(Calm, E3, M3, [Shield] and [Tank]), `OGN-052 Stalwart Poro` (Calm, E2, M2, [Shield]), `SFD-157 Royal
Guard` (Order, E4, M2, with a 2-Might Sand Soldier token *"here"*), `OGN-216 Soaring Scout` (Order, E2,
M1), `OGN-218 Vanguard Captain` (Order, E3 P1, M3, [Legion] two 1-Might Recruits) and `VEN-045 Helm of
Suppression` (Calm gear, E4 P1), which taxes only spells.

Going second, their runes are 3, 5, 7 and 9 on their T1 to T4. Their opening four are Daring Poro,
Trusty Ramhound, Soaring Scout and Helm of Suppression; their draws are Sunlit Guardian (T1), Stalwart
Poro (T2), Royal Guard (T3) and Vanguard Captain (T4).

## 4. The turns, going first

Fury/Mind against Calm/Order. Your battlefield is A; theirs is B, `OGN-282 Monastery of Hirana`, whose
conquer trigger nobody uses. Your opening four are Legion Rearguard, Legion Rearguard, Renata and
Lillia. Your draws are Legion Rearguard (T1), Renata (T2), and two cards the walk does not play (T3,
T4). `R` is the runes on your board after the Channel Phase.

```
turn      R   play                                                         points
T1        2   Rearguard 1 (E2) to base. None left.                         0
their T1  3   Daring Poro (E2) to base. One left.                          0
T2        4   Rearguard 1 walks to A, empty: Conquer, +1. Rearguard 2      2
              (E2 + E1, a Fury rune recycled) enters ready and walks to
              B, empty: Conquer, +1. One left; three runes stay.
their T2  5   Trusty Ramhound (E2) and Sunlit Guardian (E3) to base.       1
              Daring Poro (3) attacks B: Rearguard 2 dies, the Poro
              lives with 2 damage. Conquer B.
T3        5   Hold A: +1. Renata (E5) onto A. None left. A holds           3
              Renata 4 and Rearguard 1 2.
their T3  7   Hold B. Royal Guard (E4, Sand Soldier in base) and           2
              Stalwart Poro (E2) to base. One left. Ramhound and
              Guardian (3 + 3) attack A: all four units die. A is
              uncontrolled from that cleanup.
T4        7   No Hold. Lillia (E3 + E1, a Mind rune recycled) walks to     5
              B: the Poro dies, Conquer B, +1. Rearguard 3 (E2 + E1, a
              Fury rune recycled) walks to A, open: Conquer A, +1.
              None left; five runes stay.
their T4  9   Soaring Scout, Vanguard Captain (two Recruits), Helm. Royal  3
              Guard, Sand Soldier and Stalwart Poro (2 + 2 + 2) attack
              B: Lillia dies with the Royal Guard. Conquer B.
T5        7   Hold A: +1. Renata 2 (E5) onto A, exhausted. Two left.       6
```

**T1, 0 points.** Two runes, Rearguard 1 to base. Hand: Rearguard 2, Renata, Lillia, Rearguard 3.

**Their T1, 0.** Three runes. Daring Poro to base.

**T2, 2.** Four runes. Rearguard 1 is ready (315.1.b) and walks to A, which is empty; nobody contests,
and you conquer A. Rearguard 2 for its `:rb_energy_2:` plus the [Accelerate]'s `:rb_energy_1:`, three
runes exhausted, and one of them, a Fury rune, recycled for the `:rb_rune_fury:` (164.2.b). It enters
ready (805.1.b), walks to B (144.2, 144.4.a) and conquers it. **2 after T2, the score the unpaid curve
reaches on T3.** Three runes stay on the board.

**Their T2, 1.** Five runes. Ramhound and Sunlit Guardian to base, exhausted. Daring Poro, an attacker
at 3, walks to B: Rearguard 2's 2 Might does not kill it, its 3 kills the Rearguard, and they conquer B.

**T3, 3.** Five runes. Hold A, +1. Renata for all five, onto A (355.2.a). A holds 6 Might in two units.

**Their T3, 2.** Seven runes. Hold B, +1. Royal Guard and its Sand Soldier to base, Stalwart Poro to
base. Ramhound (3 beside the Guardian) and Sunlit Guardian (3) attack A. Your 6 must go to the Tank
first: 3 kills the Guardian and 3 kills the Ramhound. Their 6 kills Renata (4) and Rearguard 1 (2). No
unit of either side is left at A, so you lose control of it in the cleanup, 190.4.c: *"If a player has
no Units at a Battlefield and the turn is in an Open state, they lose Control of that Battlefield in
the following cleanup unless there is a Combat or Showdown ongoing there."* **The trade costs them two
of their seven units and costs you the payoff.**

**T4, 5.** Seven runes. Nothing to Hold. Lillia for four, one of them a Mind rune recycled: she enters
ready, walks to B, and her 3 kills the Daring Poro, a defender at 2; you conquer B. Her own trigger
puts a 3-Might Sprite with [Temporary] in base, which dies at your next Beginning Phase. Rearguard 3
for the last three ready runes, an exhausted Fury rune recycled, walks to the open A and conquers it.
Five runes stay.

**Their T4, 3.** Nine runes. Soaring Scout, Vanguard Captain with its two Recruits, and Helm of
Suppression. Royal Guard, Sand Soldier and Stalwart Poro, 6 in all, attack B: Lillia's 3 kills the
Royal Guard and she dies. They conquer B.

**T5, 6.** Seven runes. The Sprite dies first. Hold A, +1. Renata 2 for five, onto A: she enters
exhausted, so her point waits for T6. **6 after T5, two short.** The walk stops here: the line claims
T5, and at T5 it is two points short with the board behind: their six units (Soaring Scout, Vanguard
Captain, two Recruits, Sand Soldier and Stalwart Poro) and the Helm against an exhausted Renata and
one Rearguard.

## 5. Breaks to

- **Their T3 attack on Renata's battlefield**, the break the walk shows. It needs no card: two units
  that entered on their T2 and a battlefield where Renata stands with 6 Might in all. Renata has no
  keyword that protects her.
- **Any removal on Renata on their T3**, for the same reason, with a body to spare.
- **Any unit of theirs on B before your T2.** The Accelerated Rearguard's Conquer needs B empty. Going
  second, their T1 unit enters exhausted and cannot walk in; a unit with [Accelerate] at Energy 1
  could, and the pool prints none (§6).
- **Not a break:** losing one Hold after T4 in the unopposed line. Renata's one point of margin covers
  exactly one missing Hold, which is the line's only advantage over the free curve.

## 6. Against the free Hold curve, and the BURST and CHAIN shapes searched

**The clock's baseline is a turn late here.** `node scripts/adversarial-check.mjs --price OGN-010:2`
prints `price OGN-010x2: all T2, last unit T2, unitLast false, pays T2, income 0`: the clock itself
lands two Rearguards ready by T2. Its baseline still says *"Everything else is turn 6"*, because it
counts only Energy-1 bodies. The units with their own [Accelerate] at Energy 3 or less, which T2's four runes
pay (Energy by exhausting, the Power by recycling, 164.2.a/b), are ten (`data/cards.json`, type
`unit`, an `[Accelerate]` keyword line, Energy 3 or less): Fury `OGN-010 Legion Rearguard` (E2),
`RAD-008 War Scout`, `SFD-029 Rek'Sai, Breacher`, `UNL-006 Sharkling` and `OGN-030 Jinx,
Demolitionist` (E3); Chaos `UNL-127 Mister Root` (E2) and `RAD-105 Reckless Innovator` (E3); Mind
`UNL-082 Lillia, Fae Fawn` (E3), its only one; Body `OGN-150 Kraken Hunter` and `UNL-115 Nilah,
Joyful Ascetic` (E3); none in Order or Calm. Every
pair the coverage table prices at T6 (chaos/fury, chaos/mind, chaos/order, fury/mind, fury/order,
mind/order) holds Fury, Chaos or Mind, so **each one's free curve is T5 by hand**. Body and Calm stay
at T5: a turn-1 Conquer would need an Energy-1 unit with [Accelerate], and the pool has none.

**Renata on the curve.** `node scripts/adversarial-check.mjs --price SFD-088:1 --bodies 2` prints
`price SFD-088x1: all T3, last unit T3, unitLast true, pays T4, income 0, bodies OGN-096+OGN-096 of
[OGN-096 Watchful Sentry E2, UNL-082 Lillia, Fae Fawn E3 [Accelerate]]`. The clock pays the cards on
T4 and does not sum points (#696); the hand count is a win at the start of T5 (§2), against the clock's
T6 and the walked T5.

**The pair's catalogued BURSTs and CHAINs**, read off `npm run -s adversarial -- --turns` at `93ee976`:

| entry | class | clock | why it does not pay by T5 |
|---|---|---|---|
| swain-brambleback-conquer-burst | BURST | T7 | Swain (E6) and Red Brambleback (E4 + 1) on one turn, after a unit, a gear and a spell |
| tryndamere-brambleback-conquer | BURST | T7 | two Tryndamere at E7 + 2 Fury each |
| swain-bard-brambleback-double-conquer-chain | CHAIN | T7 | the Swain BURST plus Bard, Mercurial (E4) |
| swain-double-conquer | CHAIN | T7, unpriced | the same Swain condition, on two Conquers |
| bottled-constellation-time-warp | CHAIN | T10, unpriced | Bottled Constellation alone is E10 + 2 |
| power-nexus-atlas-sentinel-time-warp | CHAIN | T6 | Time Warp is E10 + 4 |
| power-nexus-sentinel-renata-time-warp-chain | CHAIN | T6 | the same Time Warp |
| power-nexus-sentinel-three-time-warps | CHAIN | T6 | three Time Warps |

**No cheaper BURST exists.** A BURST needs one scoring event worth eight from at most the 2 on board
after T2, and the pair's only multipliers of a scoring event are Red Brambleback for Conquers and Blue
Sentinel (E4 + 1) for Holds. Neither reaches six extra points: Brambleback doubles a Conquer, and the
Conquer points that pay the BURSTs above come from Swain or Tryndamere, both priced above.

**The other point cards checked**, and why none adds a point by T4:

- `SFD-214 Power Nexus` (any identity): its Hold trigger costs four runes of any domain. With the
  Accelerated curve the T3 Beginning Phase has three runes, so it first pays on T4: Hold both plus
  Nexus is 7, and the four recycled runes leave too few for Renata the same turn. T5, as slice 6
  recorded.
- `UNL-087 Blue Sentinel`: a second trigger of Hold effects at its battlefield, which needs a hold
  effect there. On Power Nexus it doubles a four-rune payment that T4 cannot make twice.
- `VEN-065 Swain, Visionary`: a unit, a gear and a spell in the Conquer turn, on top of its own E6.
- `OGN-034 Tryndamere, Barbarian`: E7 + 2, first payable on T4 and then ready on T5 at best.
- `OGN-112 Kai'Sa, Evolutionary`: E6 + 1; it replays a spell, and scores nothing itself.
- `VEN-067 Bottled Constellation`: E10 + 2. `RAD-069 Zero Point Inflection`: E9 + 2, and its point
  goes to an opponent. `RAD-160 Cosmic Vista`: needs an empty Rune Deck. `VEN-053 Otterpus` turns a
  first- or second-turn score into a draw, which slows the curve rather than speeding it.
- The rest of the Fury, Mind and colourless cards whose text says "score" or "point" add none:
  `SFD-209 Forgotten Monument`, `UNL-T03 Brush`, `UNL-085 Sumpworks Map` and `OGN-028 Draven,
  Showboat`. `OGN-276 Aspirant's Climb` and `OGN-290 The Arena's Greatest` are in `data/legality.json`
  as banned.

**So T4 tops out at 7 for Fury/Mind**: 6 from the Accelerated curve plus one ability point, from
Renata or from Power Nexus, and never both on the same turn.

## 7. Verdict

Fury/Mind wins at the start of T5 unopposed, both with Renata Glasc, Mastermind on the Hold curve and
with the free curve once one Legion Rearguard pays its [Accelerate]. Renata adds one point of margin
and no turn. Against Radiant Dawn the line is at 6 after T5, because Renata dies in their T3 trade.
**It beats the clock's T6 baseline only because that baseline ignores [Accelerate], so no entry is
promoted.** The counter of slices without a new line rises to 1. [2026-12-03, #879: the tower
thinker's ruling on the issue confirms the call: Fury/Mind is judged against the hand-walked T5, not
the clock's T6, so a Fury/Mind line has to pay by T4 to count.]

## 8. Not verified

- **The free curve against the same deck.** Only the Renata line is walked against Radiant Dawn. The
  free curve with the Accelerated Rearguard has the same T2 and loses B on their T2 in the same way;
  past that it is not walked.
- **How often the cards come.** No simulation of the opening hands is run for this line.
- **The clock's open gaps** (#541, #548, #552, #187, #487, #539, #551) are not re-checked for this line;
  none of them prices [Accelerate] in the baseline, which is the gap this slice found.
- **One opponent.** The walk is against Radiant Dawn only, as in slices 6 to 8.

## Leads

- **The Hold baseline ignores [Accelerate]** (`baselineTurn` in `scripts/adversarial-check.mjs`, out of
  this slice's scope). The T6 rows of the coverage table are T5 by hand for every pair with Fury, Chaos
  or Mind. A finisher the clock prints at T5 against T6 ties the free curve in those pairs, so their
  "pays by T5" count overstates what beats doing nothing. No issue is filed for the clock: the finding
  is recorded in the tower thinker's ruling on #879 (2026-12-03).
- **For `docs/rules-notes/combos.md`, staged here:** a pair holding Fury, Chaos or Mind is judged
  against the hand-walked accelerated free curve, T5, not the clock's T6, with this play's §2 and §6
  as the reference walk; a line in such a pair counts only if it pays by T4. Before promoting a line in
  a pair without an Energy-1 unit, walk the free curve with its cheapest [Accelerate] body on T2.
