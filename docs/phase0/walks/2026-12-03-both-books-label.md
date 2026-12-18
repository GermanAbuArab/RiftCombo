# 2026-12-03 — Name the book next to 11 numbers that both 2026-07-16 books print: 28 entries (#858)

Issue #858, part of the #703 phase 2. Twenty-seven entries were held on 2026-07-16 by the pin
`<n> is in both books, its sentence names neither, and the two readings move differently`, and
`tryndamere-call-to-glory-trapping-grounds` by `702.x names a block in both books`. Both come from
`scripts/lib/remap.mjs`: `bookOf` reads the last book label (`Core`, `CR`, `Tournament`, `TR`) earlier in
the token's sentence, then a source title, then the one book that has the number; an entry that names the
Tournament Rules anywhere and cites a number both books print, with neither label in the sentence, is held
when the Core and the Tournament readings go to different 2026-10-09 numbers. The wildcard branch of `plan`
holds an `NNN.x` that is also a Tournament section in any entry that names the Tournament Rules, whatever
its sentence says.

The remap was not changed (out of scope on the issue). The text was: each sentence was read, the book was
decided from what it says against the paragraph each book prints at that number, and the book's name was
written next to the number. The rules files are `data/Riftbound-Core-Rules-2026-07-16.txt` and
`data/Riftbound-Tournament-Rules-2026-07-16.txt`.

## The eleven numbers, in both books

Every sentence that cites one of these numbers speaks about a game action (readying, recycling, moving,
costs, playing a card, deck size, who performs an action). The Tournament paragraph at the same number is
about running an event: score tracking, written notes, venues, card language, deck checks, spectators.
No sentence fits the Tournament reading, so every one is Core, and no walk records an entry where both fit.

### 103.2

- Core 2026-07-16 103.2:

  > A Main Deck of at least 40 cards: A Chosen Champion Unit, as well as Units, Gear, and Spells

- Tournament Rules 2026-07-16 103.2:

  > Spectators: Spectators have their own set of responsibilities and expectations. See 204.8 for more information on spectators.

### 204.3.a

- Core 2026-07-16 204.3.a:

  > When Costs within Instructions appear as the first part of the effect in triggered abilities, the cost is taken to be the base cost of the triggered ability. It must be paid to finalize the triggered ability. Example: Overzealous Fan is a unit that reads “When I defend, you may kill me to move an attacking unit to its base.” In order to finalize the ability to the chain, its controller must kill Overzealous Fan.

- Tournament Rules 2026-07-16 204.3.a:

  > Sanctioning the event by registering it with Riot Games or its official partners.

### 204.3.b

- Core 2026-07-16 204.3.b:

  > When Costs within Instructions appear in spells, activated abilities, or in later parts of triggered abilities, the cost must be paid to get the effect during resolution of the spell or ability. Example: Bullet Time is a spell that reads “Pay any amount of [A] to deal that much damage to all enemy units at a battlefield.” As the spell resolves, its controller pays any amount of [A] as a cost, and deals that much damage to all units at a battlefield as the effect. Example: Ancient Henge is a gear that reads “[Reaction][>] [E]: Pay any amount of Energy to Add that much [A].” As the ability resolves, its controller pays any amount of Energy as a cost, and Adds that much [A] as the effect. Example: Insightful Investigator is a unit that reads “When you play me, choose an opponent. They reveal their hand. You may pay 2 XP to choose a card from their hand. If you do, they discard that card and draw 1.” As the ability resolves, its controller may pay 2 XP as a cost, and chooses a card from that player’s hand as the effect.

- Tournament Rules 2026-07-16 204.3.b:

  > Providing a site for the event (the venue) that meets the competition’s needs, including providing sufficient space and amenities for the expected attendance.

### 411.1

