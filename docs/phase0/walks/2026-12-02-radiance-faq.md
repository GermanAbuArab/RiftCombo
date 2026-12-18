# 2026-12-02 — the Radiance Rules FAQ (2026-10-26) against the catalogue: 20 verified entries re-read (#734)

Issue #734. Riot published the **Radiance Rules FAQ and Clarifications** on 2026-10-26:
https://playriftbound.com/en-us/news/organizedplay/radiance-rules-faq-and-clarifications/. It was read
on 2026-12-02 (curl of the page, then its `__NEXT_DATA__` page data) and is pasted whole in
`data/Riftbound-FAQ-Radiance-2026-10-26.txt`, one sentence per line. Its own precedence paragraph:

> The FAQ is a collection of official rulings. In places where the FAQ differs from the Core Rules Document, the FAQ takes precedence. When a new Core Rules Document is released, it will take precedence over any points that differ from this document.

The newest Core Rules in the repo is 2026-10-09, which is older than the FAQ, so the FAQ binds today.
The precedence rule is written into `docs/rules-notes/rules-findings.md`. This walk takes the FAQ's
questions one at a time. For each one it gives the ruling, the cards, and every verified entry that
uses those cards. Each entry then gets one verdict: **HOLDS**, **CHANGES** (the entry goes back to
`candidate` if a step breaks) or **NOT TOUCHED** (the name match was not a ruling on the card).

Card text is from `data/cards.json`. The rules are `data/Riftbound-Core-Rules-2026-10-09.txt` and
`data/Riftbound-Core-Rules-2026-07-16.txt`, read through `parseText` in `scripts/rules-editions.mjs`.
The FAQ's "Relevant rules" use 2026-10-09 numbers. All 13 resolve there. On 2026-07-16, 412.2 does
not exist, 378 and 191.2 are other paragraphs, and the other ten are word for word the same. A
2026-07-16 entry is therefore read against the FAQ through the same text wherever it cites one of
those ten.

## What was counted

- **18 questions in 16 blocks.** Two blocks ask two questions each: Angler Wyrm with Gravity Field,
  and Possession with Ekko. One paragraph per line put 16 lines with a `?` in the file. One sentence
  per line puts each question on its own line:
  `grep -c '?' data/Riftbound-FAQ-Radiance-2026-10-26.txt` prints `18`. The file keeps the article's
  words in order: 1,566 words, equal to the page data's rich text word for word (checked 2026-12-02).
