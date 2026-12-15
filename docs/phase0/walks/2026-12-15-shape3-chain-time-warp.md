# Shape 3 (adversarial pass), batch E: the cheapest legal answer to six CHAIN entries (Time Warp lines)

Issue #911 (Refs #200), 2026-12-15, on `53da3f8`. For each entry: the cheapest card an opponent can legally cast in Constructed today that stops the line from reaching 8 on the turns it claims, priced against the target, with the near-misses checked. Each entry's notable (`BREAKS TO`, appended last in `prerequisites.notable`) is the summary of its section here. Card text is quoted from `data/corpus_flat.txt` (Riot gallery data as of 2026-12-14), rules text from the edition each entry's `rulesVersion` names. All six are on `2026-10-09`, so every paragraph below is quoted from `data/Riftbound-Core-Rules-2026-10-09.txt` as `scripts/rules-editions.mjs` parses it.

| Entry | Status | Clock | Answer |
|---|---|---|---|
| `power-nexus-sentinel-renata-time-warp-chain` | candidate | T6 | `UNL-131` Abandon (Chaos, E2): counters the first Time Warp, the line stops at 1 |
| `power-nexus-sentinel-three-time-warps` | candidate | T6 | `UNL-131` Abandon (Chaos, E2): counters the first Time Warp, the line stops at 1 |
| `power-nexus-atlas-sentinel-time-warp` | verified | T6 | `UNL-131` Abandon (Chaos, E2): counters the only Time Warp, the line stops at 4 |
| `power-nexus-benefactor-sentinel-time-warp` | verified | T6 | `UNL-131` Abandon (Chaos, E2): counters the only Time Warp, the line stops at 4 |
| `sentinel-trinity-time-warp-chain` | verified | T6 | `SFD-135` Factory Recall (Chaos, E1): returns the Trinity Force on the opponent's turn before the chain, the three Holds reach at most 7 |
| `shen-sentinel-time-warp-chain` | verified | T6 | `UNL-131` Abandon (Chaos, E2): counters the first Time Warp, the line stops at 3 |

The clock column is `npm run -s adversarial -- --turns` on `53da3f8`:

```
  T 6 vs T6 baseline          CHAIN    mind         power-nexus-atlas-sentinel-time-warp
  T 6 vs T6 baseline          CHAIN    mind/order   power-nexus-benefactor-sentinel-time-warp
  T 6 vs T6 baseline          CHAIN    mind         power-nexus-sentinel-renata-time-warp-chain
  T 6 vs T6 baseline          CHAIN    mind         power-nexus-sentinel-three-time-warps
  T 6 vs T5 baseline  SLOWER  CHAIN    body/mind    sentinel-trinity-time-warp-chain
  T 6 vs T6 baseline          CHAIN    mind/order   shen-sentinel-time-warp-chain
```

## What the six share

Every line is a Hold engine that a Time Warp repeats with no opponent turn in between. `OGN-122` Time Warp, corpus_flat line 135: `OGN-122 | Time Warp | Spell | Mind | E10 P4 | Take a turn after this one. Banish this.`. Two consequences fix where an answer can land.

**On the chain's own turns the opponent can only react.** The opponent has priority in an Open State only on their own turn, and a spell on its controller's turn only:

312.2.a *"When the turn is in a Neutral Open State during their Main Phase."*
155 *"A spell can be played during an Open State outside of Showdowns on its controller's turn."*

A Time Warp on the Chain puts the turn in a Closed State, the state a [Reaction] card is made for, and the rules give the other player a window before the spell resolves:

309.1 *"If a Chain exists, the turn is in a Closed State."*
309.1.a *"Only cards and abilities with the Reaction keyword can be played or activated in a Closed State."*
359.3.c *"Other players have an opportunity to play Reactions before the resolution of spells. See rule 327. Chains for more information."*
813.1.b *"Reaction grants the corresponding card or effect all abilities and permissions of Action."*
813.1.c.1 *"On Cards: "This can be played during Closed States on any player's turn.""*

A countered Time Warp queues no Additional Turn, and its caster gets nothing back:

426.1.a *"A card or ability that is Countered does nothing and is cleared from the chain."*
426.1.c *"Countering does not refund any costs paid to play a card, activate an ability, or trigger an ability."*
735 *"Certain Game Effects will instruct a player to “take a turn after this.” These effects create a temporary Additional Turn owned by that player that is inserted into the turn queue after the current turn."*