- Core 2026-07-16 411.1:

  > Game Actions may be the responsibility of up to one player. The player that performs the Game Action is responsible for it. Example: Cull the Weak is a spell that reads “Each player kills one of their units.” When the spell resolves, each player chooses a unit they control and kills that unit. They are responsible for the death of their own unit.

- Tournament Rules 2026-07-16 411.1:

  > At high OPL, judges should perform deck checks during the course of the competition.

### 415.1

- Core 2026-07-16 415.1:

  > Readying is an action that marks a non-spell Game Object on the board as available for action.

- Tournament Rules 2026-07-16 415.1:

  > All players within a game are responsible for tracking all players’ scores throughout the game.

### 415.3.a

- Core 2026-07-16 415.3.a:

  > A player Readies all non-spell Game Objects they Control during the Awakening Phase on their turn.

- Tournament Rules 2026-07-16 415.3.a:

  > At low OPL, an electronic device, dice, or similar methods can be used to track score.

### 416.1

- Core 2026-07-16 416.1:

  > Recycling cards is the action in which a player takes one or more cards from a specific zone and then puts it on the bottom of the corresponding deck.

- Tournament Rules 2026-07-16 416.1:

  > Players may take written notes during a match and refer to those notes during games in the same match.

### 416.3

- Core 2026-07-16 416.3:

  > When Recycling is listed as a Cost, the action must be able to be completed for the cost to be paid. Example: Vi, Destructive has the ability "Recycle 1 from your trash: Give me +1 [M] this turn." Each time a player activates the ability, they must recycle 1 card from their trash to pay its cost. If they have no cards in their trash, they can't activate the ability, because they can't pay its cost.

- Tournament Rules 2026-07-16 416.3:

  > Players do not have to reveal their written notes to opponents. Judges may ask players to reveal and/or explain their notes.

### 419.4.a

- Core 2026-07-16 419.4.a:

  > Any such triggered abilities trigger when the act of playing the card has been completed by the resolution of the card.

- Tournament Rules 2026-07-16 419.4.a:

  > Modify or obscure the card name or cost, or make the art unrecognizable.

### 420.1

- Core 2026-07-16 420.1:

  > Moving is the act of a Game Object moving between two Locations on The Board. See rule 445. Movement for more information on movement.

- Tournament Rules 2026-07-16 420.1:

  > Players may include official Riftbound cards of any language in their decks during deckbuilding and gameplay.

### 420.2

- Core 2026-07-16 420.2:

  > Moving is a Limited Action.

- Tournament Rules 2026-07-16 420.2:

  > A player may call a judge at any time to get the Watcher wording for any card in the language of their preference.

### 702.x

`tryndamere-call-to-glory-trapping-grounds`, `.prerequisites.notable[6]`, says 745.2 and 748 are "the real
rule behind buff recovery rather than the 702.x usually cited". Core 702 is `702. Buffs` ("Buffs are
counters placed on Units."); Tournament 702 is `702. Game Play Errors`. The sentence means the Core
section on buffs. A label does not lift the wildcard pin (the branch reads no label), so the token became
`the Core 702 usually cited`: the Core section by its heading number, the same block 702.x named. Core 702
and every paragraph under it (702.1 to 702.3.a) print the same words at the same numbers in 2026-10-09,
which `plan`'s whole-block check confirmed before the edit (no `702.x: core ...` pin) and the heading's
`same` fate confirms after it.

## Where each reading goes in 2026-10-09