- **20 verified entries.** The issue's 20 is the set of verified entries whose `uses[].card` is a
  printing of a card the FAQ names, matched on the exact card name. That gives 20 on master `da97a73`
  and the same 20 at the issue's `f101e4a`. A substring match also catches `UNL-105 Imposing
  Challenger` under "Challenge". That adds `faefolk-challenger-forced-attacker` on `da97a73` (21) and
  also `svellsongur-imposing-challenger-unstage` at `f101e4a` (22). Imposing Challenger is not
  Challenge, and the FAQ never names it, so those two are outside the count.
- **Challenge is not in the article.** `grep -c Challenge data/Riftbound-FAQ-Radiance-2026-10-26.txt`
  prints `0`. On the page the word appears only outside the article body, in the related-articles
  blurb of another article: "The revamped 2027 Local Play program, including Nexus Cups, Challenge
  Series, and unused Byes." The two Challenge entries are therefore NOT TOUCHED.
- **No catalogued entry uses a Radiance card the FAQ names.** On `da97a73`, 2 of 782 entries use a
  RAD printing, both candidates: `evelynn-in-control-blue-sentinel-hold` (RAD-109) and
  `explosimian-detonation-amplifier-bomb-chain` (RAD-094, RAD-017). The FAQ names none of those.
  Runeblade Anvil, Ekko, Hunker Down, both Rivens, Gravity Field, Seraphic Wyvern, Angler Wyrm,
  Meticulous Restorationist, Iron Revenant, Neeko and Hunters' Circle reach no entry. Every entry
  below meets the FAQ through its pre-Radiance card.

## The questions

### Q1. Kharox playing the opponent's Neeko, Blending In

Cards: `VEN-114 Kharox`, `RAD-167 Neeko, Blending In`. The answer is "No.":

> When the play effect of the Neeko played through Kharox resolves, if their deck has one or more copies of Neeko, Blending In, they can add one of the Legends they chose during deckbuilding to their Legend Zone as if they had played a copy of Neeko that they own.

A card played through Kharox reads "your deck" as the deck of the player who played it.
`kharox-sanction-burn` and `kharox-tornado-warrior-pack` use the trash play only as "you may play a
unit from their trash ignoring its cost" (Tornado Warrior pack, step 3). Neither names the unit or
uses a card whose text reads its player's deck. Both HOLD.

### Q2. Mobilize and Catalyst of Aeons under Seraphic Wyvern

Cards: `OGN-134 Mobilize`, `OGN-138 Catalyst of Aeons`, `RAD-092 Seraphic Wyvern` ("If you would
channel runes, channel that many runes plus 1 exhausted rune instead."). The answer is "No.":

> Referencing the action in this way refers only to the game action and the game object it was performed on.

> They were able to channel 2 runes, even if the additional game object instructed to be channeled by Seraphic Wyvern wasn’t possible.
> Therefore they will not draw 1.

Relevant rules: 359.3.e.14.c, the same text in both editions. Mobilize's "If you can't" and
Catalyst's "If you couldn't channel 2 runes this way" read only the card's own channel.
`mobilize-grumpy-rockbear-rune-count` draws only once twelve runes are out and the channel cannot
happen (step 5). `catalyst-of-aeons-stormclaw-refill-or-cantrip` draws only if it could not channel
two (step 5). Neither has a Seraphic Wyvern. Both HOLD.

### Q3. Meticulous Restorationist paid with Iron Revenant's Power

Cards: `RAD-120 Meticulous Restorationist`, `RAD-143 Iron Revenant`. The answer is "Yes.":

> “Play me for [Cost]” is an alternate cost which replaces the base cost ([2]) with the alternate cost ([Y]).

Relevant rules: 356.1.a, the same text in both editions. The answer applies 356.1.a as printed. No
entry uses either card.

### Q4. Atakhan's kill cost and Iron Revenant

Cards: `UNL-170 Atakhan`, `RAD-143 Iron Revenant`. The answer is "No.":

> When paying costs in Riftbound, you pay Energy and Power costs before you perform other “non-standard” costs, like Atakhan’s optional additional cost to kill a unit.
> When paying the Power cost of Atakhan, the unit in question is not actually dead yet, and thus cannot be banished from your trash.

Relevant rules: 357.1 and 357.2, the same text in both editions. Neither entry banishes anything to
pay. Each kills for Atakhan's additional cost and pays the reduced Energy and Power.
`atakhan-harnessed-dragon-sacrifice` (steps 2 and 3) reads the Dragon's printed cost.
`mirror-image-reflection-atakhan-printed-cost` (steps 5 and 6) reads the Reflection's copied cost,
the case 206's own Atakhan example settles. The FAQ's order (Energy and Power first, the kill
after) keeps the killed unit on the board while its cost is read and while the reduced cost is paid.
Nothing in either entry is paid with something the death produces. Both HOLD.

### Q5–Q7. Runeblade Anvil's "Until your next Ending Phase"

Card: `RAD-012 Runeblade Anvil`. If it is killed on an opponent's turn or in your Ending Phase, the
banished card stays playable until your next turn's Ending Phase begins. If it is killed in your own
turn, the card is not playable in that turn's Ending Phase:

> It is valid until the specified point in the specified turn begins, and then the permission is lost.

No entry uses the card. No verified entry uses any card whose text says "until your next" or "until
the next" (count 0, 2026-12-02).

### Q8. Hunters' Circle and Baron Nashor

Cards: `RAD-163 Hunters' Circle`, `UNL-147 Baron Nashor`, `UNL-T01 Baron Pit`. The answer is "Yes."
(Baron is played for [9][C][C][C]):

> Baron Nashor entering at the Baron Pit is a replacement effect that applies while Baron resolves and enters the board.

> By the time Baron Nashor’s replacement effect applies, his cost has been determined and paid.