So the next turn in the queue is the opponent's, and the line stops at whatever the turn the Warp was countered on had scored. None of the answers below is permanent: the line keeps its pieces and can try again from its next turn, which is later than the turn it claims and gives the opponent the turn the entry says it cannot afford.

**Before the chain, the opponent's last chance is their own turn right before the chain's first Hold.** The Hold is in the Beginning Phase, which comes before the Main Phase (315.2 Beginning Phase, 316 Main Phase), so anything the line loses on that opponent turn cannot be put back before the first Hold. Anything the line loses on an earlier opponent turn, it can replace in its own Main Phase before the chain starts.

**Deflect.** No piece of these six lines carries [Deflect] (`uses[]` card text, checked below per entry), and a counter chooses a spell, which is not a permanent:

809.1.a *"It is normally present on Permanents."*
809.1.b.3 *"If X is omitted, it is presumed to be 1."*
809.1.c *"It is functionally short for "Spells and abilities an opponent controls that target [me/this] cost an amount of Power equal to [Deflect Value] more to play as an additional cost for each time they choose [me/this].""*
809.1.c.1 *"The Power used to pay this cost may always be of any Domain. Example: A Fury spell targets an Order unit with Deflect. The Power used to pay the Deflect cost can be any Domain; it does not need to match the Domain of the spell or the target."*

So no answer below pays a surcharge.

**The opponent's rune curve.** The answers below cost one or two runes. On the clock's T6 for the line, the turn before it is the opponent's T5 if the line's player goes first, and their T6 if they go second. By then they have channelled 2 a turn, plus one more as the second player:

315.3.b *"1. The Turn Player channels 2 runes from their Rune Deck. See rule 431. Channel for more information."*
487.7 *"First Turn Process: The player going second channels an extra Rune from their Rune Deck during their first Channel Phase of the game."*
161.2.a *"Exactly 12 Rune cards chosen during Deck Construction. See rule 103.3. Rune Deck for more information."*

That is eleven runes by their T5 as the second player and twelve by their T6 as the first, against a cost of 2. A counter for the line's turn is paid from runes the opponent left ready at the end of their own turn: runes are readied in the Awaken of their controller's turn (315.1.b *"1. The Turn Player readies all Game Objects they control that are able to be readied. See rule 416. Ready for more information."*), so an unspent rune stays ready through ours. Two runes are within reach from their own T1, so the price never depends on whether the line's player goes first or second.