From the remap report of this run (`docs/rules-diff/remap-2026-10-09.md`, gitignored, rebuilt by
`node scripts/remap-rules.mjs --run '#858'`): Core 103.2 to 103.3, Core 204.3.a to 204.1.c (re-read at
#714), Core 204.3.b to 204.3.a, Core 411.1 to 412.1 (re-read at #719), Core 415.1 to 416.1, Core 415.3.a
to 416.3.a, Core 416.1 to 417.1, Core 416.3 to 417.3, Core 419.4.a to 420.4.a, Core 420.1 to 421.1, Core
420.2 to 421.2. The Tournament paragraphs keep their numbers and their words in 2026-10-09, except
Tournament 419.4.a, which keeps its number and is reworded (`fates` over the two Tournament files), so
each pair goes two different ways, which is why the remap held them. Core 204.3.b is the sharpest case: it lands on 204.3.a, the
number the Tournament reading would have kept for "Sanctioning the event".

## The edit

67 tokens in 27 entries got `Core ` immediately before the number (`(415.3.a)` to `(Core 415.3.a)`, a
list's `416.1,` to `Core 416.1,`), only where the remap pinned that number for that entry and only where
no label already stood earlier in the sentence and no Core-titled source carried it. No Riot quote and no
hand-walk quote was touched. One wildcard in one entry became `Core 702`, above.

## The 28 entries

Moved to 2026-10-09 by `node scripts/remap-rules.mjs --run '#858'` (24; `walkedVersion` stays 2026-07-16,
each with a `data/rules-remap-2026-10-09/<id>.json` row):
`altar-unity-industrialist-recruit-faucet`, `awaken-ready-body-triple-trigger`,
`bard-mercurial-mass-relocation`, `black-market-broker-bandle-tree-gold`,
`bullet-time-seals-scaling-sweep`, `faefolk-challenger-forced-attacker`,
`ferrous-forerunner-karthus-mech-plaza`, `gardens-becoming-wuju-xp-faucet`,
`hall-of-legends-bloodharbor-double-ripper`, `heimerdinger-herald-legend-recruits`,
`herald-heimerdinger-armory-plaza`, `kayn-back-alley-bar-double-move`,
`last-rites-stack-arena-reanimator`, `plaza-armory-miss-fortune`,
`power-nexus-atlas-sentinel-time-warp`, `power-nexus-sentinel`,
`power-nexus-sentinel-renata-mastermind`, `ready-recruits-grand-plaza`, `shadow-temple-sentinel-burn`,
`spirit-wheel-fortified-position-defend-draw`, `swain-shurelya-double-conquer`,
`tryndamere-call-to-glory-trapping-grounds`, `vanguard-captain-manufactor-plaza`,
`zed-clone-eye-recruits`.

Still on 2026-07-16 (4): the both-books pin is gone from each, and another pin, which this issue does not
touch and no other open issue names (measured with `gh issue list --state open --search "<id> in:body"`
on 2026-12-03, which returned only #858 for each), holds it:

- `heimerdinger-ultrasoft-poro-plaza`: `.notes names 2026-07-16 next to a number that would change`
- `power-nexus-atlas-sentinel-gold`: `.prerequisites.notable[3] prints core 429.3.a in its 2026-07-16 form`
- `power-nexus-rune-recycle-any-identity`: `.prerequisites.notable[1] prints core 164.2.a in its 2026-07-16 form`
  and `.prerequisites.notable[1] prints core 164.2.b in its 2026-07-16 form`
- `spiderling-swarm-grand-plaza`: `.sources[2].quote quotes a non-Riot source verbatim and carries a number that would change`

Their `Core` labels stay: they are true on either edition and lift this pin whenever the other one goes.

## Measured

- Before, on master 2406211: `node scripts/remap-rules.mjs --dry` printed
  `{"considered":97,"moved":0,"movedVerified":0,"pinned":97,"pinnedVerified":92,"edits":0,"bareEdits":0,"guessedCore":0}`
  with `35  number in both books, sentence names neither, readings differ` and `1  702.x names a block in both books`.
- The run: `node scripts/remap-rules.mjs --run '#858'` printed
  `{"considered":97,"moved":24,"movedVerified":24,"pinned":73,"pinnedVerified":68,"edits":625,"bareEdits":46,"guessedCore":0}`
  and `48 files written or deleted`.
- `test/rereads/858.test.ts` pins the above from `pinnedEntries()` and the entry files.