Relevant rule: 355.2. This is the reading 369.3's own Baron example already gives, in the same text
in both editions. No Baron entry uses Hunters' Circle or any cost reduction tied to the play location.
`shady-spectacles-baron-copy` starts with Baron already on the board (step 1).
`baron-pit-fae-porter-reach-from-anywhere` only has him enter at the Pit (step 1).
`baron-pit-illaoi-third-battlefield-holds` cites 369.3 for the entry at the Pit (step 2). Its step 3
says Contested applies "because he was played there". By the FAQ he was played to his original
location and entered the Pit by replacement. That is a loose word, not a broken step: 190.3.a
("Moves or otherwise becomes present there") applies Contested to the Pit all the same. All three HOLD.

### Q9. Riven, the Exile and Baron Nashor

Cards: `RAD-149 The Exile` (Riven's legend, "Units you play to battlefields you control enter
ready."), `UNL-147 Baron Nashor`. The answer is "Yes.":

> Regardless of the order of these replacement effects, Baron Nashor will enter ready at the Baron Pit.

Relevant rule: 355.2. None of the three Baron entries uses The Exile or needs Baron to enter ready.
All three HOLD, as in Q8.

### Q10. Riven, Broken Blade spends the buff on resolution

Card: `RAD-043 Riven, Broken Blade`. The answer is "When it resolves.":

> A cost within instructions that doesn’t appear as the first part of a triggered ability’s effect is part of the instructions that occur on resolution and not the base cost of the triggered ability.

Relevant rule: 383.3.b, the same text in both editions. The answer applies 383.3.b as printed. No
entry uses the card.

### Q11. Riven and Stellacorn Herder moving together

Cards: `RAD-043 Riven, Broken Blade`, `SFD-048 Stellacorn Herder`. The answer is "The exhaust
trigger.":

> The order of the triggers on the chain after the move event completes is: exhaust triggers first, followed by move triggers.
> The cost to perform the move occurs before the move action is actually performed.

Relevant rule: 203, the same text in both editions. The order matters only when an exhaust trigger
and a move trigger fire from the same move. Seven card bases print an exhaust trigger. All seven are
Radiance cards, and no verified entry uses one (count 0, 2026-12-02). Each Stellacorn entry has only
move triggers or attack triggers:

- `twilight-reveler-svellsongur-stellacorn-draw`: step 3 is a Standard Move into an attack that puts
  two "When I attack" triggers on the chain, and step 5 is the Herder's own move.
- `desert-call-vi-sand-soldier-plaza`: step 5 is one Standard Move of the Herder.
- `yasuo-stellacorn-svellsongur-draw`: steps 2 and 3 are the Herder's two "When I move" instances.
- `azir-ascendant-stellacorn-draw`: step 2 is the swap and step 4 the Standard Move.

All four HOLD.

### Q12. Declining Gravity Field's cost on a Standard Move

Card: `RAD-062 Gravity Field` ("Opponents must pay :rb_energy_1::rb_rune_rainbow: to move one or more
units to this battlefield.", which the FAQ writes as [1][A]). The answer is "No.", and it states how the Standard Move works:

> We’ll clarify some established consensus on how the Standard Move operates: you cannot attempt to perform the Standard Move if the resulting move is not possible, nor if you cannot pay its associated costs.

> Additionally, if the Standard Move incurs a Cost that cannot be paid, or if the move action cannot otherwise be performed, the Standard Move and all actions taken as part of performing it will be undone, any effects those actions caused to occur are similarly undone, and the Standard Move will be cancelled.

There is no "Relevant rules" line. On 2026-10-09 the nearest undo is 445.2.a, which names playing a
card or ability. 144 calls the Standard Move an inherent ability. No entry uses Gravity Field. Two
card bases print an applied move cost: Gravity Field and `UNL-163 Mageseeker Investigator`. One
verified entry uses one: `mageseeker-investigator-mass-move-tax`. It is outside the 20, and it is
read here because the ruling reaches it. Its opponent either pays for a simultaneous move (step 4)
or walks in one body at a time (step 5). Neither branch has the opponent attempt a move it cannot
pay for, so it holds.

### Q13. Charm moving an enemy unit to Gravity Field

Cards: `OGN-043 Charm`, `RAD-062 Gravity Field`. The answer is "No.":

> The opponent must pay [1][A] to move a unit to the battlefield with Gravity Field, but Charm instructs you to move the enemy unit and not your opponent.

Relevant rules: 412.2 and its subrules, which exist only on 2026-10-09. 412.1 makes the player who
performs a game action responsible for it, and with Charm that is the caster. None of the four Charm
entries has an applied move cost on its destination. The answer does not move Contested. In both
editions 190.3.a.1 applies it by "that Unit’s controller", whoever performed the move.

- `charm-evacuate-conquer` sends the defender to its owner's base (step 1). A base is not a
  battlefield, so nothing becomes Contested.
- `teemo-strategist-rabadons-deathcrown-bonus-kill` moves an enemy unit to Teemo's battlefield, and
  Contested applies "in their name" (step 4). That is the moved unit's controller, as 190.3.a.1 says.
- `charm-nasus-evacuation-conquer` moves the lone enemy unit off the battlefield (step 2).
- `mystic-reversal-charm-free-reaim` re-aims Charm's destination to pull the opponent's last body
  off a battlefield (steps 4 and 6).

All four HOLD.

### Q14–Q15. Angler Wyrm and Gravity Field

Cards: `RAD-113 Angler Wyrm`, `RAD-062 Gravity Field`. The answer is "Yes.":

> Unlike Charm, Angler Wyrm instructs your opponent to move their unit, so they must pay the cost in order to move it to that battlefield.
> If they choose not to or can’t, the unit does not move.

Relevant rules: 412.2 and its subrules, 204.4, 204.4.b and 204.4.c. The 204 paragraphs have the
same text in both editions. No entry uses either card.

### Q16. Angler Wyrm and Hunker Down

Cards: `RAD-113 Angler Wyrm`, `RAD-034 Hunker Down`. The answer is "No, you cannot.":

> If they control no units that can move, the instruction is negated.
> If they have some number of units that can move, they must move one of those units.

Angler Wyrm is the only card base that prints "they must move" or "opponent must move", and no
verified entry uses it (count 0, 2026-12-02). No entry uses either card.

### Q17–Q18. Possession and Ekko, Revolutionary

Cards: `OGN-203 Possession`, `RAD-021 Ekko, Revolutionary`. Both answers are "Yup and yup.".
Relevant rules: 378 and 191.2. On 2026-07-16, 378 is worded otherwise but to the same effect ("The
controlling player chooses when and whether to activate an Activated Ability."). 191.2 is another
paragraph there. `possession-action-defender-flip` takes control of the sole attacker and recalls it
(step 5). It never activates the stolen unit's ability or replays it. The FAQ confirms the taker
controls the unit, and the entry needs nothing more. It HOLDS.

## Rulings past their cards

A ruling can reach an entry through its principle without naming that entry's cards. Five
predicates were run over the 748 verified entries' `uses[].card` text on `da97a73`:

| Ruling | Predicate on card text | Card bases | Verified entries |
|---|---|---|---|
| Q11 exhaust triggers before move triggers | an exhaust trigger ("when I become exhausted" and variants) | 7 | 0 |
| Q12–Q15 applied move costs | "must pay … to move" | 2 | 1 (`mageseeker-investigator-mass-move-tax`, holds, Q12) |
| Q4 Energy and Power before the kill | a kill as an additional cost | 9 | 15 |
| Q4 trash-banish payers | "banish … from your trash …:" | 2 | 0 |
| Q16 a forced move | "they / opponent must move" | 1 | 0 |

The kill-cost row's first predicate, `kill (a|another) friendly unit as an additional cost` or "as
an additional cost … kill" in one sentence, gave 6 bases and 13 entries. It missed Commander Ledros
("kill any number of friendly units"), Zaun Punk and Shimmering Swimmer (a friendly gear). The PR
#785 review found Ledros. The row now counts `kill[^.]*as an additional cost|as an additional cost[^.]*kill`,
which matches 9 bases. Shimmering Swimmer and Dune Devourer are in no verified entry.

The 15 kill-cost entries are the two Atakhan entries (Q4) and thirteen others:

- Sacrifice: `lux-infinite-energy`, `lady-luminosity-loop-comet`, `unsung-hero-sacrifice-double-draw`.
- Heedless Resurrection: `heedless-resurrection-removal-blank`, `undercover-agent-heedless-chompers`,
  `heedless-resurrection-legion-rearguard-accelerated-return`,
  `repulse-heedless-resurrection-shrink-target-count`.
- Stalking Wolf: `stalking-wolf-bird-ambush`, `poro-herder-stalking-wolf-poro-fodder`.
- Cruel Patron: `wraith-of-echoes-cruel-patron-sacrifice-body`,
  `cruel-patron-zhonyas-cost-paid-without-the-death`.
- Commander Ledros: `ledros-bird-power-discount`.
- Zaun Punk: `salvage-zaun-punk-gear-kill-reaches-attached-equipment`.

The FAQ's order would break a line that paid a card's Energy or Power with something its own kill
produces. None does. `lux-infinite-energy` (step 4) and `lady-luminosity-loop-comet` (step 6) exhaust
every ready rune for floating Energy before Sacrifice's kill lets Ekko's Deathknell ready them. So
Sacrifice is paid before the kill, and the readied runes pay the next card. `ledros-bird-power-discount`
(step 4) takes the Power off with the number of bodies chosen for the kill, and the cost is set
before it is paid. The Birds from the Dredgers' Deathknells arrive at step 5, after Ledros is paid,
and wait for the next Ledros. The other entries spend what the death produces (draws, a
Deathknell's discard-and-draw, a returned unit, Zaun Punk's kill of an enemy gear) only after the
card is paid.

## Verdicts, one line per entry

- `kharox-sanction-burn` — HOLDS (Q1: plays an unnamed unit from the opponent's trash; nothing reads its player's deck)
- `kharox-tornado-warrior-pack` — HOLDS (Q1: same)
- `mobilize-grumpy-rockbear-rune-count` — HOLDS (Q2: draws only when its own channel fails; no Seraphic Wyvern)
- `catalyst-of-aeons-stormclaw-refill-or-cantrip` — HOLDS (Q2: same)
- `atakhan-harnessed-dragon-sacrifice` — HOLDS (Q4: no trash banish; the discount reads the killed unit, still on the board while the cost is paid)
- `mirror-image-reflection-atakhan-printed-cost` — HOLDS (Q4: same; the copied cost is 206's own example)
- `shady-spectacles-baron-copy` — HOLDS (Q8, Q9: Baron is already on the board)
- `baron-pit-illaoi-third-battlefield-holds` — HOLDS (Q8, Q9: the Pit entry is 369.3's replacement; step 3's "played there" is loose wording, and Contested stands by 190.3.a)
- `baron-pit-fae-porter-reach-from-anywhere` — HOLDS (Q8, Q9: enters at the Pit; needs no ready entry or play-location discount)
- `twilight-reveler-svellsongur-stellacorn-draw` — HOLDS (Q11: no exhaust trigger in the entry)
- `desert-call-vi-sand-soldier-plaza` — HOLDS (Q11: same)
- `yasuo-stellacorn-svellsongur-draw` — HOLDS (Q11: same)
- `azir-ascendant-stellacorn-draw` — HOLDS (Q11: same)
- `charm-evacuate-conquer` — HOLDS (Q13: no applied move cost; the destination is a base)
- `teemo-strategist-rabadons-deathcrown-bonus-kill` — HOLDS (Q13: no applied move cost; Contested goes by the moved unit's controller)
- `charm-nasus-evacuation-conquer` — HOLDS (Q13: no applied move cost)
- `mystic-reversal-charm-free-reaim` — HOLDS (Q13: no applied move cost)
- `possession-action-defender-flip` — HOLDS (Q17–Q18: needs only the control change the FAQ confirms)
- `unyielding-spirit-challenge-unit-damage` — NOT TOUCHED (Challenge is not in the article)
- `heisho-challenge-deflect-off` — NOT TOUCHED (same)

18 HOLD, 2 NOT TOUCHED, 0 CHANGES.

## Status and class changes

None. No entry's status, class, steps or `rulesVersion` moves. No entry gains a FAQ citation in
`sources`. The design cites the FAQ where an entry rests on an answer, and none of the 20 does: each
holds on the Core Rules paragraph it already cites, and the FAQ agrees with that paragraph. The first
entry that plays one of the FAQ's Radiance cards is the one that will rest on it.