**The answer card.** `UNL-131` Abandon, corpus_flat line 854: `UNL-131 | Abandon | Spell | Chaos | E2 | [Reaction] (Play any time, even before spells and abilities resolve.) Counter a spell. Return it to its owner's hand instead of putting it in their trash. [Predict]. (Look at the top card of your Main Deck. You may recycle it.)`. Stats from `data/cards.json`: `{"code":"UNL-131","type":["spell"],"domains":["chaos"],"energy":2,"power":null,"might":null,"signature":false,"tags":[]}`. Legality: `jq -c '.entries[]|select(.bases|index("UNL-131"))' data/legality.json` prints no row (the file carries the 2026-11-23 Constructed bans, #669), so it is legal in Constructed and 2v2. It is mono-Chaos and not a Signature card, so any legend whose identity includes Chaos runs it:

103.2.b.3 *"If a card has a single Domain, then that card is permitted in the Domain Identity that corresponds to the same Domain."*

It returns the countered Warp to its owner's hand rather than the trash, so the line keeps the card. It cannot be recast in the same Main Phase in any of the six: each ledger has spent the Energy (figures per entry below), and 426.1.c refunds nothing. The next turn is the opponent's, which is the turn every one of these entries says the line cannot afford to give them.

**Counters that do not reach, checked once for all six.** Every counter in the pool, swept with `grep -n -i 'counter a spell\|counter a \|counter target\|counter it\|counter that' data/corpus_flat.txt` (ten printings):

- `OGN-045` Defy (Calm, E1 P1), line 58: `OGN-045 | Defy | Spell | Calm | E1 P1 | [Reaction] (Play any time, even before spells and abilities resolve.) Counter a spell that costs no more than :rb_energy_4: and no more than :rb_rune_rainbow:.` Time Warp costs E10 + 4 Power (E8 + 2 Power under two Empowered Applied Researchers): priced out.
- `VEN-152` Rebuttal (Mind/Chaos, E1 P1), line 1101: `VEN-152 | Rebuttal | Spell | Mind/Chaos | E1 P1 | [Reaction] (Play any time, even before spells and abilities resolve.) Choose a spell with Energy cost no more than :rb_energy_4:.  You may pay :rb_rune_rainbow:. If you do, gain control of it and you may make new choices for it. Otherwise, counter it. [Tags: Mel]` Priced out the same way.
- `VEN-039` Crumbling Sands (Calm, E1 P1), line 988: `VEN-039 | Crumbling Sands | Spell | Calm | E1 P1 | [Reaction] (Play any time, even before spells and abilities resolve.) Counter a spell if an opponent has played another spell this turn.` "An opponent" is the line's player, and in each of the six ledgers Time Warp is the only spell they play on a chain turn: the Sentinel's Add, the Nexus payment, the [Equip], the Empower and Renata's score are abilities, and the Sentinels, Shen, the Benefactors, Renata and the Atlases were played before the chain. Not a break against the lines as walked.
- `SFD-136` Hard Bargain (Chaos, E2), line 638: `SFD-136 | Hard Bargain | Spell | Chaos | E2 | [Reaction] (Play any time, even before spells and abilities resolve.) [Repeat] :rb_energy_2: (You may pay the additional cost to repeat this spell's effect.) Counter a spell unless its controller pays :rb_energy_2:.` The same price as Abandon, but it counters only when the line's player cannot pay E2, which depends on the ledger. Per entry below.
- `RAD-041` Hush (Calm, E1 P2), line 376: `RAD-041 | Hush | Spell | Calm | E1 P2 | [Reaction] (Play any time, even before spells and abilities resolve.) Counter a spell with Power cost :rb_rune_rainbow::rb_rune_rainbow: or more.` Breaks every line (Time Warp's Power cost is 4, or 2 under two Researchers), and the Warp goes to the trash rather than the hand. Three runes, one more than Abandon.
- `UNL-190` Lilting Lullaby (Calm/Mind, E2 P2, four runes), `OGN-064` Wind Wall (Calm, E3 P2, five), `UNL-044` Flurry of Feathers (Calm, E4 P2, six) and `SFD-206` Riposte (Body/Order, E2 P2, four, a Signature card tagged Fiora) all counter it and all cost more.

**Removal that does not reach at one rune.** Every spell or unit of two runes or fewer that kills, damages, bounces or recalls, swept from `data/corpus_flat.txt` by summed Energy and Power: no one-rune card kills or returns a Might 4 unit at a battlefield. `OGN-169` Gust, line 182: `OGN-169 | Gust | Spell | Chaos | E1 | [Reaction] (Play any time, even before spells and abilities resolve.) Return a unit at a battlefield with 3 :rb_might: or less to its owner's hand.` Every unit in these six lines has 4 Might or more (Blue Sentinel M4, Shen M7, Eminent Benefactor M5, Renata Glasc M4). `OGN-213` Hidden Blade, line 226: `OGN-213 | Hidden Blade | Spell | Order | E2 P1 | [Hidden] (Hide now for :rb_rune_rainbow: to react with later for :rb_energy_0:.) [Action] (Play on your turn or in showdowns.) Kill a unit at a battlefield. Its controller draws 2.` Hidden for one Power and played for E0 it would be the cheapest kill, but it can be hidden only at a battlefield the opponent controls, and from facedown it chooses only there:

811.1.b *"It is functionally short for "While this card is in your hand or in your Champion Zone on your turn during an Open State, you may pay [A] to hide this facedown at a battlefield you control that doesn't already have a facedown card hidden there for as long as you control that battlefield. Beginning on the next turn, this gains [Reaction] and you may play this, ignoring its base cost.""*
811.1.d *"Some choices made while playing a card from facedown are restricted to the battlefield where it was hidden. A card cannot be played from facedown if it is a spell with no valid targets under these restrictions. See rule 355.6. Targeting for more information."*

The line's units stand on the line's own battlefield, so the facedown play cannot choose them. Played as a plain spell (E2 P1, three runes) on the opponent's own turn, it kills any one of them; that is a break in each line below that loses a unit, at one rune more than Abandon.

## power-nexus-sentinel-renata-time-warp-chain

### The line

`SFD-214` Power Nexus (line 715): `SFD-214 | Power Nexus | Battlefield | Colorless | - | When you hold here, you may pay :rb_rune_rainbow::rb_rune_rainbow::rb_rune_rainbow::rb_rune_rainbow: to score 1 point.` Two `UNL-087` Blue Sentinel (line 810): `UNL-087 | Blue Sentinel | Unit | Mind | E4 P1 M4 | [Shield 2] (+2 :rb_might: while I'm a defender.) Your hold effects for holding here trigger an additional time. When I hold, [Add] :rb_rune_rainbow: at the start of your next Main Phase. (Abilities that add resources can't be reacted to.) [Tags: Mount Targon]` `SFD-088` Renata Glasc, Mastermind (line 590): `SFD-088 | Renata Glasc, Mastermind | Unit | Mind | E5 M4 | :rb_energy_1::rb_rune_mind:: Draw 1. :rb_energy_4::rb_rune_mind::rb_rune_mind::rb_rune_mind::rb_rune_mind:, :rb_exhaust:: Score 1 point. Use my abilities only while I'm at a battlefield. [Tags: Renata Glasc, Zaun]` Three Time Warps. No piece has [Deflect]. The entry's ledger (its second notable): T1 Hold (1), channel to 10, exhaust all 10 for Energy and cast Time Warp with 4 of the six rainbow; T2 and T3 the same; T4 two Nexus firings and Renata for the eighth point. Its claim: 8 across four consecutive turns from eight runes.

### Answer

`UNL-131` Abandon on the first Time Warp, cast in the line's T1 Main Phase (T6 on the clock), in the window 359.3.c opens. Countered, it does nothing (426.1.a) and no Additional Turn is queued (735): the line stops at the 1 point of that turn's Hold, with the opponent's turn next. The ledger has exhausted all ten runes for that Warp, so the returned copy cannot be recast that turn (E10 needed, 0 Energy left).

`SFD-136` Hard Bargain ties it here: with 0 Energy left the line's player cannot pay E2, so it counters the first Warp for the same two runes. Abandon is named because its counter has no condition.

### Against the target

Abandon chooses a spell, so no [Deflect] surcharge (809.1.a, 809.1.c). [Reaction] makes it playable in the Closed State the Warp opens on the line's turn (309.1, 813.1.c.1). Price: two runes left ready at the end of the opponent's turn before the chain.

### Not breaks

- Killing Renata does not break the line from every board. The entry's own fifth notable says the bare Nexus + two Sentinels + three Warps reach 8 from ten runes, and `node scripts/b3-ledger-search.mjs` prints `no Renata: Nexus + Sentinels + 3 Time Warp` with `points by starting board 0..12: 1 1 1 1 2 2 2 2 7 7 8 8 8`. It breaks the declared eight-rune board (7) only.
- Gust, Crumbling Sands, Defy, Rebuttal, and Hidden Blade from facedown: see the shared section.
- `SFD-135` Factory Recall: the line has no gear in `uses[]`. Hextech Anomaly is an optional accelerant the entry keeps out of `uses[]`.

### Also breaks, dearer

`OGN-213` Hidden Blade played as a plain spell (E2 P1, three runes) on the opponent's turn before the chain kills one Sentinel. With one Sentinel K = 1: each Hold fires the Nexus 1 + 1 = 2 times and the remaining Sentinel's Add fires twice, two rainbow a turn. A copy of `scripts/b3-ledger-search.mjs` with `firings = 2` and `rainbow = 2` (the only change, made in `/tmp`; the search, its R1 control and its rows are otherwise the repository's) prints:

```
non-vacuity: R1 control best 5, hand walk says 5
K=1 (one Sentinel killed before the chain): Nexus + Renata + 3 Time Warp
  points by starting board 0..12: 1 1 2 2 2 2 3 3 6 6 7 7 7
  smallest board reaching 8: none
K=1: Nexus + Renata + Anomaly + 3 Time Warp
  points by starting board 0..12: 1 2 2 2 2 3 3 4 6 7 7 7 7
  smallest board reaching 8: none
```

No starting board reaches 8, with or without Anomaly.

## power-nexus-sentinel-three-time-warps

### The line

Power Nexus, two Blue Sentinels, three Time Warps (card text in the section above). No piece has [Deflect]. The entry's ledger (its second notable): T1 Hold (1), channel to 12, exhaust 10 for Energy and cast Time Warp; T2 recycle 4 for one Nexus firing, channel back to 10, Time Warp; T3 Hold, channel to 12, Time Warp; T4 Hold and three firings from all twelve runes. Its claim: 8 across four consecutive turns from ten runes.

### Answer

`UNL-131` Abandon on the first Time Warp, in the line's T1 Main Phase (T6 on the clock): the line stops at the 1 point of that Hold. The entry's own ninth notable already says a countered Warp on T1 to T3 ends the window. The ledger leaves 2 Energy after the first Warp (twelve runes, ten exhausted) against E10 for a recast.

`SFD-136` Hard Bargain does not counter the first Warp (the line's player pays E2 from the two ready runes). It does counter the second: on T2 the ledger has ten runes on the board and exhausts all ten. Same price as Abandon, one turn later, and on a condition.

### Against the target

As above: no [Deflect] surcharge, [Reaction] in the Closed State the Warp opens, two runes left ready.

### Not breaks

- Gust, Crumbling Sands, Defy, Rebuttal, and Hidden Blade from facedown: see the shared section.
- `SFD-135` Factory Recall: the line has no gear.

### Also breaks, dearer

A plain Hidden Blade (three runes) on a Sentinel before the chain. The same K = 1 copy of the search prints:

```
K=1: no Renata, Nexus + 3 Time Warp
  points by starting board 0..12: 1 1 1 1 2 2 2 2 6 6 6 6 7
  smallest board reaching 8: none
```

## power-nexus-atlas-sentinel-time-warp

### The line

Power Nexus, two Blue Sentinels, one Time Warp and two `SFD-086` World Atlas (line 588): `SFD-086 | World Atlas | Gear | Mind | E3 M+2 | [Equip] :rb_rune_mind: (:rb_rune_mind:: Attach this to a unit you control.) [Effect] When I hold, play two Gold gear tokens exhausted. [Tags: Equipment]` One Atlas on each Sentinel. No piece has [Deflect]. The entry's ledger (its first notable): twelve runes and twelve Gold banked; T1 Hold 1, three Nexus firings paid with the Gold (4), the Atlases bank twelve fresh Gold, ten runes pay Time Warp's Energy and four of the six rainbow its Power; the Additional Turn repeats for 8.

### Answer

`UNL-131` Abandon on the Time Warp, in the line's T1 Main Phase (T6 on the clock). The line stops at the 4 points of that Beginning Phase, and the opponent's turn follows. The ledger leaves 2 Energy (twelve runes, ten exhausted) against E10 for a recast. `SFD-136` Hard Bargain does not counter it: those 2 Energy pay its E2.

### Against the target

As above.

### Not breaks

- `SFD-135` Factory Recall (Chaos, E1), line 637: `SFD-135 | Factory Recall | Spell | Chaos | E1 | [Action] (Play on your turn or in showdowns.) Return a gear to its owner's hand.` One rune, on the opponent's turn before the chain, on a World Atlas: attached cards can still be chosen (718.5.b *"Attached cards still can be chosen or targeted by game effects while Attached."*). It does not break the line. The twelve Gold banked on the previous Hold still pay T1's three firings (4). The remaining Atlas banks 2 Gold × 3 firings = 6. On the Additional Turn, no Main Phase spend is left to protect, so six of the twelve runes are recycled at finalization and join the six Gold for 12 Power and three firings (`power-nexus-sentinel-three-time-warps` pays every one of its firings that way):

164.2.b *"[Reaction][>] Recycle this: Add [C]."*
383.3.b.1 *"The cost must be paid in order to finalize the Triggered Ability to the Chain."*

That is 4 + 4 = 8. `SFD-005` Detonate (Fury, E1 P1, line 509: `SFD-005 | Detonate | Spell | Fury | E1 P1 | Kill a gear. Its controller draws 2.`) on an Atlas leaves the same count, and costs two runes.
- Gust, Crumbling Sands, Defy, Rebuttal, and Hidden Blade from facedown: see the shared section.

### Also breaks, dearer

A plain Hidden Blade (three runes) kills one Sentinel before the chain. With K = 1 each Hold scores at most 1 + (1 + 1) = 3 (the Hold, plus the Nexus's two firings). The Atlases make Gold, not points, so the line's two Holds (one declared Warp) reach at most 6.

`OGN-022` Thermo Beam (Fury, E5 P2, seven runes), line 35: `OGN-022 | Thermo Beam | Spell | Fury | E5 P2 | [Action] (Play on your turn or in showdowns.) Kill all gear.` On the opponent's turn before the chain it kills both Atlases and all twelve banked Gold, so T1 pays no firing from Gold. The entry's eighth notable already names it as the one card that answers the whole payoff.

## power-nexus-benefactor-sentinel-time-warp

### The line

Power Nexus, two Blue Sentinels, one Time Warp and two `SFD-152` Eminent Benefactor (line 654): `SFD-152 | Eminent Benefactor | Unit | Order | E6 M5 | When I hold, play two Gold gear tokens exhausted. [Tags: Piltover]` No piece has [Deflect]. Same ledger as the Atlas version (its first notable): T1 Hold 1, three firings paid with twelve banked Gold, twelve fresh Gold, ten runes and four rainbow for Time Warp; the Additional Turn repeats for 8.

### Answer

`UNL-131` Abandon on the Time Warp, in the line's T1 Main Phase (T6 on the clock): the line stops at 4. Ten of twelve runes are exhausted for the Warp, so 2 Energy are left against E10. `SFD-136` Hard Bargain is paid with those 2 Energy, so it does not counter.

### Against the target

As above.

### Not breaks

- `SFD-135` Factory Recall on a Gold token removes one of the twelve banked Gold. T1's third firing then needs one more Power, which one rune recycle at finalization supplies (164.2.b), leaving eleven runes, so ten still pay the Warp's Energy and the line still reaches 8. Killing or returning one Benefactor before the chain leaves T1's four points (the Gold is already banked) and six fresh Gold for T2, which six rune recycles top up to three firings, as in the Atlas version.
- Gust (the Benefactors are M5, the Sentinels M4), Crumbling Sands, Defy, Rebuttal, and Hidden Blade from facedown: see the shared section.

### Also breaks, dearer

A plain Hidden Blade (three runes) on a Sentinel before the chain: at most 3 a Hold, 6 over the two Holds, as in the Atlas version. `OGN-022` Thermo Beam (seven runes) kills the twelve banked Gold, as there.

## sentinel-trinity-time-warp-chain

### The line

One Blue Sentinel carrying `SFD-115` Trinity Force (line 617): `SFD-115 | Trinity Force | Gear | Body | E4 M+2 | [Equip] :rb_rune_body: (:rb_rune_body:: Attach this to a unit you control.) [Effect] When I hold, score 1 point. [Tags: Equipment]` Two Empowered `VEN-055` Applied Researchers (line 1004): `VEN-055 | Applied Researchers | Unit | Mind | E4 M4 | [Empower] :rb_energy_3: (:rb_energy_3:: Empower me. Use only if not Empowered.) [Empowered][>] Your spells cost :rb_energy_1::rb_rune_rainbow: less, to a minimum of :rb_energy_1:. [Tags: Shurima]` Two Time Warps at E8 + 2 Power each. No piece in `uses[]` has [Deflect]. The entry's eighth notable suggests `SFD-102` Hexdrinker (line 604) for the carrier, outside `uses[]`: `SFD-102 | Hexdrinker | Gear | Body | E2 M+1 | [Equip] :rb_rune_body: (:rb_rune_body:: Attach this to a unit you control.) [Effect] [Deflect] (Opponents must pay :rb_rune_rainbow: to choose me with a spell or ability.) [Tags: Equipment]` The arithmetic (its second notable): 1 + T × (1 + K) = 3 a Hold, 3, 6, 9 over three Holds.

### Answer

`SFD-135` Factory Recall (Chaos, E1, no Power), line 637: `SFD-135 | Factory Recall | Spell | Chaos | E1 | [Action] (Play on your turn or in showdowns.) Return a gear to its owner's hand.` Stats from `data/cards.json`: `{"code":"SFD-135","type":["spell"],"domains":["chaos"],"energy":1,"power":null,"might":null,"signature":false,"tags":[]}`. Legality: `jq -c '.entries[]|select(.bases|index("SFD-135"))' data/legality.json` prints no row. Mono-Chaos, not a Signature card (103.2.b.3).

Cast on the opponent's own turn right before the chain's first Hold (their T5 if the line goes first, their T6 if second; 155 for a spell on its controller's turn), it returns the attached Trinity Force to its owner's hand:

718.5.b *"Attached cards still can be chosen or targeted by game effects while Attached."*

The first Hold comes in the line's Beginning Phase, before the Main Phase in which the gear could be replayed (E4) and re-equipped (one Body Power). With no Trinity Force at that Hold, the formula gives 1 + 0 = 1. The two declared Warps buy two more Holds at 3 each at most, so the window tops out at 1 + 3 + 3 = 7. A recall on any earlier opponent turn is replaced in the line's Main Phase before the chain, which is why the price names that one turn.

Against the target: Factory Recall chooses the gear. The Trinity Force has no [Deflect]. Hexdrinker's `[Effect] [Deflect]` is appended Effect Text, whose "me" is the carrier, not the gear (`docs/rules-notes/rules-findings.md`, the #180 batch 5 finding: "I" in an appended Effect Text is the CARRIER, "this" is the attached gear), so 809.1.c taxes a spell that chooses the Sentinel, not one that chooses the Trinity Force. No surcharge. One rune, in reach from the opponent's T1.

In the chain itself, `UNL-131` Abandon on the first Warp (two runes) stops the line at 3. Under two Researchers, the Warp's E8 leaves at most 4 of twelve runes (161.2.a) against E8 for a recast.

### Not breaks

- Gust: the carrier is the Sentinel, M4 + 2 from the Trinity Force.
- Crumbling Sands, Defy, Rebuttal, and Hidden Blade from facedown: see the shared section.
- `SFD-005` Detonate (Fury, E1 P1) kills the Trinity Force on the same turn and breaks the line the same way, at two runes, so it is a break but not the cheapest.

## shen-sentinel-time-warp-chain

### The line

`VEN-138` Shen, Leader of the Kinkou Order (line 1087): `VEN-138 | Shen, Leader of the Kinkou Order | Unit | Order | E6 P2 M7 | [Shield] (+1 :rb_might: while I'm a defender.) When I hold, if there is exactly one other unit you control here, you score 1 point. [Tags: Shen, Ionia]` One Blue Sentinel, two Time Warps. No piece has [Deflect]. The arithmetic (its second notable): 3 a Hold, 3, 6, 9. The Time Warp ledger (its eighth notable): twelve runes are E12, plus the Sentinel's two rainbow and two recycles, against E10 + 4 Power.

### Answer

`UNL-131` Abandon on the first Time Warp, in the line's T1 Main Phase (T6 on the clock): the line stops at the 3 points of that Hold. The ledger leaves 2 Energy against E10 for a recast. `SFD-136` Hard Bargain is paid with those 2 Energy. With [Repeat] (E4, four runes) the second copy of its effect is not, so it counters, at twice Abandon's price.

### Against the target

As above. The entry's own last notable names `VEN-039` Crumbling Sands as the cheapest counter that reaches. Its condition (another spell from the line's player that turn) is not met on a turn whose only spell is the Time Warp, so it is not a break here.

### Not breaks

- Gust (Shen M7, Sentinel M4), Defy, Rebuttal, and Hidden Blade from facedown: see the shared section.
- `SFD-135` Factory Recall: the line has no gear.

### Also breaks, dearer

A plain Hidden Blade (three runes) on the Sentinel, or on Shen, before the chain. Shen scores only with exactly one other unit at his battlefield (383.2.a.1, cited by the entry), so either kill leaves 1 a Hold and at most 3 over the three Holds.

## Leads

- `power-nexus-sentinel-renata-time-warp-chain` (sixth notable) and `power-nexus-sentinel-three-time-warps` (sixth notable) say `npm run adversarial -- --turns` "prints this row at T11". On `53da3f8` it prints both at T6 (the table at the top). That describes the clock, not the line, so it is not a wrong claim of the kind this pass reports. It is left as it is, for whoever next edits those notes.
- `npm run -s adversarial -- --turns` gives T6 for all six. The two candidates' own hand timings are T5/T6 (Renata, with and without Anomaly) and T7 on the play / T6 on the draw (three Warps). The answers' prices do not depend on which.
