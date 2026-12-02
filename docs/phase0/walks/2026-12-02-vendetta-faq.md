# 2026-12-02 — the Riftbound Vendetta Rules FAQ (2026-08-14) against the catalogue: 134 verified entries re-read (#748)

Issue #748. Riot published the **Vendetta Rules FAQ and Clarifications** on 2026-08-14:
https://playriftbound.com/en-us/news/rules-and-releases/vendetta-rules-faq-and-clarifications/. It was read on 2026-12-02
(curl of the page, then its `__NEXT_DATA__` page data) and is pasted whole in `data/Riftbound-FAQ-Vendetta-2026-08-14.txt`,
one sentence per line. Line numbers below are that file's. The article states its own precedence (lines 20–22):

> The FAQ is a collection of official rulings.
> In places where the FAQ differs from the Core Rules Document, the FAQ takes precedence.
> When a new Core Rules Document is released, it will take precedence over any points that differ from this document.

The FAQ explains the Vendetta rules update, and the paragraph numbers in its "Relevant Rules" lines are those of the
2026-07-16 Core Rules. That edition is older than the FAQ, so where the two differ the FAQ wins. The 2026-10-09 edition is
newer, so where an answer differs from it the Core wins and the answer is **superseded**. Where 2026-10-09 agrees or is
silent, the answer is in force. The Radiance FAQ (2026-10-26) outranks 2026-10-09; each pass searched
`data/Riftbound-FAQ-Radiance-2026-10-26.txt` for its questions' cards and topics, and the one place it speaks (Baron
Nashor's replacement effect, Q27) it agrees. An entry walked on 2026-07-16 is read against that edition, and every other
entry against 2026-10-09; whether a ruling is in force is decided against 2026-10-09. So an entry pinned to 2026-07-16 that
contradicts an answer 2026-10-09 agrees with is CHANGES. "C10" and "C07" below mean
`data/Riftbound-Core-Rules-2026-10-09.txt` and `data/Riftbound-Core-Rules-2026-07-16.txt`.

Each question gets its ruling, its cards, the Core paragraphs it cites or rests on in both editions, and the verified
entries that use those cards. Each entry gets one verdict per question: **HOLDS** (the ruling reaches the entry and its
steps agree), **CHANGES** (a step breaks on a ruling still in force), **NOT TOUCHED** (the card is named but the ruling does
not reach the entry's use) or **SUPERSEDED** (the ruling reaches the entry, C10 or Riot's current card text replaces it, and
the entry follows the replacement). This PR edits no entry. A CHANGES goes to the thinker as a finding, and the entry is
fixed in its own issue (the re-scope of 2026-12-02 on #748). `notable[i]` counts from 0, as jq indexes
`prerequisites.notable`; step k counts from 1, as the entries number their steps, so it is `steps[k-1]`.

The re-read was split across five reading passes over disjoint questions (A: Shady Spectacles and Svellsongur, Q8–Q10;
B: play locations, finalization, naming and linked instructions, Q2, Q13, Q14, Q17, Q23, Q34; C: Heimerdinger, play
restrictions, Temporal Breach, Heisho and kill attribution, Q24–Q27, Q30, Q32, Q33; D1: Abandon, Mel, Rebuttal, combat
damage assignment, Hwei and Swain, Q1, Q3–Q7, Q11, Q12, Q18, Q19; D2: Gangplank, swaps, Profiteer, layer snapshots, Kayle and Renekton, Q15, Q16, Q20–Q22, Q28, Q29, Q31). Every quote in a "Reaches" bullet was
then checked by script against the entry's own text in `data/combos.json` and the FAQ line it names, and each CHANGES and
SUPERSEDED was checked again by hand against the card text and the rule.

One answer is superseded: Q7's lines 126–130, that Rebuttal may remake any subset of a spell's choices, which C10 753
replaces with remaking all of them. Every other answer agrees with C10 or is on a point C10 is silent on, and stands. One
answer overrules an older FAQ rather than the Core: Q9's line 175 reverses the Spiritforged FAQ's line 517 on Aphelios and
Svellsongur. Two answers promise a future rules update, line 138 (Q7) and line 340 (Q20, swapped Might). C10 rewrote 751
to 754 and added 434.1.d ("If the attributes being swapped are Units’ Mights, this effect is the equivalent to giving
those units a Might increasing effect and a Might decreasing effect respectively."), but whether either is the promised
update is UNVERIFIED.

## What was counted

- **34 questions.** The article asks its questions in 34 bold paragraphs (the file does not mark them; they start at lines
  43, 55, 74, 91, 103, 117, 124, 142, 155, 183, 195, 210, 224, 236, 261, 274, 284, 300, 317, 327, 346, 364, 377, 390, 421,
  431, 448, 476, 486, 501, 512, 527, 544 and 556). They hold 57 question sentences, and
  `grep -c '?' data/Riftbound-FAQ-Vendetta-2026-08-14.txt` prints `57`: every line with a question mark is in one of those
  34 paragraphs. The page's rich text is 5,987 words, and the file's article text is that rich text character for
  character with whitespace and the layout markers of its header ignored (checked 2026-12-02).
- **62 card names, 74 base codes.** Every card whose `data/cards.json` name occurs in the article, matched whole-word and
  case-sensitive, plus three the article names in another form: Aphelios, Exalted (lines 156–179 say "Aphelios"), Azir,
  Ascendant (lines 183–184 spell it "Ascendent") and The Academy (line 568, "the Academy"). Three hits are left out: Buff
  (`UNL-T04`), which line 571 uses as the name of a game action; the Recruit token (`VEN-T04`), filler in the Q32 example
  (line 527); and Vilemaw (`UNL-060`), whose only hits are inside "Vilemaw's Lair". Names the article uses that match no
  card ("Illaoi", "Locke", "Lingering Tentacles", "the red Kai'Sa") add no code.

| Card name | Base codes | FAQ lines |
|---|---|---|
| Abandon | `UNL-131` | 43, 48, 103, 106, 110, 112, 117 |
| Akali, Deadly Weapon | `VEN-021` | 377 |
| Akali, Silent | `VEN-038` | 284, 288 |
| Akshan, Mischievous | `SFD-109` | 155 |
| Aphelios, Exalted | `RAD-179` `SFD-049` `SFD-224` | 156, 160, 175, 179 |
| Astral Heron | `VEN-044` | 421, 425 |
| Azir, Ascendant | `SFD-050` | 183, 184 |
| Azir, Sovereign | `SFD-177` | 55, 58, 61, 62 |
| Back Off | `UNL-042` | 348, 352, 355, 356 |
| Baron Nashor | `UNL-147` `UNL-238` | 463, 465 |
| Baron Pit | `UNL-T01` | 464, 466 |
| Battering Ram | `SFD-012` | 302, 305, 309, 311 |
| Blast Cone | `UNL-133` | 346, 351, 354 |
| Crumbling Sands | `VEN-039` | 224, 228, 229 |
| Defender of Tomorrow | `VEN-149` `VEN-194` | 390, 393, 404, 408 |
| Dragon Form | `VEN-116` | 486, 492, 495 |
| Dragon Roost | `VEN-157` | 431, 432, 448, 449, 456, 457, 461, 468 |
| Elder Dragon | `UNL-118` | 431, 544 |
| Fallen Feline | `VEN-132` | 236, 239, 241, 243, 245 |
| Fizz, Trickster | `SFD-140` | 51 |
| Flash | `OGS-011` | 284, 582 |
| Gangplank, Naval | `VEN-086` `VEN-181` | 327, 329, 346, 358, 364 |
| Grand Duelist | `SFD-205` `SFD-251` | 487 |
| Heimerdinger, Inventor | `OGN-111` | 390, 415 |
| Heisho, Shell of the World | `VEN-158` | 527, 532 |
| Hextech Ray | `OGN-009` | 544 |
| Hidden Blade | `OGN-213` | 377, 566, 567, 568, 579, 582, 585, 588, 590 |
| Hostile Takeover | `SFD-202` | 501 |
| Hwei, Brooding Painter | `UNL-080` | 210, 215 |
| Iascylla | `UNL-050` | 55, 57, 60, 66, 68, 382 |
| Icathian Rain | `OGN-248` | 527 |
| Immortal Phoenix | `OGN-037` | 544, 545, 549, 551, 552 |
| Imperial Decree | `OGN-221` | 544, 549, 551 |
| Irelia, Fervent | `SFD-057` `SFD-225` `VEN-174` | 527 |
| Kai'Sa, Evolutionary | `OGN-112` | 51 |
| Kayle, Justified | `VEN-134` `VEN-185` | 261 |
| Ki Barrier | `VEN-126` | 195, 198, 203 |
| Lotus Trap | `UNL-013` | 195, 199 |
| Mageseeker Warden | `OGN-070` | 467 |
| Matriarch of War | `VEN-153` `VEN-196` | 476, 479 |
| Mel, Newly Awakened | `VEN-069` | 74, 79, 91, 96, 103, 109, 117, 342 |
| Moonfall | `UNL-198` | 74, 83 |
| Patched Porobot | `VEN-058` | 210, 317 |
| Perched Grimwyrm | `SFD-015` | 440, 442, 448, 455, 456, 457, 458, 461 |
| Profiteer | `VEN-082` | 476, 479, 512 |
| Ravenbloom Student | `OGN-103` | 300, 305, 307, 308 |
| Rebuttal | `VEN-152` | 117, 119, 121, 124, 301 |
| Renekton, Brute | `VEN-092` `VEN-177` | 512 |
| Ride the Wind | `OGN-173` | 556 |
| Rockfall Path | `SFD-216` | 441, 442 |
| Shady Spectacles | `VEN-137` | 142, 146, 147, 155, 163, 169, 171, 178, 183, 184 |
| Smite | `UNL-007` | 588 |
| Star-Crossed | `UNL-128` | 284, 566 |
| Stupefy | `OGN-095` | 91, 96, 98, 301, 308, 310, 317, 364, 370, 486, 488, 494, 513 |
| Svellsongur | `SFD-059` | 163, 165, 167, 175, 176, 191 |
| Swain, Visionary | `VEN-065` `VEN-173` | 317 |
| Switcheroo | `SFD-145` | 327, 342 |
| Temporal Breach | `VEN-066` | 431, 501 |
| The Academy | `UNL-216` | 568 |
| Twisted Fate, Gambler | `OGN-200` | 216 |
| Vilemaw's Lair | `OGN-295` | 556, 571 |
| Zhonya's Hourglass | `OGN-077` | 585 |

- **134 verified entries.** On master `4dd2380`, 134 of the 748 verified entries have at least one `uses[].card` among
  those 74 bases. 51 are walked on 2026-07-16 and 83 on 2026-10-09. The re-read started on `1910386`, where the same
  command printed the same 134 ids in the same order, 62 on 2026-07-16 and 72 on 2026-10-09; #805 (`c28038a`) then moved
  seven of them to 2026-10-09 (`flash-gem-jammer-move-both-ways`, `gutter-palace-chaos-dials`,
  `rebuttal-mel-souls-reflection-offset-empower`, `renekton-dominus-double-conquer`, `vex-mocking-blast-cone-drag-and-tank`,
  `vi-ride-the-wind-double-conquer`, `yasuo-stellacorn-svellsongur-draw`). Their rows were read again against the merged
  text: every quote below is from the merged text, two Flash Gem Jammer quotes follow its renumbered paragraphs (143.2.b,
  458.3), and no verdict moved. `a6e434b` (#806) changed no data file. #808 (`587ce25`) added a 381.1 quote to the
  prerequisites of `flash-gem-jammer-move-both-ways` and `vex-mocking-blast-cone-drag-and-tank`, and #813 (`4dd2380`)
  moved four more to 2026-10-09 (`desert-call-vi-sand-soldier-plaza`, `gromp-arena-svellsongur-xp`,
  `heimerdinger-armory-plaza`, `kaisa-evolutionary-arena-spell`) with their paragraph numbers renumbered, and changed only
  the notes of `corina-svellsongur-plaza` and `reveler-svellsongur-jhin-infinite-power`. Their rows were read again: the
  census printed the same 134 ids in the same order, one quote follows a renumbered paragraph (Kai'Sa's step 5, 417.1.a),
  and no verdict moved. The command:

```
jq -r --arg b "OGN-009 OGN-037 OGN-070 OGN-077 OGN-095 OGN-103 OGN-111 OGN-112 OGN-173 OGN-200 OGN-213 OGN-221 OGN-248 OGN-295 OGS-011 RAD-179 SFD-012 SFD-015 SFD-049 SFD-050 SFD-057 SFD-059 SFD-109 SFD-140 SFD-145 SFD-177 SFD-202 SFD-205 SFD-216 SFD-224 SFD-225 SFD-251 UNL-007 UNL-013 UNL-042 UNL-050 UNL-080 UNL-118 UNL-128 UNL-131 UNL-133 UNL-147 UNL-198 UNL-216 UNL-238 UNL-T01 VEN-021 VEN-038 VEN-039 VEN-044 VEN-058 VEN-065 VEN-066 VEN-069 VEN-082 VEN-086 VEN-092 VEN-116 VEN-126 VEN-132 VEN-134 VEN-137 VEN-149 VEN-152 VEN-153 VEN-157 VEN-158 VEN-173 VEN-174 VEN-177 VEN-181 VEN-185 VEN-194 VEN-196" '($b|split(" ")) as $B | .combos[] | select(.status=="verified") | select(any(.uses[].card|ascii_upcase; . as $c | $B|index([$c]))) | .id' data/combos.json | wc -l
```

  It prints `134`, and the verdicts below have one line for each of those ids.
- **The errata are already in the data.** The one revised card text the FAQ prints, Astral Heron's (line 425), equals
  the `data/cards.json` text of `VEN-044` once its symbols are converted, and `data/errata.json` carries it as the
  2026-07-23 overlay (Q25). Every other answer is read against the card's current text in `data/cards.json`.

## The questions

### Q1. Abandon on a spell played for its Flow cost: "then banish it" and "then recycle it" (line 43)
Cards: `UNL-131 Abandon`, `OGN-112 Kai'Sa, Evolutionary`, `SFD-140 Fizz, Trickster`.

> What happens when you play Abandon on a spell that was played for its Flow cost? (line 43)
> It will be banished when it attempts to leave the chain. (line 45)
> “[T]hen banish it” in flow’s text is short for “if it would leave the chain after becoming a finalized chain item, and leaving the chain wasn’t instructed by its own execution, banish it instead.” (line 47)
> Abandon returns the countered card to hand after countering it, but for the purposes of flow’s “then banish it”, this is also leaving the chain. (line 48)
> No matter how it happens, as long as the flow spell leaving the chain wasn’t instructed by the execution of the spell itself, it will be banished. (line 49)
> This also applies to effects like Kai’Sa, Evolutionary from Origins, or Fizz, Trickster from Spiritforged. (line 51)

Core paragraphs (whitespace folded, pasted untruncated):
- C07 390.3.a (Core Rules 2026-07-16, line 3620): 390.3.a. Some Delayed Replacements take the form “then recycle it,” or “then banish it,” in reference to chain items being played by linked abilities or instructions. These are short for “if it would leave the chain after becoming a finalized chain item, and leaving the chain wasn’t instructed by its own execution, perform the specified game action instead.”
- C10 391.3.a (Core Rules 2026-10-09, line 4492): 391.3.a. Some Delayed Replacements take the form “then recycle it,” or “then banish it,” in reference to chain items being played by linked abilities or instructions. These are short for “if it would leave the chain after becoming a finalized chain item, and leaving the chain wasn’t instructed by its own execution, perform the specified game action instead.”
- C07 829.1.b (Core Rules 2026-07-16, line 7260): 829.1.b. It is functionally short for “You may play this from your trash for its flow cost. Then banish it.”
- C10 829.1.b (Core Rules 2026-10-09, line 8358): 829.1.b. It is functionally short for “You may play this from your trash for its flow cost. Then banish it.”
- C07 829.1.b.1 (Core Rules 2026-07-16, line 7262): 829.1.b.1. Banishing the spell in this way is a delayed replacement effect. If the spell would leave the chain after becoming a finalized chain item, and leaving the chain wasn’t instructed by its own execution, banish it instead. See rule 367. Replacement Effects for more information. See rule 389. Delayed Abilities for more information.
- C10 829.1.b.1 (Core Rules 2026-10-09, line 8360): 829.1.b.1. Banishing the spell in this way is a delayed replacement effect. If the spell would leave the chain after becoming a finalized chain item, and leaving the chain wasn’t instructed by its own execution, banish it instead. See rule 367. Replacement Effects for more information. See rule 390. Delayed Abilities for more information.

Verdict on the answer: AGREES with C10. 391.3.a is word for word C07 390.3.a (compared with the numbers removed), 829.1.b is identical in both editions, and 829.1.b.1 differs only in its cross-reference (C07 "See rule 389. Delayed Abilities for more information.", C10 "See rule 390. Delayed Abilities for more information."). FAQ 47 quotes the rule. C10 never names the card Abandon (the whole-word search for Abandon finds 0 lines; the one substring hit, line 1872, is the Abandoned Hall example), so no C10 paragraph speaks to the case. The test FAQ 48-49 applies is the paragraph's own: the return to hand is instructed by Abandon's execution, not by the Flow spell's own, so the delayed replacement still takes the card. This is the FAQ's reading of 390.3.a and nothing in C10 391.3.a contradicts it. The answer is in force. FAQ 51 extends it to "then recycle it" on Kai'Sa, Evolutionary and Fizz, Trickster; both card texts carry "Then recycle it." in `data/cards.json` (SFD-140 and OGN-112).

Reaches:
- `pack-of-wonders-fizz-spell-recursion`: HOLDS. Step 2: "then recycles it to the bottom of the deck" against FAQ line 51: "effects like Kai’Sa, Evolutionary from Origins, or Fizz, Trickster from Spiritforged". Fizz plays a spell out of the trash and recycles it, and FAQ 51 names Fizz among the "then banish it" and "then recycle it" effects. On the test FAQ 47 gives (the spell is recycled if it would leave the chain and its own execution did not instruct that), a spell that resolves and leaves the chain is recycled, which is what the step says. No step has the spell countered or taken (no counter, Abandon, Defy or Rebuttal appears in the steps, checked by search).
- `mel-matriarch-fizz-removal-chain`: HOLDS. Step 5: "Then recycle it." against FAQ line 51: "effects like Kai’Sa, Evolutionary from Origins, or Fizz, Trickster from Spiritforged". Step 5 repeats Fizz's printed text, and FAQ 51 says the delayed-replacement reading of "then banish it" also applies to Fizz's "then recycle it". The step gives the replayed spell no way to leave the chain except by resolving (no counter, Abandon, Defy or Rebuttal appears in the steps, checked by search), so the recycle stands.
- `kaisa-evolutionary-arena-spell`: HOLDS. Step 5: "The spell is recycled to the bottom of your deck (417.1.a)" against FAQ line 51: "effects like Kai’Sa, Evolutionary from Origins, or Fizz, Trickster from Spiritforged". FAQ 51 names Kai'Sa, Evolutionary as another "then recycle it" effect. The step has the replayed spell resolve and then be recycled, which is the delayed replacement of FAQ 47 applying; no step has it countered or taken (no counter, Abandon, Defy or Rebuttal appears in the steps, checked by search).
- `hall-of-legends-bloodharbor-double-ripper`: HOLDS. Step 3: "ignoring its Energy cost, then recycle it" against FAQ line 51: "effects like Kai’Sa, Evolutionary from Origins, or Fizz, Trickster from Spiritforged". The step is Fizz's own trigger text. FAQ 51 says the leaves-the-chain rule applies to it, and no step counters or takes the replayed spell (no counter, Abandon, Defy or Rebuttal appears in the steps, checked by search), so the recycle stands.
- `dark-child-abandon-guaranteed-counter`: HOLDS. Step 5: "it returns to their hand rather than their trash" against FAQ line 48: "Abandon returns the countered card to hand after countering it, but for the purposes of flow’s “then banish it”, this is also leaving the chain.". FAQ 45-49 change the outcome only when the countered spell was played for its Flow cost: it is then banished, not returned to hand. The step does not say how the target was played, and for a spell cast from hand FAQ 48 still has Abandon return it to hand, so the step stands. Notable[2] does bring in Flow decks and says "they may cast it again next turn" and that Abandon is "an upgrade for you" against them; for a Flow-played target FAQ 45 has it banished, not returned, so the mechanism there is not the one the notable gives (the conclusion survives, since the card is in neither hand nor trash). See the findings.
- `ravenbloom-diana-fizz-spell-stack`: HOLDS. Step 4: "and then recycles it to the bottom of your Main Deck (417.1.a)" against FAQ line 51: "effects like Kai’Sa, Evolutionary from Origins, or Fizz, Trickster from Spiritforged". Same reading: Fizz's replayed spell resolves and is recycled, as FAQ 47 and 51 describe (the step cites the recycle paragraph as 417.1.a). No step counters or takes the replayed spell (no counter, Abandon, Defy or Rebuttal appears in the steps, checked by search).

### Q2. Iascylla and Azir, Sovereign: where "this battlefield" is read (line 55)
Cards: `UNL-050 Iascylla`, `SFD-177 Azir, Sovereign`.

> Iascylla’s delayed trigger refers to the battlefield that she held. (line 57)
> Azir, Sovereign’s attack trigger refers to the battlefield where he is located. (line 58)
> Without that information being checked from the trigger condition, the “this battlefield” in Azir, Sovereign’s attack trigger will be checked when the triggered ability resolves. (line 62)
> If it resolves and he is not located at a battlefield, any instructions related to that battlefield will be ignored; otherwise, the battlefield he is currently located at will be used. (line 63)
> Comparatively, when a triggered ability refers to information from its trigger condition, that information is checked when the ability triggers and not on resolution. (line 65)
> In the case of Iascylla, her delayed trigger is linked with her hold effect, so the information from the trigger condition of the hold effect can be shared with the delayed trigger. (line 66)

Core paragraphs the FAQ cites (line 70: "Relevant Rules: 359.3.f.1., 359.3.f.2., 359.3.f.3., 359.3.f.3.b."), each pasted from both editions. The numbers did not change between C07 and C10 (`docs/rules-diff/2026-07-16-to-2026-10-09.md` lists 359.3.f.2 as changed at similarity 0.9; the others are not listed as changed). Note: `grep -n '^359\.'` does not find C10 359.3.f.3.b, because a form-feed (U+000C) opens its line (`grep -n -P '^\f359\.3\.f\.3\.b'` finds line 3683); the paragraph is there under the same number with the same text.

- C07 359.3.f.1 (line 2950) = C10 359.3.f.1 (line 3649), identical in both editions: "359.3.f.1. Some information used by abilities is referenced from the source of those abilities, or from one or more targets of a spell or ability. This can usually be recognized by the presence of words like “here,” “my,” or “its.”"
- C07 359.3.f.3 (line 2971) = C10 359.3.f.3 (line 3671), identical in both editions: "359.3.f.3. Some information used by triggered abilities is referenced from the trigger condition of the ability. This information is checked when the trigger condition is fulfilled. Example: Lillia, Fae Fawn reads “when I move from a location, play a 3 [M] Sprite token with Temporary there.” If Lillia moves to a battlefield, her triggered ability will be placed on the chain and it will note the location she moved from when it does so. If she moves to a non-board zone in reaction to the triggered ability on the chain, it will not affect where the Sprite token will be played when the triggered ability resolves."
- C07 359.3.f.3.a (line 2981) = C10 359.3.f.3.a (line 3681), identical in both editions: "359.3.f.3.a. In the case of a delayed triggered ability, the information is referenced when the triggered ability is created unless specified otherwise."
- C07 359.3.f.3.b (line 2984) = C10 359.3.f.3.b (line 3683), identical in both editions: "359.3.f.3.b. In the case of a linked ability that references information from a linked triggered ability, that information may be referenced from the trigger condition of the linked triggered ability if specified. Example: Iascylla reads “When I hold, at the start of your next Main Phase, you may move an enemy unit to this battlefield.” The “this battlefield” in her delayed triggered ability refers to the battlefield she held, and so will be referenced from the trigger condition, when the triggered ability is generated."
- C07 359.3.f.2.a (line 2967) = C10 359.3.f.2.a (line 3667), identical in both editions (C07 carries an invisible zero-width space, U+200B, that C10 lacks): "359.3.f.2.a. When a referent checks information on execution of the instruction related to a target, and that target isn’t legal, that referent will return “null” and all instructions related to it will be ignored."
- C07 359.3.f.2 (data/Riftbound-Core-Rules-2026-07-16.txt, line 2954): "359.3.f.2. Information referenced in an instruction in this way will be checked on execution of the instruction. Examples: ​ A player moves Yasuo, Remorseful to an occupied enemy battlefield and initiates combat there. In reaction to the Yasuo, Remorseful attack trigger, their opponent plays Fight or Flight from hidden targeting Yasuo, moving him back to base. When the attack trigger resolves, “here” is no longer the battlefield where combat is ongoing and the attack trigger mistargets. In reaction to a Yasuo, Remorseful attack trigger, an opponent plays Stupefy targeting Yasuo. When Yasuo’s attack trigger resolves, it will deal damage equal to his current Might of 5."
- C10 359.3.f.2 (data/Riftbound-Core-Rules-2026-10-09.txt, line 3653): "359.3.f.2. Information referenced in an instruction in this way will be checked on execution of the instruction, unless specified otherwise by the effect. Examples: A player moves Yasuo, Remorseful to an occupied enemy battlefield and initiates combat there. In reaction to the Yasuo, Remorseful attack trigger, their opponent plays Fight or Flight from facedown targeting Yasuo, moving him back to base. When the attack trigger resolves, “here” is no longer the battlefield where combat is ongoing and the attack trigger mistargets. In reaction to a Yasuo, Remorseful attack trigger, an opponent plays Stupefy targeting Yasuo. When Yasuo’s attack trigger resolves, it will deal damage equal to his current Might of 5."

Verdict on the answer: **AGREES** with C10. The FAQ (line 70) cites 359.3.f.1., 359.3.f.2., 359.3.f.3. and 359.3.f.3.b. for this answer: Azir's is lines 62-63 (checked when the triggered ability resolves; ignored if he is not at a battlefield) and Iascylla's is lines 57, 60 and 66 (information from the trigger condition is checked when the ability triggers). 359.3.f.1, 359.3.f.3 and 359.3.f.3.b are identical in C07 and C10 (shown above; 359.3.f.3.b names Iascylla); 359.3.f.2 is reworded in C10. The two C10 changes to f.2 ("unless specified otherwise by the effect" and "facedown" for "hidden" in the Fight or Flight example) do not touch either card. No FAQ erratum or revised card text is printed for this question; `data/cards.json` has `UNL-050` and `SFD-177` with no errata.

Reaches:
- `azir-sovereign-token-gather`: HOLDS. Step 4: "His attack trigger resolves: move any number of your token units there." against FAQ line 63: "If it resolves and he is not located at a battlefield, any instructions related to that battlefield will be ignored; otherwise, the battlefield he is currently located at will be used.". The entry is walked against C10. Step 3 walks Azir into the contested battlefield and step 4 resolves his attack trigger, moving the tokens "there". His trigger has no trigger-condition source for "this battlefield" (FAQ line 61), so the battlefield is read when the trigger resolves (FAQ line 62), and it is the one he stands at, which is where step 4 sends the tokens. What the FAQ adds is an opponent response that removes or moves Azir before the trigger resolves (no battlefield: the move is ignored; another battlefield: the tokens go there). The entry does not model such a response and no count depends on it.
- `iascylla-teemo-strategist-forced-defend`: HOLDS. Step 3: "At 316.4, that effect resolves: move an enemy unit to this battlefield." against FAQ line 57: "Iascylla’s delayed trigger refers to the battlefield that she held.". The entry is walked against C07, whose 359.3.f.3.b carries the same Iascylla example as C10 (identical text, shown above). Step 2 arms the delayed effect at the Hold and step 3 resolves it at 316.4: the "this battlefield" is the battlefield she held, noted when the delayed trigger was created (359.3.f.3.a), so step 3 moves the unit to the battlefield she held.
- `blast-cone-iascylla-responsible-move-stun`: HOLDS. Step 3: "At 316.4 that effect resolves: move an enemy unit to Iascylla's battlefield." against FAQ line 57: "Iascylla’s delayed trigger refers to the battlefield that she held.". The entry is walked against C10. "Iascylla's battlefield" in step 3 is the battlefield she held, which is the FAQ's reading of her delayed trigger (359.3.f.3.b, identical in both editions). Step 4 (the Blast Cone trigger) is a separate effect that fires on the resulting move and is not what the ruling is about.

### Q3. Moonfall with an Empowered Mel, Newly Awakened: one chosen unit gets -3 (line 74)
Cards: `UNL-198 Moonfall`, `VEN-069 Mel, Newly Awakened`.

> What happens when I play Moonfall choosing an enemy unit while I control an empowered Mel, Newly Awakened? (line 74)
> The chosen unit will be given -3 [M]. (line 76)
> All other enemy units at the chosen battlefield will be given -2 [M]. (line 77)
> Mel, Newly Awakened’s empowered ability is a replacement effect. (line 79)
> It replaces the event of a spell or ability you control giving a unit it chooses -[M]. (line 80)
> The event it replaces that with is the spell or ability giving an additional -1 [M]. (line 81)
> Although Moonfall gives -[M] to multiple units, only one of them is chosen, and thus the only event that is eligible to be replaced is the chosen unit being given -2 [M]. (line 83)
> It will be replaced with that unit being given -3 [M]. (line 84)
> The events of the other units being given -[M] will not be affected by this replacement effect. (line 85)
> Relevant Rules: 370.1., 370.1.b. (line 87)

Core paragraphs (whitespace folded, pasted untruncated):
- C07 370.1 (Core Rules 2026-07-16, line 3096): 370.1. Replacement Effects apply to any event or instruction that qualifies for their application. A Replacement Effect will specify the circumstances by which an event or instruction will qualify to be replaced.
- C10 370.1 (Core Rules 2026-10-09, line 3806): 370.1. Replacement Effects apply to any event or instruction that qualifies for their application. A Replacement Effect will specify the circumstances by which an event or instruction will qualify to be replaced.
- C07 370.1.b (Core Rules 2026-07-16, line 3133): 370.1.b. When a Replacement Effect applies, it replaces the qualifying event with one or more Game Actions or events, or the qualifying instruction with another instruction.
- C10 370.1.b (Core Rules 2026-10-09, line 3843): 370.1.b. When a Replacement Effect applies, it replaces the qualifying event with one or more Game Actions or events, or the qualifying instruction with another instruction.

Verdict on the answer: AGREES with C10. 370.1 and 370.1.b carry the same number and the same words in both editions (compared with the numbers removed), and FAQ 79-85 applies them. The answer is in force. UNL-198 Moonfall in `data/cards.json` reads "Choose a battlefield where you have units. You may move up to one enemy unit to that battlefield. Then give enemy units there -2 Might this turn.". The card's only unit choice is "up to one enemy unit" to move, which is the "chosen unit" FAQ 74 and 79 speak of (a reading: the FAQ prints no revised Moonfall text).

Reaches:
- `mel-matriarch-fizz-removal-chain`: HOLDS. Step 6: "and -3 while Mel, Newly Awakened is [Empowered]" against FAQ line 76: "The chosen unit will be given -3 [M].". The legend (VEN-151 Soul's Reflection) has an ability that gives one chosen unit -2 Might (card text in `data/cards.json`: "Give a unit at a battlefield -2 Might this turn."). With VEN-069 Mel, Newly Awakened Empowered the replacement makes it -3 for that one chosen unit, which is FAQ 76 and 84, and the step says exactly that. The legend's cost reads "Disempower me", which is the legend's own state, and the entry's notable[4] says Mel must be [Empowered] for the -1.
- `blast-cone-moonfall-forced-attacker`: NOT TOUCHED. Step 2: "then give enemy units there -2 Might this turn" against FAQ line 77: "All other enemy units at the chosen battlefield will be given -2 [M].". The entry casts Moonfall with no Mel, Newly Awakened on the board (VEN-069 is not in uses and no Mel appears anywhere in its text), so the replacement effect that FAQ 76-85 explains never applies; without it every enemy unit takes the printed -2, which FAQ 77 also says for the unchosen units.

### Q4. Stupefy with an Empowered Mel, Newly Awakened: -2, to a minimum of 1 (line 91)
Cards: `OGN-095 Stupefy`, `VEN-069 Mel, Newly Awakened`.

> What about casting Stupefy while I have an empowered Mel, Newly Awakened? (line 91)
> The chosen unit will be given -2 [M], to a minimum of 1 [M]. (line 93)
> If it was 2 [M], it will become 1 [M]. (line 94)
> In the case of Stupefy, Mel, Newly Awakened replaces the event of Stupefy giving -1 [M] with it giving -2 [M] instead. (line 96)
> However, a replacement effect that replaces an event modified by the game effect that generated that event will inherit any of those modifications. (line 97)
> In this case, Stupefy modifies the “give -1 [M]” game action and thus event with “to a minimum of 1 [M].” (line 98)
> The replaced event will inherit the same modification. (line 99)
> Relevant Rules: 375. (line 101)

Core paragraphs (whitespace folded, pasted untruncated):
- C07 375 (Core Rules 2026-07-16, line 3235): 375. If an event that a Replacement Effect applies to would be modified by the Game Effect that generated that event, or the results of that event would be modified by a Game Action from a linked ability that references the replaced event, the Replacement Effect will inherit those modifications. Example: Treasure Hunter reads “When I move, play a Gold gear token exhausted.” A Replacement Effect that says “if you would play a token gear, play that token and an additional copy instead” is applied to the event of the Gold gear token being played. The additional copy will also be exhausted, as it inherits the “exhausted” modification. Example: Another Replacement Effect says “if you would play a token, draw 1 instead.” The modification from Treasure Hunter’s ability cannot apply, so we ignore it. Example: A spell reads “play a ready 3 [M] Mech token. Then do this: Give it Temporary.” A Replacement Effect that says “if you would play a unit token, play that token and a 1 [M] Recruit token instead” is applied to the event of the Mech token being made. The Recruit token enters ready and is given Temporary.
- C10 375 (Core Rules 2026-10-09, line 3970): 375. If an event that a Replacement Effect applies to would be modified by the Game Effect that generated that event, or the results of that event would be modified by a Game Action from a linked ability that references the replaced event, the Replacement Effect will inherit those modifications. Example: Treasure Hunter reads “When I move, play a Gold gear token exhausted.” A Replacement Effect that says “if you would play a token gear, play that token and an additional copy instead” is applied to the event of the Gold gear token being played. The additional copy will also be exhausted, as it inherits the “exhausted” modification. Example: Another Replacement Effect says “if you would play a token, draw 1 instead.” The modification from Treasure Hunter’s ability cannot apply, so we ignore it. Example: A spell reads “play a ready 3 [M] Mech token. Then do this: Give it Temporary.” A Replacement Effect that says “if you would play a unit token, play that token and a 1 [M] Recruit token instead” is applied to the event of the Mech token being made. The Recruit token enters ready and is given Temporary.

Verdict on the answer: AGREES with C10. 375 is identical in both editions (compared with the numbers removed). The answer is in force. OGN-095 Stupefy reads "Give a unit -1 Might this turn, to a minimum of 1 Might. Draw 1." in `data/cards.json`, which is the modification FAQ 98 says the replaced event inherits.

Reaches:
- `garen-fiora-malzahar-facebreaker-recruits`: NOT TOUCHED. Step 1: "Stupefy Garen: 4 Might this turn." against FAQ line 93: "The chosen unit will be given -2 [M], to a minimum of 1 [M].". Stupefy is cast on Garen himself for its printed -1 (the OGN-095 use note: "On Garen himself, so that 4 → 5 at Trifarian War Camp is a fresh crossing every pass."), and no Mel, Newly Awakened is in the entry (checked by search), so the replaced -2 and its inherited "minimum of 1" never arise.
- `mel-matriarch-fizz-removal-chain`: NOT TOUCHED. Step 6: "and -3 while Mel, Newly Awakened is [Empowered]" against FAQ line 93: "The chosen unit will be given -2 [M], to a minimum of 1 [M].". Mel is in the entry but Stupefy is not, and the legend's ability reads "Give a unit at a battlefield -2 Might this turn" with no "to a minimum of" clause, so there is no modification for the replacement to inherit (375); only the Q3 reading (-2 becomes -3) applies.
- `jae-medarda-choose-draw`: NOT TOUCHED. Step 2: "Play Stupefy for 1 Energy, choosing JAE as the unit that gets -1 Might." against FAQ line 93: "The chosen unit will be given -2 [M], to a minimum of 1 [M].". The step uses Stupefy for the choose trigger and no Mel is in the entry, so the replaced -2 does not apply; the step says -1, which is right without Mel.
- `scorn-of-the-moon-showdown-energy`: NOT TOUCHED. Step 5: "a unit gets -1 Might this turn and you draw 1" against FAQ line 93: "The chosen unit will be given -2 [M], to a minimum of 1 [M].". Stupefy is the Energy sink in a showdown; no Mel is in the entry, so the ruling on the replaced -2 does not reach it.
- `prodigal-explorer-two-choices-draw`: NOT TOUCHED. Step 2: "it takes -1 Might this turn (to a minimum of 1) and you draw 1" against FAQ line 93: "The chosen unit will be given -2 [M], to a minimum of 1 [M].". The step already states Stupefy's own "to a minimum of 1"; with no Mel in the entry the -2 replacement never applies, so FAQ 93-99 does not reach it.
- `abandoned-hall-stupefy-swing`: NOT TOUCHED. Step 3: "choosing the biggest attacker: it takes -1 Might this turn" against FAQ line 93: "The chosen unit will be given -2 [M], to a minimum of 1 [M].". Stupefy shrinks an attacker for the Hall line; no Mel is in the entry, so the -2 replacement does not apply.

### Q5. Abandon against a spell of an Empowered Mel, Newly Awakened: it resolves to no effect (line 103)
Cards: `UNL-131 Abandon`, `VEN-069 Mel, Newly Awakened`.

> Speaking of Mel, can my opponent play Abandon on my spell while I control an empowered Mel, Newly Awakened? (line 103)
> They can play Abandon targeting your spell. (line 106)
> On resolution, they will Predict, but nothing else will happen. (line 107)
> Mel, Newly Awakened says “your spells and abilities can’t be countered.” (line 109)
> If the spell can’t be countered, Abandon will attempt to counter it and fail, and then it will replace the event of it being put in the Trash with it being returned to its owner’s hand. (line 110)
> However, that event never occurred, so there is nothing for the replacement effect to replace. (line 111)
> Thus, Abandon will resolve to no effect. (line 112)
> The replacement effect only functions within the limit of the resolution of the ability (it’s not a delayed replacement effect that specifies a duration), so even if the spell resolves later, it will go to the Trash as normal. (line 113)

Core paragraphs (whitespace folded, pasted untruncated):
- C07 370.1 (Core Rules 2026-07-16, line 3096): 370.1. Replacement Effects apply to any event or instruction that qualifies for their application. A Replacement Effect will specify the circumstances by which an event or instruction will qualify to be replaced.
- C10 370.1 (Core Rules 2026-10-09, line 3806): 370.1. Replacement Effects apply to any event or instruction that qualifies for their application. A Replacement Effect will specify the circumstances by which an event or instruction will qualify to be replaced.
- C07 425.1.a (Core Rules 2026-07-16, line 4243): 425.1.a. A card or ability that is Countered does nothing and is cleared from the chain.
- C10 426.1.a (Core Rules 2026-10-09, line 5170): 426.1.a. A card or ability that is Countered does nothing and is cleared from the chain.
- C07 425.1.a.1 (Core Rules 2026-07-16, line 4244): 425.1.a.1. Cards that are cleared from the chain in this way are placed in the trash.
- C10 426.1.a.1 (Core Rules 2026-10-09, line 5172): 426.1.a.1. Cards that are cleared from the chain in this way are placed in the trash.

Verdict on the answer: C10 SILENT. The FAQ prints no "Relevant Rules" line for this answer. Case-insensitive searches of C10 (`grep -n -i -F`): Rebuttal, Ki Barrier, Porobot, Moonfall and Ravenbloom occur nowhere; Abandon occurs once, as part of the Abandoned Hall example (line 1872; a whole-word search finds 0); Hwei, Fizz, Mel and Swain occur only in the tag list of 763.1 (lines 7431-7438); and "can’t be countered" (curly apostrophe) occurs once, in the Show Off example (line 8502). So no C10 paragraph speaks to an Abandon aimed at a spell that can't be countered. The nearest paragraphs are 370.1 (a replacement effect replaces an event, which is FAQ 111's "nothing for the replacement effect to replace") and 426.1.a / 426.1.a.1 above (a countered card is cleared from the chain and trashed), which the answer does not contradict. The answer is in force. UNL-131 Abandon and VEN-069 Mel, Newly Awakened in `data/cards.json` carry the texts the FAQ quotes ("Counter a spell. Return it to its owner's hand instead of putting it in their trash." and "Your spells and abilities can't be countered.").

Reaches:
- `mel-matriarch-fizz-removal-chain`: NOT TOUCHED. Step 6: "and -3 while Mel, Newly Awakened is [Empowered]" against FAQ line 109: "Mel, Newly Awakened says “your spells and abilities can’t be countered.”". The entry uses Mel for the extra -1 Might (its notable[4]) and its text never mentions a counter, Abandon or Rebuttal (checked by search), so the answer about an opponent's Abandon resolving to no effect does not reach its use of the card.
- `dark-child-abandon-guaranteed-counter`: NOT TOUCHED. notable[0]: "Dark Child therefore guarantees a counterspell on every opponent turn" against FAQ line 112: "Thus, Abandon will resolve to no effect.". The ruling is about Abandon aimed at a spell whose controller has an Empowered Mel; the entry has no Mel (checked by search) and its own notable[4] states its claim as castability ("the honest claim is 'the three counters in your deck are always castable'"), which the ruling does not change. The "guarantees a counterspell" wording of notable[0] is the one place a reader could over-read it (see the findings).

### Q6. Rebuttal against a spell of an Empowered Mel: gaining control is not countering (line 117)
Cards: `UNL-131 Abandon`, `VEN-069 Mel, Newly Awakened`, `VEN-152 Rebuttal`.

> How does it work if I cast Abandon while having an empowered Mel, Newly Awakened but they Rebuttal my spell? (line 117)
> In the case of Rebuttal, gaining control of a spell is not the same thing as countering that spell. (line 119)
> Effects that prevent spells being countered don’t prevent their controller from changing. (line 120)
> If Rebuttal is played choosing your spell, and they pay [A] during resolution of Rebuttal, they will gain control of it. (line 121)
> However, them not paying [A] does not mean the spell will be countered. (line 122)

Core paragraphs (whitespace folded, pasted untruncated):
- C07 425.1.b (Core Rules 2026-07-16, line 4246): 425.1.b. A card that is Countered is not considered to have been played for abilities that trigger on cards being played.
- C10 426.1.b (Core Rules 2026-10-09, line 5174): 426.1.b. A card that is Countered is not considered to have been played for abilities that trigger on cards being played.
- C10 135.2.b.7 (Core Rules 2026-10-09, line 842): 135.2.b.7. Instructions of a spell or ability may reference actions taken during Finalization. They will do so by checking whether “you” performed those game actions. These instructions check whether the game action was performed, not by whom. If another player gains control of the spell or ability after the game action was performed during finalization, it will still be considered true for the purposes of these instructions. Example: Rampage is a spell that reads “As you play this, you may pay [C] as an additional cost.” and “Choose a friendly unit and an enemy unit. If you paid the additional cost, give the friendly unit +2 [Might] this turn. They deal damage equal to their Mights to each other.” If another player gains control of Rampage, although they are not the one who paid the cost, the “if you paid the additional cost,” condition will still be fulfilled. Example: Back Off is a spell that reads in part “If you played this from your hand, draw 1.” On resolution, Back Off checks if it was played from hand. If another player gained control of Back Off, as long as the card was played from hand, the condition will be true and the controller of the spell will draw 1.

Verdict on the answer: C10 SILENT. The FAQ prints no "Relevant Rules" line. C10 426.1.b above (identical to C07 425.1.b) is about a countered card not counting as played; no paragraph of either edition speaks to gaining control of a spell under a can't-be-countered effect. A search for "gain(s/ed/ing) control of" finds exactly one hit about a spell, chain item or ability in C10, 135.2.b.7 (lines 845-857; none in C07). Paragraph 135.2.b.7 is about instructions printed on the spell itself that check whether "you" performed Finalization actions: they check that the action was performed, not by whom, and if another player gains control after finalization they stay true (its examples are Rampage and Back Off). It does not name Rebuttal, countering or can't-be-countered. The answer is in force. VEN-152 Rebuttal in `data/cards.json` reads "Choose a spell with Energy cost no more than :rb_energy_4:.  You may pay :rb_rune_rainbow:. If you do, gain control of it and you may make new choices for it. Otherwise, counter it.", which is the card FAQ 119-122 describes.

Reaches:
- `mel-matriarch-fizz-removal-chain`: NOT TOUCHED. Step 6: "and -3 while Mel, Newly Awakened is [Empowered]" against FAQ line 119: "In the case of Rebuttal, gaining control of a spell is not the same thing as countering that spell.". The entry has no Rebuttal, no counter and no Abandon anywhere in its text (checked by search), so gaining control versus countering does not arise in it.
- `dark-child-abandon-guaranteed-counter`: NOT TOUCHED. Step 5: "Counter the spell" against FAQ line 117: "How does it work if I cast Abandon while having an empowered Mel, Newly Awakened but they Rebuttal my spell?". The step has the Dark Child player counter the opponent's spell with Abandon. The ruling is about a Rebuttal played on a spell of a player who has an Empowered Mel, and the entry has no Mel and no Rebuttal (checked by search), so it is not reached.
- `rebuttal-mel-souls-reflection-offset-empower`: HOLDS. Step 2: "either counter it or pay one rainbow to take it and re-choose its targets" against FAQ line 119: "In the case of Rebuttal, gaining control of a spell is not the same thing as countering that spell.". The step keeps the two outcomes of Rebuttal apart: counter it, or pay and take it. That is the FAQ's distinction (FAQ 119: gaining control is not countering). The entry's Mel is Mel, Defiant Soul (VEN-110), whose card text in `data/cards.json` has no "can't be countered" clause, so FAQ 120-122 (a can't-be-countered effect does not stop the control change, and not paying does not counter the spell) change no branch of the step.

### Q7. Rebuttal: which new choices can be made (line 124)
Cards: `VEN-152 Rebuttal`.

> What new choices can I make when I play Rebuttal and pay [A]? (line 124)
> You can choose any number of targets or modes to make new choices for. (line 126)
> The rest remain the same. (line 127)
> If you are remaking choices in this way, any choices you choose not to remake must be legal choices. (line 129)
> You can’t choose to have some but not all choices be legal choices. (line 130)
> Of course, you can always choose not to make new choices. (line 131)
> In that case, any of the current choices will remain in their current state, whether that state is illegal or not. (line 132)
> If a spell has some rules or requirements about the choices made for it, those apply regardless of who controls that spell. (line 134)
> For example, if a player plays a spell from face down, they must target game objects located at the battlefield the spell was played from unless the instructions of that spell indicate that a target must be chosen from some other location. (line 135)
> Gaining control of such a spell doesn’t change this requirement when making new choices for the spell. (line 136)
> We’ll look at shaping up this section in a future rules update. (line 138)

Core paragraphs (whitespace folded, pasted untruncated):
- C07 751.1 (Core Rules 2026-07-16, line 6290): 751.1. Making new choices in this way requires a player to choose Game Objects, players, zones, or modes that were previously not being chosen by the chain item.
- C07 753 (Core Rules 2026-07-16, line 6302): 753. When making new choices in this way, a player can choose any subset of the possible choices to remake, so long as doing so doesn’t lead to an illegal state.
- C10 753 (Core Rules 2026-10-09, line 7342): 753. When making new choices in this way, a player must choose to remake all choices made for a chain item, even if they choose to make the same choice that was previously made.
- C07 753.1 (Core Rules 2026-07-16, line 6305): 753.1. A player may not make new choices this way that would be illegal or that would lead to an illegal state, even if there are no other options.
- C10 753.1 (Core Rules 2026-10-09, line 7345): 753.1. A player may not make choices this way that would be illegal or that would lead to an illegal state, even if there are no other options.
- C07 753.2 (Core Rules 2026-07-16, line 6308): 753.2. A player may not choose to make new choices for a spell or ability if there aren’t legal choices that they could make in this way.
- C10 753.2 (Core Rules 2026-10-09, line 7348): 753.2. A player may not choose to make new choices for a chain item if there aren’t legal choices that they could make in this way. In such a case, the instruction to make new choices is negated.
- C10 753.3 (Core Rules 2026-10-09, line 7351): 753.3. Restrictions and requirements applied to a chain item will also apply to new choices made for that chain item in this way. Example: If a card is played from facedown, it gains the restriction that it can only target game objects at the battlefield it was played from unless its targeting is restricted in such a way that choosing a unit at that battlefield is impossible. If a player makes new choices for such a card, they must still choose from among objects at that battlefield.
- C07 754 (Core Rules 2026-07-16, line 6311): 754. If, as a result of new choices, the spell or ability targets a Game Object it previously did not target, any Targeting Effects of that Game Object will trigger as appropriate at that time.
- C10 754 (Core Rules 2026-10-09, line 7358): 754. If, as a result of new choices, the chain item targets a Game Object, even if it previously targeted the same Game Object, any Targeting Effects of that Game Object will trigger as appropriate.

Verdict on the answer: DIFFERS => SUPERSEDED for lines 126-130, in force for the rest. C07 753 lets a player choose "any subset of the possible choices to remake", which is what FAQ 126-130 explain; C10 753 requires remaking "all choices made for a chain item, even if they choose to make the same choice that was previously made", and deletes C07 751.1 (which required a choice that was previously not being chosen; `docs/rules-diff/2026-07-16-to-2026-10-09.md` lists "751.1 deleted" and "753 deleted ... [number reused]"). FAQ 138 says "We'll look at shaping up this section in a future rules update": C10 changes 753, 753.2 and 754, adds 753.3 and deletes 751.1, but whether Riot meant these as that promised shaping is UNVERIFIED. Lines 131-132 (you can always decline, since the card says "may") are not contradicted: C10 753.2 speaks only of there being no legal choices to make, and C10 is otherwise silent on declining. Lines 134-136 (face-down restriction) correspond to C10 753.3, which has the same face-down example with a differently worded exception. 750, 751, 752, 752.1 and 752.2 are identical in both editions (checked by text comparison), and 755 and 755.1 differ only in "spell or ability" becoming "chain item" (753.1 differs only by dropping "new").

Reaches:
- `rebuttal-mel-souls-reflection-offset-empower`: SUPERSEDED. Step 2: "pay one rainbow to take it and re-choose its targets" against FAQ line 126: "You can choose any number of targets or modes to make new choices for.". FAQ 126-130 let the player remake any subset of the choices; C10 753 replaces that with remaking all of them ("must choose to remake all choices made for a chain item, even if they choose to make the same choice"), and whether Riot meant that rewrite as the FAQ's promised "future rules update" is UNVERIFIED. The step makes no subset claim and says only that the targets are re-chosen, which reads the same under C10, so the entry already follows the replacement and nothing in it breaks.

### Q8. Shady Spectacles copies the printed traits, not the empowered status (line 142)

The question (line 142): "What happens if I choose to copy an empowered unit when I equip an unempowered unit with Shady Spectacles?"

> Being empowered is a status and is not copyable, thus the equipped unit will remain unempowered. (line 144)
> Shady Spectacles applies a copy effect to the equipped unit. (line 146)
> Copy effects copy the printed (or copied, if another copy effect has already been applied) traits of the unit being copied. empowered is a status, a temporary modification, and not part of the printed traits of the card, so it will not be copied by Shady Spectacles. (line 147)
> Whatever temporary modifications are applied to the unit as the copy effect is executed on that unit will be unaffected by the copy effect. (line 148)
> If the unit has Might increases or decreases, a buff, the empowered status, Temporary, attacker, defender, etc those will remain in place. (line 149)
> Relevant Rules: 477.1.b.1.b. (line 151)

Cards: `VEN-137 Shady Spectacles` (the only card `map.json` `.Q` gives for Q8). "Empowered" is a status, not a card. The FAQ prints no erratum or revised card text for this question: `data/cards.json` carries VEN-137 as "[Equip] :rb_energy_1::rb_rune_order: (:rb_energy_1::rb_rune_order:: Attach this to a unit you control.) As this is attached to a unit, choose another friendly unit. The equipped unit becomes a copy of that unit for as long as this is attached to it." and `data/errata.json` has no entry for it (`grep -c VEN-137 data/errata.json` is 0).

The FAQ cites 477.1.b.1.b (a C07 number). C07 text:

> C07 477.1.b.1.b. Copy effects will copy the copyable traits of a Game Object. By default, those are the printed traits of the Game Object. When a Game Object becomes a copy of something, its copyable traits are updated to the new traits it has received. Example: A player triggers Leblanc, Deceiver’s hold effect and plays a Reflection token, making it a copy of Honest Broker. That player then plays Mirror Image, targeting the Reflection token. When the Mirror Image Reflection token is played, it copies all of the copyable traits of the original Reflection token - which are currently those of Honest Broker which it is a copy of. That player will have three units named Honest Broker in play, two of which are token Copies with Temporary. (data/Riftbound-Core-Rules-2026-07-16.txt line 5453)

Its C10 mapping is `docs/rules-diff/2026-07-16-to-2026-10-09.md` line 328, "- **477.1.b.1.b** -> **479.1.b** (sim 0.71)", with line 62 "- **477.1.b.1** deleted (nearest 479.1.b, sim 0.35)". C10 text of the mapped paragraph and of the paragraphs around it:

> C10 479.1.b. When a Copy effect is applied to a Game Object, the traits specified by the Copy Effect replace or are added to the Copyable Traits of the Game Object being Copied as specified by the effect. If no traits are specified by a Copy Effect, all traits of the Game Object are replaced with those of the Copied Game Object. Example: A player triggers Leblanc, Deceiver’s hold effect and plays a Reflection token, making it a copy of Honest Broker. That player then plays Mirror Image, targeting the Reflection token. When the Mirror Image Reflection token is played, it copies all of the copyable traits of the original Reflection token - which are currently those of Honest Broker which it is a copy of. That player will have three units named Honest Broker in play, two of which are token Copies with Temporary. (data/Riftbound-Core-Rules-2026-10-09.txt line 6451)

> C10 479.1.b.1. The copyable traits of a Game Object are all of the printed—or if a copy effect is applied, copied—traits of that Game Object. In the case of a Token, they are the traits the token had when it was Created. Example: The copyable traits include the printed versions of the following traits: Name, Supertype, Type, Tags, Cost, Domain, Rules Text, Effect Text, Might, Might Bonus, Flavor Text, Art (data/Riftbound-Core-Rules-2026-10-09.txt line 6462)

> C10 479.1.c. Copyable traits of a Game Object are distinct from the actual traits of that Game Object, which may be modified by subsequent applied Layer effects. (data/Riftbound-Core-Rules-2026-10-09.txt line 6469)

> C10 446.1. Copying a Game Object is the act of adding or replacing some or all of the copyable traits of another Game Object with those of the Copied Game Object. (data/Riftbound-Core-Rules-2026-10-09.txt line 5921)

> C10 124.2. A Game Object can have any of the following statuses (non-exhaustive): Attached, Attacking, Buffed, Banished, Controlled, Defending, Empowered, Equipped, Exhausted, Facedown, Readied, Replaced, Revealed, Stunned, and any applied Layer effects. (data/Riftbound-Core-Rules-2026-10-09.txt line 502)

> C10 442.1.a. Empowered is a binary state. A Game Object is Empowered or it isn’t. (data/Riftbound-Core-Rules-2026-10-09.txt line 5816)

Verdict on the answer: AGREES. C10 479.1.b.1 defines the copyable traits as "the printed—or if a copy effect is applied, copied—traits" and its example list names Name, Supertype, Type, Tags, Cost, Domain, Rules Text, Effect Text, Might, Might Bonus, Flavor Text and Art, with no status; 124.2 lists Empowered among the statuses; 442.1.a calls Empowered a binary state. No C10 paragraph says "a status is not copyable" in those words (a line-level `grep -i status` piped to `grep -i "copy\|copied\|copyable"` over C10 prints nothing), so the answer rests on 479.1.b.1 and 124.2 together; it is in force. The Radiance FAQ (2026-10-26) has no line on Shady Spectacles, copying an empowered unit or the empowered status (`grep -n -i "shady\|empowered\|copy\|copied\|svellsongur\|akshan\|aphelios\|azir\|attach"` on the file prints only line 41, about copies of Neeko in a deck).

Reaches:
- `shady-spectacles-baron-copy`: HOLDS. Step 3: "The equipped body becomes a copy of him, every trait replaced, his Might included (479.1.b, 479.1.b.1)" against FAQ line 147: "Copy effects copy the printed (or copied, if another copy effect has already been applied) traits of the unit being copied. empowered is a status, a temporary modification, and not part of the printed traits of the card, so it will not be copied by Shady Spectacles.". The copy takes Baron Nashor's printed traits, Might included (C10 479.1.b.1's example list names Might), and no status. Baron Nashor's `data/cards.json` text has no [Empower], so there is no empowered state to leave behind, and the entry copies no status. The 14 is the copied 12 printed Might plus the +2 the original Baron's anthem gives the copy (step 3, 479.4), a modification from outside the copied traits (C10 479.1.c), so no number in the step moves.

### Q9. Shady Spectacles and Svellsongur are replacement effects: Attach, then Copy (line 155)

The question (lines 155-156): "What happens when my opponent’s Akshan, Mischievous steals my equipped Shady Spectacles?" "What happens if they want to copy Aphelios?"

> If it was attached to a unit, the equipped unit loses its copy effect. (line 158)
> Akshan will then become a copy of a friendly unit of his controller’s choice. (line 159)
> If he becomes a copy of Aphelios, his ability will not trigger. (line 160)
> As of the Vendetta rules update, we have clarified how effects like Shady Spectacles and Svellsongur work; they are replacement effects that replace the event of the equipment being attached to a unit with that event plus whatever their effect specifies. (line 163)
> In the case of Svellsongur, the resulting series of events will be: (line 165)
> > Attach → Copy the equipped unit’s text to Svellsongur’s effect text for as long as Svellsongur is attached (line 167)
> For Shady Spectacles, the resulting series of events will be: (line 169)
> > Attach → Choose a friendly unit and make the equipped unit a copy of that unit for as long as Shady Spectacles is attached (line 171)
> These events are not simultaneous. (line 173)
> The attach event executes first, and then whatever event is instructed by the replacement effect is executed. (line 174)
> Thus, the answer in the Spiritforged FAQ is no longer true: if you attach Svellsongur to Aphelios, he will not trigger twice. (line 175)
> Svellsongur doesn’t have the copied effect text when the attach event executes. (line 176)
> Similarly here, if Akshan nabs Shady Spectacles from an opponent, it will attach and then make him a copy. (line 178)
> If his controller chooses to make him a copy of Aphelios, it’s too late by that point for his new triggered ability to see the attachment event; it’s already been completed. (line 179)
> Relevant Rules: 369.1., 370.1.b.1., 370.1.a.2. (line 181)

Cards: `SFD-109 Akshan, Mischievous`, `VEN-137 Shady Spectacles`, `SFD-059 Svellsongur`, `RAD-179`/`SFD-049`/`SFD-224 Aphelios, Exalted` (`map.json` `.Q` for Q9: SFD-109, VEN-137, SFD-059, RAD-179, SFD-049, SFD-224). The FAQ prints no erratum or revised card text for this question; `data/errata.json` has no entry for any of these six codes (checked 2026-12-02, `grep -c` of each code is 0), and `data/cards.json` carries: VEN-137 "[Equip] :rb_energy_1::rb_rune_order: (:rb_energy_1::rb_rune_order:: Attach this to a unit you control.) As this is attached to a unit, choose another friendly unit. The equipped unit becomes a copy of that unit for as long as this is attached to it."; SFD-059 "[Equip] :rb_energy_1::rb_rune_calm: (:rb_energy_1::rb_rune_calm:: Attach this to a unit you control.) As this is attached to a unit, copy that unit's text to this Equipment's effect text for as long as this is attached to it."; SFD-109 "[Weaponmaster] You may pay :rb_rune_body::rb_rune_body: as an additional cost to play me. When you play me, if you paid the additional cost, move an enemy gear to your base. You control it until I leave the board. If it's an Equipment, attach it to me."; SFD-049 "When you attach an Equipment to me, choose one that hasn't been chosen this turn — • Ready 2 runes. • Channel 1 rune exhausted. • Buff a friendly unit.".

The FAQ cites 369.1, 370.1.b.1 and 370.1.a.2 (C07 numbers). C07 text:

> C07 369.1. A Replacement Effect can usually be identified by the presence of the terms “as,” “would,” or "instead." Example: Zhonya's Hourglass reads "The next time a friendly unit would die, kill this instead. Heal that unit, exhaust it, and recall it." This is a replacement effect that alters the execution of any Game Effect that would kill a friendly unit. Example: Undertitan is a unit that reads in part “As I’m revealed from your deck, [Add] [2].” This is a replacement effect that alters the execution of any Game Effect that reveals Undertitan from your deck. (data/Riftbound-Core-Rules-2026-07-16.txt line 3069)

> C07 370.1.b.1. In the case of Replacement Effects that describe a game action to occur “as” an event occurs, the described event is replaced by that same event plus the game action being performed. Example: Undertitan is a unit that reads in part “As I’m revealed from your deck, [Add] [2].” The event of Undertitan being revealed from your deck is replaced by Undertitan being revealed from your deck and adding [2] Energy to your Rune Pool. (data/Riftbound-Core-Rules-2026-07-16.txt line 3136)

> C07 370.1.a.2. An event can occur simultaneously with other events only when those events are all the result of the same Game Action or change in state occurring. Example: A spell reads in part “Kill up to two units at battlefields.” When that spell resolves, the units targeted are killed simultaneously because their deaths result from the same game action. Example: A spell reads in part “Kill a friendly unit. If you do, kill an enemy unit with no more Might than it.” When that spell resolves, the units are not killed simultaneously. There are two kill game actions being performed in the instructions of the spell. The friendly unit is killed first, followed by the enemy unit. (data/Riftbound-Core-Rules-2026-07-16.txt line 3121)

C10 text of the same three numbers (no move: `docs/rules-diff/2026-07-16-to-2026-10-09.md` has no line for 369.1, 370.1.a.2 or 370.1.b.1, and a whitespace-normalised comparison of the C07 and C10 texts is identical for all three, run 2026-12-02):

> C10 369.1. A Replacement Effect can usually be identified by the presence of the terms “as,” “would,” or "instead." Example: Zhonya's Hourglass reads "The next time a friendly unit would die, kill this instead. Heal that unit, exhaust it, and recall it." This is a replacement effect that alters the execution of any Game Effect that would kill a friendly unit. Example: Undertitan is a unit that reads in part “As I’m revealed from your deck, [Add] [2].” This is a replacement effect that alters the execution of any Game Effect that reveals Undertitan from your deck. (data/Riftbound-Core-Rules-2026-10-09.txt line 3780)

> C10 370.1.b.1. In the case of Replacement Effects that describe a game action to occur “as” an event occurs, the described event is replaced by that same event plus the game action being performed. Example: Undertitan is a unit that reads in part “As I’m revealed from your deck, [Add] [2].” The event of Undertitan being revealed from your deck is replaced by Undertitan being revealed from your deck and adding [2] Energy to your Rune Pool. (data/Riftbound-Core-Rules-2026-10-09.txt line 3846)

> C10 370.1.a.2. An event can occur simultaneously with other events only when those events are all the result of the same Game Action or change in state occurring. Example: A spell reads in part “Kill up to two units at battlefields.” When that spell resolves, the units targeted are killed simultaneously because their deaths result from the same game action. Example: A spell reads in part “Kill a friendly unit. If you do, kill an enemy unit with no more Might than it.” When that spell resolves, the units are not killed simultaneously. There are two kill game actions being performed in the instructions of the spell. The friendly unit is killed first, followed by the enemy unit. (data/Riftbound-Core-Rules-2026-10-09.txt line 3831)

The two paragraphs around them that matter to the order, C10 370.1.b and 370.1.c (both also in C07, 370.1.c at line 3144), and the one paragraph new in C10 for this block, 370.1.c.1 (listed under "new-only paragraphs" at `docs/rules-diff/2026-07-16-to-2026-10-09.md` line 2093):

> C10 370.1.b. When a Replacement Effect applies, it replaces the qualifying event with one or more Game Actions or events, or the qualifying instruction with another instruction. (data/Riftbound-Core-Rules-2026-10-09.txt line 3843)

> C10 370.1.c. Replacement Effects are applied before any qualifying event has actually occurred. (data/Riftbound-Core-Rules-2026-10-09.txt line 3854)

> C10 370.1.c.1. If the Replacement Effect of a Game Object applies to an event that involves that same Game Object while it is in a secret zone, it applies to and replaces such an event simultaneously with that event occurring instead. The replacing event still occurs in the order specified by the instruction that generated it, and the original event does not occur if it is replaced. Example: Nocturne, Horrifying reads in part “As you look at or reveal me from the top of your deck, you may banish me. If you do, you may play me for [A].” Because Nocturne’s replacement effect replaces an event that applies while he is in a secret zone, it applies to the event of him being looked at or revealed from the top of a player’s Main Deck simultaneously with that event occurring. Example: A card reads in part “If you would burn this, you may burn this and an additional card instead.” Because the replacement effect applies to the card while it is in a secret zone, it applies simultaneously with the event occurring. Another card reads “If a player would put a card into their trash from their Main Deck, banish it instead.” This replacement effect is active on the board, and thus applies before the qualifying event occurs. Because these replacement effects are applied at different timings, they are applied in order. The card will be banished first, and subsequently its replacement effect will have nothing to replace. (data/Riftbound-Core-Rules-2026-10-09.txt line 3856)

The copy and attach paragraphs that the repo's R36 notes cite (all C10), plus 725.1 and 725.2:

> C10 479.1.b.1. The copyable traits of a Game Object are all of the printed—or if a copy effect is applied, copied—traits of that Game Object. In the case of a Token, they are the traits the token had when it was Created. Example: The copyable traits include the printed versions of the following traits: Name, Supertype, Type, Tags, Cost, Domain, Rules Text, Effect Text, Might, Might Bonus, Flavor Text, Art (data/Riftbound-Core-Rules-2026-10-09.txt line 6462)

> C10 479.1.c. Copyable traits of a Game Object are distinct from the actual traits of that Game Object, which may be modified by subsequent applied Layer effects. (data/Riftbound-Core-Rules-2026-10-09.txt line 6469)

> C10 479.1.d. Effects for this layer can be identified by the phrase "copy" in the text. Example: Svellsongur is an Equipment that reads in part “As this is attached to a unit, copy that unit's text to this Equipment's effect text for as long as this is attached to it.” This is a copy effect that is applied in this layer. (data/Riftbound-Core-Rules-2026-10-09.txt line 6472)

> C10 479.3.c. Abilities of Effect Text of Attached cards are appended in this layer. (data/Riftbound-Core-Rules-2026-10-09.txt line 6510)

> C10 725.1. If an Attached card has a Passive or Replacement ability that applies during the process of Attaching or a Triggered ability that triggers off of Attaching, that text exists and can be processed as it Attaches. (data/Riftbound-Core-Rules-2026-10-09.txt line 7130)

> C10 725.2. If an Attached card has a Passive or Replacement ability that applies during the process of Detaching or a Triggered ability that triggers off of Detaching, that text exists and can be processed as it Detaches. (data/Riftbound-Core-Rules-2026-10-09.txt line 7134)

Verdict on the answer: AGREES on the cited paragraphs (C10 369.1, 370.1.a.2 and 370.1.b.1 are word for word the C07 text), and C10 is SILENT on the explicit Attach-then-Copy order. `grep -n Svellsongur` prints C10 line 6473 (the 479.1.d example) and nothing on C07; Shady Spectacles is named in neither Core, and neither Core says "Attach, then Copy" in words. What C10 gives are the premises: 369.1 makes "As this is attached to a unit, ..." a replacement effect ("as"); 370.1.b.1 replaces the attach by "that same event plus the game action being performed", naming the event first and the added action second (its example: "Undertitan being revealed from your deck and adding [2] Energy"); 370.1.a.2 makes two events simultaneous only when they are "the result of the same Game Action or change in state"; 479.1.d names Svellsongur's sentence a copy effect applied in its layer; 479.3.c appends the copied Effect Text of an Attached card in its own layer. The one C10 paragraph in this block that is not in C07 is 370.1.c.1 (new-only, `docs/rules-diff/2026-07-16-to-2026-10-09.md` line 2093). It is written for a Replacement Effect of a Game Object in a secret zone, and says of the replacing event "The replacing event still occurs in the order specified by the instruction that generated it". Svellsongur and Shady Spectacles are Equipment on the board when they attach, which is the board-active timing its example describes ("applies before the qualifying event occurs"), so I do not apply that sentence to them. Nothing in C10 puts the copy before or inside the attach event, so the answer is in force. UNVERIFIED: that any C10 paragraph states in words that the copy is a later event than the attach, and whether 370.1.c.1's "order specified by the instruction" sentence is meant to reach board-active replacements; the order is Riot's (line 174, "The attach event executes first, and then whatever event is instructed by the replacement effect is executed."), and it stands because C10 does not differ from it. The Radiance FAQ (2026-10-26) has no line on attach, Svellsongur, Shady Spectacles, Akshan or Aphelios (same `grep` as under Q8).

Reaches:
- `svellsongur-copy-hold`: HOLDS. Step 2: "Attach Svellsongur A to Ahri." against FAQ line 176: "Svellsongur doesn’t have the copied effect text when the attach event executes.". All three Svellsongur are attached before the Hold of step 5, and the copied lines are Ahri's 'When I hold, you score 1 point.' (OGN-066) and Blue Sentinel's static 'Your hold effects for holding here trigger an additional time.' (UNL-087, step 4). Neither triggers off an attach, so the copy arriving after the attach event costs the line nothing.
- `svellsongur-ornn-hold`: HOLDS. Step 2: "Play Svellsongur and Equip it to Ornn (1 Energy + 1 Calm Power)." against FAQ line 176: "Svellsongur doesn’t have the copied effect text when the attach event executes.". Svellsongur is on Ornn before the Hold of step 3. Ornn's text is 'When you play me or when I hold' (SFD-058), so only the hold half of the copy can fire, and the entry counts the copy at the Hold, not at the attach or at a play.
- `guardian-passage-svellsongur`: HOLDS. Step 1: "Equip Svellsongur to Guardian of the Passage." against FAQ line 176: "Svellsongur doesn’t have the copied effect text when the attach event executes.". The copy is 'When I hold, you may return a unit or gear from your trash to your hand.' (SFD-035), read at the Beginning-Phase Hold of step 2, after the attach.
- `azir-aphelios-attach`: NOT TOUCHED. Step 1: "Attach an Equipment to Aphelios: pick Ready 2 runes." against FAQ line 175: "if you attach Svellsongur to Aphelios, he will not trigger twice". The entry's Equipment is Eye of the Herald (SFD-153), and its uses are SFD-247, SFD-049 and SFD-153: no Svellsongur or Shady Spectacles, so no copy arrives after any attach. One trigger per attach is the count under either reading of FAQ 175, so the ruling does not reach the entry's use.
- `aphelios-jax-quickdraw-attach`: NOT TOUCHED. Step 1: "Play Doran's Shield (1E) with Quick-Draw: attach it to Aphelios — Ready 2 runes." against FAQ line 175: "if you attach Svellsongur to Aphelios, he will not trigger twice". The entry's uses are SFD-049, SFD-054, SFD-033 and SFD-193: no Svellsongur or Shady Spectacles, so Aphelios never carries a copied second instance and each attach gives one trigger, as the steps count.
- `twilight-reveler-svellsongur-stellacorn-draw`: HOLDS. Step 1: "Attach Svellsongur to Reveler A (1 Energy + 1 Calm Power)" against FAQ line 176: "Svellsongur doesn’t have the copied effect text when the attach event executes.". Svellsongur is on Reveler A from step 1 and 'When I attack, ready another friendly unit.' (VEN-020) is read at the step-3 attack, so the second instance exists by then. The step-6 count for Reveler B is a different matter (the Spiritforged Q17 finding already filed as #797), not a Q9 result.
- `shady-spectacles-baron-copy`: HOLDS. Step 3: "Choose Baron Nashor. The equipped body becomes a copy of him" against FAQ line 171: "Attach → Choose a friendly unit and make the equipped unit a copy of that unit for as long as Shady Spectacles is attached". The attach is paid and complete in step 2 and the choice and copy follow in step 3, which is the Attach, then Choose and copy order of FAQ 171. Nothing in the entry needs the copy to see the attach event, and the entry's notable[1] already says Baron Nashor's 'As you play me' effect does not transfer because nothing is being played.
- `steel-paws-svellsongur-might`: HOLDS. Step 3: "Play Svellsongur (3 Energy + 1 Calm Power) and attach it (1 Energy + 1 Calm Power)." against FAQ line 176: "Svellsongur doesn’t have the copied effect text when the attach event executes.". The copied text is the static '[Empowered][>] I have +7 Might.' (VEN-043), applied after the attach by 435.1.c as the step says; no trigger depends on the attach event, and the Empowered status it reads stays on Steel Paws (step 2).
- `corina-svellsongur-plaza`: HOLDS. Step 3: "Attach Svellsongur to Corina: 1 Energy + 1 Calm Power." against FAQ line 176: "Svellsongur doesn’t have the copied effect text when the attach event executes.". The doubled trigger is 'When I move to a battlefield, play three 1 Might Recruit unit tokens here.' (SFD-179), which fires on the Standard Move of step 5, after the attach. Her attach in step 3 is not a move, so no extra Recruits are claimed at the attach.
- `reveler-svellsongur-jhin-infinite-power`: HOLDS. Step 1: "Setup: attach Svellsongur to Reveler A (1 Energy + 1 Calm Power);" against FAQ line 176: "Svellsongur doesn’t have the copied effect text when the attach event executes.". Svellsongur is on Reveler A in the setup and the doubled 'When I attack, ready another friendly unit.' (VEN-020) fires on the attacks of steps 3 and 7, never on the attach.
- `desert-call-vi-sand-soldier-plaza`: HOLDS. Step 1: "Run reveler-svellsongur-jhin-infinite-power first:" against FAQ line 176: "Svellsongur doesn’t have the copied effect text when the attach event executes.". The entry attaches nothing itself: it runs the Reveler line first, in which Svellsongur is attached in the setup and read on later attacks, so Q9 changes nothing in it.
- `gromp-arena-svellsongur-xp`: HOLDS. Step 1: "Equip Svellsongur to Voracious Gromp (1 Energy + 1 Calm Power) and take Reckoner's Arena with him." against FAQ line 176: "Svellsongur doesn’t have the copied effect text when the attach event executes.". [Hunt 3] (UNL-100) fires on the Hold and conquer of steps 4 and 5, which come after the attach, so the second instance is present when it is read.
- `anivia-svellsongur-double-burn`: HOLDS. Step 1: "Equip Svellsongur to Anivia, Primal (1 Energy + 1 Calm Power)." against FAQ line 176: "Svellsongur doesn’t have the copied effect text when the attach event executes.". 'When I attack, deal 3 to all enemy units here.' (OGN-148) is read when she attacks in step 3, after the attach, so both instances are on the chain.
- `yasuo-stellacorn-svellsongur-draw`: HOLDS. Step 1: "Equip Svellsongur to Stellacorn Herder (1 Energy + 1 Calm Power). She now has 'When I move, draw 1' twice." against FAQ line 176: "Svellsongur doesn’t have the copied effect text when the attach event executes.". 'When I move, draw 1.' (SFD-048) fires on the moves of steps 2 and 3, after the attach. The attach is not a move, so no draw is claimed at it, and 'now has ... twice' is true once the copy has been made.
- `svellsongur-eminent-benefactor-gold`: HOLDS. Step 2: "Attach Svellsongur A, B and C to him." against FAQ line 176: "Svellsongur doesn’t have the copied effect text when the attach event executes.". All three are attached before the Hold of step 3, and 'When I hold, play two Gold gear tokens exhausted.' (SFD-152) is read at that Hold.
- `svellsongur-rumble-scrapper-mechs`: HOLDS. Step 2: "Attach Svellsongur A, B and C to him." against FAQ line 176: "Svellsongur doesn’t have the copied effect text when the attach event executes.". The copied statics ('Your Mechs have +1 Might', step 3) apply continuously once the copies exist and the hold trigger is read at step 4; nothing triggers off an attach.
- `svellsongur-traveling-merchant-discard`: HOLDS. Step 1: "Play Traveling Merchant (2 Energy) and attach Svellsongur A, B and C to it" against FAQ line 176: "Svellsongur doesn’t have the copied effect text when the attach event executes.". 'When I move, discard 1, then draw 1.' (OGN-185) fires on the step-2 move, after all three attaches.
- `svellsongur-ribbon-dancer-fiora-mass-ready`: HOLDS. Step 2: "Attach Svellsongur A, B and C to the Dancer" against FAQ line 176: "Svellsongur doesn’t have the copied effect text when the attach event executes.". 'When I move to a battlefield, give another friendly unit +1 Might this turn.' (SFD-038) fires on the step-3 move, after the attaches.
- `svellsongur-qiyana-victorious-modal`: HOLDS. Step 1: "Play Qiyana, Victorious (4 Energy + 1 Body Power) and attach Svellsongur A, B and C to her" against FAQ line 176: "Svellsongur doesn’t have the copied effect text when the attach event executes.". 'When I conquer, draw 1 or channel 1 rune exhausted.' (OGN-155) fires on the step-2 conquer, after the attaches.
- `yasuo-remorseful-svellsongur-nasus-conquer`: HOLDS. Step 1: "attach Svellsongur to Yasuo for 1 Energy + 1 Calm Power" against FAQ line 176: "Svellsongur doesn’t have the copied effect text when the attach event executes.". 'When I attack, deal damage equal to my Might to an enemy unit here.' (OGN-076) fires on the attack of step 3, after the attach, so Svellsongur's copy is on the chain with his own trigger.
- `forge-of-fluft-free-svellsongur`: HOLDS. Step 3: "attach the Svellsongur to whichever unit you want copied." against FAQ line 176: "Svellsongur doesn’t have the copied effect text when the attach event executes.". The payoff is a count of instances for any carrier (step 4) and the entry names no attach-triggered carrier, so it never counts a trigger on the Svellsongur's own attach. A Svellsongur moved by 435.1.f (step 5) attaches to the new carrier first and copies second (FAQ 176), so its copy is the new carrier's text once the move completes.
- `aphelios-forge-of-the-fluft-attach-cycle`: NOT TOUCHED. Step 4: "Pay the Sword's own [Equip] cost of one Calm rune and attach it to Aphelios. This time the attach lands on him, so his trigger fires." against FAQ line 179: "If his controller chooses to make him a copy of Aphelios, it’s too late by that point for his new triggered ability to see the attachment event; it’s already been completed.". The only Equipment is Soul Sword (UNL-039), which has no copy effect, so Aphelios's printed trigger sees the attach itself, exactly as the step says. FAQ 179 is about a trigger gained by a copy after the attach, which the entry never has.
- `akshan-mischievous-hexdrinker-stolen-gear`: HOLDS. Step 5: "If it is an Equipment, it attaches to him with no [Equip] cost paid (818.1 never applies to effect text)." against FAQ line 178: "Similarly here, if Akshan nabs Shady Spectacles from an opponent, it will attach and then make him a copy.". FAQ 178 is the same case, Akshan stealing an Equipment, and says it attaches; the step says it attaches to him, and it says nothing about a copy being present at that attach. The entry names no Shady Spectacles and counts nothing that a copy made after the steal would change; its notable[0] says carrier-dependent gear gains nothing from the Weaponmaster, which FAQ 179 ('too late by that point for his new triggered ability to see the attachment event') does not contradict.
- `riven-shattered-svellsongur-weaponmaster-pull`: HOLDS. Step 4: "the Svellsongur detaches from its old carrier (435.1.f) and attaches to Riven." against FAQ line 176: "Svellsongur doesn’t have the copied effect text when the attach event executes.". The payoff is her attack (step 5: 'Deal 2 to it for each Equipment attached to me.', VEN-041), read after the attach, and the count includes the attached Svellsongur because the attach is complete by then. Her [Weaponmaster] trigger fires on the play, before the copy, and the entry does not claim it doubles.

### Q10. Each copied instance is a separate ability; a reattach refreshes it (line 183)

The question (lines 183-185): "My Sand Soldier has Shady Spectacles equipped and is a copy of Azir, Ascendent." "What happens if I activate the copied Azir’s activatedability before detaching the Shady Spectacles and then attach them to the same Sand Soldier as a copy of the same Azir, Ascendent?" "Can I use the activated ability again?"

> You can. (line 187)
> Each instance of the copied ability is a different ability. (line 189)
> The game object remains the same throughout this whole process, so any temporary modifications will remain on the Sand Soldier as it transforms, but the copied rules text is an entirely new instance of the ability. (line 190)
> It is the same idea as Svellsongur’s copy of an ability being “refreshed” if Svellsongur is detached and then reattached to the same unit. (line 191)

Cards: `VEN-137 Shady Spectacles`, `SFD-050 Azir, Ascendant`, `SFD-059 Svellsongur` (`map.json` `.Q` for Q10: VEN-137, SFD-050, SFD-059). The Sand Soldier is a token, which the census does not map. The FAQ prints no erratum or revised card text; `data/errata.json` has no entry for VEN-137, SFD-050 or SFD-059, and `data/cards.json` carries SFD-050 as ":rb_rune_calm:: [Action] — Choose a unit you control. Move me to its location and it to my original location. If it's equipped, you may attach one of its Equipment to me. Use only once per turn.".

The FAQ prints no "Relevant Rules" line for this answer (lines 183-192 contain none), so there is no C07 number to map. The nearest C10 paragraphs, pasted for reference:

> C10 377.2.b. If an Activated Ability has a condition on “using” or “playing” it, that condition must be true in order to activate the ability in question. Example: Ultrasoft Poro reads “[E]: Play two 1 [M] Bird unit tokens with [Deflect]. Use this ability only while I'm at a battlefield.” In order to activate the ability, Ultrasoft Poro must be located at a battlefield. (data/Riftbound-Core-Rules-2026-10-09.txt line 4004)

> C10 386.1. Such Replacement Effects and Triggered Abilities will only be applied to the specified number of events each turn, or performed the specified number of times each turn. Once they have been performed that many times or been applied to that many events, they cannot trigger or be applied to a later event in the same turn. (data/Riftbound-Core-Rules-2026-10-09.txt line 4407)

> C10 435.1.f. Attaching a card to a new Top-Most Card will cause it to Detach from the card to which it is currently Attached. (data/Riftbound-Core-Rules-2026-10-09.txt line 5524)

> C10 435.1.g. Attaching a card to its current Top-Most Card will not have any effect. (data/Riftbound-Core-Rules-2026-10-09.txt line 5527)

> C10 725.1. If an Attached card has a Passive or Replacement ability that applies during the process of Attaching or a Triggered ability that triggers off of Attaching, that text exists and can be processed as it Attaches. (data/Riftbound-Core-Rules-2026-10-09.txt line 7130)

> C10 725.2. If an Attached card has a Passive or Replacement ability that applies during the process of Detaching or a Triggered ability that triggers off of Detaching, that text exists and can be processed as it Detaches. (data/Riftbound-Core-Rules-2026-10-09.txt line 7134)

Verdict on the answer: C10 SILENT. `grep -c -i refresh` prints 0 on C07 and 0 on C10. `grep -n -i instance` on C10 prints 383.1.b (instances of a trigger condition), 418.8 and 714-715 (instances of a Deal action or of Bonus Damage), 428.3.a (banishing), and the per-keyword paragraphs (805.4, 808.1.b.1, 808.2, 810.2, 811.4, 812.2, 815.2, 816.2, 817.2, 818.4, 819.2, 820.1.c.2, 820.3, 821.1.c.7, 821.1.d, 822.2, 826.5, 827.3, 829.1.c.3, 830.2, 831.1.d.1, 832.2, with their sub-paragraphs and examples); none says whether an instance of a copied ability is a separate ability or is refreshed by a detach and reattach. The nearest paragraphs are pasted above: 377.2.b speaks of a condition on "using" an Activated Ability and "the ability in question", 386.1 of Replacement Effects and Triggered Abilities limited to a number of events "each turn", and neither says how a copy of such an ability is counted. Nothing in C10 contradicts the answer, so it is in force. The Radiance FAQ (2026-10-26) has no line on Azir, Svellsongur or Shady Spectacles (`grep` as under Q8).

Reaches:
- `svellsongur-copy-hold`: HOLDS. Step 3: "B copies her printed line once" against FAQ line 189: "Each instance of the copied ability is a different ability.". Each Svellsongur's copy is its own instance of 'When I hold, you score 1 point.' (OGN-066), which is how the entry counts three on Ahri; the carrier's `data/cards.json` text has no "Use only once", "each turn" or exhaust-as-cost clause to copy, and no step detaches and reattaches, so the refresh of FAQ 191 never matters.
- `svellsongur-ornn-hold`: HOLDS. Step 3: "Ornn's printed trigger and the Svellsongur copy each resolve — two separate look-at-4s" against FAQ line 189: "Each instance of the copied ability is a different ability.". Two separate abilities, each resolving on its own, is the FAQ 189 reading; the carrier's `data/cards.json` text has no "Use only once", "each turn" or exhaust-as-cost clause to copy, and no step detaches and reattaches.
- `guardian-passage-svellsongur`: HOLDS. Step 2: "the printed trigger and the copy each return a unit or gear from trash" against FAQ line 189: "Each instance of the copied ability is a different ability.". The printed trigger and the copy are separate abilities, each returning one card; the carrier's `data/cards.json` text has no "Use only once", "each turn" or exhaust-as-cost clause to copy, and no step detaches and reattaches.
- `twilight-reveler-svellsongur-stellacorn-draw`: HOLDS. Step 3: "BOTH instances of 'When I attack' go on the chain (383.4.e)" against FAQ line 189: "Each instance of the copied ability is a different ability.". Two instances on the chain at one attack agrees with each instance being its own ability; the carrier's `data/cards.json` text has no "Use only once", "each turn" or exhaust-as-cost clause to copy, and no step detaches and reattaches.
- `shady-spectacles-baron-copy`: HOLDS. Step 4: "Two untargetable 14-Might bodies and two +2 Might anthems" against FAQ line 189: "Each instance of the copied ability is a different ability.". The original Baron's anthem and the copy's anthem are separate abilities (one on each body), which is why the step counts two; the entry never detaches and reattaches the Spectacles, and Baron Nashor's text has no once-per-turn or exhaust clause.
- `steel-paws-svellsongur-might`: HOLDS. Step 3: "a second '[Empowered][>] I have +7 Might'" against FAQ line 189: "Each instance of the copied ability is a different ability.". The copied line is a second, separate instance of the static ability; Steel Paws' '[Empower]' clause is a 'use only if not Empowered' condition, not a once-per-turn cap, and no step detaches the Svellsongur.
- `corina-svellsongur-plaza`: HOLDS. Step 5: "Both instances resolve and six Recruits join her there" against FAQ line 189: "Each instance of the copied ability is a different ability.". Two instances of the move trigger resolve separately, six Recruits in all; the carrier's `data/cards.json` text has no "Use only once", "each turn" or exhaust-as-cost clause to copy, and no step detaches and reattaches.
- `reveler-svellsongur-jhin-infinite-power`: HOLDS. Step 3: "383.4.e puts BOTH instances of 'When I attack' on the chain" against FAQ line 189: "Each instance of the copied ability is a different ability.". Two separate instances on the chain; the loop never detaches the Svellsongur (it stays on Reveler A) and the copied clause is uncapped, so the refresh of FAQ 191 is not relied on.
- `desert-call-vi-sand-soldier-plaza`: HOLDS. Step 1: "Run reveler-svellsongur-jhin-infinite-power first:" against FAQ line 189: "Each instance of the copied ability is a different ability.". It takes the Reveler line unchanged: two separate instances per attack, no detach, no capped copy, so Q10 changes nothing here.
- `gromp-arena-svellsongur-xp`: HOLDS. Step 4: "Both instances of [Hunt 3] fire as hold effects: 3 + 3 = 6 XP." against FAQ line 189: "Each instance of the copied ability is a different ability.". Two separate [Hunt 3] instances each gain 3 XP, as each being its own ability gives; [Hunt 3] has no once-per-turn clause and the Svellsongur is never moved.
- `anivia-svellsongur-double-burn`: HOLDS. Step 3: "383.4.e puts BOTH instances of 'When I attack' on the chain." against FAQ line 189: "Each instance of the copied ability is a different ability.". Two separate attack-trigger instances each deal 3, six in all; the carrier's `data/cards.json` text has no "Use only once", "each turn" or exhaust-as-cost clause to copy, and no step detaches and reattaches.
- `yasuo-stellacorn-svellsongur-draw`: HOLDS. Step 2: "Both instances fire: draw 2." against FAQ line 189: "Each instance of the copied ability is a different ability.". Two separate move-trigger instances each draw 1 on every move; 'When I move, draw 1.' has no cap and the Svellsongur stays on the Herder, so nothing relies on a refresh.
- `azir-ascendant-stellacorn-draw`: NOT TOUCHED. Step 5: "Next turn both are ready (315.1.b) and Azir's once-per-turn restriction has reset." against FAQ line 189: "Each instance of the copied ability is a different ability.". The entry uses Azir's own printed ability from one Azir (uses SFD-050, SFD-048): nothing copies it with Svellsongur or Shady Spectacles and nothing is detached, so neither 'separate instance' nor 'refreshed' arises. Its notable and its terminatesIn state the cap as a property of the pool; see the findings.
- `svellsongur-eminent-benefactor-gold`: HOLDS. Step 4: "His hold effect fires four times: eight Gold gear tokens, exhausted." against FAQ line 189: "Each instance of the copied ability is a different ability.". Four separate instances (his own plus three copies, each Svellsongur copying printed text only) each fire once per Hold; the carrier's `data/cards.json` text has no "Use only once", "each turn" or exhaust-as-cost clause to copy, and no step detaches and reattaches.
- `svellsongur-rumble-scrapper-mechs`: HOLDS. Step 5: "The hold trigger fires four times" against FAQ line 189: "Each instance of the copied ability is a different ability.". Four separate instances of the hold trigger; the carrier's `data/cards.json` text has no "Use only once", "each turn" or exhaust-as-cost clause to copy, and no step detaches and reattaches.
- `svellsongur-traveling-merchant-discard`: HOLDS. Step 3: "Four instances resolve one at a time, each discarding a card and then drawing one." against FAQ line 189: "Each instance of the copied ability is a different ability.". Four separate instances resolve one at a time; the carrier's `data/cards.json` text has no "Use only once", "each turn" or exhaust-as-cost clause to copy, and no step detaches and reattaches.
- `svellsongur-ribbon-dancer-fiora-mass-ready`: HOLDS. Step 4: "Resolve the four instances one at a time" against FAQ line 189: "Each instance of the copied ability is a different ability.". Four separate instances, each aimed at its own unit; the carrier's `data/cards.json` text has no "Use only once", "each turn" or exhaust-as-cost clause to copy, and no step detaches and reattaches.
- `svellsongur-qiyana-victorious-modal`: HOLDS. Step 3: "Resolve the four instances one at a time." against FAQ line 189: "Each instance of the copied ability is a different ability.". Four separate instances, each choosing its own mode; the carrier's `data/cards.json` text has no "Use only once", "each turn" or exhaust-as-cost clause to copy, and no step detaches and reattaches.
- `yasuo-remorseful-svellsongur-nasus-conquer`: HOLDS. Step 3: "Yasuo's attack trigger fires twice — his own and Svellsongur's copy" against FAQ line 189: "Each instance of the copied ability is a different ability.". His own trigger and the copy are two separate abilities, each dealing 6; the carrier's `data/cards.json` text has no "Use only once", "each turn" or exhaust-as-cost clause to copy, and no step detaches and reattaches.
- `blade-dancer-azir-ascendant-ready`: NOT TOUCHED. Step 2: "Any turn, in your Main Phase or a Showdown (his ability is [Action], 806.1.b): pay 1 Calm Power and choose a unit you control." against FAQ line 189: "Each instance of the copied ability is a different ability.". Azir's own ability from one Azir (uses SFD-195, SFD-050); the entry's notable[6] says 'nothing here copies the ability, so the question does not arise'. The ruling concerns a copy effect, which the entry does not have.
- `forge-of-fluft-free-svellsongur`: HOLDS. Step 5: "or 435.1.f-move an attached one onto a new carrier at a different battlefield for nothing." against FAQ line 191: "It is the same idea as Svellsongur’s copy of an ability being “refreshed” if Svellsongur is detached and then reattached to the same unit.". A moved Svellsongur is detached and attached again, so its copy is made afresh from the new carrier's printed text, which is what the entry's notable[1] says ('the copy re-aims with it'); no step relies on a copied once-per-turn or exhaust clause surviving the move.
- `riven-shattered-svellsongur-weaponmaster-pull`: HOLDS. Step 5: "Svellsongur copies Riven's own text onto itself for as long as it stays." against FAQ line 191: "It is the same idea as Svellsongur’s copy of an ability being “refreshed” if Svellsongur is detached and then reattached to the same unit.". The Svellsongur is detached from its old carrier and reattached to Riven (step 4), so the copy is made afresh from her printed text, as the step says; the copied clause is her attack trigger, which has no once-per-turn cap to refresh.
- `azir-ascendant-steraks-gage-equipped-state-survives-inactive`: NOT TOUCHED. Step 5: "Once each turn, by his own text." against FAQ line 189: "Each instance of the copied ability is a different ability.". Azir's own ability once a turn, with Sterak's Gage moved onto him by his own text (step 4, 435.1.f); no copy of the ability exists, and the entry's notable[5] says 'it copies nothing'.

### Q11. Ki Barrier and Lotus Trap on one unit: replacement effects apply at combat damage assignment (line 195)
Cards: `VEN-126 Ki Barrier`, `UNL-013 Lotus Trap`.

> What happens during combat damage assignment if my 4 [M] unit has both Ki Barrier and Lotus Trap played on it this turn and my opponent has a 4 [M] defender? (line 195)
> You can order the replacement effects on your unit. (line 197)
> If Ki Barrier is first, your unit will take no damage and you will have 3 damage prevention remaining on your unit. (line 198)
> If Lotus Trap is first, your unit will take 1 damage and will have no damage prevention remaining on your unit. (line 199)
> With the Vendetta rules update, we’ve streamlined how replacement effects that apply to damage work in combat. (line 201)
> Specifically, any replacement effect that would apply to combat damage being dealt will apply instead to combat damage assignment. (line 202)
> This was already the case for prevention effects like Ki Barrier or Counterstrike, to prevent several strange edge cases. (line 203)
> Now, damage increasing replacement effects will also apply during damage assignment. (line 204)
> Relevant Rules: 465.2.c.4.a., 465.2.c.5. (line 206)

Core paragraphs (whitespace folded, pasted untruncated):
- C07 465.2.c.4.a (Core Rules 2026-07-16, line 5172): 465.2.c.4.a. If the damage assigned to a Unit is modified to or replaced by an amount of damage larger than the initial value, the assigning player must choose the minimum applied value such that the unit would take lethal damage. Example: A unit with 3 [M] is being assigned damage in the combat damage step. There are other units without damage assigned to them with the same controller. The unit has a delayed replacement effect applied to it that reads “Double all damage that would be dealt to it this turn.” When assigning damage, the assigning player can only choose to assign 1 or 2 damage to this unit—when doing so, the assigned damage is doubled to 2 or 4 damage respectively. The minimum applied value such that the unit would take lethal damage in this way is 4 damage.
- C10 467.2.c.4.a (Core Rules 2026-10-09, line 6154): 467.2.c.4.a. If the damage assigned to a Unit is modified to or replaced by an amount of damage larger than the initial value, the assigning player must choose the minimum applied value such that the unit would take lethal damage. Example: A unit with 3 [M] is being assigned damage in the combat damage step. There are other units without damage assigned to them with the same controller. The unit has a delayed replacement effect applied to it that reads “Double all damage that would be dealt to it this turn.” When assigning damage, the assigning player can only choose to assign 1 or 2 damage to this unit—when doing so, the assigned damage is doubled to 2 or 4 damage respectively. The minimum applied value such that the unit would take lethal damage in this way is 4 damage.
- C07 465.2.c.5 (Core Rules 2026-07-16, line 5186): 465.2.c.5. When assigning damage in this way, replacement effects that would apply to the resulting damage are considered to apply to the assignment instead. Example: A unit with 2 [M] is being assigned damage in the combat damage step. The unit has “prevent the first 3 damage I would take each combat.” The unit would need to be assigned 5 damage in order to have lethal damage assigned to it. Example: The attacking player is assigning their 3 [M] worth of damage to two defending units with 2 [M] each. One of the units has a delayed replacement effect applied to it that reads “Double all damage that would be dealt to it this turn.” The attacking player assigns two damage to the other defending unit, then when assigning damage to the unit with the delayed replacement effect they assign 2 damage to it; 1 damage that doubles to 2 damage as it is assigned to the unit. When that damage is dealt, it doesn’t get doubled again—the doubling is considered to have already happened during damage assignment. Example: The attacking player is assigning their 3 [M] worth of damage to a 2 [M] unit. That unit has a prevent value of two being applied to it, as well as the effect of Lotus Trap, doubling the damage dealt to them. Both of these replacement effects apply to the assignment of damage, in the order of the controller of the 2 [M] unit’s choice. If they choose to order the replacement effects so that the prevent value is applied first, the unit will prevent 2 of the assigned damage, then the last 1 point of damage will be doubled to 2. The unit will have 4 damage assigned to it. When damage is dealt, the unit will take 2 damage. If they choose the other order, the unit will have 6 damage assigned to it, 2 of which will be prevented. When damage is dealt, the unit will take 4 damage.
- C10 467.2.c.5 (Core Rules 2026-10-09, line 6168): 467.2.c.5. When assigning damage in this way, passive abilities and replacement effects that would apply to the resulting damage are considered to apply to the assignment instead. Example: A unit with 2 [M] is being assigned damage in the combat damage step. The unit has “prevent the first 3 damage I would take each combat.” The unit would need to be assigned 5 damage in order to have lethal damage assigned to it. Example: The attacking player is assigning their 3 [M] worth of damage to two defending units with 2 [M] each. One of the units has a delayed replacement effect applied to it that reads “Double all damage that would be dealt to it this turn.” The attacking player assigns two damage to the other defending unit, then when assigning damage to the unit with the delayed replacement effect they assign 2 damage to it; 1 damage that doubles to 2 damage as it is assigned to the unit. When that damage is dealt, it doesn’t get doubled again—the doubling is considered to have already happened during damage assignment. Example: The attacking player is assigning their 3 [M] worth of damage to a 2 [M] unit. That unit has a prevent value of two being applied to it, as well as the effect of Lotus Trap, doubling the damage dealt to them. Both of these replacement effects apply to the assignment of damage, in the order of the controller of the 2 [M] unit’s choice. If they choose to order the replacement effects so that the prevent value is applied first, the unit will prevent 2 of the assigned damage, then the last 1 point of damage will be doubled to 2. The unit will have 4 damage assigned to it. When damage is dealt, the unit will take 2 damage. If they choose the other order, the unit will have 6 damage assigned to it, 2 of which will be prevented. When damage is dealt, the unit will take 4 damage.
- C07 437.5 (Core Rules 2026-07-16, line 4717): 437.5. Damage can still be assigned to Units in combat that are affected by Prevent. The damage dealt as a result of that assignment will be affected by the Prevent action.
- C10 438.5 (Core Rules 2026-10-09, line 5663): 438.5. Damage can still be assigned to Units in combat that are affected by Prevent. The damage dealt as a result of that assignment will be affected by the Prevent action.
- C07 437.5.a (Core Rules 2026-07-16, line 4720): 437.5.a. Damage can be assigned to a Unit up to a value that would be Lethal considering the Prevent Value of all Prevent Actions on a Unit, following the normal rules for damage assignment. Example: A unit with 2 [M] is being assigned damage in the combat damage step. The unit has “prevent the first 3 damage I would take each combat.” The unit would need to be assigned 5 damage in order to have lethal damage assigned to it.
- C10 438.5.a (Core Rules 2026-10-09, line 5666): 438.5.a. Damage can be assigned to a Unit up to a value that would be Lethal considering the Prevent Value of all Prevent Actions on a Unit, following the normal rules for damage assignment. Example: A unit with 2 [M] is being assigned damage in the combat damage step. The unit has “prevent the first 3 damage I would take each combat.” The unit would need to be assigned 5 damage in order to have lethal damage assigned to it.

Verdict on the answer: AGREES with C10. 467.2.c.4.a is identical to C07 465.2.c.4.a, 438.5 and 438.5.a are identical to 437.5 and 437.5.a, and 467.2.c.5 differs from 465.2.c.5 only by the inserted words "passive abilities and " (checked by removing them). The two worked examples in 467.2.c.5 are the FAQ's two orderings: prevent first, then the doubling (4 assigned, 2 dealt), or Lotus Trap first (6 assigned, 4 dealt). FAQ 198-199 give the same shape for a 4-damage assignment against Prevent 7 (4 prevented and 3 prevention left, or doubled to 8, 7 prevented, 1 dealt). The answer is in force. VEN-126 Ki Barrier and UNL-013 Lotus Trap in `data/cards.json` carry the texts the FAQ uses ("Prevent the next 7 damage that would be dealt to it this turn." and "Double all damage that would be dealt to it this turn.").

Reaches:
- `lotus-trap-morgana-excess-damage`: HOLDS. Step 3: "465.2.c.4.a makes you assign that defender ceil(M/2) instead of M" against FAQ line 204: "Now, damage increasing replacement effects will also apply during damage assignment.". The step already reads the doubling at assignment: with Lotus Trap on a defender of Might M the attacker assigns the minimum value that is lethal once doubled, ceil(M/2), which is the 465.2.c.4.a worked example (a 3 Might unit takes 2 assigned, 4 applied) and the FAQ 204 ruling. The excess-damage count that follows (R28) is a separate reading and is not touched.
- `jae-medarda-ki-barrier`: CHANGES. notable[1]: "so an attacker with enough Might simply assigns 8 or more and kills Jae anyway" against FAQ line 203: "This was already the case for prevention effects like Ki Barrier or Counterstrike, to prevent several strange edge cases.". The right result: 437.5.a / 438.5.a make lethal assignment count the Prevent Value, and FAQ 198 shows the unit still holds 3 of its 7 prevention after 4 damage is assigned. Jae is Might 5 (SFD-142), so an attacker must assign 5 + 7 = 12 to kill him; assigning 8 leaves 7 prevented and 1 dealt. Steps 1-5 still hold (the draw, the 7-point shield, 437.4, and step 5's "count their summed Might" are all correct), the class ENGINE still fits and the count (one draw per choose, 7 prevented per Ki Barrier) still holds; only this sentence's threshold is wrong, and it was already wrong before the FAQ (437.5.a is identical in C07 and C10); its siblings void-gate and ki-barrier-shen already state Might + 7.
- `katarina-lotus-trap-sudden-storm-board-cap`: NOT TOUCHED. Step 4: "All damage dealt to it this turn is now doubled." against FAQ line 204: "Now, damage increasing replacement effects will also apply during damage assignment.". The damage the steps count comes from spells and abilities (Katarina's trigger in steps 3 and 5, Sudden Storm in step 6), and FAQ 202 speaks only of "combat damage" and combat damage assignment, so the ruling does not reach a step. Notable[5] says an opponent's combat damage into a unit under Lotus Trap doubles too; under FAQ 204 that doubling now happens at assignment, which does not change the sentence, and no step uses it.
- `void-gate-ki-barrier-prevent-counts-bonus-damage`: HOLDS. Step 5: "437.5.a stands at full value and the attacker must assign Might + 7 to kill the chosen body" against FAQ line 203: "This was already the case for prevention effects like Ki Barrier or Counterstrike, to prevent several strange edge cases.". The step has prevention counted at assignment: lethal for a Prevent 7 unit is its Might plus 7, which is 437.5.a and its Might 2 + Prevent 3 = 5 example, and FAQ 203 says that was already so for Ki Barrier.
- `ki-barrier-shen-kinkou-prevent-pool`: HOLDS. Step 4: "437.5.a sets lethal at Might 3 + [Shield 2] + Prevent 7 = 12" against FAQ line 203: "This was already the case for prevention effects like Ki Barrier or Counterstrike, to prevent several strange edge cases.". Same arithmetic: the step's own sum is Might 3 + [Shield 2] + Prevent 7 = 12 assigned to kill the Prevented unit, which is 437.5.a (lethal "considering the Prevent Value") and the FAQ 203 reading that Ki Barrier already worked at assignment.

### Q12. Hwei, Brooding Painter discards Patched Porobot: one reflexive trigger per type (line 210)
Cards: `UNL-080 Hwei, Brooding Painter`, `VEN-058 Patched Porobot`, `OGN-200 Twisted Fate, Gambler`.

> What happens when I discard a Patched Porobot with Hwei, Brooding Painter’s move trigger? (line 210)
> Two triggers will go on the chain, in the order of your choosing. (line 212)
> One says “Give me +3 [M] this turn.” while the other says “Ready up to 2 runes.” (line 213)
> Hwei, Brooding Painter says “do the following based on the discarded card's type …” (line 215)
> Unlike our previous reflexive triggers printed on cards that use a similar template (cf Twisted Fate, Gambler), Hwei doesn’t say “do one of the following …” (line 216)
> As long as the card has the appropriate type, you will put the corresponding reflexive trigger on the chain. (line 217)
> If somehow there existed a card that was a spell unit gear, you would put three reflexive triggers on the chain when you discard it to Hwei. (line 218)
> Relevant Rules: 387.1.b. (line 220)

Core paragraphs (whitespace folded, pasted untruncated):
- C07 387.1 (Core Rules 2026-07-16, line 3584): 387.1. Reflexive Triggers can be recognized by the phrase “Do this:” or “Do one of the following:”.
- C10 388.1 (Core Rules 2026-10-09, line 4449): 388.1. Reflexive Triggers can be recognized by the phrase “Do this:” or “Do one of the following:”.
- C07 387.1.b (Core Rules 2026-07-16, line 3589): 387.1.b. “Do one of the following” can instead be “Do X of the following” or “Do the following”. The effect will specify which of the related Reflexive Triggers will go on the chain when the condition is met.
- C10 388.1.b (Core Rules 2026-10-09, line 4454): 388.1.b. “Do one of the following” can instead be “Do X of the following” or “Do the following”. The effect will specify which of the related Reflexive Triggers will go on the chain when the condition is met.
- Origins FAQ (2025-10-16, `data/Riftbound-FAQ-Origins-2025-10-16.txt`, line 749): Yes, Twisted Fate’s “do one of the following” is also a reflexive trigger.

Verdict on the answer: AGREES with C10. 388.1 and 388.1.b are identical to C07 387.1 and 387.1.b (compared with the numbers removed); the FAQ cites 387.1.b by its C07 number. The Origins FAQ line above is the earlier ruling that Twisted Fate's "do one of the following" is a reflexive trigger, which FAQ 216 relies on. The answer is in force. UNL-080 Hwei, Brooding Painter, OGN-200 Twisted Fate, Gambler and VEN-058 Patched Porobot (typed unit and gear) in `data/cards.json` carry the texts the FAQ describes.

Reaches:
- `battle-mistress-gold-refund`: NOT TOUCHED. Step 2: "reveal the top rune of your rune deck, then recycle it" against FAQ line 216: "Unlike our previous reflexive triggers printed on cards that use a similar template (cf Twisted Fate, Gambler)". FAQ 216 names Twisted Fate, Gambler only to contrast its "do one of the following" template with Hwei's; the ruling itself is about discarding a unit-and-gear card to Hwei. The step uses Twisted Fate for the recycle that triggers Battle Mistress and mentions the revealed rune's mode only in passing, so nothing in it depends on how many reflexive triggers Hwei puts on the chain. That Twisted Fate's "do one of the following" is a reflexive trigger is the Origins FAQ ruling (line 749) and C10 388.1, and the step does not contradict it.
- `hwei-move-draw-ready-runes`: HOLDS. Step 3: "Discard a spell for another card, or a gear to ready 2 runes (+2 Energy), or a unit for +3 Might." against FAQ line 217: "As long as the card has the appropriate type, you will put the corresponding reflexive trigger on the chain.". Each of the three discards named in the step has a single type and puts its one trigger on the chain (Draw 1, Ready up to 2 runes, +3 Might, per the UNL-080 text in `data/cards.json`). The line never discards a multi-type card, so FAQ 218 (a card with two or three types puts two or three triggers on the chain) does not change a step. The use note's wording "Modal, and you pick the mode by choosing what to discard" is loose against FAQ 216 (see the findings).
- `plundering-poro-patched-porobot-gold-gear-count`: NOT TOUCHED. Step 3: "play Patched Porobot (2 Energy) and draw 1" against FAQ line 210: "What happens when I discard a Patched Porobot with Hwei, Brooding Painter’s move trigger?". The entry plays Patched Porobot for its "when you play me" draw and never discards it to Hwei, so the ruling on a discarded unit-gear card does not reach it.

### Q13. Crumbling Sands and the "finalize" meaning of play (line 224)
Card: `VEN-039 Crumbling Sands`.

> Yes. (line 226)
> Crumbling Sands uses the “finalize” meaning of play, because it checks whether cards have been “played” and isn’t a triggered ability. (line 228)
> As long as an opponent (not even necessarily the one who played this spell) has chosen targets, paid costs, checked legality, and completed the process of finalizing another spell, even if that spell was countered, Crumbling Sands can counter a spell. (line 229)
> That means it can counter the first spell played, as long as another spell was played by an opponent after that one. (line 230)

Core paragraph the FAQ cites (line 232: "Relevant Rules: 419.4.b."), pasted from both editions. 419.4.b is renumbered 420.4.b in C10 (`docs/rules-diff/2026-07-16-to-2026-10-09.md`: 419.4.b -> 420.4.b, similarity 0.96):

- C07 419.4.b (data/Riftbound-Core-Rules-2026-07-16.txt, line 4081): "419.4.b. Non-triggered abilities that check cards being played do so by means of referencing whether said cards have been Finalized. Example: A player plays a spell, which is countered by Defy. Any Legion abilities of game objects controlled by that same player will be active. Example: A player plays a spell, which is countered by Defy. If that player plays Battering Ram and has played no other cards that turn, it will cost [4] Energy."
- C10 420.4.b (data/Riftbound-Core-Rules-2026-10-09.txt, line 5002): "420.4.b. Non-triggered abilities and conditional clauses that check cards being played do so by means of referencing whether said cards have been Finalized. Example: A player plays a spell, which is countered by Defy. Any Legion abilities of game objects controlled by that same player will be active. Example: A player plays a spell, which is countered by Defy. If that player plays Battering Ram and has played no other cards that turn, it will cost [4] Energy."

Verdict on the answer: **AGREES** with C10. C10 adds "and conditional clauses" after "Non-triggered abilities", which is the word for Crumbling Sands' "if an opponent has played another spell this turn"; the two Defy examples are unchanged. FAQ line 230 (the first spell can be countered once another one was played after it) is not printed in C10, which is **SILENT** on that corollary; it follows from "Finalized" being the test, and the FAQ is not contradicted. No FAQ erratum is printed; `data/cards.json` `VEN-039` has no errata and its text is "Counter a spell if an opponent has played another spell this turn."

Reaches:
- `crumbling-sands-decree-of-focus-conditional-reactions`: CHANGES. Step 2: "Nor is it the first spell Crumbling Sands cannot answer, only the first spell of the turn: Decree of Focus can, when that spell is a Fury spell choosing your unit." against FAQ line 230: "That means it can counter the first spell played, as long as another spell was played by an opponent after that one.". The entry is walked against C07 and step 2 already carries the Finalization reading of 419.4.b that FAQ lines 228-229 give (its CORRECTED text: "419.4.b reads it at Finalization"). The break is the other half, FAQ line 230: once an opponent has played another spell after it, Crumbling Sands CAN counter the first spell played. Step 2 (above) says the first spell of the turn is the one Crumbling Sands cannot answer, the entry's name says Crumbling Sands "can never counter the first spell of a turn", the first item of `prerequisites.notable` says "so it can never answer the first spell of a turn", and the VEN-039 use note says "Crumbling Sands only as the second spell." All four read wider than the FAQ allows. Right result: Crumbling Sands cannot counter a spell while it is the only one an opponent has played (step 2 is right for a lone first spell, so the walked line is intact), but it can counter the first spell of the turn while that spell is still on the chain and an opponent has since played another one. The line still works (steps 1 and 3 are unchanged: let the lone first spell resolve, counter the second); the class ENGINE still fits; the 61 of 62 spells it reaches in the walked pool (a count of cards, not of orderings) does not move. This is a wording-scale CHANGES: the name, that notable, the use note and step 2's last sentence need to say that it cannot answer a spell that is alone. C10 is SILENT on FAQ line 230, so it stands.

### Q14. Fallen Feline: when to react, and how naming a card works (line 236)
Card: `VEN-132 Fallen Feline`.

> You can react to the play effect of Fallen Feline, before they’ve named a spell. (line 239)
> If Fallen Feline is played to a battlefield, as soon as the ability resolves, opponents cannot play spells with that name. (line 243)
> Any spells already on the chain when Fallen Feline’s ability resolves will be unaffected. (line 245)
> However, by the time you know the chosen spell it’s too late to play that spell. (line 246)
> When naming something in this way, the overarching rule that applies to all naming is that you can’t name something that doesn’t exist in Riftbound. (line 249)
> However, you can name a card using information that uniquely identifies it. (line 252)
> You can’t name a card by saying just “Kai’Sa” if there are two or more cards that could be identified in that way—you won’t have named a card if that’s all you say. (line 255)

Core paragraphs the FAQ cites (line 257: "Relevant Rules: 761., 761.1., 761.2., 762., 762.1., 762.2."), plus the tag paragraph 763 that line 250 relies on. All are identical in C07 and C10 (compared after whitespace normalisation); pasted from C10:

- 761 (C10 line 7407, C07 line 6358, identical): "761. The act of naming a card in this way may be accomplished in one of two ways:"
- 761.1 (C10 line 7409, C07 line 6360, identical): "761.1. 1. Stating the exact name of the card. Example: “Kai’Sa, Evolutionary” identifies the card Kai’Sa, Evolutionary."
- 761.2 (C10 line 7412, C07 line 6363, identical): "761.2. 2. Identifying a combination of traits and characteristics that can identify that card uniquely. Example: “The blue Kai’Sa,” “the 6 [M] Kai’Sa” or “the [6] Energy Kai’Sa” are sufficient to identify Kai’Sa, Evolutionary when there are no other cards that satisfy those traits. Example: If there is only one unit with Kato in their name, saying “Kato” is sufficient to identify the card in question even if the exact name of the card is “Kato the Arm.”"
- 762 (C10 line 7419, C07 line 6370, identical): "762. When instructed to name a card, a player must name a card that is legal in the Format being played."
- 762.1 (C10 line 7421, C07 line 6371, identical): "762.1. They cannot name a card that doesn’t exist."
- 762.2 (C10 line 7423, C07 line 6373, identical): "762.2. A player cannot choose the name of a token when instructed to name a card."
- 763 (C10 line 7425, C07 line 6375, identical): "763. When instructed to name a tag, a player cannot choose to name a tag that does not exist on cards or tokens in Riftbound."

Verdict on the answer: **AGREES** on the naming rules (FAQ lines 249-255 are 761-763). The timing statements (lines 239-246: the play effect is a triggered ability that names on resolution; spells already on the chain are unaffected) cite no Core paragraph and C10 has no paragraph on the timing of a name (`grep -n -i -E 'naming|name a '` over C10 returns only lines 7404-7425, which are 759-763), so C10 is **SILENT** there and nothing contradicts it. No FAQ erratum or revised card text is printed; `data/cards.json` `VEN-132` text is "When you play me, name a spell. While I'm at a battlefield, opponents can't play spells with that name." with no errata.

Reaches:
- `ashe-fallen-feline-named-lock`: HOLDS. Step 3: "Play Fallen Feline to a battlefield you control (2 Energy + 1 Power) and name the best spell still in that hand. 762 asks only that it be a legal card in the format." against FAQ line 243: "If Fallen Feline is played to a battlefield, as soon as the ability resolves, opponents cannot play spells with that name.". The entry is walked against C10. Step 3 names a spell from the hand Ashe revealed and step 4 says no copy can then be played; FAQ line 243 puts that lock in force "as soon as the ability resolves", and lines 252-255 allow a card to be named by information that uniquely identifies it. 762 ("a card that is legal in the Format being played") is the paragraph that applies to a spell in a revealed hand; 762.1 and 762.2 are not in play. The FAQ adds a window the step does not mention: the opponent may react to the play effect before the name is chosen (line 239), and a spell already on the chain when the ability resolves is unaffected (line 245). That changes nothing after resolution, which is what step 4 describes.
- `daisy-green-father-four-tag-attacker`: NOT TOUCHED. Step 1: "Build the four tags out with the four E2 Order bodies — Bird, Cat, Dog, Poro — anywhere on the board." against FAQ line 241: "Fallen Feline’s play effect instructs its controller to name a spell.". VEN-132 Fallen Feline is only the Cat body here (use note: "The cheapest Cat in Order."). Its play effect still fires and names a spell, but no step reads what is named or the lock, and the ruling is about when and how the name is chosen. (The lock exists only while the Feline stands at a battlefield; step 1 puts it "anywhere on the board".)

### Q15. Disempowering a Kayle empowered three times removes one status (line 261)

The question (line 261): "If I disempower a Kayle, Justified who has been empowered 3 times, does she lose all of her empowered statuses?"

> No. (line 263)
> She will lose one of her empowered statuses. (line 264)
> For every Riftbound card other than Kayle, empowered is a binary status. (line 266)
> They are either empowered or not. (line 267)
> Kayle utilizes the golden rule “Card text supersedes rules text” to overcome this and be able to escape the normal bounds of what the empowered status means. (line 268)
> On Kayle, empowered isn’t a binary status but a stacking status; she can have up to 3 empowered statuses. (line 269)
> When Kayle is disempowered, the disempower action attempts to remove the empowered status. (line 270)
> If she only has one empowered status, great, it’s gone. (line 271)
> If she has more than one empowered status, the disempower action will remove one of the empowered statuses from Kayle. (line 272)

Relevant Rules: none printed on this question (this group's FAQ prints a "Relevant Rules" line only on Q21, line 360, and Q22, line 373). Line 268 rests the answer on the golden rule, which the Core Rules number 002.

Cards: `VEN-134 Kayle, Justified` and `VEN-185 Kayle, Justified` (`map.json` `.Q` for Q15: VEN-134, VEN-185). The FAQ prints no erratum or revised card text for this question. `data/errata.json` (56 entries, matched on `name`) has no entry for Kayle, Justified, and `data/cards.json` carries VEN-134 as "[Empower] :rb_energy_3: (:rb_energy_3:: Empower me.) / I can be [Empowered] up to three times. / I have +2 :rb_might: for each time I'm [Empowered]. / While I'm [Empowered] three times, I have [Deflect 3] and [Ganking]." and VEN-185 with the same text apart from the apostrophe style of "I’m".

The answer rests on the golden rule (002) and on the Empowered paragraphs. C07 text:

> C07 002. Card text supersedes rules text. Whenever a card fundamentally contradicts the rules, the card's indication is what is true. (data/Riftbound-Core-Rules-2026-07-16.txt line 10)

> C07 441.1.a. Empowered is a binary state. A Game Object is Empowered or it isn’t. (data/Riftbound-Core-Rules-2026-07-16.txt line 4860)

> C07 441.1.b. An Empowered Game Object can not be Empowered. (data/Riftbound-Core-Rules-2026-07-16.txt line 4861)

> C07 441.1.c. If a Game Object is instructed to be Empowered when it is already Empowered, nothing additional happens. (data/Riftbound-Core-Rules-2026-07-16.txt line 4863)

> C07 441.1.c.1. Some effects may grant a Game Object permission to be Empowered multiple times. Such an effect ignores this restriction. (data/Riftbound-Core-Rules-2026-07-16.txt line 4866)

> C07 441.2. “Empowered” is a state for Game Objects on the board that other game effects and abilities can reference. (data/Riftbound-Core-Rules-2026-07-16.txt line 4869)

> C07 442.1. Disempowering is the act of removing the Empowered status from one or more Game Objects. (data/Riftbound-Core-Rules-2026-07-16.txt line 4881)

> C07 442.1.a. Disempowering affects only cards that are currently Empowered. (data/Riftbound-Core-Rules-2026-07-16.txt line 4883)

C10 mapping: 002 is not listed in `docs/rules-diff/2026-07-16-to-2026-10-09.md` (an unchanged paragraph is not listed) and its text is the same in both editions (script-checked). The Empowered paragraphs map as `docs/rules-diff/2026-07-16-to-2026-10-09.md` line 1520, "- **441** -> **442 | 827** [number reused]"; `docs/rules-diff/2026-07-16-to-2026-10-09.md` line 1524, "- **441.1.a** -> **442.1.a** [number reused]"; `docs/rules-diff/2026-07-16-to-2026-10-09.md` line 1526, "- **441.1.b** -> **442.1.b**"; `docs/rules-diff/2026-07-16-to-2026-10-09.md` line 1530, "- **441.2** -> **442.2** [number reused]". C07 441.1.c.1 is the exception: `docs/rules-diff/2026-07-16-to-2026-10-09.md` line 289, "- **441.1.c.1** -> **427.1.b.2** (sim 0.9)" pairs it with 427.1.b.2, which is the Buff paragraph (pasted under Q16), so that line is not its counterpart; C10's 442.1.c.1 is listed as new only (`docs/rules-diff/2026-07-16-to-2026-10-09.md` line 2125, "- **442.1.c.1** Some effects may grant a Game Object permission to be Empowered multiple times. Such an effect ignores this restriction. For these Game Objects, Empowered is not a binary state but a stacking status.") and begins with the C07 441.1.c.1 sentences. Disempower maps as `docs/rules-diff/2026-07-16-to-2026-10-09.md` line 1538, "- **442** -> **443** [number reused]"; `docs/rules-diff/2026-07-16-to-2026-10-09.md` line 1540, "- **442.1** -> **443.1** [number reused]"; `docs/rules-diff/2026-07-16-to-2026-10-09.md` line 1542, "- **442.1.a** -> **443.1.a** [number reused]", and C10 adds 443.1.b (`docs/rules-diff/2026-07-16-to-2026-10-09.md` line 2126, "- **443.1.b** Disempowering a Game Object that has multiple Empowered statuses will remove one of those statuses."). C10 text:

> C10 002. Card text supersedes rules text. Whenever a card fundamentally contradicts the rules, the card's indication is what is true. (data/Riftbound-Core-Rules-2026-10-09.txt line 10)

> C10 442.1.a. Empowered is a binary state. A Game Object is Empowered or it isn’t. (data/Riftbound-Core-Rules-2026-10-09.txt line 5816)

> C10 442.1.b. An Empowered Game Object can not be Empowered. (data/Riftbound-Core-Rules-2026-10-09.txt line 5818)

> C10 442.1.c. If a Game Object is instructed to be Empowered when it is already Empowered, nothing additional happens. (data/Riftbound-Core-Rules-2026-10-09.txt line 5820)

> C10 442.1.c.1. Some effects may grant a Game Object permission to be Empowered multiple times. Such an effect ignores this restriction. For these Game Objects, Empowered is not a binary state but a stacking status. (data/Riftbound-Core-Rules-2026-10-09.txt line 5823)

> C10 442.2. “Empowered” is a state for Game Objects on the board that other game effects and abilities can reference. (data/Riftbound-Core-Rules-2026-10-09.txt line 5826)

> C10 443.1. Disempowering is the act of removing the Empowered status from one or more Game Objects. (data/Riftbound-Core-Rules-2026-10-09.txt line 5838)

> C10 443.1.a. Disempowering affects only cards that are currently Empowered. (data/Riftbound-Core-Rules-2026-10-09.txt line 5840)

> C10 443.1.b. Disempowering a Game Object that has multiple Empowered statuses will remove one of those statuses. (data/Riftbound-Core-Rules-2026-10-09.txt line 5845)

Verdict on the answer: **AGREES** with C10, and C07 is SILENT on the point. C07 has no paragraph on what disempowering removes from a Game Object that holds several Empowered statuses: 442.1.a says only "Disempowering affects only cards that are currently Empowered." and 441.1.a calls the state binary, so the FAQ fills that gap in lines 268-272 through the golden rule (line 268: "Kayle utilizes the golden rule “Card text supersedes rules text” to overcome this"). C10 now writes both halves down: 442.1.c.1 says "For these Game Objects, Empowered is not a binary state but a stacking status." (FAQ line 269, "On Kayle, empowered isn’t a binary status but a stacking status; she can have up to 3 empowered statuses.") and 443.1.b says "Disempowering a Game Object that has multiple Empowered statuses will remove one of those statuses." (FAQ line 272). Nothing in C10 contradicts lines 263-272, so the answer is in force. The Radiance FAQ (2026-10-26) has 0 hits for Kayle in `data/Riftbound-FAQ-Radiance-2026-10-26.txt`.

Reaches:
- `kayle-justified-aurok-general-triple-empower`: NOT TOUCHED. Step 5: "Its static now gives +2 to every Empowered unit you control including itself: Kayle is 11, the General is 7, and 441.2 keeps all of it up between turns with no upkeep." against FAQ line 272: "If she has more than one empowered status, the disempower action will remove one of the empowered statuses from Kayle.". No step disempowers Kayle: the line ends with her at three statuses and Might 11 and never spends one. The only disempower in the entry is the Matriarch of War's own ability, named in Note 6 as a lead kept out of `uses[]`, and that spends the legend's state, not Kayle's.

### Q16. Kayle's Empower ability can be activated at any count (line 274)

The question (line 274): "But can I activate Kayle’s empower ability even if she’s already empowered?"

> Yes. (line 276)
> Kayle’s empower ability can be activated any number of times. (line 278)
> If she has less than 3 empowered statuses, she will become empowered. (line 279)
> If she has 3 empowered statuses, the ability can still be activated but nothing will happen when the ability resolves. (line 280)

Relevant Rules: none printed on this question.

Cards: `VEN-134 Kayle, Justified` and `VEN-185 Kayle, Justified` (`map.json` `.Q` for Q16: VEN-134, VEN-185). The FAQ prints no erratum or revised card text for this question; `data/errata.json` has no entry for Kayle, Justified (Q15 above), and the `data/cards.json` text of VEN-134 is "[Empower] :rb_energy_3: (:rb_energy_3:: Empower me.) / I can be [Empowered] up to three times. / I have +2 :rb_might: for each time I'm [Empowered]. / While I'm [Empowered] three times, I have [Deflect 3] and [Ganking].". Its reminder text reads "(:rb_energy_3:: Empower me.)" with no "Use only if not Empowered" (script-checked: the string is absent from both VEN-134 and VEN-185), while VEN-086 Gangplank, Naval prints "(:rb_rune_body::rb_rune_body:: Empower me. Use only if not Empowered.)".

C07 text (the FAQ cites no paragraph; these are the Empowered rules it works from):

> C07 441.1.a. Empowered is a binary state. A Game Object is Empowered or it isn’t. (data/Riftbound-Core-Rules-2026-07-16.txt line 4860)

> C07 441.1.b. An Empowered Game Object can not be Empowered. (data/Riftbound-Core-Rules-2026-07-16.txt line 4861)

> C07 441.1.c. If a Game Object is instructed to be Empowered when it is already Empowered, nothing additional happens. (data/Riftbound-Core-Rules-2026-07-16.txt line 4863)

> C07 441.1.c.1. Some effects may grant a Game Object permission to be Empowered multiple times. Such an effect ignores this restriction. (data/Riftbound-Core-Rules-2026-07-16.txt line 4866)

C10 mapping: `docs/rules-diff/2026-07-16-to-2026-10-09.md` line 1524, "- **441.1.a** -> **442.1.a** [number reused]"; `docs/rules-diff/2026-07-16-to-2026-10-09.md` line 1526, "- **441.1.b** -> **442.1.b**"; `docs/rules-diff/2026-07-16-to-2026-10-09.md` line 1528, "- **441.1.c** -> **442.1.c**". C07 441.1.c.1: `docs/rules-diff/2026-07-16-to-2026-10-09.md` line 289, "- **441.1.c.1** -> **427.1.b.2** (sim 0.9)" pairs it with C10 427.1.b.2 (sim 0.9), and that paragraph is the Buff one, not the Empowered one:

> C10 427.1.b.2. Some effects may grant a Game Object permission to be Buffed multiple times. Such an effect ignores this restriction. (data/Riftbound-Core-Rules-2026-10-09.txt line 5198)

The real counterpart is C10 442.1.c.1, which the diff doc lists as new only (`docs/rules-diff/2026-07-16-to-2026-10-09.md` line 2125, "- **442.1.c.1** Some effects may grant a Game Object permission to be Empowered multiple times. Such an effect ignores this restriction. For these Game Objects, Empowered is not a binary state but a stacking status."). Its first two sentences are the C07 441.1.c.1 sentences word for word (script-checked: the C07 body is a prefix of the C10 body) and it adds one sentence. C10 text:

> C10 442.1.a. Empowered is a binary state. A Game Object is Empowered or it isn’t. (data/Riftbound-Core-Rules-2026-10-09.txt line 5816)

> C10 442.1.b. An Empowered Game Object can not be Empowered. (data/Riftbound-Core-Rules-2026-10-09.txt line 5818)

> C10 442.1.c. If a Game Object is instructed to be Empowered when it is already Empowered, nothing additional happens. (data/Riftbound-Core-Rules-2026-10-09.txt line 5820)

> C10 442.1.c.1. Some effects may grant a Game Object permission to be Empowered multiple times. Such an effect ignores this restriction. For these Game Objects, Empowered is not a binary state but a stacking status. (data/Riftbound-Core-Rules-2026-10-09.txt line 5823)

Verdict on the answer: **AGREES** with C10. C10 442.1.c.1 keeps the permission ("Some effects may grant a Game Object permission to be Empowered multiple times. Such an effect ignores this restriction.") and now says of such Game Objects "Empowered is not a binary state but a stacking status.", which is the FAQ's own word for Kayle in line 269. 442.1.b and 442.1.c are word for word C07's 441.1.b and 441.1.c (script-checked). Neither edition has a rule paragraph about Kayle (both name her only in the tag list, C07 line 6383 and C10 line 7433); the "can be activated any number of times" half (lines 278-280) follows from the card text, which prints no "Use only if not Empowered" and which caps the statuses at three with "I can be [Empowered] up to three times.", so a fourth payment resolves and changes nothing. That reading is the FAQ's; C10 neither adds to it nor contradicts it.

Reaches:
- `kayle-justified-aurok-general-triple-empower`: HOLDS. Step 3: "Pay it a second and a third time (3 Energy each). 441.1.c.1 is the permission that lets the second and third payments do anything at all; at three she is Might 9 with [Deflect 3] and [Ganking]." against FAQ line 279: "If she has less than 3 empowered statuses, she will become empowered.". Each of the second and third payments finds her below three statuses, so each adds one, and the entry already ties them to 441.1.c.1; the use note says "Note the reminder text OMITS the 'Use only if not Empowered' clause every other [Empower] card prints", which is the card text FAQ lines 276-278 rely on. The entry stops at three payments, so the no-op fourth activation of line 280 is never reached.

### Q17. Flash on Akali, Silent after Star-Crossed: untargetable and mistarget (line 284)
Cards: `OGS-011 Flash`, `VEN-038 Akali, Silent`, `UNL-128 Star-Crossed`.

> Akali will be unaffected by Star Crossed as it resolves. (line 286)
> Akali, Silent is what the rules refer to as “untargetable” for enemy spells and abilities when she isn’t in combat; meaning she is not a legal target for them. (line 288)
> Enemy spells and abilities being played when she’s untargetable can’t choose her. (line 289)
> If she becomes untargetable after she’s already been chosen by an effect and retains it as that effect begins to resolve, it will “mistarget” her. (line 290)
> She will be unaffected by any of the spell or ability’s instructions. (line 291)
> If an instruction chooses only her, that instruction will be ignored. (line 292)

Core paragraphs the FAQ cites (line 294: "Relevant Rules: 757.1., 758., 758.1."), plus 757 that heads them. All identical in C07 and C10; pasted from C10:

- 757 (C10 line 7367, C07 line 6320, identical): "757. Some Game Effects declare that a Game Object can’t be chosen by a certain set of spells and abilities. Those effects designate the Game Object as Untargetable."
- 757.1 (C10 line 7370, C07 line 6323, identical): "757.1. These passive abilities will usually take the form “[Game Object] can’t be chosen by [Category] spells and abilities.” Example: Ruin Runner’s passive ability reads “I can’t be chosen by enemy spells and abilities.”"
- 758 (C10 line 7375, C07 line 6327, identical): "758. Untargetable Game Objects are not legal targets for the indicated spells and abilities. See rule 355.6. Targeting for more information."
- 758.1 (C10 line 7378, C07 line 6330, identical): "758.1. If a Game Object becomes untargetable for a spell or ability after becoming its target and before it resolves, the spell or ability will mistarget on resolution. Any instructions related to that Game Object will be ignored as the spell resolves."

Verdict on the answer: **AGREES**. 758.1 is FAQ lines 290-292 almost word for word ("mistarget on resolution. Any instructions related to that Game Object will be ignored as the spell resolves"), and 758 is line 288. No FAQ erratum or revised card text is printed; `data/cards.json` has `VEN-038` ("I can't be chosen by enemy spells and abilities unless I'm in combat.", no errata), `OGS-011` and `UNL-128` with no errata.

Reaches:
- `annie-stubborn-star-crossed-lock`: NOT TOUCHED. Step 3: "Play Star-Crossed as a [Reaction] (3 Energy + 1 Power): return their unit AND Annie to hand." against FAQ line 286: "Akali will be unaffected by Star Crossed as it resolves.". The entry has no Akali, Silent. Star-Crossed takes whichever enemy unit the opponent has landed (step 2), so the ruling reaches it only if that unit were an Akali, Silent chosen while in combat and then moved out of it, which the entry does not set up. The Annie replay loop of steps 4-5 does not depend on it.
- `vex-star-crossed-rebound-stun`: NOT TOUCHED. Step 2: "Play Star-Crossed at Reaction speed (3 Energy + 1 Power): return an enemy unit and one of your own to their owners' hands." against FAQ line 286: "Akali will be unaffected by Star Crossed as it resolves.". Same as Annie: the enemy half is a generic target and the entry names no Akali, Silent. The stun trigger of step 4 hangs off the replay of the bounced unit, which the ruling does not touch.
- `akali-silent-twilight-shroud-cant-be-chosen`: HOLDS. Step 1: "Play Akali, Silent (4 Energy + 1 Power). Until she is in combat (740.2.c), 054.1 makes her untargetable by enemy spells and abilities outright." against FAQ line 288: "Akali, Silent is what the rules refer to as “untargetable” for enemy spells and abilities when she isn’t in combat; meaning she is not a legal target for them.". The entry is walked against C10. Step 1 is the FAQ's own description: untargetable for enemy spells and abilities while she is not in combat. The entry reasons from 054.1 (and 355.10.d in step 6) and does not cite 757.1, 758 and 758.1, the paragraphs the FAQ cites for "untargetable" and "mistarget"; they are identical in both editions and say the same (shown above). Step 4 (in combat she is choosable except through the Shroud) matches FAQ line 284, whose Akali is in combat when Star-Crossed is played.
- `flash-gem-jammer-move-both-ways`: NOT TOUCHED. Step 4: "Move up to 2 friendly units to base — out of the zone 'all units at battlefields' names, before the damage is marked (143.2.b)." against FAQ line 284: "What happens if my opponent plays Flash on their Akali, Silent that’s currently in combat after I play Star-Crossed targeting her?". Flash is the entry's own answer to a battlefield-wide sweeper. FAQ line 284 has the opponent play Flash on an Akali, Silent that is in combat (that this takes her out of combat is my reading of the move-to-base text of Flash, not a sentence of the FAQ); the entry has no Akali, no Star-Crossed and no mistarget case.
- `gutter-palace-chaos-dials`: NOT TOUCHED. Step 5: "If their action leaves you with a body too many AND a card too many, that is the state only Chaos answers in one card: OGS-011 Flash, moving one friendly unit to base, is (-1,-1) and lands you exactly on four and four." against FAQ line 284: "What happens if my opponent plays Flash on their Akali, Silent that’s currently in combat after I play Star-Crossed targeting her?". Flash is a hand-and-board counting dial here. The ruling is about a unit that becomes untargetable after it was chosen; no step has an enemy spell choosing one of the player's units and then a Flash moving it.

### Q18. Rebuttal on a Stupefy: Ravenbloom Student, Battering Ram and Legion (line 300)
Cards: `OGN-103 Ravenbloom Student`, `VEN-152 Rebuttal`, `OGN-095 Stupefy`, `SFD-012 Battering Ram`.

> I have a Ravenbloom Student on the board and I haven’t played any spells this turn. (line 300)
> What happens when I play Rebuttal targeting my opponent’s Stupefy and pay [A] on resolution? (line 301)
> After everything resolves, how much will Battering Ram cost? (line 302)
> Will my opponent’s Legion abilities be active? (line 303)
> Ravenbloom Student will trigger twice, Battering Ram will cost [4], and your opponent’s Legion abilities will be active. (line 305)
> Ravenbloom Student’s triggered ability checks whether a spell that you control resolves. (line 307)
> You gained control of the Stupefy, and it resolved, so you will have triggered Ravenbloom Student’s ability. (line 308)
> Battering Ram and Legion, on the other hand, check whether cards were finalized. (line 309)
> Although you gained control of Stupefy, you did not finalize it; you got it after it was already finalized by your opponent. (line 310)
> Thus, your opponent’s Legion abilities will be active, and Battering Ram will only receive a [1] Energy discount. (line 311)
> Relevant Rules: 419.4., 419.4.a., 419.4.b. (line 313)

Core paragraphs (whitespace folded, pasted untruncated):
- C07 419.4 (Core Rules 2026-07-16, line 4072): 419.4. Some Abilities trigger when cards are played or otherwise check whether cards have been played.
- C10 420.4 (Core Rules 2026-10-09, line 4993): 420.4. Some Abilities trigger when cards are played or otherwise check whether cards have been played.
- C07 419.4.a (Core Rules 2026-07-16, line 4074): 419.4.a. Any such triggered abilities trigger when the act of playing the card has been completed by the resolution of the card.
- C10 420.4.a (Core Rules 2026-10-09, line 4995): 420.4.a. Any such triggered abilities trigger when the act of playing the card has been completed by the resolution of the card.
- C07 419.4.a.1 (Core Rules 2026-07-16, line 4077): 419.4.a.1. If a game effect prevents the resolution of the card—for example, because the card was countered—abilities that trigger on playing cards will not trigger. See rule 425. Counter for more information.
- C10 420.4.a.1 (Core Rules 2026-10-09, line 4998): 420.4.a.1. If a game effect prevents the resolution of the card—for example, because the card was countered—abilities that trigger on playing cards will not trigger. See rule 426. Counter for more information.
- C07 419.4.b (Core Rules 2026-07-16, line 4081): 419.4.b. Non-triggered abilities that check cards being played do so by means of referencing whether said cards have been Finalized. Example: A player plays a spell, which is countered by Defy. Any Legion abilities of game objects controlled by that same player will be active. Example: A player plays a spell, which is countered by Defy. If that player plays Battering Ram and has played no other cards that turn, it will cost [4] Energy.
- C10 420.4.b (Core Rules 2026-10-09, line 5002): 420.4.b. Non-triggered abilities and conditional clauses that check cards being played do so by means of referencing whether said cards have been Finalized. Example: A player plays a spell, which is countered by Defy. Any Legion abilities of game objects controlled by that same player will be active. Example: A player plays a spell, which is countered by Defy. If that player plays Battering Ram and has played no other cards that turn, it will cost [4] Energy.
- C07 425.1.b (Core Rules 2026-07-16, line 4246): 425.1.b. A card that is Countered is not considered to have been played for abilities that trigger on cards being played.
- C10 426.1.b (Core Rules 2026-10-09, line 5174): 426.1.b. A card that is Countered is not considered to have been played for abilities that trigger on cards being played.

Verdict on the answer: AGREES with C10 on the finalization half, C10 SILENT on the stolen-spell half. 420.4 and 420.4.a are identical to C07 419.4 and 419.4.a, 420.4.a.1 differs from 419.4.a.1 only in its cross-reference ("See rule 425" becomes "See rule 426"), and 420.4.b differs from 419.4.b only by "and conditional clauses" (checked by removing those words), with the same Defy examples, one of which is the Battering Ram [4] example. FAQ 307 (a play trigger checks that the spell you control resolves) is 420.4.a; FAQ 309 (Battering Ram and Legion check finalization) is 420.4.b. No C10 paragraph speaks to taking control of a spell by Rebuttal. The only C10 paragraph on gaining control of a spell, 135.2.b.7 (C10 only), concerns instructions printed on the spell itself that check Finalization actions (Rampage and Back Off examples); it does not name Rebuttal, Legion, Battering Ram or play triggers, so it neither confirms nor changes FAQ 309-311. The answer is in force. The repo's R26 (a "when you play a spell" trigger resolves after the spell) is settled by 419.4.a (`docs/rules-notes/rules-findings.md`, the "FOUR MORE FROM THE SAME VEIN" entry). OGN-103 Ravenbloom Student reads "When you play a spell, give me +1 :rb_might: this turn.", SFD-012 Battering Ram "I cost :rb_energy_1: less for each card you've played this turn, to a minimum of :rb_energy_1:." and VEN-152 Rebuttal as in Q6 in `data/cards.json`.

Reaches:
- `garen-fiora-malzahar-facebreaker-recruits`: NOT TOUCHED. Step 1: "Stupefy Garen: 4 Might this turn." against FAQ line 308: "You gained control of the Stupefy, and it resolved, so you will have triggered Ravenbloom Student’s ability.". Stupefy appears only as a spell the player casts; the entry has no Rebuttal, no stolen spell and no played-count or resolve-trigger check on it, so the ruling does not reach it.
- `jae-medarda-choose-draw`: HOLDS. notable[1]: "420.4.a puts those at resolution" against FAQ line 307: "Ravenbloom Student’s triggered ability checks whether a spell that you control resolves.". The note says 420.4.a puts triggers on "when cards are played" at resolution, which is the reading FAQ 307 applies to Ravenbloom Student (a play trigger checks that the spell resolves). The note then separates Jae, which "triggers on a CHOICE, not on a play", so it is a different trigger from the one FAQ 307 rules on and the note's reasoning is the same as the FAQ's.
- `ravenbloom-diana-fizz-spell-stack`: HOLDS. Step 5: "That replay is a fourth 'you play a spell' event" against FAQ line 307: "Ravenbloom Student’s triggered ability checks whether a spell that you control resolves.". The spell Fizz replays is played by you and, in this line, resolves under your control, so Ravenbloom Student (card text: "When you play a spell, give me +1 Might this turn") triggers on it; FAQ 307 says the ability checks whether a spell that you control resolves. Nothing in the steps counters or takes it (checked by search), so the count of four events stands.
- `scorn-of-the-moon-showdown-energy`: NOT TOUCHED. Step 5: "a unit gets -1 Might this turn and you draw 1" against FAQ line 308: "You gained control of the Stupefy, and it resolved, so you will have triggered Ravenbloom Student’s ability.". Stupefy appears only as a spell the player casts; the entry has no Rebuttal, no stolen spell and no played-count or resolve-trigger check on it, so the ruling does not reach it.
- `prodigal-explorer-two-choices-draw`: NOT TOUCHED. Step 2: "it takes -1 Might this turn (to a minimum of 1) and you draw 1" against FAQ line 308: "You gained control of the Stupefy, and it resolved, so you will have triggered Ravenbloom Student’s ability.". Stupefy appears only as a spell the player casts; the entry has no Rebuttal, no stolen spell and no played-count or resolve-trigger check on it, so the ruling does not reach it.
- `abandoned-hall-stupefy-swing`: HOLDS. Step 4: "The Hall triggers on that play and offers +1 Might this turn to a unit you control here" against FAQ line 307: "Ravenbloom Student’s triggered ability checks whether a spell that you control resolves.". The Hall (UNL-205: "When a player plays a spell, they may give a unit they control here +1 Might this turn") is a play trigger, so by 420.4.a and FAQ 307 it fires when the spell resolves and not if Stupefy is countered; the step's result (the +1 for the defender) holds for a Stupefy that resolves. "on that play" is loose about the timing (see the findings).
- `battering-ram-undying-legion-cards-played`: HOLDS. Step 4: "Four cards played takes his E5 to the floor of E1 (356.4.e)" against FAQ line 311: "Battering Ram will only receive a [1] Energy discount". The count in this line is made of cards you play yourself (step 1 Hextech Ray, step 2 Undying Legion, step 3 two more), and no step takes a spell with Rebuttal (checked by search), so each card is finalized by you and each counts under FAQ 309-311. The reduced discount in FAQ 311 arises only for a spell you took after your opponent finalized it, which this line does not do.
- `rebuttal-mel-souls-reflection-offset-empower`: HOLDS. notable[4]: "so their spell resolves for you and then lands in THEIR trash" against FAQ line 308: "You gained control of the Stupefy, and it resolved, so you will have triggered Ravenbloom Student’s ability.". The note says the stolen spell resolves for the Rebuttal player, which is FAQ 308 ("you gained control of the Stupefy, and it resolved"). The FAQ does not say where a stolen spell goes afterwards, so the "lands in THEIR trash" half is neither confirmed nor contradicted by it (C10 is also silent as far as the paragraphs read in this pass go).
- `here-to-help-warden-fizzle-still-played`: HOLDS. Step 5: "419.4.b has the card counted as played this turn by every non-triggered check that reads finalization" against FAQ line 309: "Battering Ram and Legion, on the other hand, check whether cards were finalized.". The step is FAQ 309 in this entry's words: non-triggered checks (Battering Ram's discount, Legion) read finalization. Steps 6 and 7 agree (Battering Ram takes 1 less per card played; a countered card does not fire a "when you play a spell" trigger, which is 419.4.a.1 and FAQ 307). C10 420.4.b widens the first rule to "abilities and conditional clauses", so the entry is also safe under C10.

### Q19. Swain, Visionary: one card can satisfy several of the three conditions (line 317)
Cards: `VEN-065 Swain, Visionary`, `VEN-173 Swain, Visionary`, `VEN-058 Patched Porobot`, `OGN-095 Stupefy`.

> What happens when I conquer with Swain, Visionary, if I’ve only played a Patched Porobot and Stupefy this turn? (line 317)
> You will score 2 points total. (line 319)
> 1 from conquering, 1 from Swain. (line 320)
> Swain only checks whether you’ve played a non-token unit, a non-token gear, and a spell. (line 322)
> Checks like that do not care whether they were satisfied by multiple cards or a single card relevant to the trigger conditions. (line 323)

Core paragraphs (whitespace folded, pasted untruncated):
- C07 178.1 (Core Rules 2026-07-16, line 1262): 178.1. A Game Object that is more than one type has the properties of all of their types, except where they are mutually exclusive.
- C10 178.1 (Core Rules 2026-10-09, line 1626): 178.1. A Game Object that is more than one type has the properties of all of their types, except where they are mutually exclusive.
- C07 178.2 (Core Rules 2026-07-16, line 1276): 178.2. A Game Object that is more than one type maintains all of the permissions of all types.
- C10 178.2 (Core Rules 2026-10-09, line 1641): 178.2. A Game Object that is more than one type maintains all of the permissions of all types.
- C07 178.3 (Core Rules 2026-07-16, line 1282): 178.3. A Game Object that is more than one type can be affected by Game Effects that modify or interact with any of its types. Example: A unit that is also a gear can be affected by spells and abilities like the Ruination or Thermo Beam that say “Kill all units,” or “Kill all gear.” A unit that is also a gear can be targeted by spells and abilities like Vengeance or Rocket Barrage that say “Kill a unit,” or “Kill a gear.”
- C10 178.3 (Core Rules 2026-10-09, line 1647): 178.3. A Game Object that is more than one type can be affected by Game Effects that modify or interact with any of its types. Example: A unit that is also a gear can be affected by spells and abilities like the Ruination or Thermo Beam that say “Kill all units,” or “Kill all gear.” A unit that is also a gear can be targeted by spells and abilities like Vengeance or Rocket Barrage that say “Kill a unit,” or “Kill a gear.”
- C07 812.2 (Core Rules 2026-07-16, line 6751): 812.2. All instances of Legion on cards a player controls are satisfied by that player playing a single card. Example: One card has three different Legion Abilities. The Legion Text of all three abilities will be active as long as one card has been finalized by the card's controller earlier in the same turn.
- C10 812.2 (Core Rules 2026-10-09, line 7830): 812.2. All instances of Legion on cards a player controls are satisfied by that player playing a single card. Example: One card has three different Legion Abilities. The Legion Text of all three abilities will be active as long as one card has been finalized by the card's controller earlier in the same turn.

Verdict on the answer: C10 SILENT on the exact ruling. The FAQ prints no "Relevant Rules" line. 178.1, 178.2, 178.3 and 812.2 are identical in both editions (compared with the numbers removed) and are the nearest text (a card with several types is each of them; one card can satisfy all the Legion instances of a player). Case-insensitive searches of C10 for "satisf", "single card", "multiple cards" and "more than one type" return the Legion text (812.2, line 7830, and the Legion example at line 1371), 178.1-178.3 (lines 1626-1647), the mandatory-requirements text (lines 3124-3137), the Show Off text (lines 8465-8504) and other hits that do not concern played-card conditions (read on their lines). C10 420.4.b (quoted in Q18) is the one paragraph about conditional clauses that check cards played, and it says they do so by whether the cards have been Finalized. None of these says that one card may, or may not, satisfy several parts of a played-card condition such as Swain's, so C10 is SILENT on it. The answer is in force. VEN-065 and VEN-173 Swain, Visionary read "When I conquer, if you've played a non-token unit, a non-token gear, and a spell this turn, you score 1 point." and VEN-058 Patched Porobot is typed unit and gear, in `data/cards.json`.

Reaches:
- `swain-double-conquer`: HOLDS. notable[1]: "The loop satisfies Swain's clause every pass (Forge = gear, Ekko = unit, Shadow's Call = spell)." against FAQ line 322: "Swain only checks whether you’ve played a non-token unit, a non-token gear, and a spell.". Three cards each satisfy one part of the clause, which satisfies it; FAQ 322-323 add that one card may satisfy several parts. The entry's three-card way is sufficient; whether it is minimal depends on whether the deck can play Patched Porobot, which is UNVERIFIED here (see the findings).
- `garen-fiora-malzahar-facebreaker-recruits`: NOT TOUCHED. Step 1: "Stupefy Garen: 4 Might this turn." against FAQ line 317: "Patched Porobot and Stupefy this turn". Stupefy is only a spell the player casts; the entry has no Swain and no played-card condition, so the ruling on Swain's clause does not reach it.
- `jae-medarda-choose-draw`: NOT TOUCHED. Step 2: "Play Stupefy for 1 Energy, choosing JAE as the unit that gets -1 Might." against FAQ line 317: "Patched Porobot and Stupefy this turn". Stupefy is only a spell the player casts; the entry has no Swain and no played-card condition, so the ruling on Swain's clause does not reach it.
- `swain-shurelya-double-conquer`: HOLDS. Step 2: "Swain's three-part condition is now satisfied for the rest of the turn" against FAQ line 322: "Swain only checks whether you’ve played a non-token unit, a non-token gear, and a spell.". The step plays one gear, one spell and one unit, each non-token, which satisfies the three conditions; the ruling that one card could satisfy several parts does not make the three-card way wrong.
- `scorn-of-the-moon-showdown-energy`: NOT TOUCHED. Step 5: "a unit gets -1 Might this turn and you draw 1" against FAQ line 317: "Patched Porobot and Stupefy this turn". Stupefy is only a spell the player casts; the entry has no Swain and no played-card condition, so the ruling on Swain's clause does not reach it.
- `prodigal-explorer-two-choices-draw`: NOT TOUCHED. Step 2: "it takes -1 Might this turn (to a minimum of 1) and you draw 1" against FAQ line 317: "Patched Porobot and Stupefy this turn". Stupefy is only a spell the player casts; the entry has no Swain and no played-card condition, so the ruling on Swain's clause does not reach it.
- `abandoned-hall-stupefy-swing`: NOT TOUCHED. Step 3: "choosing the biggest attacker: it takes -1 Might this turn" against FAQ line 317: "Patched Porobot and Stupefy this turn". Stupefy is only a spell the player casts; the entry has no Swain and no played-card condition, so the ruling on Swain's clause does not reach it.
- `plundering-poro-patched-porobot-gold-gear-count`: HOLDS. Step 3: "so does a Porobot already in play, by 178.3" against FAQ line 323: "Checks like that do not care whether they were satisfied by multiple cards or a single card relevant to the trigger conditions.". The step counts an in-play Patched Porobot as a gear by 178.3 (notable[3]: "VEN-058 prints UNIT GEAR"), and FAQ 317-323 likewise treat Patched Porobot as both a non-token unit and a non-token gear. The FAQ speaks only of Swain's played-card check and not of "control N or more gear" counts, so it supports the premise (a unit-and-gear card is each of its types) and leaves the count itself where the entry has it.
- `swain-brambleback-conquer-burst`: HOLDS. Step 2: "play a non-token unit, a non-token gear and a spell" against FAQ line 322: "Swain only checks whether you’ve played a non-token unit, a non-token gear, and a spell.". The step states the clause as the FAQ does and satisfies it with a unit, a gear (a Seal at Energy 0) and a spell; one card satisfying two of them (Patched Porobot) would also have worked, but the step's way is sufficient.
- `swain-bard-brambleback-double-conquer-chain`: HOLDS. Step 2: "play a cheap non-token unit, a gear (a Seal is Energy 0) and a cheap spell" against FAQ line 322: "Swain only checks whether you’ve played a non-token unit, a non-token gear, and a spell.". Same: three separate cards satisfy the three-part condition, which the ruling agrees is enough.

### Q20. Swap makes two effects, and a replacement effect takes only the -[M] half (line 327)

The question (line 327): "What happens when my opponent plays Switcheroo on their 2 [M] unit and my empowered Gangplank, Naval?"

> Gangplank, Naval will replace his Might being lowered with him being given +3 [M] this turn. (line 329)
> Swap calculates the difference in Might and generates two effects: an increase, and a decrease. (line 331)
> When a swap effect is applied to two units’ Mights, it gives those units +[M] and -[M] respective to who has the higher Might. (line 332)
> Under the hood, Gangplank’s replacement effect sees the event of him being given -[M] and replaces it with him being given +3 [M] this turn instead. (line 334)
> The event of the other unit being given +[M] is unaffected by Gangplank’s replacement effect. (line 335)
> By the time we apply the replacement effect, the difference between the two units has been calculated. (line 336)
> In the example with the 2 [M] unit, the final Mights of the two units will be 2 [M] → 6 [M], and 6 [M] → 9 [M]. (line 337)
> The way this works is not immediately obvious based on how the swap game action rules are written. (line 339)
> We will clarify this in a future rules update. (line 340)
> Note that this logic also applies to Mel, Newly Awakened and Switcheroo. (line 342)

Relevant Rules: none printed on this question. The FAQ itself says (line 339) that the way this works "is not immediately obvious based on how the swap game action rules are written" and (line 340) "We will clarify this in a future rules update."

Cards: `SFD-145 Switcheroo`, `VEN-069 Mel, Newly Awakened`, `VEN-086 Gangplank, Naval` and `VEN-181 Gangplank, Naval` (`map.json` `.Q` for Q20: SFD-145, VEN-069, VEN-086, VEN-181). Erratum check: the FAQ prints no erratum or revised card text for this question, but `data/errata.json` has one entry for Gangplank, Naval (effective 2026-07-23, source `https://playriftbound.com/en-us/news/announcements/vendetta-errata-updates`): find "give me +3 :rb_might: instead", replace "give me +3 :rb_might: this turn instead". `data/cards.json` VEN-086 and VEN-181 both carry the replaced wording: "[Empower] :rb_rune_body::rb_rune_body: (:rb_rune_body::rb_rune_body:: Empower me. Use only if not Empowered.) / [Empowered][>] If a spell or ability that chooses me would stun me, give me -:rb_might:, or return me to hand, give me +3 :rb_might: this turn instead." (VEN-086) and "[Empower] :rb_rune_body::rb_rune_body: / [Empowered][>] If a spell or ability that chooses me would stun me, give me -:rb_might:, or return me to hand, give me +3 :rb_might: this turn instead." (VEN-181), which is the "+3 [M] this turn" of FAQ line 329. `data/errata.json` has no entry for Switcheroo or Mel, Newly Awakened; their `data/cards.json` texts are "[Hidden] (Hide now for :rb_rune_rainbow: to react with later for :rb_energy_0:.) / [Action] (Play on your turn or in showdowns.) / Swap the Mights of two units at the same battlefield this turn." (SFD-145) and "When you play me, draw 1. / [Empower] :rb_energy_3: (:rb_energy_3:: Empower me. Use only if not Empowered.) / [Empowered][>] Your spells and abilities can't be countered. If a spell or ability you control would give -:rb_might: to a unit it chooses, it gives an additional -1 :rb_might:." (VEN-069).

Grep of both Core editions for swap (`grep -n -i swap`, run 2026-12-02): C07 has 13 lines, C10 has 15. The paragraphs that define the Might swap are C07 433.1 to 433.2.a and C10 434.1 to 434.2.a (pasted below; C10 433 is now Doubling, 433.1 "Doubling is the act of increasing a numeric attribute by an amount equal to that attribute’s current value."). The other hits are listed in full here so none is hidden:

C07 hits:
- line 2783: "to swap locations with the unit Hidden Blade targeted. When Hidden"
- line 4537: "433.         Swap"
- line 4539: "433.1.                Swapping is the act of increasing one numeric value and decreasing another numeric value on some"
- line 4542: "433.1.a.                       Swapping creates two different effects that apply to each attribute. One that Increases one"
- line 4544: "effect that instructed the Swap."
- line 4550: "433.1.c.                       If both attributes are the same numeric value, Swapping has no effect."
- line 4551: "433.2.                Swapping is a Limited Action."
- line 4553: "433.2.a.                      Players may only swap when Game Effects direct them to do so."
- line 4773: "438.7.                 Tokens that have been Created through a Replace action can be instructed to be “Swapped back.”"
- line 4776: "438.7.a.                        Swapping Back is an extension of the Replace action."
- line 4778: "438.7.b.                        To Swap Back, the token stops existing and the original card is returned to the space that"
- line 4782: "to swap back in this way."
- line 4784: "438.7.c.                        If there is nothing in Banishment to swap back to then this object can never swap back."

C10 hits:
- line 3453: "to swap locations with the unit Hidden Blade targeted. When Hidden"
- line 5472: "434.         Swap"
- line 5474: "434.1.                Swapping is the act of increasing one numeric value and decreasing another numeric value on"
- line 5477: "434.1.a.                      Swapping creates two different effects that apply to each attribute. One that Increases one"
- line 5479: "effect that instructed the Swap."
- line 5485: "434.1.c.                      If both attributes are the same numeric value, Swapping has no effect."
- line 5487: "434.1.d.                      If the attributes being swapped are Units’ Mights, this effect is the equivalent to giving"
- line 5490: "434.2.                Swapping is a Limited Action."
- line 5492: "434.2.a.                      Players may only swap when Game Effects direct them to do so."
- line 5720: "439.7.                Tokens that have been Created through a Replace action can be instructed to be “Swapped back.”"
- line 5723: "439.7.a.                       Swapping Back is an extension of the Replace action."
- line 5725: "439.7.b.                       To Swap Back, the token stops existing and the original card is returned to the space that"
- line 5729: "eligible to swap back in this way."
- line 5731: "439.7.c.                       If there is nothing in Banishment to swap back to then this object can never swap back."
- line 6559: "479.4.f.                          Effects for this layer can be identified by the phrase "give,” “swap,” "increase," "decrease,""

C07 text:

> C07 433.1. Swapping is the act of increasing one numeric value and decreasing another numeric value on some number of Game Objects such that their values are reversed. (data/Riftbound-Core-Rules-2026-07-16.txt line 4539)

> C07 433.1.a. Swapping creates two different effects that apply to each attribute. One that Increases one value and one that Decreases the other. These effects last for the duration specified by the effect that instructed the Swap. (data/Riftbound-Core-Rules-2026-07-16.txt line 4542)

> C07 433.1.b. To accomplish this, determine the difference between these values and then apply an Increase for that amount to the lower value of the two attributes, and a Decrease of that amount to the higher value of the two attributes. (data/Riftbound-Core-Rules-2026-07-16.txt line 4546)

> C07 433.1.c. If both attributes are the same numeric value, Swapping has no effect. (data/Riftbound-Core-Rules-2026-07-16.txt line 4550)

> C07 433.2. Swapping is a Limited Action. (data/Riftbound-Core-Rules-2026-07-16.txt line 4551)

> C07 433.2.a. Players may only swap when Game Effects direct them to do so. (data/Riftbound-Core-Rules-2026-07-16.txt line 4553)

> C07 369.1. A Replacement Effect can usually be identified by the presence of the terms “as,” “would,” or "instead." Example: Zhonya's Hourglass reads "The next time a friendly unit would die, kill this instead. Heal that unit, exhaust it, and recall it." This is a replacement effect that alters the execution of any Game Effect that would kill a friendly unit. Example: Undertitan is a unit that reads in part “As I’m revealed from your deck, [Add] [2].” This is a replacement effect that alters the execution of any Game Effect that reveals Undertitan from your deck. (data/Riftbound-Core-Rules-2026-07-16.txt line 3069)

> C07 370.1. Replacement Effects apply to any event or instruction that qualifies for their application. A Replacement Effect will specify the circumstances by which an event or instruction will qualify to be replaced. (data/Riftbound-Core-Rules-2026-07-16.txt line 3096)

C10 mapping: `docs/rules-diff/2026-07-16-to-2026-10-09.md` line 1290, "- **433** -> **434** [number reused]"; `docs/rules-diff/2026-07-16-to-2026-10-09.md` line 1292, "- **433.1** -> **434.1** [number reused]"; `docs/rules-diff/2026-07-16-to-2026-10-09.md` line 1296, "- **433.1.b** -> **434.1.b** [number reused]"; `docs/rules-diff/2026-07-16-to-2026-10-09.md` line 1298, "- **433.1.c** -> **434.1.c**". C10 434.1.d is new (`docs/rules-diff/2026-07-16-to-2026-10-09.md` line 2119, "- **434.1.d** If the attributes being swapped are Units’ Mights, this effect is the equivalent to giving those units a Might increasing effect and a Might decreasing effect respectively.") and so is the Arithmetic-layer phrase list 479.4.f, which names "swap" (`docs/rules-diff/2026-07-16-to-2026-10-09.md` line 2148, "- **479.4.f** Effects for this layer can be identified by the phrase "give,” “swap,” "increase," "decrease," "cost … less," "cost … more," "-X,” or “+X,” in the text. Example: An effect says “I cost [1] less for each card you've played this turn, to a minimum of [1].” The cost is modified in this layer."). C10 369.1 and 370.1 are not in the diff doc (unchanged). C10 text:

> C10 434.1. Swapping is the act of increasing one numeric value and decreasing another numeric value on some number of Game Objects such that their values are reversed. (data/Riftbound-Core-Rules-2026-10-09.txt line 5474)

> C10 434.1.a. Swapping creates two different effects that apply to each attribute. One that Increases one value and one that Decreases the other. These effects last for the duration specified by the effect that instructed the Swap. (data/Riftbound-Core-Rules-2026-10-09.txt line 5477)

> C10 434.1.b. To accomplish this, determine the difference between these values and then apply an Increase for that amount to the lower value of the two attributes, and a Decrease of that amount to the higher value of the two attributes. (data/Riftbound-Core-Rules-2026-10-09.txt line 5481)

> C10 434.1.c. If both attributes are the same numeric value, Swapping has no effect. (data/Riftbound-Core-Rules-2026-10-09.txt line 5485)

> C10 434.1.d. If the attributes being swapped are Units’ Mights, this effect is the equivalent to giving those units a Might increasing effect and a Might decreasing effect respectively. (data/Riftbound-Core-Rules-2026-10-09.txt line 5487)

> C10 434.2. Swapping is a Limited Action. (data/Riftbound-Core-Rules-2026-10-09.txt line 5490)

> C10 434.2.a. Players may only swap when Game Effects direct them to do so. (data/Riftbound-Core-Rules-2026-10-09.txt line 5492)

> C10 479.4.f. Effects for this layer can be identified by the phrase "give,” “swap,” "increase," "decrease," "cost … less," "cost … more," "-X,” or “+X,” in the text. Example: An effect says “I cost [1] less for each card you've played this turn, to a minimum of [1].” The cost is modified in this layer. (data/Riftbound-Core-Rules-2026-10-09.txt line 6559)

> C10 369.1. A Replacement Effect can usually be identified by the presence of the terms “as,” “would,” or "instead." Example: Zhonya's Hourglass reads "The next time a friendly unit would die, kill this instead. Heal that unit, exhaust it, and recall it." This is a replacement effect that alters the execution of any Game Effect that would kill a friendly unit. Example: Undertitan is a unit that reads in part “As I’m revealed from your deck, [Add] [2].” This is a replacement effect that alters the execution of any Game Effect that reveals Undertitan from your deck. (data/Riftbound-Core-Rules-2026-10-09.txt line 3780)

> C10 370.1. Replacement Effects apply to any event or instruction that qualifies for their application. A Replacement Effect will specify the circumstances by which an event or instruction will qualify to be replaced. (data/Riftbound-Core-Rules-2026-10-09.txt line 3806)

Verdict on the answer: **AGREES** on the two-effects half and **C10 SILENT** on the replacement half; the answer stands. C10 434.1.a and 434.1.b are word for word C07 433.1.a and 433.1.b (script-checked), so FAQ lines 331-332 and 336 ("the difference between the two units has been calculated" before the replacement applies) rest on text both editions carry. C10 adds 434.1.d: "If the attributes being swapped are Units’ Mights, this effect is the equivalent to giving those units a Might increasing effect and a Might decreasing effect respectively." That is a partial answer to the promised clarification of line 340; UNVERIFIED that Riot meant 434.1.d as that clarification, since 434.1.d says nothing about replacing one half. No C10 paragraph says what a replacement effect does to a swap's decrease alone, so FAQ lines 334-337 and 342 have no C10 text to compare with and stand as the FAQ's own reading. They rest on 369.1 and 370.1 (identical in both editions): a replacement effect "can usually be identified by the presence of the terms" as, would and instead (369.1), and "Replacement Effects apply to any event or instruction that qualifies for their application." (370.1). The Core Rules name Gangplank only in the tag lists (C07 line 6381, C10 line 7431) and name neither Switcheroo nor Mel, Newly Awakened in either edition (grep of both files, run 2026-12-02); the Radiance FAQ has 0 hits for every D2 card name.

Reaches:
- `mel-matriarch-fizz-removal-chain`: NOT TOUCHED. Step 6: "Any turn after: 'Disempower me, exhaust: Give a unit at a battlefield -2 Might this turn' - and -3 while Mel, Newly Awakened is [Empowered]. Any later Empower you pay re-arms the legend." against FAQ line 342: "Note that this logic also applies to Mel, Newly Awakened and Switcheroo.". The entry uses Mel's extra -1 on the legend's plain -2, not on a swap, and has no Switcheroo or other swap step, so the half-replacement logic of lines 331-337 has nothing to act on. How Mel's additional -1 attaches to a swap's decrease half is not worked out in the FAQ (line 342 gives no numbers); UNVERIFIED.
- `gangplank-ambessa-empowered-removal-split`: HOLDS. Step 2: "Empower Gangplank for 2 Body Power. 442.2 makes the state permanent, so from now on a spell or ability that chooses him and would stun him, shrink him, or bounce him instead gives him +3 Might for the turn." against FAQ line 329: "Gangplank, Naval will replace his Might being lowered with him being given +3 [M] this turn.". The step's "shrink him ... instead gives him +3 Might for the turn" is the same replacement, and "for the turn" matches the errata wording "this turn instead". The swap case is a Might-lowering event like any other, so the step covers it without naming it.
- `switcheroo-pouty-poro-tryndamere-excess-swing`: HOLDS. Step 4: "433.1.b resolves it as +6 to the Poro and -6 to the defender for the turn: the Poro is Might 8 and the defender is Might 2." against FAQ line 331: "Swap calculates the difference in Might and generates two effects: an increase, and a decrease.". The entry's +6/-6 is the difference-first reading of FAQ lines 331-332 and 336, and its Note 3 ("IT IS A SNAPSHOT, NOT A MIRROR.") agrees with line 336. No Gangplank, Naval or Mel is in the entry's `uses[]`, so no replacement effect touches the decrease half. The entry is pinned to C07, whose 433.1.b and 433.1.c are the same text as C10 434.1.b and 434.1.c, so the citations are right as written.

### Q21. Blast Cone stuns Gangplank without choosing him; Back Off on a stunned Gangplank is negated (line 346)

The question (lines 346-349): "What happens when my empowered Gangplank, Naval is moved by my opponent’s Blast Cone’s play effect and they exhaust Blast Cone to stun Gangplank?" "Will he be stunned?" "What happens if I then play Back Off choosing my Gangplank?" "Will he get +3 [M] this turn?"

> Blast Cone will stun Gangplank. (line 351)
> If you play Back Off choosing your stunned Gangplank, he will not receive +3 [M] this turn. (line 352)
> Blast Cone’s triggered ability that stuns units doesn’t choose them, so Gangplank’s replacement effect can’t apply to that event. (line 354)
> Back Off played on a stunned Gangplank does not actually perform the stun game action, because Gangplank is already stunned. (line 355)
> It’s legal to play Back Off, but the instruction will be negated. (line 356)
> In order for Gangplank’s replacement effect to replace an event of him being stunned, the stun game action must actually be performed. (line 357)
> Similarly, if an effect that said “Friendly units can’t be stunned” were active with a friendly empowered Gangplank, Naval is on the board, a stun effect that is played choosing Gangplank wouldn’t generate an event that Gangplank could replace, because no stun game action is performed. (line 358)
> Relevant Rules: 423.1.a.1. (line 360)

Cards: `VEN-086 Gangplank, Naval`, `VEN-181 Gangplank, Naval`, `UNL-133 Blast Cone` and `UNL-042 Back Off` (`map.json` `.Q` for Q21: VEN-086, VEN-181, UNL-133, UNL-042). Erratum check: the FAQ prints no erratum or revised card text for this question. Gangplank, Naval has the dated erratum described under Q20 (find "give me +3 :rb_might: instead", replace "give me +3 :rb_might: this turn instead", effective 2026-07-23); `data/errata.json` has no entry for Blast Cone or Back Off. `data/cards.json` UNL-133 reads "When you play this, you may move an enemy unit. / When you move an enemy unit, you may exhaust this to [Stun] it. (It doesn't deal combat damage this turn.)" and UNL-042 reads "[Hidden] (Hide now for :rb_rune_rainbow: to react with later for :rb_energy_0:.) / [Action] (Play on your turn or in showdowns.) / [Stun] a unit. (It doesn't deal combat damage this turn.) / If you played this from your hand, draw 1.".

The FAQ cites 423.1.a.1 (a C07 number). C07 text, with the sibling Stunned paragraphs and the replacement-effect paragraphs the other half of the answer uses (369.1 and 370.1 are pasted under Q20 and are the same text in both editions):

> C07 423.1.a. Stunned is a binary state. A Unit is Stunned or it isn't. (data/Riftbound-Core-Rules-2026-07-16.txt line 4160)

> C07 423.1.a.1. A Stunned Unit can not be Stunned again. Example: Eclipse Herald has the ability "When you stun an enemy unit, ready me and give me +1 [M] this turn." Its controller plays a spell that reads "Stun a unit." They may choose a unit that's already stunned, but if they do, Eclipse Herald will not trigger. (data/Riftbound-Core-Rules-2026-07-16.txt line 4162)

> C07 423.1.a.2. Stunned Units lose the Stunned status during step 3d of the end of turn cleanup. (data/Riftbound-Core-Rules-2026-07-16.txt line 4168)

> C07 423.1.b. A Stunned Unit does not contribute its might to damage in the combat damage step. See rule 465. The Combat Damage Step for more information. (data/Riftbound-Core-Rules-2026-07-16.txt line 4170)

C10 mapping: `docs/rules-diff/2026-07-16-to-2026-10-09.md` line 1070, "- **423** -> **424** [number reused, also a Tournament Rules number]"; `docs/rules-diff/2026-07-16-to-2026-10-09.md` line 1072, "- **423.1** -> **424.1** [number reused, also a Tournament Rules number]"; `docs/rules-diff/2026-07-16-to-2026-10-09.md` line 1074, "- **423.1.a** -> **424.1.a** [number reused]"; `docs/rules-diff/2026-07-16-to-2026-10-09.md` line 1076, "- **423.1.a.1** -> **424.1.a.1**"; `docs/rules-diff/2026-07-16-to-2026-10-09.md` line 1078, "- **423.1.a.2** -> **424.1.a.2**". C10 text:

> C10 424.1.a. Stunned is a binary state. A Unit is Stunned or it isn't. (data/Riftbound-Core-Rules-2026-10-09.txt line 5088)

> C10 424.1.a.1. A Stunned Unit can not be Stunned again. Example: Eclipse Herald has the ability "When you stun an enemy unit, ready me and give me +1 [M] this turn." Its controller plays a spell that reads "Stun a unit." They may choose a unit that's already stunned, but if they do, Eclipse Herald will not trigger. (data/Riftbound-Core-Rules-2026-10-09.txt line 5090)

> C10 424.1.a.2. Stunned Units lose the Stunned status during step 3d of the end of turn cleanup. (data/Riftbound-Core-Rules-2026-10-09.txt line 5096)

> C10 424.1.b. A Stunned Unit does not contribute its might to damage in the combat damage step. See rule 467. The Combat Damage Step for more information. (data/Riftbound-Core-Rules-2026-10-09.txt line 5098)

Verdict on the answer: **AGREES** with C10. C10 424.1.a.1 is word for word C07 423.1.a.1 (script-checked), with the same Eclipse Herald example ("They may choose a unit that's already stunned, but if they do, Eclipse Herald will not trigger."), and 424.1.a and 424.1.a.2 are unchanged too; 424.1.b differs only in its cross-reference (rule 465 became 467). The other half of the answer, that Blast Cone's trigger "doesn’t choose" the unit (line 354), is the card text (UNL-133: "When you move an enemy unit, you may exhaust this to [Stun] it.") read against Gangplank's gate "a spell or ability that chooses me" and against 369.1 and 370.1, under which "Replacement Effects apply to any event or instruction that qualifies for their application." (370.1). C10 has no paragraph that names Gangplank, Blast Cone or Back Off in a stun rule: a grep of both editions (run 2026-12-02) finds Gangplank only in the tag lists (C07 line 6381, C10 line 7431), Blast Cone nowhere, and Back Off only in the C10 example at lines 855-857 (a spell that checks whether it was played from hand). The answer stands.

Reaches:
- `gangplank-ambessa-empowered-removal-split`: HOLDS. Step 2: "Empower Gangplank for 2 Body Power. 442.2 makes the state permanent, so from now on a spell or ability that chooses him and would stun him, shrink him, or bounce him instead gives him +3 Might for the turn." against FAQ line 354: "Blast Cone’s triggered ability that stuns units doesn’t choose them, so Gangplank’s replacement effect can’t apply to that event.". Step 2 gates the replacement on "a spell or ability that chooses him", and Note 2 says it is "gated on 'a spell or ability that chooses me'", which is the FAQ's reading. Caveat on the notes, not the step: Note 0 says Gangplank "turns each attempt into '+3 :rb_might: this turn'" and Note 4 says he "grows to 9 for the turn each time one is tried". FAQ lines 355-357 say a stun is replaced only if the stun game action is actually performed, so an attempt on an already-stunned Gangplank (for example after an unchosen Blast Cone stun) replaces nothing; "each attempt" is true only while the attempt would perform the action. The class (ENGINE), the three shapes and the +3 are unaffected.
- `blast-cone-moonfall-forced-attacker`: HOLDS. Step 3: "The Cone's second trigger sees the enemy move: exhaust it to [Stun] the unit you just dragged." against FAQ line 351: "Blast Cone will stun Gangplank.". The Cone's trigger stuns the unit it moved without choosing it, which is FAQ lines 351 and 354. Note 3 closes with "424.1.a.1 ('A Stunned Unit can not be Stunned again') closes the other door.", the paragraph FAQ line 360 cites as 423.1.a.1 (same text in both editions).
- `vex-mocking-blast-cone-drag-and-tank`: HOLDS. Step 4: "The Cone's second trigger fires on that move: exhaust it to stun the unit it just moved." against FAQ line 351: "Blast Cone will stun Gangplank.". Same Blast Cone trigger on a moved enemy unit; Note 1 ("AND IT ARRIVES STUNNED.") relies on 424.1.b (a Stunned Unit does not contribute its might to combat damage), which is the C07 423.1.b text with the cross-reference renumbered.
- `blast-cone-iascylla-responsible-move-stun`: HOLDS. Step 5: "Stun the dragged body." against FAQ line 351: "Blast Cone will stun Gangplank.". The Blast Cone stun on the dragged body agrees with FAQ lines 351 and 354. Note 8 ("ONE STUN PER TURN, NOT ONE PER MOVE. 424.1.a.1 - 'A Stunned Unit can not be Stunned again'") states the no-restun rule the FAQ applies in lines 355-357; the entry allows one stun per turn per Cone and does not count a second stun on the same body, so nothing in it contradicts the negation.
- `twilight-reveler-svellsongur-stellacorn-draw`: NOT TOUCHED. Step 2: "First pass only: Back Off on the enemy defender. It stays stunned all turn (423.1.a.2), and playing it from hand draws 1." against FAQ line 355: "Back Off played on a stunned Gangplank does not actually perform the stun game action, because Gangplank is already stunned.". Back Off is played once, on the first pass, on an enemy defender, and there is no Gangplank, Naval in the entry, so the negated-instruction case of lines 355-357 does not arise; the step's 423.1.a.2 ("Stunned Units lose the Stunned status during step 3d of the end of turn cleanup.") is the same text as C10 424.1.a.2.
- `threshold-reveler-infinite-energy`: NOT TOUCHED. Step 1: "First pass only: play Back Off from hand (3 Energy) on the enemy defender. It stays Stunned for the whole turn (423.1.a.2) and the play draws 1." against FAQ line 355: "Back Off played on a stunned Gangplank does not actually perform the stun game action, because Gangplank is already stunned.". Back Off is played once, on the first pass, on an enemy defender, and there is no Gangplank, Naval in the entry, so the negated-instruction case of lines 355-357 does not arise; the step's 423.1.a.2 ("Stunned Units lose the Stunned status during step 3d of the end of turn cleanup.") is the same text as C10 424.1.a.2.
- `reveler-svellsongur-jhin-infinite-power`: NOT TOUCHED. Step 2: "First pass only: Back Off from hand (3 Energy) on the enemy defender; it stays Stunned all turn (423.1.a.2) and draws 1." against FAQ line 355: "Back Off played on a stunned Gangplank does not actually perform the stun game action, because Gangplank is already stunned.". Back Off is played once, on the first pass, on an enemy defender, and there is no Gangplank, Naval in the entry, so the negated-instruction case of lines 355-357 does not arise; the step's 423.1.a.2 ("Stunned Units lose the Stunned status during step 3d of the end of turn cleanup.") is the same text as C10 424.1.a.2.
- `desert-call-vi-sand-soldier-plaza`: NOT TOUCHED. Step 1: "Run reveler-svellsongur-jhin-infinite-power first: Back Off from hand, the two Revelers alternating into the opponent's battlefield, Jhin on the spare ready. Take the Plaza with a body and leave it there." against FAQ line 355: "Back Off played on a stunned Gangplank does not actually perform the stun game action, because Gangplank is already stunned.". The step only runs the Back Off entry it names, on the first pass and on an enemy defender, with no Gangplank, Naval in `uses[]`, so the negated-instruction case of lines 355-357 does not arise.

### Q22. Stupefy on a 1-Might Gangplank gives no -[M] to replace (line 364)

The question (lines 364-365): "What happens if I play Stupefy on my 1 [M] empowered Gangplank, Naval?" "Will he get +3 [M] this turn?"

> He will not. (line 367)
> In order for his replacement effect to apply, the event of him being given -[M] must occur. (line 369)
> In the case of Stupefy played on a 1 [M] unit, no -[M] is given; it is snapshot to -0 [M]. (line 370)
> Thus, there is no suitable event for Gangplank’s replacement effect to replace. (line 371)
> Relevant Rules: 477.3.b. (line 373)

Cards: `OGN-095 Stupefy`, `VEN-086 Gangplank, Naval` and `VEN-181 Gangplank, Naval` (`map.json` `.Q` for Q22: OGN-095, VEN-086, VEN-181). Erratum check: the FAQ prints no erratum or revised card text for this question. Gangplank, Naval has the dated erratum described under Q20 (replace "give me +3 :rb_might: this turn instead"); `data/errata.json` has no entry for Stupefy, whose `data/cards.json` text is "[Reaction] (Play any time, even before spells and abilities resolve.) / Give a unit -1 :rb_might: this turn, to a minimum of 1 :rb_might:. Draw 1.".

The FAQ cites 477.3.b (a C07 number). C07 text, with 477.3.a which names the Arithmetic layer and its traits:

> C07 477.3.a. This layer deals with the mathematics of increasing and decreasing the numeric values of the traits of Game Objects. Might Energy Cost Power Cost (data/Riftbound-Core-Rules-2026-07-16.txt line 5493)

> C07 477.3.b. When an arithmetic effect from a source that is not a passive ability has a limitation that applies, it is limited at the time of its application, and is “remembered” at that limited level for the duration of its effect. This process is called “snapshotting.” Example: If an effect gives a unit “-4 [M] to a min of 1 this turn” choosing a unit with 2 [M], then the effect will generate -1 [M] this turn. Example: A unit reads “Units you control here have their Might increased to 5 [M].” This is a passive ability, so it will not snapshot. Example: A spell reads “Increase a friendly unit’s Might to 5 [M].” This effect is applied once, with an unlimited duration. Because it isn’t from a passive ability, it will snapshot. (data/Riftbound-Core-Rules-2026-07-16.txt line 5499)

C07-to-C10 layer remap: C10 added a Copy Effects layer first (479.1, new: `docs/rules-diff/2026-07-16-to-2026-10-09.md` line 2141, "- **479.1** 1. Copy Effects"; C07 477.1.b, "Copy effects are applied in this layer.", sat inside the Trait-Altering layer and is listed deleted at `docs/rules-diff/2026-07-16-to-2026-10-09.md` line 59, "- **477.1.b** deleted (nearest 479.4.d, sim 0.42)"), so the layers move down one number. C07 477.1 "1. Trait-Altering Effects" (L5423), 477.2 "2. Ability-Altering Effects" (L5473) and 477.3 "3. Arithmetic" (L5491) are C10 479.2 "2. Trait-Altering Effects" (L6477), 479.3 "3. Ability-Altering Effects" (L6495) and 479.4 "4. Arithmetic Effects" (L6512), with 479.1 "1. Copy Effects" new (L6447). The diff doc maps the two paragraphs this answer uses as `docs/rules-diff/2026-07-16-to-2026-10-09.md` line 1832, "- **477.3.a** -> **479.4.a**" and `docs/rules-diff/2026-07-16-to-2026-10-09.md` line 1834, "- **477.3.b** -> **479.4.b**"; its other line for the Arithmetic heading is `docs/rules-diff/2026-07-16-to-2026-10-09.md` line 1824, "- **477** -> **479** [number reused]". C10 479 is a reused number: C07 479.1 and 479.2 map to C10 481.1 and 481.2 (`docs/rules-diff/2026-07-16-to-2026-10-09.md` line 1864, "- **479.1** -> **481.1** [number reused]"; `docs/rules-diff/2026-07-16-to-2026-10-09.md` line 1866, "- **479.2** -> **481.2** [number reused]"), so C07 479 is not the layer chapter. C10 text:

> C10 479.4.a. This layer deals with the mathematics of increasing and decreasing the numeric values of the traits of Game Objects. Might Energy Cost Power Cost (data/Riftbound-Core-Rules-2026-10-09.txt line 6514)

> C10 479.4.b. When an arithmetic effect from a source that is not a passive ability has a limitation that applies, it is limited at the time of its application, and is “remembered” at that limited level for the duration of its effect. This process is called “snapshotting.” Example: If an effect gives a unit “-4 [M] to a min of 1 this turn” choosing a unit with 2 [M], then the effect will generate -1 [M] this turn. Example: A unit reads “Units you control here have their Might increased to 5 [M].” This is a passive ability, so it will not snapshot. Example: A spell reads “Increase a friendly unit’s Might to 5 [M].” This effect is applied once, with an unlimited duration. Because it isn’t from a passive ability, it will snapshot. (data/Riftbound-Core-Rules-2026-10-09.txt line 6520)

Verdict on the answer: **AGREES** with C10. C10 479.4.b is word for word C07 477.3.b (script-checked), including the worked example "If an effect gives a unit “-4 [M] to a min of 1 this turn” choosing a unit with 2 [M], then the effect will generate -1 [M] this turn." FAQ line 370 applies that to a 1 [M] unit ("no -[M] is given; it is snapshot to -0 [M]"); the paragraph's example uses a 2 [M] unit, so the 1 [M] case is the FAQ's own extension of it, not a quoted example. The second half of the answer (lines 369 and 371: a replacement effect needs an event to replace) rests on 369.1 and 370.1, which are the same text in both editions (pasted under Q20). Nothing in C10 contradicts it; the Radiance FAQ has 0 hits for Stupefy or Gangplank.

Reaches:
- `garen-fiora-malzahar-facebreaker-recruits`: HOLDS. Step 1: "Stupefy Garen: 4 Might this turn." against FAQ line 370: "In the case of Stupefy played on a 1 [M] unit, no -[M] is given; it is snapshot to -0 [M].". Garen, Commander (OGS-013) has printed Might 5 in `data/cards.json`, so the "to a minimum of 1" floor does not bind and the full -1 is given: 5 to 4, as the step says.
- `jae-medarda-choose-draw`: HOLDS. Step 5: "Stupefy resolves: -1 Might on Jae and its own Draw 1." against FAQ line 370: "In the case of Stupefy played on a 1 [M] unit, no -[M] is given; it is snapshot to -0 [M].". Jae Medarda (SFD-142) has printed Might 5 and Note 5 says "'-1 Might this turn, to a minimum of 1' runs him 5 -> 4 -> 3 -> 2 over three casts." over three casts, so every cast starts above 2 and gives a real -1; the 1 [M] case of line 370 is never reached.
- `prodigal-explorer-two-choices-draw`: HOLDS. Step 2: "Play Stupefy (E1) choosing an enemy unit: it takes -1 Might this turn (to a minimum of 1) and you draw 1." against FAQ line 370: "In the case of Stupefy played on a 1 [M] unit, no -[M] is given; it is snapshot to -0 [M].". The step states the card's own floor, "(to a minimum of 1)", which FAQ line 370 and 479.4.b read as a snapshot of -0 on a 1 [M] unit. The entry counts only the choice and the draw, and both happen whatever -[M] results, so the step agrees; no Might count depends on it.
- `abandoned-hall-stupefy-swing`: HOLDS. Step 3: "Inside the Combat's Closed State, where 312.2.c gives you priority and 813.1.c.1 admits a [Reaction] card, play Stupefy (E1) choosing the biggest attacker: it takes -1 Might this turn." against FAQ line 370: "In the case of Stupefy played on a 1 [M] unit, no -[M] is given; it is snapshot to -0 [M].". Note 1 already applies 479.4.b per Stupefy: "479.4.b caps the REDUCTION and floors do not stack, so an attacker at Might 5 goes 5, 4, 3, 2". The biggest attacker is at Might 5 and never gets to 1, so each of the three casts gives a real -1 and the arithmetic (six Might of swing) stands.
- `scorn-of-the-moon-showdown-energy`: NOT TOUCHED. Step 5: "Spend that Energy inside the showdown on Stupefy (E1): a unit gets -1 Might this turn and you draw 1." against FAQ line 370: "In the case of Stupefy played on a 1 [M] unit, no -[M] is given; it is snapshot to -0 [M].". Stupefy is only the 1-Energy [Reaction] payoff for the legend's Energy; no Might count, replacement effect or target Might depends on the -1.
- `gangplank-ambessa-empowered-removal-split`: HOLDS. Step 2: "Empower Gangplank for 2 Body Power. 442.2 makes the state permanent, so from now on a spell or ability that chooses him and would stun him, shrink him, or bounce him instead gives him +3 Might for the turn." against FAQ line 369: "In order for his replacement effect to apply, the event of him being given -[M] must occur.". Step 2 says the replacement applies when a spell or ability "would" shrink him, which presupposes the -[M] event of line 369. Caveat on Note 4, not the step: it says he "grows to 9 for the turn each time one is tried", and line 370 says a Stupefy on a 1 [M] Gangplank gives no -[M] to replace, so that attempt adds nothing. The entry declares him at 6 Might, so its own count is not at the floor.

### Q23. Hidden Blade against Akali, Deadly Weapon's move trigger (line 377)
Cards: `OGN-213 Hidden Blade`, `VEN-021 Akali, Deadly Weapon`.

> It will. (line 380)
> Akali is another case where her ability refers to information implicit to its own trigger condition, similar to Iascylla. (line 382)
> Akali’s “battlefield I moved to or from” doesn’t require her to be on the board in order for us to be able to identify it, nor does it reference information about her current state. (line 383)
> Even if she leaves the board, that information was checked when her ability triggered, and it is still available to us on resolution. (line 384)

Core paragraph the FAQ cites (line 386: "Relevant Rules: 359.3.f.3."), identical in C07 and C10; the example is Lillia, not Akali:

- C07 359.3.f.3 (line 2971) = C10 359.3.f.3 (line 3671), identical in both editions: "359.3.f.3. Some information used by triggered abilities is referenced from the trigger condition of the ability. This information is checked when the trigger condition is fulfilled. Example: Lillia, Fae Fawn reads “when I move from a location, play a 3 [M] Sprite token with Temporary there.” If Lillia moves to a battlefield, her triggered ability will be placed on the chain and it will note the location she moved from when it does so. If she moves to a non-board zone in reaction to the triggered ability on the chain, it will not affect where the Sprite token will be played when the triggered ability resolves."

Verdict on the answer: **AGREES**. Akali's "a battlefield I moved to or from" is information from the trigger condition, checked when the condition is fulfilled, which is FAQ line 384. No FAQ erratum or revised card text is printed; `data/cards.json` `VEN-021` text is "[Empower] ... When I move, you may deal 1 to a unit at a battlefield I moved to or from. If I'm [Empowered], deal 2 instead." with no errata.

Reaches:
- `shuriken-flip-akali-deadly-weapon-move-ping`: HOLDS. Step 5: "Her trigger fires on that Move: 2 more to a unit at either the battlefield she left or the one she reached." against FAQ line 384: "Even if she leaves the board, that information was checked when her ability triggered, and it is still available to us on resolution.". The entry is walked against C10. Step 5 reads "the battlefield she left or the one she reached" off her move trigger, which is the information FAQ lines 383-384 say was checked when the ability triggered and stays available on resolution even if she leaves the board (359.3.f.3, identical in both editions). So the ping lands wherever the opponent bounces or kills her in response. The "2 more" is her [Empowered] amount (step 2: "her ping is 2 from here on"); whether that amount can still be read from a unit that has left the board is not answered by the FAQ (UNVERIFIED), and the entry does not model her leaving.
- `renata-time-warp-ekko-refresh`: NOT TOUCHED. Step 4: "Play Hidden Blade from hidden for 0 (or Deathgrip for 2 Energy) to kill Ekko: his Deathknell recycles him and readies the eight runes still on the board." against FAQ line 380: "It will.". Hidden Blade is only the kill on Ekko. No Akali and no trigger reading information from its own trigger condition is involved.
- `katarina-reckless-hidden-blade`: NOT TOUCHED. Step 5: "The Blade kills a unit at the battlefield it was hidden at (811.1.d.2); its controller draws 2." against FAQ line 380: "It will.". No Akali in the entry and no step reads a battlefield that a unit moved to or from. Hidden Blade is only the card Katarina plays from face down (step 4) to kill a unit and draw 2 (step 5), and her own triggers ("ready me", "deal 2 to an enemy unit") read no trigger-condition information.
- `hidden-blade-tactical-retreat-linked-instruction-draw`: NOT TOUCHED. Step 4: "Play Hidden Blade, targeting your own saved unit. Its first instruction attempts to kill it." against FAQ line 380: "It will.". Hidden Blade targets a friendly unit shielded by Tactical Retreat. There is no Akali and no ability whose resolution reads information from its own trigger condition; the linked-instruction side of Hidden Blade is Q34 below.

### Q24. Heimerdinger, Inventor gains the whole [Empowered] ability of Defender of Tomorrow (line 390)

The question (lines 390-391): "Can I activate an empowered Heimerdinger, Inventor to ready 2 gear if my Jayce, Defender of Tomorrow legend isn’t empowered?" "What about if my Heimerdinger isn’t empowered?"

> You can activate Heimerdinger’s ability if he is empowered, regardless of the empowered status of Jayce, Defender of Tomorrow. (line 393)
> 1. First is that a dependent keyword (the kind of ability that [Level][>] or [Empowered][>] are when they appear with the arrow) includes the whole of the ability, including the dependent ability. (line 397)
> 2. Second is that a dependent keyword’s dependent ability still exists and can be referenced while it is inactive—that is, if its condition isn’t met. (line 400)
> In this case, the condition is that the source of the ability is empowered. (line 401)
> Heimerdinger gains all activated abilities that have the [E] symbol in their cost, and he gains the entire ability, restrictions, costs, dependent keywords and all. (line 403)
> Heimerdinger can gain this ability even if Defender of Tomorrow isn’t empowered because of that second point we made previously. (line 408)
> > The Dependent Ability is present on the card for the sake of reference or evaluation until the Condition is met. (line 412)
> Heimerdinger, Inventor is exactly one such effect. (line 415)
> Relevant Rules: 727.1., 727.1.b., 727.1.b.1. (line 417)

Cards: `OGN-111 Heimerdinger, Inventor` (data/cards.json text: "I have all :rb_exhaust: abilities of all friendly legends, units, and gear."), `VEN-149` and `VEN-194` `Defender of Tomorrow` (legend; data/cards.json text: "[Empower] :rb_energy_2::rb_rune_rainbow::rb_rune_rainbow: (:rb_energy_2::rb_rune_rainbow::rb_rune_rainbow:: Empower me. Use only if not Empowered.) / :rb_energy_1:, :rb_exhaust:: Ready a gear. / [Empowered][>] :rb_energy_1:, :rb_exhaust:: Ready 2 gear."). The FAQ writes "Jayce, Defender of Tomorrow"; data/cards.json names both legends "Defender of Tomorrow". The ability the FAQ quotes at line 406, "[Empowered][>] [1], [E]: Ready 2 gear.", is the third line of both cards' text once the icons are converted. The FAQ prints no erratum or revised card text for this question, and data/cards.json has no errata on OGN-111 (`errata: None`).

The FAQ cites 727.1., 727.1.b., 727.1.b.1. (line 417; C07 numbers). The three paragraphs have the same number and the same words in C07 and C10 (compared after collapsing whitespace). Text:

> C07 727.1. A Dependent Keyword is comprised of both a Condition that it is short for, and an ability of some format immediately after the Keyword itself. Example: Noxus Hopeful has “[Legion][>] I cost [2] less.” [Legion] is short for the condition “if you have played another card this turn, this card gains [Text],” while “I cost [2] less” is the dependent ability. (data/Riftbound-Core-Rules-2026-07-16.txt line 6111)
> C07 727.1.b. The Dependent Ability associated with the Dependent Keyword is Inactive on the card with the Dependent Keyword until the Condition is met, when it becomes Active (data/Riftbound-Core-Rules-2026-07-16.txt line 6130)
> C07 727.1.b.1. The Dependent Ability is present on the card for the sake of reference or evaluation until the Condition is met See rule 720. Inactive for more information (data/Riftbound-Core-Rules-2026-07-16.txt line 6133)

The source prints no full stop after "met" in 727.1.b.1 and continues "See rule 720. Inactive for more information"; the FAQ quotes it at line 412 up to "met." Supporting paragraphs the FAQ does not cite (C10; the Empowered keyword paragraphs are word for word the same in C07, and 722.1 is the same in C07):

> C10 828.1. Empowered is a Dependent Keyword. (data/Riftbound-Core-Rules-2026-10-09.txt line 8331)
> C10 828.1.b. Starting from the keyword to the end of the clause, the entire statement is the Empowered Ability. (data/Riftbound-Core-Rules-2026-10-09.txt line 8335)
> C10 828.1.c. As long as the Game Object has the Empowered status, then the Dependent Ability will be active. (data/Riftbound-Core-Rules-2026-10-09.txt line 8342)
> C10 722. Inactive text is still present on cards. (data/Riftbound-Core-Rules-2026-10-09.txt line 7113)
> C10 722.1. Cards with Inactive text still have keywords for the sake of Game Effects that want to reference or see if a card has a keyword. (data/Riftbound-Core-Rules-2026-10-09.txt line 7115)
> C10 721.2. Inactive Abilities do not trigger, do not apply, and cannot be activated. Inactive instructions are not processed. (data/Riftbound-Core-Rules-2026-10-09.txt line 7110)

Verdict on the answer: AGREES, in force. Point 1 of the answer (line 397, the dependent keyword includes the whole ability) is 727.1 and 828.1.b ("the entire statement is the Empowered Ability"). Point 2 (line 400, the inactive dependent ability still exists and can be referenced) is 727.1.b.1 and 722.1. The condition in line 401 is 828.1.c: the dependent ability is active as long as "the Game Object has the Empowered status". That Heimerdinger's copy keeps the dependent keyword is line 403's reading of OGN-111's printed text; I did not look for a Core paragraph on it (UNVERIFIED in the Core). Several answers in this FAQ promise a later clarification; none of lines 390-552 does, so there is nothing for C10 to have clarified. The Radiance FAQ (2026-10-26) outranks C10: a line count of its text for the names this question uses prints Heimerdinger: 0; Defender of Tomorrow: 0; Dependent: 0; 727: 0, so it does not touch the question.

Reaches:
- `platewyrm-egg-defender-gate`: NOT TOUCHED. Step 3: "Defender of Tomorrow (Empowered): 1E and exhaust the legend to ready two Eggs" against FAQ line 401: "In this case, the condition is that the source of the ability is empowered.". The legend uses its own [Empowered] ability with the legend as the source, and no step has Heimerdinger gain it, so the "gains the entire ability" half of the ruling (line 403) does not arise. The step's "(Empowered)" is consistent with line 401 but is not what the question rules on. See the findings for a missing Empower prerequisite.
- `hextech-disc-defender-mech-token`: NOT TOUCHED. Step 4: "Activate the Defender: 1 Energy, exhaust, ready 2 gear" against FAQ line 401: "In this case, the condition is that the source of the ability is empowered.". Step 1 Empowers the legend itself before this activation, so the source is empowered as line 401 requires; no step has Heimerdinger gain the ability, so the ruling's subject is absent.
- `miss-fortune-defender-hextech-double`: NOT TOUCHED. Step 4: "Defender activation 1 (1 Energy, exhaust): Ready 2 gear" against FAQ line 401: "In this case, the condition is that the source of the ability is empowered.". Step 1 Empowers the legend itself; Heimerdinger is not in the entry, so the ruling's subject (a copy of the dependent ability) is absent.
- `malzahar-gate-sprite-fountain-power`: NOT TOUCHED. Uses note (VEN-149): "Its own '1 Energy, exhaust: Ready a gear' never reaches Malzahar, who is a unit" against FAQ line 401: "In this case, the condition is that the source of the ability is empowered.". The legend is only the Domain Identity shell and its abilities are never used (no step names it); the entry has no step at all about the legend or Heimerdinger.
- `heimerdinger-renata-remote-score`: HOLDS. Step 2: "He now has her '4 Energy + 4 Mind Power, exhaust: Score 1 point'." against FAQ line 403: "Heimerdinger gains all activated abilities that have the [E] symbol in their cost, and he gains the entire ability, restrictions, costs, dependent keywords and all.". The step cites R30 = B (rules-findings.md line 404: the copy keeps Renata's "Use my abilities only while I'm at a battlefield" clause, voted 2026-09-06), and line 403 now says the same in Riot's words: the copied ability comes with its "restrictions, costs, dependent keywords and all". The step also places Heimerdinger at a battlefield first, as the carried clause needs. No [Empowered] state is involved.
- `heimerdinger-vanguard-armory-recruits`: HOLDS. Step 3: "Exhaust Heimerdinger, using his copy of the same ability: three more." against FAQ line 403: "Heimerdinger gains all activated abilities that have the [E] symbol in their cost, and he gains the entire ability, restrictions, costs, dependent keywords and all.". Vanguard Armory's ability is "exhaust: Play three 1 Might Recruit unit tokens" (SFD-168) with an [E] cost and no restriction or dependent keyword, so the whole copy is the same ability and the step's second activation is as claimed.
- `heimerdinger-malzahar-double-power`: HOLDS. Step 3: "exhaust Heimerdinger, using his copy of the same ability" against FAQ line 403: "Heimerdinger gains all activated abilities that have the [E] symbol in their cost, and he gains the entire ability, restrictions, costs, dependent keywords and all.". Malzahar, Fanatic's ability (OGN-113) has the kill as part of its cost and the [E] in its cost; line 403 says Heimerdinger gains the entire ability with its costs, so he pays the second kill and gets the second [Add]. No dependent keyword or [Empowered] is involved.
- `heimerdinger-herald-legend-recruits`: HOLDS. Step 4: "exhaust Heimerdinger, using his copy of the same ability" against FAQ line 403: "Heimerdinger gains all activated abilities that have the [E] symbol in their cost, and he gains the entire ability, restrictions, costs, dependent keywords and all.". Herald of the Arcane's ability (OGN-265) is ":rb_energy_1:, :rb_exhaust:: Play a 1 :rb_might: Recruit unit token."; the step pays the 1 Energy again for the copy, which is the "costs" half of line 403.
- `heimerdinger-ultrasoft-poro-plaza`: HOLDS. Step 4: "activate the Poro (two Birds) and Heimerdinger, who has the same ability (two Birds)" against FAQ line 403: "Heimerdinger gains all activated abilities that have the [E] symbol in their cost, and he gains the entire ability, restrictions, costs, dependent keywords and all.". Ultrasoft Poro (UNL-160) ends "Use this ability only while I'm at a battlefield." Step 3 plays Heimerdinger to the Plaza, a battlefield, so the restriction line 403 says travels with the copy is met.
- `herald-heimerdinger-armory-plaza`: HOLDS. Step 4: "Exhaust Heimerdinger, using his copy of that same ability, for three more." against FAQ line 403: "Heimerdinger gains all activated abilities that have the [E] symbol in their cost, and he gains the entire ability, restrictions, costs, dependent keywords and all.". Vanguard Armory's ability (SFD-168) is exhaust-only with no restriction; the copy is the whole ability, as line 403 says.
- `armory-heimerdinger-bottled-constellation`: HOLDS. Step 2: "Heimerdinger — using his copy of the Armory's ability — for three more" against FAQ line 403: "Heimerdinger gains all activated abilities that have the [E] symbol in their cost, and he gains the entire ability, restrictions, costs, dependent keywords and all.". Same ability and reading as the other Armory entries: an [E]-cost ability with no restriction, copied whole.
- `heimerdinger-armory-plaza`: HOLDS. Step 4: "exhaust Heimerdinger for three more off his copy of the same ability" against FAQ line 403: "Heimerdinger gains all activated abilities that have the [E] symbol in their cost, and he gains the entire ability, restrictions, costs, dependent keywords and all.". Same ability and reading as the other Armory entries: an [E]-cost ability with no restriction, copied whole.

### Q25. Astral Heron discounts the next card played, after its trigger resolves (line 421)

The question (line 421): "What card does Astral Heron’s triggered ability discount?"

> It discounts the next card played (added to the chain and queued for finalization) this turn after the ability resolves. (line 423)
> Astral Heron has received an erratum to update its wording: “When you play your first card each turn, if I'm at a battlefield, the next card you play this turn costs [2][A][A] less.” (line 425)

Cards: `VEN-044 Astral Heron` (data/cards.json text: "When you play your first card each turn, if I'm at a battlefield, the next card you play this turn costs :rb_energy_2::rb_rune_rainbow::rb_rune_rainbow: less.", `errata: [effective 2026-07-23, source https://playriftbound.com/en-us/news/announcements/vendetta-errata-updates]`).

Erratum check: line 425's wording, with "[2][A][A]" converted to ":rb_energy_2::rb_rune_rainbow::rb_rune_rainbow:", equals the data/cards.json text of VEN-044 character for character (the build script asserted it). data/errata.json carries the overlay as one entry named "Astral Heron" (the file keys by card name, not code): effective 2026-07-23, find "your next card costs :rb_energy_2::rb_rune_rainbow::rb_rune_rainbow: less", replace "the next card you play this turn costs :rb_energy_2::rb_rune_rainbow::rb_rune_rainbow: less".

The FAQ cites no rule for this question. C07 (2026-07-16) has no paragraph on it: "Astral Heron" occurs 0 times in the C07 file and once in C10 (data/Riftbound-Core-Rules-2026-10-09.txt, 420.5). docs/rules-diff/2026-07-16-to-2026-10-09.md lists 420.5 under "Core Rules: new-only paragraphs" (diff line 2115, under the heading at line 2063). C10 text:

> C10 420.5. If an effect refers to a card being played and doesn’t do so by means of checking whether cards were played, it refers to the card being added to the chain and queued for Finalization, that is, the Play Game Action. Example: Astral Heron is a unit that reads “When you play your first card each turn, if I'm at a battlefield, the next card you play this turn costs [2][A][A] less.” This effect applies a discount to the next card the play game action, discretionary or limited, is performed on. (data/Riftbound-Core-Rules-2026-10-09.txt line 5010)

Verdict on the answer: AGREES, in force. C10's example uses the erratum's own wording and says the effect "applies a discount to the next card the play game action, discretionary or limited, is performed on", with "played" defined as "added to the chain and queued for Finalization" - the same two phrases as line 423. The Radiance FAQ has no line on it ("Astral Heron": 0).

Reaches:
- `astral-heron-premonition-draw`: HOLDS. Step 2: "The Heron's trigger fires and marks the next card for 2 Energy + 2 rainbow Power less." against FAQ line 423: "It discounts the next card played (added to the chain and queued for finalization) this turn after the ability resolves.". The entry's uses note already carries the errata'd wording ("'the next card you play this turn', not 'your next card'"), and its steps price the next card played: step 2 is the first card, step 3 plays Premonition as the discounted next card. Premonition is a [Reaction], so whether it may be played before the trigger resolves is the one point the steps do not state (finding).

### Q26. Temporal Breach and Dragon Roost: the player chooses between two positive play locations (line 431)

The question (lines 431-432): "What happens when I play Temporal Breach targeting my Elder Dragon in base and pay [A][A] for Dragon Roost while playing Elder Dragon?" "Will it be played to base or to Dragon Roost?"

> You can choose which of those two locations you want to play it to. (line 434)
> That being said, when they do arise with contradictory requirements, the precedent from other areas of the rules is that the player chooses one of those requirements and ignores all others. (line 437)
> Note that this only applies to mandatory positive requirements, ones that specify a location or method without also preventing the action from being performed to other locations or with other methods and that aren’t optional. (line 439)
> For example, an effect like Perched Grimwyrm’s passive ability is a restriction on playing that unit to any location other than a battlefield you’ve conquered this turn. (line 440)
> Rockfall Path’s passive ability is a restriction on playing units to Rockfall Path. (line 441)
> If you’ve conquered only Rockfall Path this turn, you can’t play Perched Grimwyrm at all, because those two restrictions are contradictory. (line 442)
> In this case, the contradictory requirements don’t directly prohibit the playing of these units to other locations, so we can choose one of the contradictory requirements and ignore the rest. (line 444)

Cards: `VEN-066 Temporal Breach` ("[Hidden] (Hide now for :rb_rune_rainbow: to react with later for :rb_energy_0:.) / Banish a unit, then its owner plays it to the same location, ignoring its cost."), `UNL-118 Elder Dragon` ("Any amount of your damage is enough to kill enemy units. / When you play me, choose up to one enemy unit at each location. Deal 1 to them."), `VEN-157 Dragon Roost` ("Any player may pay :rb_rune_rainbow::rb_rune_rainbow: as an additional cost to play a Dragon. If they do, they play it to this battlefield."), `SFD-015 Perched Grimwyrm` ("Play me only to a battlefield you conquered this turn. (You can't play me anywhere else.)"), `SFD-216 Rockfall Path` ("Units can't be played here."). The FAQ prints no erratum or revised text for this question and cites no "Relevant Rules" line. Line 436 says competing instructions are rare and line 437 gives the answer as "the precedent from other areas of the rules"; no line in 431-444 promises a later rules update.

C07 has no paragraph for it: C07 355.17 is a different rule (the choices-on-resolution rule, which C10 renumbered 355.18, "number reused" in diff line 702):

> C07 355.17. If a spell or ability requires one or more players to make choices that are not outlined in this section, they are made on resolution. (data/Riftbound-Core-Rules-2026-07-16.txt line 2538)

C10 adds the rule as new paragraphs (diff lines 2085-2087, "new-only paragraphs"):

> C10 355.17. If a Game Effect has introduced a mandatory requirement on any of these choices, that mandatory requirement must be followed if possible. A mandatory requirement is one that specifies what choice can be made or how that choice is made, but doesn't specifically disallow other game states. Example: Here to Help is a spell that reads in part “You may play a unit from your hand to a battlefield you control.” If its controller decides to play a unit, they must play it to a battlefield they control. Example: Rek’Sai, Swarm Queen is a unit that reads “When I attack, you may reveal the top 2 cards of your Main Deck. You may banish one, then play it. If it is a unit, you may play it here. Recycle the rest.” The “you may play it here,” portion of this ability is not a mandatory requirement, because the player isn’t required to play the unit to that location. (data/Riftbound-Core-Rules-2026-10-09.txt line 3111)
> C10 355.17.a. If there are multiple mandatory requirements that do not conflict, players must make a choice that will satisfy those mandatory requirements. Any individual group of such complementary mandatory requirements that contains as many non-contradictory mandatory requirements as possible forms a set. If there are two or more sets of mandatory requirements that are mutually contradictory, choose one of those sets and ignore the rest. Example: Here to Help is played from facedown at Targon’s Peak. Its controller chooses to play a Dune Drake from hand. The other battlefield is Dragon Roost. When finalizing Dune Drake, they choose to pay the [A][A] additional cost from Dragon Roost. There are two competing mandatory requirements here: playing Dune Drake to Targon’s Peak, or playing it to Dragon Roost. Dune Drake’s controller must choose one of those requirements to satisfy, and ignore the rest. Example: If Here to Help were played from hand, and its controller controlled both battlefields, if they paid the [A][A] additional cost, they would have no choice but to play Dune Drake to Dragon Roost as it would satisfy both mandatory requirements. (data/Riftbound-Core-Rules-2026-10-09.txt line 3123)
> C10 355.17.b. If there are one or more restrictions on choices being made during this process, those restrictions must be followed. Failure to do so means the card will fail to finalize. Example: Perched Grimwyrm is a unit that reads “Play me only to a battlefield you conquered this turn.” If a player plays Perched Grimwyrm via Here to Help and they haven’t conquered a battlefield this turn, Perched Grimwyrm will fail to finalize. Although Here to Help presents a mandatory requirement, Perched Grimwyrm’s restriction on being played overrides it. Example: Mageseeker Warden is a unit that reads in part “While I'm at a battlefield, opponents can only play units to their base.” If a player attempts to play a Perched Grimwyrm to a battlefield they’ve conquered this turn while their opponent controls a Mageseeker Warden at a battlefield, the Perched Grimwyrm will fail to finalize. (data/Riftbound-Core-Rules-2026-10-09.txt line 3140)

The default and the permission paragraphs the answer leans on are unchanged (355.2, 355.2.a, 355.2.b are the same words in C07 and C10):

> C10 355.2. For Units, choose a valid Location where that Unit will enter upon being Played. (data/Riftbound-Core-Rules-2026-10-09.txt line 2863)
> C10 355.2.a. By default, Valid locations include the controller’s Base or a Battlefield the controller controls. (data/Riftbound-Core-Rules-2026-10-09.txt line 2865)
> C10 355.2.b. Some Game Effects may grant players permission to play Units to locations that are not normally Valid. Such locations become Valid for the purposes of Playing the Unit. (data/Riftbound-Core-Rules-2026-10-09.txt line 2868)

Verdict on the answer: AGREES, in force. 355.17.a is the choose-one rule for competing mandatory requirements (its example is Dragon Roost against a location requirement, with the player choosing one), and 355.17.b is the restriction rule (its first example is Perched Grimwyrm). Line 439's limit (positive, mandatory, non-optional requirements only) is 355.17's definition of a mandatory requirement. The FAQ's Rockfall Path case (line 442: "If you’ve conquered only Rockfall Path this turn, you can’t play Perched Grimwyrm at all") is not named in C10 ("Rockfall" occurs 0 times in the C10 file); 355.17.b's rule that a restriction must be followed and the card fails to finalize is what it rests on, and I did not find a C10 sentence that states it for Rockfall Path (UNVERIFIED as a C10 example, in force as an FAQ answer). The Radiance FAQ has no line on any card of this question (Dragon Roost: 0; Temporal Breach: 0; Elder Dragon: 0; Rockfall: 0; Perched Grimwyrm: 0).

Reaches:
- `dazzling-aurora-elder-dragon`: NOT TOUCHED. Step 1: "Resolve Aurora at the end of your turn: reveal until a unit, banish it, play it for free, recycle the rest." against FAQ line 434: "You can choose which of those two locations you want to play it to.". Aurora's play has no second location instruction: no Temporal Breach, no Dragon Roost payment and no other play-location requirement is in the entry.
- `ava-achiever-temporal-breach-trove-golem`: NOT TOUCHED. Step 3: "you play it back to the same location — your base — ignoring its cost" against FAQ line 434: "You can choose which of those two locations you want to play it to.". Temporal Breach is the only location instruction on the Golem (it is not a Dragon and Dragon Roost is not in the entry), so there is nothing to choose between; the base-ownership side of the Breach is Q30.
- `elder-dragon-flurry-of-blades-wipe`: NOT TOUCHED. Step 1: "Elder Dragon is on the board — in practice, flipped in for free at the end of your turn by Dazzling Aurora (OGN-160)." against FAQ line 434: "You can choose which of those two locations you want to play it to.". The Dragon arrives through Aurora with no second play-location requirement; no Temporal Breach, Dragon Roost, Rockfall Path or Perched Grimwyrm is in the entry.
- `aurora-elder-dragon-garbage-grabber`: NOT TOUCHED. Step 3: "banishes it and plays it ignoring its cost" against FAQ line 434: "You can choose which of those two locations you want to play it to.". Aurora's play has one location (the default) and no other requirement; no Temporal Breach or Dragon Roost payment is in the entry.
- `relentless-storm-grimwyrm-mighty-ramp`: NOT TOUCHED. Step 1: "Play Perched Grimwyrm (E4)." against FAQ line 440: "For example, an effect like Perched Grimwyrm’s passive ability is a restriction on playing that unit to any location other than a battlefield you’ve conquered this turn.". Q26 rules on two contradictory positive requirements. The entry has one card and no second location instruction, so there is nothing to choose between. Perched Grimwyrm's own restriction is the Q27 point, scored on this entry there as CHANGES.
- `dragon-roost-mountain-drake-instant-garrison`: NOT TOUCHED. Step 3: "the Roost's own text fixes the destination — 'they play it to this battlefield'" against FAQ line 439: "Note that this only applies to mandatory positive requirements, ones that specify a location or method without also preventing the action from being performed to other locations or with other methods and that aren’t optional.". Dragon Roost's requirement is conditional on an optional additional cost ("If they do, they play it to this battlefield."), the entry plays Mountain Drake with it and has no second location instruction, so there are no competing requirements. FAQ 439 limits the choose-one rule to mandatory positive requirements.

### Q27. Perched Grimwyrm cannot be carried to Dragon Roost: "can't" beats "can" (line 448)

The question (lines 448-450): "What happens when I play Perched Grimwyrm while I haven’t conquered Dragon Roost this turn?" "Can I pay [A][A] and play it to Dragon Roost?" "What if I’ve conquered another battlefield this turn?"

> You cannot. (line 452)
> In Riftbound, “can’t” beats “can.” (line 454)
> Perched Grimwyrm’s effect is a “can’t,” as in it can’t be played to any location but to a battlefield you’ve conquered this turn. (line 455)
> Dragon Roost’s ability tries to give the Grimwyrm permission to be played to the Roost, but that can’t overcome Perched Grimwyrm’s own restriction. (line 456)
> If you have no ability to play Perched Grimwyrm to Dragon Roost after paying for it, you will not be able to finalize Perched Grimwyrm at all. (line 457)
> If you have the ability, you can play Perched Grimwyrm to that battlefield without paying the additional cost of Dragon Roost, but you can’t play it to Dragon Roost itself unless you’ve conquered it. (line 461)
> He enters at the Baron Pit regardless of effects preventing him from being played to battlefields. (line 464)
> The reason for this is that Baron Nashor’s passive ability generates a delayed replacement effect, the one that reads “I enter there.” (line 465)
> This replacement effect replaces the event of him entering to any other location with him entering to the Baron Pit. (line 466)
> The replacement effect gets around effects like Mageseeker Warden which limit where you can play units. (line 467)
> Therefore it is a permission on play location, but not a replacement effect. (line 470)
> Relevant Rules: 054.2., 369.3. (line 472)

Cards: `SFD-015 Perched Grimwyrm` ("Play me only to a battlefield you conquered this turn. (You can't play me anywhere else.)"), `VEN-157 Dragon Roost` ("Any player may pay :rb_rune_rainbow::rb_rune_rainbow: as an additional cost to play a Dragon. If they do, they play it to this battlefield."), `UNL-147 Baron Nashor` ("As you play me, add the Baron Pit battlefield token to the board if it's not there already. If you do, I enter there. (It has "Units can move here from anywhere.") / I can't be chosen by enemy spells and abilities. / Other friendly units have +2 :rb_might:.") (`UNL-238 Baron Nashor` is the same card in cards.json), `UNL-T01 Baron Pit` ("(You can't start the game with a token battlefield.) / Units can move here from anywhere."), `OGN-070 Mageseeker Warden` ("While I'm at a battlefield, opponents can only play units to their base. / While I'm at a battlefield, spells and abilities can't ready enemy units and gear."). The FAQ prints no erratum or revised text and promises no later update in lines 448-472.

The FAQ cites 054.2. and 369.3. (line 472; C07 numbers). Both have the same number and the same words in C10 (compared after collapsing whitespace), and so does 054.1, which the entries cite for the same point:

> C07 054.2. If a card specifies that an action can “only” be performed under certain circumstances, it cannot be performed under any other circumstances. (data/Riftbound-Core-Rules-2026-07-16.txt line 36)
> C07 369.3. Replacement Effects that apply to a unit as it enters the Board can be identified by describing how the unit enters, or by describing a game action that occurs “as” a unit enters. Example: Master Yi, Honed reads “I enter ready.” This applies a replacement effect to the way that units normally enter. The event of him entering exhausted is replaced by one where he enters ready. Example: Baron Nashor reads “As you play me, add the Baron Pit battlefield token to the board if it's not there already. If you do, I enter there.” The last sentence of his ability is a replacement effect that replaces the event of him entering at his original play location with him entering at the Baron Pit if it was created. (data/Riftbound-Core-Rules-2026-07-16.txt line 3083)
> C07 054.1. Cards that forbid actions or effects, as a broad method of determination, supersede cards that allow or permit that same action or effect. (data/Riftbound-Core-Rules-2026-07-16.txt line 33)

C10 text for the failure-to-finalize half of the answer (lines 457-458):

> C10 355.17.b. If there are one or more restrictions on choices being made during this process, those restrictions must be followed. Failure to do so means the card will fail to finalize. Example: Perched Grimwyrm is a unit that reads “Play me only to a battlefield you conquered this turn.” If a player plays Perched Grimwyrm via Here to Help and they haven’t conquered a battlefield this turn, Perched Grimwyrm will fail to finalize. Although Here to Help presents a mandatory requirement, Perched Grimwyrm’s restriction on being played overrides it. Example: Mageseeker Warden is a unit that reads in part “While I'm at a battlefield, opponents can only play units to their base.” If a player attempts to play a Perched Grimwyrm to a battlefield they’ve conquered this turn while their opponent controls a Mageseeker Warden at a battlefield, the Perched Grimwyrm will fail to finalize. (data/Riftbound-Core-Rules-2026-10-09.txt line 3140)

Verdict on the answer: AGREES, in force. 054.2 is "can't beats can" for an "only" card, 369.3's own example is Baron Nashor's "I enter there" as a replacement effect, and 355.17.b's Perched Grimwyrm and Mageseeker Warden examples are lines 457 and 467 in the Core's words ("will fail to finalize"). The Radiance FAQ (2026-10-26) outranks C10 and speaks to Baron Nashor, in agreement:

> Baron Nashor entering at the Baron Pit is a replacement effect that applies while Baron resolves and enters the board. (Radiance FAQ line 109)
> When Baron Nashor enters in this scenario, there are two replacement effects that apply to the event of him entering: him entering ready, and him entering to the Baron Pit. (Radiance FAQ line 124)
> Regardless of the order of these replacement effects, Baron Nashor will enter ready at the Baron Pit. (Radiance FAQ line 125)

It names no other card of this question (Dragon Roost: 0; Perched Grimwyrm: 0; Mageseeker Warden: 0).

Reaches:
- `shady-spectacles-baron-copy`: NOT TOUCHED. Step 1: "Baron Nashor is already on the board." against FAQ line 465: "The reason for this is that Baron Nashor’s passive ability generates a delayed replacement effect, the one that reads “I enter there.”". The entry never plays Baron Nashor, so neither his "I enter there" replacement nor a Warden or Grimwyrm restriction is used.
- `warden-tianna-base-lock`: HOLDS. Step 3: "are switched off by 054.1, and so are the four 'open battlefield' cards and VEN-157 Dragon Roost" against FAQ line 454: "In Riftbound, “can’t” beats “can.”". Dragon Roost is one of the permissions the step lists as switched off by the Warden's prohibition. That is the line 454 / 456 reading ("can't" beats "can"; Dragon Roost's ability "tries to give" permission but cannot overcome a restriction); Roost is a permission on play location, not a replacement effect (lines 468-470). The step's "two cards that would drop a body straight onto Tianna" are a different list. The entry does not mention Baron Nashor, whom lines 464-467 exempt from the Warden (finding).
- `warden-saboteur-hidden-lock`: HOLDS. Step 1: "811.1.d.1 needs it played to the battlefield it was hidden at, and 054.2 forbids it." against FAQ line 457: "If you have no ability to play Perched Grimwyrm to Dragon Roost after paying for it, you will not be able to finalize Perched Grimwyrm at all.". Same structure as the FAQ's Grimwyrm case: a mandatory play location (811.1.d.1, "A hidden permanent must be played to that battlefield.") against a restriction that forbids it (the Warden's "can only play units to their base", 054.2). C10 355.17.b says the card then "will fail to finalize", and the step's claim that the face-down unit cannot be played is the same outcome.
- `vex-warden-accelerate-lock`: HOLDS. Step 1: "From here every enemy unit can only be played to their base." against FAQ line 467: "The replacement effect gets around effects like Mageseeker Warden which limit where you can play units.". The sentence restates the Warden's card text and is true of where a unit is PLAYED. Lines 464-467 say Baron Nashor, played to base, still enters at the Baron Pit through his replacement effect, so "every enemy unit" does not describe where he ends up. Steps 2-5 read the lock through Vex's stun and base-only movement and none names Baron Nashor, so no step breaks on the ruling (finding).
- `relentless-storm-grimwyrm-mighty-ramp`: CHANGES. Step 1: "Play Perched Grimwyrm (E4). It enters at Might 5, which is [Mighty] by 709's threshold." against FAQ line 455: "Perched Grimwyrm’s effect is a “can’t,” as in it can’t be played to any location but to a battlefield you’ve conquered this turn.". SFD-015 in data/cards.json reads "Play me only to a battlefield you conquered this turn. (You can't play me anywhere else.)" and FAQ 455-461 confirm that nothing, Dragon Roost included, overrides it; C10 355.17.b agrees. The entry's steps, prerequisites and uses note never mention conquering, and step 4 says "most turns qualify without building for it". What is right: the Grimwyrm is the step-1 body only on a turn the player has already conquered a battlefield. The line still works (step 4's other bodies are not touched by this ruling and were not re-checked), the class ENGINE still fits, and the E4 / one-rune-per-qualifying-play count holds on a turn it qualifies. This is a precondition the entry omitted from the card text, not a rule that changed.
- `dragon-roost-mountain-drake-instant-garrison`: HOLDS. notable[3]: "SFD-015 PERCHED GRIMWYRM IS THE ONE DRAGON THIS CANNOT CARRY" against FAQ line 456: "Dragon Roost’s ability tries to give the Grimwyrm permission to be played to the Roost, but that can’t overcome Perched Grimwyrm’s own restriction.". The entry already names the Grimwyrm as the Dragon the Roost cannot carry and cites 054.2; it adds "unless the Roost itself was conquered this turn", which is FAQ 461's "you can’t play it to Dragon Roost itself unless you’ve conquered it". Step 3's "the Roost grants the permission" agrees with lines 468-470 (a permission on play location, not a replacement effect).
- `mageseeker-warden-vengeance-base-kill`: HOLDS. Step 2: "(054.1 makes the prohibition beat every permission)" against FAQ line 454: "In Riftbound, “can’t” beats “can.”". The step's 054.1 reading is the FAQ's "can't beats can" (line 454); C10 054.1 is word for word the same as C07's. The entry does not mention Baron Nashor, whom lines 464-467 exempt from the Warden, and step 3's "They accumulate bodies at the base" does not name him (finding).
- `baron-pit-illaoi-third-battlefield-holds`: HOLDS. Step 2: "369.3 replaces where he enters so that he enters at the Pit." against FAQ line 466: "This replacement effect replaces the event of him entering to any other location with him entering to the Baron Pit.". The entry is C07-pinned and the step uses 369.3 exactly as the FAQ does; 369.3 is word for word the same in C07 and C10.
- `baron-pit-fae-porter-reach-from-anywhere`: HOLDS. Step 1: "The Baron Pit token joins the board and he enters there;" against FAQ line 464: "He enters at the Baron Pit regardless of effects preventing him from being played to battlefields.". The step has Baron enter at the Pit; the FAQ says he does so regardless of play-location restrictions, which the step does not contradict and does not need.

### Q28. Profiteer can disempower your own legend; you control it (line 476)

The question (lines 476-477): "Can I disempower my Ambessa, Matriarch of War with Profiteer to empower my Kayle?" "Do I control my own legend?"

> Yes, you can disempower Ambessa, Matriarch of War with Profiteer. (line 479)
> And yes, you control your own legend. (line 480)
> We don’t typically consider the possibility that any player controls a legend, because control of legends cannot change, but you do indeed control your own legend. (line 482)

Relevant Rules: none printed on this question.

Cards: `VEN-153 Matriarch of War`, `VEN-196 Matriarch of War`, `VEN-082 Profiteer`, `VEN-134 Kayle, Justified` and `VEN-185 Kayle, Justified` (`map.json` `.Q` for Q28: VEN-153, VEN-196, VEN-082, VEN-134, VEN-185). The FAQ names "Ambessa, Matriarch of War"; `data/cards.json` names VEN-153 and VEN-196 "Matriarch of War" with tag `Ambessa` and type `legend` (see Findings). Erratum check: the FAQ prints no erratum or revised card text for this question; `data/errata.json` has no entry for Profiteer, Matriarch of War or Kayle, Justified. `data/cards.json` VEN-082 reads "When you play me, you may disempower something you control to empower a legend, unit, or gear.", VEN-153 reads "When you empower something else, empower me. (I become Empowered if I'm not already.) / Disempower me, :rb_rune_rainbow:, :rb_exhaust:: Ready a unit." and VEN-134 reads "[Empower] :rb_energy_3: (:rb_energy_3:: Empower me.) / I can be [Empowered] up to three times. / I have +2 :rb_might: for each time I'm [Empowered]. / While I'm [Empowered] three times, I have [Deflect 3] and [Ganking].".

C07 text. The FAQ cites no paragraph, and C07 has no paragraph that says who controls a legend: a grep for "Players control their own Champion Legend" finds 0 lines in C07 and 1 in C10 (script count). The nearest C07 paragraph is the one that establishes a controller when a player Plays, Hides, or Creates a Game Object:

> C07 191.1. When a player Plays, Hides, or Creates a Card or other Game Object, they are established as that Game Object's Controller. (data/Riftbound-Core-Rules-2026-07-16.txt line 1477)

C10 mapping: `docs/rules-diff/2026-07-16-to-2026-10-09.md` line 650, "- **191.1** -> **191.2** [number reused]"; and C10 191.1 is new (`docs/rules-diff/2026-07-16-to-2026-10-09.md` line 2079, "- **191.1** Players control their own Champion Legend."). C10 text:

> C10 191.1. Players control their own Champion Legend. (data/Riftbound-Core-Rules-2026-10-09.txt line 1885)

> C10 191.2. When a player Plays, Hides, or Creates a Card or other Game Object, they are established as that Game Object's Controller. (data/Riftbound-Core-Rules-2026-10-09.txt line 1887)

Verdict on the answer: **AGREES** with C10, and C07 is SILENT. FAQ line 482 says "We don’t typically consider the possibility that any player controls a legend, because control of legends cannot change, but you do indeed control your own legend." C10 191.1 now writes that down: "Players control their own Champion Legend." The Matriarch's empower and disempower text is on the card, so nothing else in C10 bears on lines 479-480. The Radiance FAQ has 0 hits for Matriarch, Ambessa or Profiteer.

Reaches:
- `matriarch-of-war-empower-ready`: HOLDS. Step 3: "Pay her: disempower her, 1 rainbow Power, exhaust her. Ready a unit." against FAQ line 480: "And yes, you control your own legend.". The step has the player disempower their own legend as the cost of its ability, and FAQ lines 479-482 and C10 191.1 confirm a player controls their legend and that a legend can be disempowered (there by Profiteer). The entry has no Profiteer step, so the ruling confirms the premise rather than a Profiteer line.
- `noxian-emissary-matriarch-of-war-chained-dependent-keywords`: HOLDS. Step 4: "Spend the legend's state at your convenience: 'Disempower me, :rb_rune_rainbow:, :rb_exhaust:: Ready a unit.'" against FAQ line 479: "Yes, you can disempower Ambessa, Matriarch of War with Profiteer.". Same reading as the entry above: the legend's own state is spent by the player who controls the legend, as FAQ lines 480-482 and C10 191.1 say. The entry has no Profiteer step.
- `profiteer-hextech-disc-empower-relay`: HOLDS. Step 4: "Play Profiteer (E4). His trigger disempowers the Disc and empowers Dame" against FAQ line 479: "Yes, you can disempower Ambessa, Matriarch of War with Profiteer.". The entry disempowers a gear (the Disc) and empowers a unit, and Note 4 says "The relay is not restricted to gear: 'empower a legend, unit, or gear' reaches all three", so the relay reaching a legend is the entry's own claim; line 479 and C10 191.1 show a legend is a legal thing to disempower with Profiteer and that the player controls it. Nothing in the steps contradicts the ruling.
- `kayle-justified-aurok-general-triple-empower`: NOT TOUCHED. notable[6]: "(441.1.b leaves her Empowered until her own 'Disempower me, rainbow, exhaust' ability spends the state)" against FAQ line 479: "Yes, you can disempower Ambessa, Matriarch of War with Profiteer.". The Matriarch appears only in Note 6, as a deckbuilding lead kept out of `uses[]`; the entry has no Profiteer, no legend disempower step and no step that depends on who controls a legend. The parenthetical names her own ability as the way her state is spent; line 479 adds Profiteer as another way (wording gap, see Findings).

### Q29. Dragon Form and Stupefy resolve in one layer pass, so Fiora, Grand Duelist does not trigger (line 486)

The question (lines 486-488): "What happens if I play Dragon Form on a unit that has -1 [M] from Stupefy applied to it?" "Will my Fiora, Grand Duelist trigger?" "Is there a moment where my unit becomes 5 [M] before the -1 [M] from Stupefy brings it down to 4 [M]?"

> She will not trigger. (line 490)
> Although Dragon Form sets the base Might of a unit to 5 [M], it does so via layers. (line 492)
> Layers are evaluated when the effect is applied and their evaluation includes all existing applied layer alterations. (line 493)
> We process layers in order, starting from the Trait-Altering layer (where this base Might setting effect is applied), proceeding to the Ability-Altering layer (not part of this example), and proceeding to the Arithmetic layer (where Stupefy’s -1 [M] is applied), but this process happens instantaneously; there is no window while evaluating layers for the unit to see itself become 5 [M] and then go down to 4 [M]. (line 494)
> As soon as the effect of Dragon Form is applied, the unit is 4 [M]. (line 495)
> As a side note, Might is one of the traits that is managed in the Trait-Altering layer, and it is one of the copyable traits that copy effects can replace or add to. (line 497)

Relevant Rules: none printed on this question.

Cards: `VEN-116 Dragon Form`, `OGN-095 Stupefy`, `SFD-205 Grand Duelist` and `SFD-251 Grand Duelist` (`map.json` `.Q` for Q29: VEN-116, OGN-095, SFD-205, SFD-251). The FAQ names "Fiora, Grand Duelist"; `data/cards.json` names SFD-205 and SFD-251 "Grand Duelist" with tag `Fiora` and type `legend` (see Findings). Erratum check: the FAQ prints no erratum or revised card text for this question; `data/errata.json` has no entry for Dragon Form, Stupefy or Grand Duelist. `data/cards.json` VEN-116 reads "Choose a unit. Its base Might becomes 5 this turn. / [Flow] :rb_energy_3: (You may play this from your trash for its Flow cost. Then banish it.)", OGN-095 reads "[Reaction] (Play any time, even before spells and abilities resolve.) / Give a unit -1 :rb_might: this turn, to a minimum of 1 :rb_might:. Draw 1." and SFD-205 reads "When one of your units becomes [Mighty], you may exhaust me to channel 1 rune exhausted. (A unit is Mighty while it has 5+ :rb_might:.)".

The FAQ cites no paragraph. The C07 layer text it rests on (477 is the layer list; 477.1 Trait-Altering, 477.2 Ability-Altering, 477.3 Arithmetic), with 709 and 303.1:

> C07 477. Layers are applied in the following order: (data/Riftbound-Core-Rules-2026-07-16.txt line 5421)

> C07 477.1.a. This layer deals with effects that grant, remove, or replace inherent traits of Game Objects. Name Super Type Type Tags Controller Cost Domain (data/Riftbound-Core-Rules-2026-07-16.txt line 5425)

> C07 477.1.a.1. Assignment of Might is dealt with in this layer. Example: A spell reads "A unit's Might becomes 4 this turn." The unit's Might is set to 4 in this layer. (data/Riftbound-Core-Rules-2026-07-16.txt line 5434)

> C07 477.2.b. Effects for this layer can be identified by the phrase "become(s)," "give," "lose(s)," "have," "has," "is," or "are" in the text. Example: A permanent has the ability "Other friendly units have [Vision]." Other friendly units gain the Vision keyword in this layer. (data/Riftbound-Core-Rules-2026-07-16.txt line 5484)

> C07 477.3.a. This layer deals with the mathematics of increasing and decreasing the numeric values of the traits of Game Objects. Might Energy Cost Power Cost (data/Riftbound-Core-Rules-2026-07-16.txt line 5493)

> C07 477.3.b. When an arithmetic effect from a source that is not a passive ability has a limitation that applies, it is limited at the time of its application, and is “remembered” at that limited level for the duration of its effect. This process is called “snapshotting.” Example: If an effect gives a unit “-4 [M] to a min of 1 this turn” choosing a unit with 2 [M], then the effect will generate -1 [M] this turn. Example: A unit reads “Units you control here have their Might increased to 5 [M].” This is a passive ability, so it will not snapshot. Example: A spell reads “Increase a friendly unit’s Might to 5 [M].” This effect is applied once, with an unlimited duration. Because it isn’t from a passive ability, it will snapshot. (data/Riftbound-Core-Rules-2026-07-16.txt line 5499)

> C07 709. A Unit "becomes Mighty" at the moment its Might changes from being less than 5 to being 5 or greater. Example: A Unit with Might 4 that gets +1 [M] becomes Mighty. Example: A Unit with Might 5 that gets +1 [M] does not become Mighty, because it was already Mighty. (data/Riftbound-Core-Rules-2026-07-16.txt line 5942)

> C07 303.1. Game Actions of any nature are performed one at a time and are executed completely. (data/Riftbound-Core-Rules-2026-07-16.txt line 1697)

C07-to-C10 layer remap: C10 added a Copy Effects layer first (479.1, new, diff doc line 2141, with C07 477.1.b "Copy effects are applied in this layer." listed deleted at diff doc line 59), so the layers move down one number (C07 477.1 "Trait-Altering Effects" is C10 479.2, 477.2 "Ability-Altering Effects" is C10 479.3, 477.3 "Arithmetic" is C10 479.4; headings pasted under Q22). Diff doc lines: `docs/rules-diff/2026-07-16-to-2026-10-09.md` line 322, "- **477.1** -> **479.2** (sim 0.6) [number reused]"; `docs/rules-diff/2026-07-16-to-2026-10-09.md` line 325, "- **477.1.a** -> **479.2.a** (sim 0.81)"; `docs/rules-diff/2026-07-16-to-2026-10-09.md` line 1828, "- **477.2.b** -> **479.3.b**"; `docs/rules-diff/2026-07-16-to-2026-10-09.md` line 1834, "- **477.3.b** -> **479.4.b**". The heading-level line `docs/rules-diff/2026-07-16-to-2026-10-09.md` line 331, "- **477.2** -> **479.2** (sim 0.6)" pairs C07 477.2 with C10 479.2 at sim 0.6, but the headings read "3. Ability-Altering Effects" (C10 479.3, L6495) and the paragraph-level line `docs/rules-diff/2026-07-16-to-2026-10-09.md` line 1828, "- **477.2.b** -> **479.3.b**" maps 477.2.b to 479.3.b, so 479.3 is the Ability-Altering layer. C07 477.1.a.1 (Might assignment in the Trait layer) has no C10 paragraph of the same number; the nearest C10 text is the new 143.2.a.1 (`docs/rules-diff/2026-07-16-to-2026-10-09.md` line 2072, "- **143.2.a.1** Card text may refer to the latter two of these three forms. When cards or these rules refer to a Unit’s Effective Might, they will do so by simply referring to that unit’s “Might.” Example: A card reads in part “Choose a unit. Its base Might becomes 5 this turn.” This applies an effect in the trait-altering layer. Example: A card reads in part “Choose a unit. Increase its Might to 5 this turn.” This applies an effect in the arithmetic layer.") and the Trait layer's trait list in 479.2.a, which now names "Base Might". C10 478 is the layer chapter's lead paragraph (mapped from C07 476 at `docs/rules-diff/2026-07-16-to-2026-10-09.md` line 319, "- **476** -> **478** (sim 0.85) [number reused]"; 476.1 maps to 478.2 at `docs/rules-diff/2026-07-16-to-2026-10-09.md` line 1818, "- **476.1** -> **478.2**"; 478.1 is not in the diff doc's mapped lines I read, UNVERIFIED whether it is new text). C10 text:

> C10 478.1. Layers are applied and evaluated continuously. All Game Objects have their layers updated in the same instant, but each Game Object is treated separately and individually when evaluating layers. (data/Riftbound-Core-Rules-2026-10-09.txt line 6389)

> C10 478.2. Layers are applied in sequence. Each effect in them is applied as soon as able, and only a single time across all sequences. (data/Riftbound-Core-Rules-2026-10-09.txt line 6422)

> C10 478.3. When a sequence of applications completes, recur the process, and evaluate each layer again applying any effects that may now be applicable. (data/Riftbound-Core-Rules-2026-10-09.txt line 6425)

> C10 478.4. The removal or disqualification of an effect is separate from the application of the effect, but still can only be applied once. Example: Fiora, Victorious has printed Might 4 and says “While I'm Mighty, I have Deflect, Ganking, and Shield.” If a player places a buff on Fiora, her Might is increased in the Arithmetic layer, after the layer for Ability-Altering Effects. The Ability-Altering Effect layer is then re-checked and the abilities Deflect, Ganking, and Shield applied. Since each effect has been applied once and there are no other effects to apply, Fiora’s characteristics are finalized as 5 Might with Deflect, Ganking, and Shield. While a buffed Fiora, Victorious is in combat as a defender, an additional +1 Might will be applied in the Arithmetic layer, giving her 6 Might and the 3 keywords. Example: A buffed Fiora, Victorious is in combat as a defender when her buff is removed. Reevaluating the layers in sequence, she no longer gains Deflect, Ganking, and Shield during the Ability-Altering Effect layer, so when the Arithmetic layer is evaluated, neither the buff (which is gone) nor Shield (which she no longer has) apply. She goes directly from 6 Might with three keywords to 4 Might with no keywords. (data/Riftbound-Core-Rules-2026-10-09.txt line 6428)

> C10 479.2.a. This layer deals with effects that grant, remove, or replace inherent traits of Game Objects. Name Supertype Type Tags Controller Cost Domain Base Might Base Might Bonus (data/Riftbound-Core-Rules-2026-10-09.txt line 6479)

> C10 143.2.a. A Unit’s Might can be referenced by cards and effects in one of three forms: A Unit has a Printed Might, that is the value in the top right corner of the unit card/token; a Base Might, that is a trait that is alterable by effects in the Trait-Altering layer; and an Effective Might, that is the value calculated in the arithmetic layer including all Might altering Game Effects. See rule 475. Layers for more information. (data/Riftbound-Core-Rules-2026-10-09.txt line 1121)

> C10 143.2.a.1. Card text may refer to the latter two of these three forms. When cards or these rules refer to a Unit’s Effective Might, they will do so by simply referring to that unit’s “Might.” Example: A card reads in part “Choose a unit. Its base Might becomes 5 this turn.” This applies an effect in the trait-altering layer. Example: A card reads in part “Choose a unit. Increase its Might to 5 this turn.” This applies an effect in the arithmetic layer. (data/Riftbound-Core-Rules-2026-10-09.txt line 1127)

> C10 479.3.b. Effects for this layer can be identified by the phrase "become(s)," "give," "lose(s)," "have," "has," "is," or "are" in the text. Example: A permanent has the ability "Other friendly units have [Vision]." Other friendly units gain the Vision keyword in this layer. (data/Riftbound-Core-Rules-2026-10-09.txt line 6505)

> C10 479.4.a. This layer deals with the mathematics of increasing and decreasing the numeric values of the traits of Game Objects. Might Energy Cost Power Cost (data/Riftbound-Core-Rules-2026-10-09.txt line 6514)

> C10 479.4.b. When an arithmetic effect from a source that is not a passive ability has a limitation that applies, it is limited at the time of its application, and is “remembered” at that limited level for the duration of its effect. This process is called “snapshotting.” Example: If an effect gives a unit “-4 [M] to a min of 1 this turn” choosing a unit with 2 [M], then the effect will generate -1 [M] this turn. Example: A unit reads “Units you control here have their Might increased to 5 [M].” This is a passive ability, so it will not snapshot. Example: A spell reads “Increase a friendly unit’s Might to 5 [M].” This effect is applied once, with an unlimited duration. Because it isn’t from a passive ability, it will snapshot. (data/Riftbound-Core-Rules-2026-10-09.txt line 6520)

> C10 709. A Unit "becomes Mighty" at the moment its Might changes from being less than 5 to being 5 or greater. Example: A Unit with Might 4 that gets +1 [M] becomes Mighty. Example: A Unit with Might 5 that gets +1 [M] does not become Mighty, because it was already Mighty. (data/Riftbound-Core-Rules-2026-10-09.txt line 6974)

> C10 303.1. Game Actions of any nature are performed one at a time and are executed completely. (data/Riftbound-Core-Rules-2026-10-09.txt line 2139)

Verdict on the answer: **AGREES** with C10. C10 478.1 says "Layers are applied and evaluated continuously. All Game Objects have their layers updated in the same instant, but each Game Object is treated separately and individually when evaluating layers.", which is FAQ lines 493-494 ("this process happens instantaneously"). C10 143.2.a.1 puts a card that reads "Choose a unit. Its base Might becomes 5 this turn." in the trait-altering layer, which is Dragon Form's wording (VEN-116: "Choose a unit. Its base Might becomes 5 this turn.") and FAQ line 492; C07 477.1.a.1 already placed "A unit's Might becomes 4 this turn." in the same layer. 479.4.a and 479.4.b put Stupefy's -1 in the Arithmetic layer (FAQ line 494). Neither edition has a paragraph that says an event or trigger window exists between two layers of one evaluation; "no window" rests on 478.1's "same instant" and on FAQ 494, and I did not find a C10 paragraph that says it in as many words (UNVERIFIED beyond that grep). 709 and 303.1 are the same text in both editions (script-checked). Both editions list "become(s)" in the Trait-Altering phrase list (C07 477.1.c, mapped to C10 479.2.b by diff doc line 1826) and in the Ability-Altering one (C07 477.2.b, C10 479.3.b), so the phrase alone does not pick the layer; FAQ line 494 settles it for Dragon Form. The Radiance FAQ has 0 hits for Dragon Form, Stupefy or Grand Duelist.

Reaches:
- `garen-fiora-malzahar-facebreaker-recruits`: HOLDS. Step 2: "Garen attacks Trifarian War Camp: 5 Might there, Mighty — Fiora, 1 Order Power, ready him." against FAQ line 494: "there is no window while evaluating layers for the unit to see itself become 5 [M] and then go down to 4 [M]". The Stupefy at Step 1 is an earlier, separate application and Garen is at 4 until he enters the battlefield, where the +1 makes 5; the entry counts that as a fresh crossing each pass (use note "so that 4 → 5 at Trifarian War Camp is a fresh crossing every pass"), which is a real change of state across two applications, not the single-pass layer evaluation the FAQ says hides an intermediate value. No Dragon Form is involved.
- `jae-medarda-choose-draw`: NOT TOUCHED. Step 5: "Stupefy resolves: -1 Might on Jae and its own Draw 1." against FAQ line 494: "proceeding to the Arithmetic layer (where Stupefy’s -1 [M] is applied)". The entry plays Stupefy with no Dragon Form and no "becomes N Might" trigger in the line, so the same-pass layer evaluation of FAQ lines 492-495 has nothing to act on; the -1 is applied in the Arithmetic layer as line 494 says.
- `scorn-of-the-moon-showdown-energy`: NOT TOUCHED. Step 5: "Spend that Energy inside the showdown on Stupefy (E1): a unit gets -1 Might this turn and you draw 1." against FAQ line 494: "proceeding to the Arithmetic layer (where Stupefy’s -1 [M] is applied)". The entry plays Stupefy with no Dragon Form and no "becomes N Might" trigger in the line, so the same-pass layer evaluation of FAQ lines 492-495 has nothing to act on; the -1 is applied in the Arithmetic layer as line 494 says.
- `prodigal-explorer-two-choices-draw`: NOT TOUCHED. Step 2: "Play Stupefy (E1) choosing an enemy unit: it takes -1 Might this turn (to a minimum of 1) and you draw 1." against FAQ line 494: "proceeding to the Arithmetic layer (where Stupefy’s -1 [M] is applied)". The entry plays Stupefy with no Dragon Form and no "becomes N Might" trigger in the line, so the same-pass layer evaluation of FAQ lines 492-495 has nothing to act on; the -1 is applied in the Arithmetic layer as line 494 says.
- `abandoned-hall-stupefy-swing`: NOT TOUCHED. Step 3: "play Stupefy (E1) choosing the biggest attacker: it takes -1 Might this turn." against FAQ line 494: "proceeding to the Arithmetic layer (where Stupefy’s -1 [M] is applied)". The entry plays Stupefy with no Dragon Form and no "becomes N Might" trigger in the line, so the same-pass layer evaluation of FAQ lines 492-495 has nothing to act on; the -1 is applied in the Arithmetic layer as line 494 says.
- `grand-duelist-fiora-mighty-crossings`: HOLDS. Step 3: "709 fires both payoffs on that single crossing: exhaust Grand Duelist to channel 1 rune exhausted, and pay 1 Order Power to Fiora to ready the unit that crossed." against FAQ line 494: "there is no window while evaluating layers for the unit to see itself become 5 [M] and then go down to 4 [M]". The ruling removes a crossing that exists only inside one layer evaluation. Here Step 2 pushes "a friendly unit under 5 Might over the line" and the unit is under 5 before and 5 or more after the evaluation, so the net result is a crossing from below, which is what 709 and FAQ line 495 ("As soon as the effect ... is applied, the unit is 4 [M]") describe by their end state. No Dragon Form or opposing -1 is in the line.
- `grand-duelist-arena-bar-mighty-channel`: HOLDS. Step 4: "709's event fires — it has become [Mighty]. Exhaust Grand Duelist and channel 1 rune exhausted." against FAQ line 494: "there is no window while evaluating layers for the unit to see itself become 5 [M] and then go down to 4 [M]". Step 3 gives one +1 ("703 gives +1 Might, taking it from 4 to 5"), so the unit goes from 4 to 5 in a single arithmetic application with nothing pulling it back in the same evaluation. The FAQ's no-trigger case needs the net to stay under 5 (Dragon Form's 5 and Stupefy's -1 give 4).
- `grand-duelist-fiora-victorious-off-turn-crossing`: HOLDS. Step 3: "She crosses to 7 and becomes [Mighty] (709)." against FAQ line 494: "there is no window while evaluating layers for the unit to see itself become 5 [M] and then go down to 4 [M]". Fiora, Victorious is Might 4 and Step 2 gives +3, so the evaluation ends at 7 from under 5; her keywords then switch on in the Ability-Altering layer (C10 479.3, with the 478.4 Fiora example). The net result is a crossing, and the keywords come after the Might change within the same evaluation, which the FAQ's order of layers allows.
- `jae-medarda-dragon-form-flow-double-draw`: HOLDS. Step 2: "Cast Dragon Form from hand for 3 Energy, choosing Jae (a no-op on his printed 5 Might) or a small body you want at 5." against FAQ line 492: "Although Dragon Form sets the base Might of a unit to 5 [M], it does so via layers.". Jae's printed Might is 5, so the base-Might setting is a no-op, and the draw rests on the choice, not on a Might change. The entry's Note 2 says a Dragon Form target at 5 "then needs five damage to kill it"; that holds only if nothing else is applied, since FAQ lines 493 and 495 say the evaluation "includes all existing applied layer alterations" (a Stupefy -1 leaves 4). Wording gap, no step breaks.
- `overt-operation-fiora-victorious-rebuff-recross`: HOLDS. Step 4: "Its second clause then buffs all friendly units again. Fiora returns to 5 and BECOMES Mighty a second time; 709 is an event and she was under the line an instant earlier." against FAQ line 494: "there is no window while evaluating layers for the unit to see itself become 5 [M] and then go down to 4 [M]". Caveat. FAQ line 494 is about layers evaluated within one effect's application. Here Step 3 ends with Fiora at Might 4 after the first clause spends her buff, and Step 4 buffs her again with the second clause, and 303.1 (same text in both editions) says "Game Actions of any nature are performed one at a time and are executed completely". The step relies on the two clauses being two actions with a real 4 between them; the FAQ is silent on a spell whose two clauses undo and redo a bonus, and that the clauses are separate actions is UNVERIFIED (nothing read says they are one atomic state change). If they were one evaluation, Fiora would go from 5 to 5 and not cross.

### Q30. Temporal Breach on a stolen unit in the thief's base: the unit stays in Banishment (line 501)

The question (lines 501-502): "What happens when I play Hostile Takeover gaining control of my opponent’s ready unit, move it to base, and then play Temporal Breach choosing it?" "Where will the unit go?"

> The unit will remain in Banishment. (line 504)
> Units cannot be played to a base of a player other than their own controller under any circumstances. (line 506)
> Because the owner of the unit is the one being instructed to play the unit, and the location they are being instructed to play it to is a base other than their own, it isn’t possible to play the unit. (line 507)
> During the check legality step of finalization, the unit will be returned to banishment from the chain and all actions taken will be undone. (line 508)

Cards: `SFD-202 Hostile Takeover` ("[Hidden] (Hide now for :rb_rune_rainbow: to react with later for :rb_energy_0:.) / Take control of an enemy unit at a battlefield. Ready it. (Start a combat if other enemies are there. Otherwise, conquer.) / Lose control of that unit and recall it at end of turn. (Send it to base. This isn't a move.)"), `VEN-066 Temporal Breach` ("[Hidden] (Hide now for :rb_rune_rainbow: to react with later for :rb_energy_0:.) / Banish a unit, then its owner plays it to the same location, ignoring its cost."). The FAQ prints no erratum or revised text and cites no "Relevant Rules" line; it names the legality check of finalization (line 508).

C07 358.3 has the first example only; C10 358.3 adds a second example that is this ruling (docs/rules-diff/2026-07-16-to-2026-10-09.md line 205: "358.3 -> 358.3 (sim 0.79)"):

> C07 358.3. Check that the outcome of the effect of this card being played would not create an illegal state. Example: Check that a spell's execution does not create a state where a Battlefield has Units controlled by 3 different players. (data/Riftbound-Core-Rules-2026-07-16.txt line 2690)
> C10 358.3. Check that the outcome of the effect of this card being played would not create an illegal state. Example: Check that a spell's execution does not create a state where a Battlefield has Units controlled by 3 different players. Example: Check that a permanent is not played to a base other than that of its controller. (data/Riftbound-Core-Rules-2026-10-09.txt line 3332)

Verdict on the answer: AGREES, in force. C10's added example, "Check that a permanent is not played to a base other than that of its controller.", is line 506's rule ("Units cannot be played to a base of a player other than their own controller under any circumstances") at the legality check of line 508. The example says "controller" where line 507 reasons from the owner; the wording does not change the stolen-unit case, since the thief controls the unit and the owner is the one told to play it. The Radiance FAQ has no line on it (Hostile Takeover: 0; Temporal Breach: 0).

Reaches:
- `ava-achiever-temporal-breach-trove-golem`: HOLDS. Step 3: "you play it back to the same location — your base — ignoring its cost" against FAQ line 506: "Units cannot be played to a base of a player other than their own controller under any circumstances.". The Golem is the player's own unit in the player's own base (step 1: "Trove Golem at your base"), so the Breach plays it back to a base its controller owns, the case line 506 allows. Borderline against NOT TOUCHED, because the ruling's stolen-unit case does not occur here.
- `ava-achiever-hostile-takeover-conquer`: NOT TOUCHED. Step 6: "At end of turn the stolen unit is recalled to its owner's base" against FAQ line 504: "The unit will remain in Banishment.". No Temporal Breach is played on the stolen unit (the entry names only OGN-107 and SFD-202), and the end-of-turn return is a recall, not a play.

### Q31. Renekton, Brute "becomes 10 or more" needs a prior Might below 10 (line 512)

The question (lines 512-515): "My 11 Might Renekton, Brute is disempowered by my own Profiteer." "What happens when my opponent plays Stupefy choosing him?" "Will his ability trigger?" "What happens if instead I activated his ability?"

> Renekton’s ability will not trigger in either scenario. (line 517)
> In order to “become 10 or more,” his Might would have to have previously been less than 10. (line 519)
> “10 or more” is a state, and Renekton’s triggered ability checks for the event of him achieving that state. (line 520)
> If he maintains that state, regardless of how his Might changes, he will not “become” that state. (line 521)

Relevant Rules: none printed on this question.

Cards: `VEN-092 Renekton, Brute`, `VEN-177 Renekton, Brute`, `VEN-082 Profiteer` and `OGN-095 Stupefy` (`map.json` `.Q` for Q31: VEN-092, VEN-177, VEN-082, OGN-095). Erratum check: the FAQ prints no erratum or revised card text for this question; `data/errata.json` has no entry for Renekton, Brute, Profiteer or Stupefy. `data/cards.json` VEN-092 reads ":rb_energy_1:: Give me +1 :rb_might: this turn. / When my Might becomes 10 or more, empower me. (I become Empowered if I'm not already.) / [Empowered][>] I have [Deflect] and [Ganking]. (Opponents must pay :rb_rune_rainbow: to choose me with a spell or ability. I can move from battlefield to battlefield.)" and VEN-177 reads ":rb_energy_1:: Give me +1 :rb_might: this turn. / When my Might becomes 10 or more, empower me. / [Empowered][>] I have [Ganking] and [Deflect].".

The FAQ cites no paragraph. The only Core paragraph that defines a threshold crossing is 709, which is for Mighty (5). A grep of lines containing "become" and "or more" or "or greater" (run 2026-12-02): C07 4 line(s), C10 4 line(s):

- C07 line 4558: "This causes one or more cards to become Attached and at least one card to become a Top-Most"
- C07 line 4580: "434.1.e.                       Attaching one or more cards will cause those cards’ printed Rules Text to become Inactive"
- C07 line 4617: "435.1.b.                        When one or more cards become Detached, they cease to be in the Attached state."
- C07 line 5942: "709.         A Unit "becomes Mighty" at the moment its Might changes from being less than 5 to being 5 or greater."
- C10 line 5497: "This causes one or more cards to become Attached and at least one card to become a Top-Most"
- C10 line 5520: "435.1.e.                      Attaching one or more cards will cause those cards’ printed Rules Text to become Inactive"
- C10 line 5565: "436.1.b.                       When one or more cards become Detached, they cease to be in the Attached state."
- C10 line 6974: "709.         A Unit "becomes Mighty" at the moment its Might changes from being less than 5 to being 5 or greater."

> C07 709. A Unit "becomes Mighty" at the moment its Might changes from being less than 5 to being 5 or greater. Example: A Unit with Might 4 that gets +1 [M] becomes Mighty. Example: A Unit with Might 5 that gets +1 [M] does not become Mighty, because it was already Mighty. (data/Riftbound-Core-Rules-2026-07-16.txt line 5942)

C10 mapping: 709 is not listed in `docs/rules-diff/2026-07-16-to-2026-10-09.md` (unchanged) and its text is the same in both editions (script-checked). C10 text:

> C10 709. A Unit "becomes Mighty" at the moment its Might changes from being less than 5 to being 5 or greater. Example: A Unit with Might 4 that gets +1 [M] becomes Mighty. Example: A Unit with Might 5 that gets +1 [M] does not become Mighty, because it was already Mighty. (data/Riftbound-Core-Rules-2026-10-09.txt line 6974)

Verdict on the answer: **C10 SILENT**; the answer stands. No C10 paragraph says what "becomes N or more" means for a number other than 5, so FAQ lines 519-521 have no C10 text to be compared with. They are the same reading C10 709 states for Mighty ("at the moment its Might changes from being less than 5 to being 5 or greater", and "A Unit with Might 5 that gets +1 [M] does not become Mighty, because it was already Mighty."), with 10 in place of 5. The Radiance FAQ has 0 hits for Renekton, Profiteer or Stupefy. Repo readings consistent with it: R13 (a unit that crosses 5 through an aura or a battlefield bonus "becomes Mighty" each time it crosses) and R35 reading c.

Reaches:
- `garen-fiora-malzahar-facebreaker-recruits`: HOLDS. Step 5: "Cleanup: Garen and the surviving Recruit are recalled to base. Garen's aura lifts the buffed Malzahar to 5 — Fiora, 1 Power, ready him." against FAQ line 519: "In order to “become 10 or more,” his Might would have to have previously been less than 10.". The entry reads "Mighty" as a crossing from below 5 each pass, with Note 1 citing "R13: a unit crossing 5 Might through an aura or a battlefield bonus 'becomes Mighty' each time.". The OGN-113 use note puts Malzahar at "3 Might plus a +1 buff = 4; Garen's aura in base makes him 5 and Mighty.", and Step 5 has Garen's aura "lift" him there from the base, so by the entry's own numbers he was at 4 while Garen was at the battlefield and "previously" below the line, which is the FAQ's condition. FAQ line 521 would stop the trigger if he stayed at 5 or more throughout; the entry does not say he does.
- `renekton-dominus-double-conquer`: HOLDS. Step 3: "'When my Might becomes 10 or more, empower me' fires: he is [Empowered] and now has [Deflect] and [Ganking]." against FAQ line 519: "In order to “become 10 or more,” his Might would have to have previously been less than 10.". Step 1 takes Renekton from 4 to 5 and Step 2 doubles him to 10, so he was below 10 and ends at 10, which is the "previously been less than 10" of line 519. Note 0 gives the same reading from 709 ("709 is the analogous worked threshold ('becomes Mighty' is the moment Might crosses from below 5 to 5 or more)") and its order warning (double first and it is 4 -> 8, then 9, and nothing happens) is the same threshold logic.
- `renekton-public-execution-gate`: HOLDS. Step 2: "If the target is 7 Might or more, the pump crosses 10 on the way and 'When my Might becomes 10 or more, empower me' fires" against FAQ line 519: "In order to “become 10 or more,” his Might would have to have previously been less than 10.". Renekton starts at Might 4 and is pumped one point at a time, so he is below 10 before reaching it and the trigger fires on the crossing, as the FAQ says. The step's "7 Might or more" is an arithmetic slip that does not touch the ruling: Step 1 pumps "until his Might exceeds the enemy body", so a target of Might 7 stops him at 8, and the pump reaches 10 only against a target of Might 9 or more (Note 3 states the case correctly: "7 + 2 = 9 Energy + 1 Power, and that pump crosses the Empower threshold on the way"). See Findings.
- `renekton-stare-down-evacuate`: NOT TOUCHED. Step 1: "Main Phase, Neutral Open State. Pay 1 Energy per point of Might on Renekton at your base until his Might exceeds the largest body in the enemy garrison. Exhausted is fine." against FAQ line 519: "In order to “become 10 or more,” his Might would have to have previously been less than 10.". No step relies on the Empower trigger; it appears only as a side remark in Note 4 ("Against a garrison whose largest body is M9, 6 Energy of pump takes him to 10 and the Empower comes free (442.2)."), and a pump from 4 to 10 crosses from below, so it agrees with the ruling. The line does not pump a Renekton that is already at 10 or more.
- `jae-medarda-choose-draw`: NOT TOUCHED. Step 5: "Stupefy resolves: -1 Might on Jae and its own Draw 1." against FAQ line 519: "In order to “become 10 or more,” his Might would have to have previously been less than 10.". The entry has no Renekton and no "becomes N Might" trigger that reads the Might this step changes, so the previously-below rule of lines 519-521 has nothing to act on.
- `profiteer-hextech-disc-empower-relay`: NOT TOUCHED. Step 4: "Play Profiteer (E4). His trigger disempowers the Disc and empowers Dame" against FAQ line 519: "In order to “become 10 or more,” his Might would have to have previously been less than 10.". The entry has no Renekton and no "becomes N Might" trigger that reads the Might this step changes, so the previously-below rule of lines 519-521 has nothing to act on.
- `scorn-of-the-moon-showdown-energy`: NOT TOUCHED. Step 5: "Spend that Energy inside the showdown on Stupefy (E1): a unit gets -1 Might this turn and you draw 1." against FAQ line 519: "In order to “become 10 or more,” his Might would have to have previously been less than 10.". The entry has no Renekton and no "becomes N Might" trigger that reads the Might this step changes, so the previously-below rule of lines 519-521 has nothing to act on.
- `prodigal-explorer-two-choices-draw`: NOT TOUCHED. Step 2: "Play Stupefy (E1) choosing an enemy unit: it takes -1 Might this turn (to a minimum of 1) and you draw 1." against FAQ line 519: "In order to “become 10 or more,” his Might would have to have previously been less than 10.". The entry has no Renekton and no "becomes N Might" trigger that reads the Might this step changes, so the previously-below rule of lines 519-521 has nothing to act on.
- `abandoned-hall-stupefy-swing`: NOT TOUCHED. Step 3: "play Stupefy (E1) choosing the biggest attacker: it takes -1 Might this turn." against FAQ line 519: "In order to “become 10 or more,” his Might would have to have previously been less than 10.". The entry has no Renekton and no "becomes N Might" trigger that reads the Might this step changes, so the previously-below rule of lines 519-521 has nothing to act on.

### Q32. Heisho, Shell of the World: Deflect is ignored while paying for a spell that chooses a unit there (line 527)

The question (lines 527-528): "What happens when I play Icathian Rain choosing a Recruit at Heisho, Shell of the World once and Irelia, Fervent in base five times?" "How many times do I pay for deflect?"

> You will not pay for deflect. (line 530)
> While your spell or ability chooses a unit at Heisho, Shell of the World, you ignore deflect while paying for the spell. (line 532)
> Ignore, in this context, means you treat deflect on the specified units as being inactive, like it’s turned off temporarily. (line 533)
> In the case of Heisho, it doesn’t specify any units whose deflect to ignore, so you ignore all instances of deflect on units. (line 534)
> This only applies to the specified spell or ability. (line 536)
> You can’t play a spell or ability choosing a unit at Heisho, and then play another one choosing a unit at another location and not at Heisho and still ignore deflect. (line 537)
> Only while at least one target of the spell or ability is a unit located at Heisho do you ignore deflect while paying costs for that spell or ability. (line 538)
> Relevant Rules: 766., 767. (line 540)

Cards: `OGN-248 Icathian Rain` ("Deal 2 to a unit. / Deal 2 to a unit. / Deal 2 to a unit. / Deal 2 to a unit. / Deal 2 to a unit. / Deal 2 to a unit."), `VEN-158 Heisho, Shell of the World` ("Players ignore [Deflect] while paying for spells and abilities choosing something here."), `SFD-057 Irelia, Fervent` ("[Deflect] (Opponents must pay :rb_rune_rainbow: to choose me with a spell or ability.) / When you choose or ready me, give me +1 :rb_might: this turn.") (`SFD-225` and `VEN-174` are the other printings of Irelia, Fervent). The FAQ prints no erratum or revised text for this question and promises no later update in lines 527-540.

The FAQ cites 766. and 767. (line 540; C07 numbers). Both have the same number and the same words in C10 (compared after collapsing whitespace), as does 809.1.c, which the entries cite for the Deflect cost:

> C07 766. Any abilities ignored in this way are treated as inactive for the purposes of the game action or procedure. Example: A spell reads “Ignore Deflect while paying this spell’s costs.” Any instances of the Deflect keyword on relevant units are treated as inactive while paying the costs of the spell. Example: A unit reads “You ignore Backline while assigning combat damage here.” While assigning combat damage in the combat damage step with this unit present, any instances of Backline on enemy units is treated as inactive. The unit’s controller can assign damage to any units with Backline as if they didn’t have it. (data/Riftbound-Core-Rules-2026-07-16.txt line 6393)
> C07 767. Ignored abilities are only treated as inactive for the specific game action or procedure described, and only by the players directed by the ability. Example: A spell reads in part “Ignore Deflect while paying this spell’s costs.” If another player attempts to play a spell targeting the same units that the above spell does, that other spell will not ignore Deflect. Example: A unit reads “You ignore Backline while assigning combat damage here.” Any other player assigning combat damage at the same location as that unit will not be able to ignore Backline. (data/Riftbound-Core-Rules-2026-07-16.txt line 6402)
> C07 809.1.c. It is functionally short for "Spells and abilities an opponent controls that target [me/this] cost an amount of Power equal to [Deflect Value] more to play as an additional cost for each time they choose [me/this]." (data/Riftbound-Core-Rules-2026-07-16.txt line 6615)

Verdict on the answer: AGREES, in force. 766's example is "Ignore Deflect while paying this spell’s costs." treated as inactive for that payment, and 767 limits an ignore to "the specific game action or procedure described", which is line 536's scope. The step from "choosing something here" to "while at least one target of the spell or ability is a unit located at Heisho" (line 538) is the FAQ's reading of Heisho's text; no Core paragraph states it for Heisho (UNVERIFIED in the Core, in force as an FAQ answer). The Spiritforged FAQ (2026-01-14) revised Deflect to be paid for each time a spell chooses the unit, and 809.1.c carries that wording in both editions; line 530's "You will not pay" is that per-choice cost switched off for every choice. The Radiance FAQ has no line on it (Heisho: 0; Icathian Rain: 0; Irelia: 0).

Reaches:
- `blade-dancer-irelia-defiant-dance`: NOT TOUCHED. Step 2: "Choose Irelia for the +2 Might and an enemy unit for the -2." against FAQ line 532: "While your spell or ability chooses a unit at Heisho, Shell of the World, you ignore deflect while paying for the spell.". Irelia is chosen for her own trigger by the player's own spell; Deflect taxes opponents only (809.1.c) and no Heisho is in the entry.
- `irelia-fervent-forgotten-signpost-choose`: NOT TOUCHED. Step 4: "that is a choosing, so her trigger gives her +1 Might this turn" against FAQ line 532: "While your spell or ability chooses a unit at Heisho, Shell of the World, you ignore deflect while paying for the spell.". The choosing is the player's own and the entry already says her Deflect taxes only the opponent; no Heisho is in the entry.
- `heisho-challenge-deflect-off`: HOLDS. Step 3: "Because the enemy unit is here, 809.1.c's additional Power cost is not paid, however large its Deflect Value." against FAQ line 538: "Only while at least one target of the spell or ability is a unit located at Heisho do you ignore deflect while paying costs for that spell or ability.". Step 3 chooses an enemy unit standing at Heisho, so the condition in line 538 is met and the Deflect cost is not paid. Step 5's "the discount applies to every spell and every ability that chooses something at this battlefield, not only to this one" is consistent with line 536 ("This only applies to the specified spell or ability") as long as each such spell or ability has a target at Heisho. Line 534's wider ignoring (all Deflect on units, not only the one at Heisho) is not stated in the entry (finding).
- `discipline-irelia-fervent-cantrip-choose`: NOT TOUCHED. Step 4: "play Discipline choosing Irelia" against FAQ line 532: "While your spell or ability chooses a unit at Heisho, Shell of the World, you ignore deflect while paying for the spell.". The player's own spell chooses their own Irelia; the entry says her Deflect does not tax it and no Heisho is in the entry.
- `icathian-rain-annie-ravenborn-six-deal-actions`: NOT TOUCHED. Step 5: "Distribute: 24 damage, in six independent instructions, at any units on the board" against FAQ line 530: "You will not pay for deflect.". The entry prices six Deal choices with no Deflect unit and no Heisho in it; the ruling's Deflect payment does not arise.

### Q33. Imperial Decree's delayed kill is attributed to the spell, so Immortal Phoenix triggers (line 544)

The question (lines 544-545): "What happens when I play Hextech Ray on an Elder Dragon while Imperial Decree’s delayed trigger is active and I have an Immortal Phoenix in the Trash?" "Can I play Immortal Phoenix from the Trash?"

> You can. (line 547)
> Per the current rules, there is nothing that would stop Imperial Decree’s delayed trigger from triggering Immortal Phoenix. (line 549)
> It is a triggered ability generated by a spell; it is attributed a kill action, and thus the spell that generated it will also be attributed the same kill action. (line 550)
> The owner of Imperial Decree is the controller of the delayed triggered ability; the player responsible for the kill action is the one who controls the ability; and that same player is the owner of Immortal Phoenix in the Trash. (line 551)
> Thus all three conditions for Immortal Phoenix triggering are complete, and it will trigger. (line 552)

Cards: `OGN-009 Hextech Ray` ("[Action] (Play on your turn or in showdowns.) / Deal 3 to a unit at a battlefield."), `OGN-221 Imperial Decree` ("[Action] (Play on your turn or in showdowns.) / When any unit takes damage this turn, kill it."), `OGN-037 Immortal Phoenix` ("[Assault 2] (+2 :rb_might: while I'm an attacker.) / When you kill a unit with a spell, you may pay :rb_energy_1::rb_rune_fury: to play me from your trash."), `UNL-118 Elder Dragon` ("Any amount of your damage is enough to kill enemy units. / When you play me, choose up to one enemy unit at each location. Deal 1 to them."). The FAQ prints no erratum or revised text and cites no "Relevant Rules" line; line 549 says "Per the current rules", so it answers from the Core as written, and it promises no later update.

The kill-attribution paragraphs the answer rests on are C07 428.5 to 428.5.d, renumbered to C10 429.5 to 429.5.d ("428.5 -> 429.5 [number reused]", diff line 1200, and 428.5.a to .d at lines 1202-1212). Their words are identical (compared after collapsing whitespace; the build script asserted it for .a, .b, .c, .c.1, .c.2 and .d). C07 text:

> C07 428.5.b. A spell or ability that contains a Kill instruction is responsible for Killing the Unit or Gear. (data/Riftbound-Core-Rules-2026-07-16.txt line 4366)
> C07 428.5.c. When one or more Units is killed due to a Cleanup, that kill action is attributed to the spell or ability that resolved immediately prior to that Cleanup that dealt damage to the Unit or Units. (data/Riftbound-Core-Rules-2026-07-16.txt line 4367)
> C07 428.5.c.1. The player responsible for the deal action is responsible for the kill action. (data/Riftbound-Core-Rules-2026-07-16.txt line 4371)
> C07 428.5.d. Abilities originating from Game Objects that are attributed Kill Actions are attributed in addition to the Game Object that created them. Example: There is a spell that says “Do this twice: Deal 3 to a unit.” Immortal Phoenix is a unit that says “When you kill a unit with a spell, you may pay [1][C] to play me from your trash.” A player plays the spell while Immortal Phoenix is in their trash. The “do this” phrasing means that it has a reflexive triggered ability, which places two triggered abilities on the chain. As each of those triggered abilities resolve, it deals damage to the unit chosen for that ability. If one of these abilities deals lethal damage to a unit, both the spell and its ability are considered sources of the damage, and so both the spell and its ability receive attribution for killing the unit. This means that the spell’s controller killed a unit with a spell, so Immortal Phoenix’s ability will trigger. (data/Riftbound-Core-Rules-2026-07-16.txt line 4377)

C10 text of the same paragraphs:

> C10 429.5. Killing can be attributed to one or more Game Objects. (data/Riftbound-Core-Rules-2026-10-09.txt line 5291)
> C10 429.5.a. The Killed Unit or Gear is said to be Killed by that Game Object. (data/Riftbound-Core-Rules-2026-10-09.txt line 5293)
> C10 429.5.b. A spell or ability that contains a Kill instruction is responsible for Killing the Unit or Gear. (data/Riftbound-Core-Rules-2026-10-09.txt line 5295)
> C10 429.5.c. When one or more Units is killed due to a Cleanup, that kill action is attributed to the spell or ability that resolved immediately prior to that Cleanup that dealt damage to the Unit or Units. (data/Riftbound-Core-Rules-2026-10-09.txt line 5296)
> C10 429.5.c.1. The player responsible for the deal action is responsible for the kill action. (data/Riftbound-Core-Rules-2026-10-09.txt line 5300)
> C10 429.5.c.2. If the Cleanup that caused the units to be killed was the Combat Cleanup, the sources of the Combat Damage are attributed the kill action, and their controller is responsible for the kill action. (data/Riftbound-Core-Rules-2026-10-09.txt line 5302)
> C10 429.5.d. Abilities originating from Game Objects that are attributed Kill Actions are attributed in addition to the Game Object that created them. Example: There is a spell that says “Do this twice: Deal 3 to a unit.” Immortal Phoenix is a unit that says “When you kill a unit with a spell, you may pay [1][C] to play me from your trash.” A player plays the spell while Immortal Phoenix is in their trash. The “do this” phrasing means that it has a reflexive triggered ability, which places two triggered abilities on the chain. As each of those triggered abilities resolve, it deals damage to the unit chosen for that ability. If one of these abilities deals lethal damage to a unit, both the spell and its ability are considered sources of the damage, and so both the spell and its ability receive attribution for killing the unit. This means that the spell’s controller killed a unit with a spell, so Immortal Phoenix’s ability will trigger. (data/Riftbound-Core-Rules-2026-10-09.txt line 5306)

Verdict on the answer: AGREES, in force. 429.5.b makes "a spell or ability that contains a Kill instruction" responsible for the kill, which is Imperial Decree's delayed trigger ("When any unit takes damage this turn, kill it."), and 429.5.d says an ability originating from a Game Object that is attributed a Kill Action is attributed "in addition to the Game Object that created them", with Immortal Phoenix as its example; line 550 is that rule applied to a delayed trigger. The Radiance FAQ has no line on it (Imperial Decree: 0; Immortal Phoenix: 0; Hextech Ray: 0; Elder Dragon: 0).

Reaches:
- `dazzling-aurora-elder-dragon`: NOT TOUCHED. Step 2: "If it is Elder Dragon: deal 1 to up to one enemy unit at each location and, because any amount of his damage kills, each chosen unit dies" against FAQ line 544: "What happens when I play Hextech Ray on an Elder Dragon while Imperial Decree’s delayed trigger is active". Elder Dragon's own text is the only kill source and the entry makes no kill-attribution claim and has no Imperial Decree or Immortal Phoenix.
- `death-from-below-recurring-kill`: HOLDS. Step 4: "Each kill also satisfies Immortal Phoenix's trigger (429.5.b)" against FAQ line 550: "It is a triggered ability generated by a spell; it is attributed a kill action, and thus the spell that generated it will also be attributed the same kill action.". The step attributes the kill to the spell through 429.5.b (the Kill instruction is in the spell's own text), so the Phoenix's "kill a unit with a spell" condition is met; C10 429.5.b is word for word C07 428.5.b. FAQ 549-552 reach the same end for a delayed trigger generated by a spell, while this entry's kill is a direct instruction of the spell, so the FAQ confirms the attribution principle and not this step's route.
- `elder-dragon-flurry-of-blades-wipe`: NOT TOUCHED. Step 3: "any amount of your damage is lethal: every one of them at every battlefield dies" against FAQ line 544: "What happens when I play Hextech Ray on an Elder Dragon while Imperial Decree’s delayed trigger is active". The entry makes no kill-attribution claim and has no Imperial Decree or Immortal Phoenix.
- `bellows-breath-imperial-decree-wipe`: HOLDS. Step 1: "for the rest of the turn, any unit that takes damage is killed." against FAQ line 550: "It is a triggered ability generated by a spell; it is attributed a kill action, and thus the spell that generated it will also be attributed the same kill action.". Imperial Decree (OGN-221) reads "When any unit takes damage this turn, kill it.", which is the delayed trigger the FAQ rules on; the step's wipe stands, the delayed kill is the ability's, and FAQ 550 attributes it to the spell and its controller (the entry has no Immortal Phoenix and no attribution claim to check).
- `aurora-elder-dragon-garbage-grabber`: NOT TOUCHED. Step 4: "which kills anything because 'any amount of your damage is enough'" against FAQ line 544: "What happens when I play Hextech Ray on an Elder Dragon while Imperial Decree’s delayed trigger is active". The entry makes no kill-attribution claim and has no Imperial Decree or Immortal Phoenix.
- `battering-ram-undying-legion-cards-played`: NOT TOUCHED. Step 1: "That is card one, and 143.2.b kills any Might-3 body it hits." against FAQ line 544: "What happens when I play Hextech Ray on an Elder Dragon while Imperial Decree’s delayed trigger is active". Hextech Ray is used as a card played; the kill is a Cleanup kill and the entry makes no attribution claim and has no Imperial Decree or Immortal Phoenix.
- `immortal-phoenix-falling-star-cleanup-attribution`: HOLDS. Step 4: "At that Cleanup both units die and 429.5.c attributes both kills to Falling Star, with 429.5.c.1 making you responsible." against FAQ line 551: "The owner of Imperial Decree is the controller of the delayed triggered ability; the player responsible for the kill action is the one who controls the ability; and that same player is the owner of Immortal Phoenix in the Trash.". The step reaches the same three conditions by a different route (a Cleanup kill attributed to the spell that dealt the damage, 429.5.c and 429.5.c.1, and the responsible player owns the Phoenix); C10 429.5.c and .c.1 are word for word C07 428.5.c and .c.1.
- `shakedown-immortal-phoenix-reaction-add-at-finalization`: HOLDS. Step 4: "428.5.c attributes that kill to Shakedown and 428.5.c.1 makes you responsible for it, so the Phoenix's trigger goes on the Chain as a Pending Item." against FAQ line 551: "the player responsible for the kill action is the one who controls the ability". The C07-pinned entry reads 428.5.c / 428.5.c.1 as the FAQ does for the responsible player; C07 428.5.c and .c.1 are word for word C10 429.5.c and .c.1, so the step's numbers are the C07 spelling of paragraphs that stand.
- `morgana-apothecary-hextech-ray-doubling-ladder`: NOT TOUCHED. Step 1: "play OGN-009 Hextech Ray for 1 Energy + 1 Fury Power and deal 3 to the target" against FAQ line 544: "What happens when I play Hextech Ray on an Elder Dragon while Imperial Decree’s delayed trigger is active". Hextech Ray is used for its damage only; no Imperial Decree or Immortal Phoenix and no kill-attribution claim in the entry.

### Q34. Ride the Wind at Vilemaw's Lair; linked instructions, "ignored" versus "negated" (line 556)
Cards: `OGN-173 Ride the Wind`, `OGN-295 Vilemaw's Lair`, `OGN-213 Hidden Blade`, `UNL-128 Star-Crossed`, `OGS-011 Flash`, `OGN-077 Zhonya's Hourglass`, `UNL-007 Smite`, `UNL-216 The Academy`.

> They will be readied. (line 558)
> We’re going to give some clarity to this that will resolve this issue, but if you don’t understand the conversation or why it is necessary, don’t worry. (line 561)
> This isn’t an actual change to how we’ve been interpreting and ruling cards, but smoothing out a bug. (line 562)
> In short, the linked instructions rules are too expansive currently on what qualifies as an “ignored” instruction. (line 564)
> To clarify this definition: an ignored instruction is one that wasn’t performed as part of the execution of a spell or ability’s instructions because it mistargeted (i.e. because the targeted object wasn’t a legal target on resolution). (line 565)
> This is a case where, for example, you play Hidden Blade choosing an enemy unit and they play Star-Crossed in reaction, returning their unit to hand. (line 566)
> When Hidden Blade resolves, the unit isn’t on the board, so we ignore the “Its controller draws 2.” instruction. (line 567)
> Alternatively, if Hidden Blade is given the Repeat keyword by the Academy and both executions target the same unit, this is the reason why the unit’s controller doesn’t draw 4 cards. (line 568)
> An instruction is not ignored if an ability, effect, or circumstance of the game prevents it from occurring. (line 570)
> This could take the form of a replacement effect that replaces the event of the instruction with something else, it could take the form of an ability like Vilemaw’s Lair that says “Units can’t move from here to base.” or it could take the form of a game action like Buff or Ready being performed on a unit that already has the appropriate state. (line 571)
> It could even take the form of a unit, gear, or spell no longer being in an appropriate zone as long as the instruction doesn’t target those objects. (line 572)
> The instruction in these cases isn’t ignored, but instead negated. (line 573)
> A negated instruction has its effects skipped, replaced, or prevented. (line 574)
> A negated instruction will not cause any linked instructions to be ignored unless those instructions refer specifically to the action being performed. (line 575)

Examples (lines 577-590):

> 1. If a unit at a battlefield says “I can’t be killed.” and a player plays Hidden Blade choosing that unit, the unit’s controller will still draw 2 on resolution of Hidden Blade. (line 579)
> (The instruction was negated and not ignored, so the linked instruction will still execute.) (line 580)
> 2. If a unit at a battlefield is chosen by Hidden Blade and in reaction its controller plays Flash moving it to base, that unit’s controller will not draw 2 on resolution of Hidden Blade. (line 582)
> (The instruction was ignored, so any linked instructions will be ignored.) (line 583)
> 3. If a unit at a battlefield is chosen by Hidden Blade and in reaction its controller plays Zhonya’s Hourglass, that unit’s controller will draw 2 on resolution of Hidden Blade. (line 585)
> (The unit is on the board and can have its information checked, and the instruction was negated and not ignored.) (line 586)
> 4. If a unit at a battlefield has been affected by Smite previously this turn and it is chosen by Hidden Blade, that unit’s controller will not draw 2 on resolution of Hidden Blade. (line 588)
> (Although the instruction is executed, the unit is not on the board to have its information checked. (line 589)
> Additionally, the unit was moved to a non-board zone by an effect other than Hidden Blade and thus no longer has a controller that Hidden Blade can reference.) (line 590)

The FAQ cites no "Relevant Rules" line for this answer. It says Riot will "give some clarity" (line 561) and that this "isn’t an actual change to how we’ve been interpreting and ruling cards" (line 562), so the check is whether C10 did, and whether C10's text agrees. `grep -i -E 'linked|ignored|negated|mistarget'` over both Core editions leads to the paragraphs below. C07 (2026-07-16) is the edition the FAQ calls buggy; C10 (2026-10-09) is the later one. `docs/rules-diff/2026-07-16-to-2026-10-09.md` lists 359.3.e.6 (similarity 0.64), 359.3.e.11 (0.95), 359.3.e.12 (0.99), 359.3.e.14.a (0.84), 359.3.e.14.b (0.68) and 358.3.a (0.53) as reworded under the same numbers. 359.3.e.9 (sim 1) differs only by the capital M in "Mistargeting", and 359.3.e.14 and 359.3.e.14.c are identical.

**What C07 said (the text the FAQ calls too expansive):**

- C07 359.3.e.6 (data/Riftbound-Core-Rules-2026-07-16.txt, line 2787): "359.3.e.6. Instructions that can't be followed, either because of illegal targets or other circumstances, are ignored. Example: A player plays Ride the Wind choosing to move their unit at Vilemaw’s Lair to base. Base is a legal move destination for Ride the Wind, but on resolution of Ride the Wind’s effect, the move instruction will be ignored because Vilemaw’s restriction makes the instruction impossible."
- C07 359.3.e.14.a (data/Riftbound-Core-Rules-2026-07-16.txt, line 2887): "359.3.e.14.a. In order for a later linked instruction to execute, its earlier linked instruction must have executed. If the earlier linked instruction is ignored for any reason, the later linked instruction will also be ignored. Example: Hidden Blade reads “Kill a unit at a battlefield. Its controller draws 2.” If the chosen unit changes zones or moves to base in reaction to Hidden Blade, the spell will mistarget and the first instruction will be ignored. If the first instruction is ignored, the second instruction will not execute and the unit’s controller will not draw 2."
- C07 359.3.e.14.b (data/Riftbound-Core-Rules-2026-07-16.txt, line 2897): "359.3.e.14.b. If the Game Action performed in an earlier linked instruction is replaced, this will not affect the later linked instruction, unless the later linked instruction directly references the Game Action being performed. Example: Hidden Blade reads “Kill a unit at a battlefield. Its controller draws 2.” This effect is split into two instructions: killing the unit and the targeted unit’s controller drawing 2. The later linked instruction doesn’t reference an action directly, so it will execute even if the kill action of the earlier linked action is replaced by some other event. Example: Deathgrip reads “Kill a friendly unit. If you do, give +[M] equal to its Might to another friendly unit this turn.” If the friendly unit in question is not killed by Deathgrip because its death is replaced with another event, the later linked instruction will not execute because “if you do” directly references the game action."
- C07 358.3.a (data/Riftbound-Core-Rules-2026-07-16.txt, line 2694): "358.3.a. If a Game Effect prevents the performance of a game action, that effect doesn’t prevent cards and abilities that instruct a player to perform that game action from being played or finalized. On resolution, that game action will be skipped as it is an impossible instruction. Example: A player plays Here to Help when their opponent controls a Mageseeker Warden at a battlefield. Here to Help is legal to play under these circumstances. On resolution, no unit will be played."

**What C10 says:**

- C10 359.3.e.6 (data/Riftbound-Core-Rules-2026-10-09.txt, line 3457): "359.3.e.6. Instructions that can't be followed because of illegal targets, or because they reference information that is unavailable, are considered Ignored. Instructions that can’t be followed for any other reason are Negated. Example: A player plays Ride the Wind choosing to move their unit at Vilemaw’s Lair to base. Base is a legal move destination for Ride the Wind, but on resolution of Ride the Wind’s effect, the move instruction will be negated because Vilemaw’s restriction makes the instruction impossible. Example: A player plays Hidden Blade targeting a unit at a battlefield. In reaction to Hidden Blade, the unit’s controller plays Flash, moving it to base. Hidden Blade’s instruction “Kill a unit.” will be ignored on resolution of the spell."
- C10 359.3.e.14.a (data/Riftbound-Core-Rules-2026-10-09.txt, line 3565): "359.3.e.14.a. In order for a later linked instruction to execute, its earlier linked instruction must have executed or been negated. If the earlier linked instruction is Ignored, the later linked instruction will also be Ignored. If any individual target of an earlier linked instruction is ignored, it will also be ignored by any later linked instruction. Example: Hidden Blade reads “Kill a unit at a battlefield. Its controller draws 2.” If the chosen unit changes zones or moves to base in reaction to Hidden Blade, the spell will mistarget and the first instruction will be ignored. If the first instruction is ignored, the second instruction will not execute and the unit’s controller will not draw 2."
- C10 359.3.e.14.b (data/Riftbound-Core-Rules-2026-10-09.txt, line 3577): "359.3.e.14.b. If the Game Action performed in an earlier linked instruction is Negated, this will not affect the later linked instruction, unless the later linked instruction directly references the Game Action being performed. An instruction is Negated if the event its execution generates is replaced or skipped, or if the game action can’t be performed because of a reason other than it being Ignored. Example: Hidden Blade reads “Kill a unit at a battlefield. Its controller draws 2.” This effect is split into two instructions: killing the unit and the targeted unit’s controller drawing 2. The later linked instruction doesn’t reference an action directly, so it will execute even if the kill action of the earlier linked action is negated. Example: Deathgrip reads “Kill a friendly unit. If you do, give +[M] equal to its Might to another friendly unit this turn.” If the friendly unit in question is not killed by Deathgrip because its death is replaced with another event, the later linked instruction will not execute because “if you do” directly references the game action. Example: Ride the Wind is a spell that reads in part “Move a friendly unit and ready it.” Vilemaw’s Lair is a battlefield that reads “Units can’t move from here to base.” If Ride the Wind is played on a unit at Vilemaw’s Lair choosing the base as its destination, the move instruction will be negated on resolution by the passive ability of Vilemaw’s Lair, but the ready instruction will still execute."
- C10 358.3.a (data/Riftbound-Core-Rules-2026-10-09.txt, line 3338): "358.3.a. If a Game Effect prevents the performance of a game action, that effect doesn’t prevent cards and abilities that instruct a player to perform that game action from being played or finalized. Example: Flash is a spell that reads in part “Move up to 2 friendly units to base.” Vilemaw’s Lair is a battlefield that reads “Units can’t move from here to base.” Flash is legal to play choosing a unit at Vilemaw’s Lair; on resolution of the spell, the move instruction will be negated."

Unchanged between the editions (359.3.e.9 differs only by the capital M of "Mistargeting"):

- C10 359.3.e.9 (data/Riftbound-Core-Rules-2026-10-09.txt, line 3482): "359.3.e.9. The process for a card's choice becoming Invalid or Unavailable is referred to as Mistargeting. Example: A spell has the instruction "Deal 2 to a unit at a battlefield." Before that instruction can execute, the chosen unit is moved to its base. The instruction will not be executed, because it specifies that the unit it chooses must be at a Battlefield, and by the time it attempted to execute, the unit was no longer valid as a choice."
- C07 359.3.e.14 (line 2880) = C10 359.3.e.14 (line 3558), identical in both editions: "359.3.e.14. Some instructions may reference Game Objects affected by, or Game Actions performed in, other instructions in a card. The referenced and referencing instructions are called “linked instructions.” Example: Hidden Blade reads “Kill a unit at a battlefield. Its controller draws 2.” The “its” in the second instruction references the unit in the first, so the two instructions of the spell are linked."
- C07 359.3.e.14.c (line 2913) = C10 359.3.e.14.c (line 3604), identical in both editions: "359.3.e.14.c. Referencing a game action in this way only refers to the game action being performed and the object or player it was performed on, not the circumstances of its performance. Example: A spell reads “Deal 3 to an enemy unit at a battlefield. If you do, heal units you control at the same location as that unit.” If some but not all of that damage is prevented, the later linked instruction will still execute. Example: A spell reads “Banish an enemy unit at a battlefield, then play it to any battlefield. Then if you do, do this: stun all enemy units there.” A player plays it targeting a unit that has a passive replacement effect that reads “I enter in base.” The replacement effect causes the unit to enter in base, but this does not prevent the reflexive trigger of the spell from being placed on the chain. All that matters is that the unit was played."

Reworded in C10 in the same direction (C07 then C10):

- C07 359.3.e.11 (data/Riftbound-Core-Rules-2026-07-16.txt, line 2840): "359.3.e.11. Instructions that can be partially followed are followed as much as possible and ignored otherwise. Example: A player plays a spell that says "Discard 2, then draw 2." If their hand is empty, the instruction to discard 2 will be ignored. They'll still draw 2. If they had 1 card in hand, they would discard it and draw 2."
- C10 359.3.e.11 (data/Riftbound-Core-Rules-2026-10-09.txt, line 3517): "359.3.e.11. Instructions that can be partially followed are followed as much as possible and negated otherwise. Example: A player plays a spell that says "Discard 2, then draw 2." If their hand is empty, the instruction to discard 2 will be negated. They'll still draw 2. If they had 1 card in hand, they would discard it and draw 2."
- C07 359.3.e.12 (data/Riftbound-Core-Rules-2026-07-16.txt, line 2845): "359.3.e.12. If the spell checks information about a target that is no longer legal or a card or permanent whose location, zone, or status has changed such that that information is no longer available, that check returns "null" and all calculations based on it are ignored. Examples: A unit that is no longer on the board is treated as having null Might, null cost, etc. A unit that is no longer on the board has no location, is neither exhausted nor readied, etc. Baited Hook says "[1][C], [E]: Kill a friendly unit. Look at the top 5 cards of your Main Deck. You may banish a unit from among them that has Might up to 1 more than the killed unit and play it, ignoring its cost. Then recycle the rest." While Baited Hook’s ability is on the chain, an opponent reacts with a spell that returns the friendly unit to its owner's hand. Because the friendly unit is no longer a legal target, it can't be killed and its Might is treated as null. Baited Hook’s controller looks at the top 5 cards of their Main Deck, but can’t choose any unit from among them. Strike Down reads “Choose an equipped friendly unit. It deals damage equal to its Might to an enemy unit. Then detach an Equipment from it.” While Strike Down is on the chain targeting a unit with only one Equipment attached to it, that unit has its Equipment detached via Angle Shot. When Strike Down goes to resolve, the targeted unit is no longer legal, so the unit’s Might will return as “null” and the instructions related to it are ignored."
- C10 359.3.e.12 (data/Riftbound-Core-Rules-2026-10-09.txt, line 3523): "359.3.e.12. If the spell checks information about a target that is no longer legal or a card or permanent whose location, zone, or status has changed such that that information is no longer available, that check returns "null" and all instructions based on it are Ignored. Examples: A unit that is no longer on the board is treated as having null Might, null cost, etc. A unit that is no longer on the board has no location, is neither exhausted nor readied, etc. Baited Hook says "[1][C], [E]: Kill a friendly unit. Look at the top 5 cards of your Main Deck. You may banish a unit from among them that has Might up to 1 more than the killed unit and play it, ignoring its cost. Then recycle the rest." While Baited Hook’s ability is on the chain, an opponent reacts with a spell that returns the friendly unit to its owner's hand. Because the friendly unit is no longer a legal target, it can't be killed and its Might is treated as null. Baited Hook’s controller looks at the top 5 cards of their Main Deck, but can’t choose any unit from among them. Strike Down reads “Choose an equipped friendly unit. It deals damage equal to its Might to an enemy unit. Then detach an Equipment from it.” While Strike Down is on the chain targeting a unit with only one Equipment attached to it, that unit has its Equipment detached via Angle Shot. When Strike Down goes to resolve, the targeted unit is no longer legal, so the unit’s Might will return as “null” and the instructions related to it are ignored."

**The FAQ sentence mapped to the C10 paragraph.** AGREES for every line that C10 prints; the two lines it does not print are marked as inferences.

- Lines 564-565 (an ignored instruction "mistargeted ... the targeted object wasn’t a legal target on resolution") = C10 359.3.e.6 first sentence ("illegal targets, or because they reference information that is unavailable, are considered Ignored"). C10 adds the "information that is unavailable" limb, which the FAQ shows only through example 4 and line 567 ("the unit isn’t on the board").
- Lines 570-574 (an instruction "not ignored if an ability, effect, or circumstance of the game prevents it": "negated"; "skipped, replaced, or prevented") = C10 359.3.e.6 second sentence ("Instructions that can’t be followed for any other reason are Negated") and 359.3.e.14.b ("Negated if the event its execution generates is replaced or skipped, or if the game action can’t be performed because of a reason other than it being Ignored"). C10 has no word "prevented" in that definition; "can’t be performed" is its equivalent. That equivalence is mine (inference).
- Line 575 = C10 359.3.e.14.b first sentence and 359.3.e.14.a ("must have executed or been negated").
- Line 558 (Ride the Wind at Vilemaw's Lair: "They will be readied.") = C10 359.3.e.14.b third example ("the move instruction will be negated ... but the ready instruction will still execute") and the first example of C10 359.3.e.6. C07 359.3.e.6 printed the opposite word for the same case ("the move instruction will be ignored"), which with C07 359.3.e.14.a ("ignored for any reason ... the later linked instruction will also be ignored") is the bug lines 560-564 describe.
- Lines 566-567 (Hidden Blade, Star-Crossed in reaction: the "draws 2" is ignored) = C10 359.3.e.14.a's Hidden Blade example (unit "changes zones or moves to base in reaction ... will mistarget and the first instruction will be ignored").
- Example 2 (lines 582-583, Flash to base, no draw) = the second example of C10 359.3.e.6 (Hidden Blade, Flash, "Kill a unit." "will be ignored") with 359.3.e.14.a.
- Example 1 (lines 579-580, "I can’t be killed.", draws 2) and example 3 (lines 585-586, Zhonya's Hourglass, draws 2) = C10 359.3.e.14.b ("will not affect the later linked instruction ... even if the kill action ... is negated"). Neither is printed as an example in C10; both are the paragraph applied. The Origins FAQ (`data/Riftbound-FAQ-Origins-2025-10-16.txt` lines 986-993) already gave the example 3 answer: "Even if the unit doesn’t die, it’s still on the board and information about its controller is still available, so that player draws 2."
- Example 4 (lines 588-590, Smite, no draw) is **not printed in C10 (C10 SILENT)**. Its outcome is the "information that is unavailable" limb of C10 359.3.e.6 and 359.3.e.12 ("a card or permanent whose location, zone, or status has changed such that that information is no longer available ... all instructions based on it are Ignored"). That is an inference from those paragraphs (the FAQ's own reason is lines 589-590), not a printed example.
- The Academy sentence (line 568, Repeat on Hidden Blade, both executions on the same unit, no draw of 4) is **not printed in C10 (C10 SILENT)**. It is consistent with the sentence C10 added to 359.3.e.14.a ("If any individual target of an earlier linked instruction is ignored, it will also be ignored by any later linked instruction") and with 820.1.d.1 and 820.2.a (identical in both editions). Also an inference.
- One boundary I could not reconcile with certainty: line 572 says a unit, gear or spell "no longer being in an appropriate zone" makes an instruction negated "as long as the instruction doesn’t target those objects", while C10 359.3.e.6 puts "information that is unavailable" under Ignored. The two read together if a targeted object is Ignored and an untargeted one is Negated. UNVERIFIED that this is the intent; no entry in this group depends on it.
- The Radiance FAQ (`data/Riftbound-FAQ-Radiance-2026-10-26.txt`, which outranks C10) does not name any of the eight cards or "Hidden Blade". It uses the same vocabulary for other cards (line 43 "that instruction will be ignored", line 194 "the instruction is negated") and neither line contradicts Vendetta line 575. Method: a case-insensitive grep over the Radiance file for the eight card names and for Hidden Blade, Iascylla, Azir, Crumbling, Fallen Feline and Akali printed nothing (run this session, 2026-12-02).

Verdict on the answer: **AGREES** with C10. The ruling is the rule C10 already prints (Ignored versus Negated, with the Ride the Wind and Vilemaw's Lair example moved from "ignored" to "negated"), so no part of it is SUPERSEDED. C10 is silent only on the Smite example and the Academy sentence, and both follow from paragraphs it does print. No FAQ erratum or revised card text is printed; `data/cards.json` has `OGN-173`, `OGN-295`, `OGN-213`, `UNL-128`, `OGS-011`, `UNL-007` and `UNL-216` with no errata, and `OGN-077` carries only the Origins erratum of 2025-10-28 that this FAQ does not touch.

**Reach by card.** Most entries use these cards for something other than a linked-instruction case:

- `OGN-173 Ride the Wind` (7 entries: treasure-hunter-industrialist-gold, vi-ride-the-wind-double-conquer, yasuo-windrider-ride-the-wind-chain, kayn-back-alley-bar-double-move, minah-ride-the-wind-mutual-discard, ride-the-wind-overzealous-fan-non-combat-showdown-conversion, ivern-ride-the-wind-double-conquer): all use it as a plain "move a friendly unit and ready it" whose move executes. The ruling changes the result only when the move is prevented, and none of the seven sets up a Vilemaw's Lair (asserted: the string "Vilemaw" is in none of them). NOT TOUCHED.
- `OGN-295 Vilemaw's Lair` (vilemaws-lair-bounty-hunter-lock): its lock on moves to base is what the ruling is about; HOLDS, with the Recall gap in the findings.
- `OGN-213 Hidden Blade` (3 entries): hidden-blade-tactical-retreat-linked-instruction-draw is built on the ruling (HOLDS); katarina-reckless-hidden-blade states the unopposed draw (HOLDS); renata-time-warp-ekko-refresh uses it only as a kill (NOT TOUCHED).
- `UNL-128 Star-Crossed` (annie-stubborn-star-crossed-lock, vex-star-crossed-rebound-stun): the player's own bounce; the ruling has it as the opponent's answer to a Hidden Blade. NOT TOUCHED.
- `OGS-011 Flash` (flash-gem-jammer-move-both-ways, gutter-palace-chaos-dials): a one-instruction move of the player's own units. NOT TOUCHED.
- `OGN-077 Zhonya's Hourglass` (cruel-patron-zhonyas-cost-paid-without-the-death HOLDS on the "if you do" rider; whiteflame-last-stand-zhonyas-double-might NOT TOUCHED, a replaced [Temporary] kill with nothing linked).
- `UNL-007 Smite` (smite-gust-monk-banish-not-trash): example 4 rests on its banish-instead replacement; HOLDS.
- `UNL-216 The Academy` (academy-ezreal-gust-double-bounce, academy-ruthless-strike-cost-once-effect-twice): the Repeat sentence concerns a repeated kill with a linked draw; Gust has one instruction and Ruthless Strike deals damage that kills in a cleanup (142.4.a). NOT TOUCHED.

Reaches:
- `treasure-hunter-industrialist-gold`: NOT TOUCHED. Step 2: "Ride the Wind: move him back and ready him (+1 Gold); Standard Move again (+1 Gold)." against FAQ line 558: "They will be readied.". Ride the Wind is a plain "move a friendly unit and ready it" here and its move executes, so the Ignored/Negated split never comes into play. The ruling's case (a move that a circumstance prevents, whose "ready it" still executes) needs a unit sent from Vilemaw's Lair to base, which this entry does not set up (no "Vilemaw" anywhere in it). The Gold per move comes from his own move trigger.
- `renata-time-warp-ekko-refresh`: NOT TOUCHED. Step 4: "Play Hidden Blade from hidden for 0 (or Deathgrip for 2 Energy) to kill Ekko: his Deathknell recycles him and readies the eight runes still on the board." against FAQ line 567: "When Hidden Blade resolves, the unit isn’t on the board, so we ignore the “Its controller draws 2.” instruction.". Hidden Blade is only the kill that sets off Ekko's Deathknell. With nothing played in response, Ekko is still on the board and a legal target when it resolves, so the kill executes and the linked "Its controller draws 2." executes too (FAQ line 567 is the contrary case, the unit gone before resolution). The entry counts no card from that draw and models no response, so neither the Ignored nor the Negated case arises.
- `vi-ride-the-wind-double-conquer`: NOT TOUCHED. Step 2: "Play Ride the Wind (2 Energy + 1 Power): move Vi to the first battlefield and ready her." against FAQ line 558: "They will be readied.". Ride the Wind is a plain "move a friendly unit and ready it" here and its move executes, so the Ignored/Negated split never comes into play. The ruling's case (a move that a circumstance prevents, whose "ready it" still executes) needs a unit sent from Vilemaw's Lair to base, which this entry does not set up (no "Vilemaw" anywhere in it).
- `annie-stubborn-star-crossed-lock`: NOT TOUCHED. Step 3: "Play Star-Crossed as a [Reaction] (3 Energy + 1 Power): return their unit AND Annie to hand." against FAQ line 566: "This is a case where, for example, you play Hidden Blade choosing an enemy unit and they play Star-Crossed in reaction, returning their unit to hand.". Star-Crossed is the card the opponent plays against Hidden Blade in FAQ lines 566-567. Here the player plays it, nothing is aimed into it, and its own sentence has no later instruction linked to an earlier one.
- `yasuo-windrider-ride-the-wind-chain`: NOT TOUCHED. Step 4: "Play Ride the Wind (2 Energy + 1 Power): move Yasuo back to base and ready him." against FAQ line 558: "They will be readied.". Ride the Wind is a plain "move a friendly unit and ready it" here and its move executes, so the Ignored/Negated split never comes into play. The ruling's case (a move that a circumstance prevents, whose "ready it" still executes) needs a unit sent from Vilemaw's Lair to base, which this entry does not set up (no "Vilemaw" anywhere in it). Yasuo is moved to base from a battlefield, so a Lair at that battlefield would negate the move and the third move would not happen; the entry names no Lair.
- `vex-star-crossed-rebound-stun`: NOT TOUCHED. Step 2: "Play Star-Crossed at Reaction speed (3 Energy + 1 Power): return an enemy unit and one of your own to their owners' hands." against FAQ line 566: "This is a case where, for example, you play Hidden Blade choosing an enemy unit and they play Star-Crossed in reaction, returning their unit to hand.". Star-Crossed is played by the entry's own player as the bounce that forces the replay Vex waits for. No Hidden Blade is aimed at the bounced unit and no linked instruction follows.
- `kayn-back-alley-bar-double-move`: NOT TOUCHED. Step 4: "Play Ride the Wind (2 Energy + 1 Power): move him again and ready him." against FAQ line 558: "They will be readied.". Ride the Wind is a plain "move a friendly unit and ready it" here and its move executes, so the Ignored/Negated split never comes into play. The ruling's case (a move that a circumstance prevents, whose "ready it" still executes) needs a unit sent from Vilemaw's Lair to base, which this entry does not set up (no "Vilemaw" anywhere in it).
- `minah-ride-the-wind-mutual-discard`: NOT TOUCHED. Step 5: "Cast Ride the Wind (2 Energy + 1 Power, [Action]) to move Minah battlefield to battlefield and ready her" against FAQ line 558: "They will be readied.". Ride the Wind is a plain "move a friendly unit and ready it" here and its move executes, so the Ignored/Negated split never comes into play. The ruling's case (a move that a circumstance prevents, whose "ready it" still executes) needs a unit sent from Vilemaw's Lair to base, which this entry does not set up (no "Vilemaw" anywhere in it).
- `katarina-reckless-hidden-blade`: HOLDS. Step 5: "The Blade kills a unit at the battlefield it was hidden at (811.1.d.2); its controller draws 2." against FAQ line 567: "When Hidden Blade resolves, the unit isn’t on the board, so we ignore the “Its controller draws 2.” instruction.". The entry is walked against C07. Step 5 is the unopposed case: the unit is a legal target on the board, the kill executes and its controller draws 2. FAQ line 567 is the case where the unit has left the board before the Blade resolves (the draw is ignored), and examples 1 and 3 (lines 579, 585) keep the draw when the kill is only negated. C07 359.3.e.14.a and e.14.b give the same results, and C10's Hidden Blade examples are the same text with the Ignored/Negated words, so the step agrees under both editions.
- `vilemaws-lair-bounty-hunter-lock`: HOLDS. Step 3: "When the opponent commits a garrison there and keeps it, those bodies are stranded: they cannot reach their base and they cannot reach the other battlefield of the Duel without [Ganking]." against FAQ line 571: "This could take the form of a replacement effect that replaces the event of the instruction with something else, it could take the form of an ability like Vilemaw’s Lair that says “Units can’t move from here to base.” or it could take the form of a game action like Buff or Ready being performed on a unit that already has the appropriate state.". The entry is walked against C10. FAQ line 571 names "Units can't move from here to base." as a circumstance that prevents an instruction, and line 558 settles the Ride the Wind case: no move, but "They will be readied." The entry's claim that the bodies cannot reach their base holds for Standard Moves and for effect moves (Ride the Wind and Flash: C10 359.3.e.14.b and 358.3.a above). It does not cover a Recall, which C10 458.3 exempts from movement locks; step 3's "stranded" does not say so (finding).
- `academy-ezreal-gust-double-bounce`: NOT TOUCHED. Step 5: "820.1.d.1 executes Gust's instructions a second time and 820.2.a lets the second execution pick a different unit" against FAQ line 568: "Alternatively, if Hidden Blade is given the Repeat keyword by the Academy and both executions target the same unit, this is the reason why the unit’s controller doesn’t draw 4 cards.". FAQ line 568 is about a repeated spell with two linked instructions (Hidden Blade: kill, then "Its controller draws 2"). Gust (OGN-169) is a single return-to-hand instruction, so no instruction in it is linked to an earlier one, and step 5 has the second execution pick a different unit (820.2.a), so the same-unit case of FAQ line 568 does not arise.
- `whiteflame-last-stand-zhonyas-double-might`: NOT TOUCHED. Step 5: "Zhonya's Hourglass replaces the death: the Hourglass is killed instead" against FAQ line 585: "3. If a unit at a battlefield is chosen by Hidden Blade and in reaction its controller plays Zhonya’s Hourglass, that unit’s controller will draw 2 on resolution of Hidden Blade.". Zhonya's Hourglass replaces the kill that [Temporary] performs at the start of the Beginning Phase (816.1.b). That kill has no later linked instruction, so the Negated-not-Ignored distinction has nothing to decide; example 3 (FAQ lines 585-586) is the Hidden Blade version of the same replacement.
- `smite-gust-monk-banish-not-trash`: HOLDS. Step 2: "When a body with a [Deathknell], a trash payoff or a reanimation target is about to die, play Smite (2 Energy + 1 Fury Power) on it: 3 damage now, and 'banish it instead' covering any death of it this turn." against FAQ line 588: "4. If a unit at a battlefield has been affected by Smite previously this turn and it is chosen by Hidden Blade, that unit’s controller will not draw 2 on resolution of Hidden Blade.". The entry is walked against C10. FAQ example 4 starts from the premise step 2 states: a unit "affected by Smite previously this turn" is banished instead of dying, so Hidden Blade's kill does not leave it on the board (FAQ line 589: "Although the instruction is executed, the unit is not on the board to have its information checked." and line 590: "Additionally, the unit was moved to a non-board zone by an effect other than Hidden Blade and thus no longer has a controller that Hidden Blade can reference."), and its controller does not draw 2. The entry claims nothing about a linked draw, so no step breaks. C10 prints no Smite example (C10 SILENT). The outcome is what C10 359.3.e.6 ("they reference information that is unavailable, are considered Ignored") and 359.3.e.12 ("A unit that is no longer on the board has no location") would give; that is my inference from those paragraphs, not a printed example.
- `flash-gem-jammer-move-both-ways`: NOT TOUCHED. Step 6: "Do not run this beside a global 'units can't move to base' effect — 458.3 protects a Recall and Flash is not one." against FAQ line 571: "This could take the form of a replacement effect that replaces the event of the instruction with something else, it could take the form of an ability like Vilemaw’s Lair that says “Units can’t move from here to base.” or it could take the form of a game action like Buff or Ready being performed on a unit that already has the appropriate state.". The entry is walked against C10 (its 458.3 was 456.3 in C07). Step 6 agrees with the ruling and with C10 358.3.a: Flash is still legal to play, and its move to base is prevented. But Flash has no later linked instruction ("Move up to 2 friendly units to base"), so the Ignored/Negated split changes nothing the entry says. Step 4 uses Flash on the player's own units to dodge a sweeper, not against a Hidden Blade (example 2, FAQ lines 582-583).
- `hidden-blade-tactical-retreat-linked-instruction-draw`: HOLDS. Step 6: "359.3.e.14.b: the second instruction, 'Its controller draws 2', does not reference the kill action, so it executes. You draw 2." against FAQ line 575: "A negated instruction will not cause any linked instructions to be ignored unless those instructions refer specifically to the action being performed.". The entry is walked against C07 and is the one entry built on this ruling. Step 5 ("Tactical Retreat REPLACES the death ... the first instruction executed"), step 6 and step 8 ("a bounce or a recall ... ignores the whole spell ... you draw nothing") are FAQ line 575 plus examples 2 and 3 (lines 579-586): a replaced kill is Negated and the draw still happens (example 3 is the Zhonya's version of Tactical Retreat), a unit moved out of the battlefield before resolution makes the kill Ignored and the draw with it (example 2). C10 359.3.e.14.a and e.14.b above say the same with the Ignored/Negated words; step 5's "executed" is the C07 word for what C10 calls Negated, same outcome. The Origins FAQ (lines 986-993) gives the same answer for the replaced kill.
- `cruel-patron-zhonyas-cost-paid-without-the-death`: HOLDS. Step 7: "Do not try this with a card whose effect carries an 'if you do' rider on the same kill - 359.3.e.14.b withholds it - and expect no Deathknell from the saved body (808.1.d.1)." against FAQ line 575: "A negated instruction will not cause any linked instructions to be ignored unless those instructions refer specifically to the action being performed.". The entry is walked against C07. FAQ line 575 says a negated instruction does not cause linked instructions to be ignored "unless those instructions refer specifically to the action being performed"; an "if you do" rider refers to the kill action, so it is withheld when Zhonya's replaces the kill, which is step 7. C10 359.3.e.14.b has the Deathgrip "if you do" example. The cost-paid half (steps 5-6) is the Origins FAQ's Cruel Patron answer and is not this question.
- `academy-ruthless-strike-cost-once-effect-twice`: NOT TOUCHED. Step 5: "820.1.d.1's model duplicates only the resolution instructions" against FAQ line 568: "Alternatively, if Hidden Blade is given the Repeat keyword by the Academy and both executions target the same unit, this is the reason why the unit’s controller doesn’t draw 4 cards.". FAQ line 568 is the Repeat case in which Hidden Blade is repeated and both executions target the same unit, so its controller does not draw 4 cards: the first execution kills the unit, which is then not on the board for the second. Ruthless Strike (VEN-008) deals damage, and a unit with lethal damage dies in a cleanup (142.4.a, identical in both editions), after the spell has finished both executions, so a unit hit by the first execution is still on the board when the second executes and "deal 5 to it instead" still has its referent. Step 5 is the model of 820.1.d.1 and nothing in it is linked to a kill.
- `ride-the-wind-overzealous-fan-non-combat-showdown-conversion`: NOT TOUCHED. Step 3: "play Ride the Wind - it is [Action], which 806.1.b and 316.8.c admit here - and move Overzealous Fan to that battlefield." against FAQ line 558: "They will be readied.". Ride the Wind is a plain "move a friendly unit and ready it" here and its move executes, so the Ignored/Negated split never comes into play. The ruling's case (a move that a circumstance prevents, whose "ready it" still executes) needs a unit sent from Vilemaw's Lair to base, which this entry does not set up (no "Vilemaw" anywhere in it). If the contested battlefield were Vilemaw's Lair, the Fan's "move an attacking unit to its base" in step 6 would be a move from the Lair to base, which the Lair stops and C10 358.3.a calls Negated; the entry names no Lair.
- `ivern-ride-the-wind-double-conquer`: NOT TOUCHED. Step 5: "play Ride the Wind three times (E2 + 1 Chaos Power each), moving each Ivern from the first battlefield to the second and readying it." against FAQ line 558: "They will be readied.". Ride the Wind is a plain "move a friendly unit and ready it" here and its move executes, so the Ignored/Negated split never comes into play. The ruling's case (a move that a circumstance prevents, whose "ready it" still executes) needs a unit sent from Vilemaw's Lair to base, which this entry does not set up (no "Vilemaw" anywhere in it). The moves go battlefield to battlefield, and the Lair only stops a move from it to base.
- `gutter-palace-chaos-dials`: NOT TOUCHED. Step 5: "If their action leaves you with a body too many AND a card too many, that is the state only Chaos answers in one card: OGS-011 Flash, moving one friendly unit to base, is (-1,-1) and lands you exactly on four and four." against FAQ line 582: "2. If a unit at a battlefield is chosen by Hidden Blade and in reaction its controller plays Flash moving it to base, that unit’s controller will not draw 2 on resolution of Hidden Blade.". Flash is a counting dial on the player's own units. It has no later linked instruction and no Hidden Blade is aimed at the moved unit (example 2, FAQ lines 582-583, is the opponent's Flash against a Hidden Blade).

## Verdicts, one line per entry

One line per verified entry the command above lists, in that command's order. The verdict is the strongest one
any question gave the entry, in the order CHANGES, SUPERSEDED, HOLDS, NOT TOUCHED. The parenthesis gives the
reason for each question that reached the entry, the other verdicts named with their question.

- `svellsongur-copy-hold` — HOLDS (Q9, step 2: Svellsongur is attached before the Hold in step 5 and the copied lines are Hold/static text, not attach triggers; Q10, step 3: Each Svellsongur copy is a separate instance, as the entry counts; nothing detaches or relies on a once-per-turn copy)
- `svellsongur-ornn-hold` — HOLDS (Q9, step 2: Svellsongur is on Ornn before the step-3 Hold, and the entry counts the copy at the Hold only; Q10, step 3: Two separate look-at-4 instances is the FAQ 189 reading; nothing detaches or is capped per turn)
- `guardian-passage-svellsongur` — HOLDS (Q9, step 1: The copied Hold trigger is read at the step-2 Hold, after the attach; Q10, step 2: The printed trigger and the copy are separate abilities; nothing detaches or is capped per turn)
- `azir-aphelios-attach` — NOT TOUCHED (Q9, step 1: No Svellsongur or Shady Spectacles in the entry; one Aphelios trigger per attach is the same under the ruling)
- `swain-double-conquer` — HOLDS (Q19: prerequisites.notable[1]: three cards for three conditions is sufficient, as the note says)
- `platewyrm-egg-defender-gate` — NOT TOUCHED (Q24, step 3: The Defender legend is used on its own; Heimerdinger is not in the entry)
- `treasure-hunter-industrialist-gold` — NOT TOUCHED (Q34, step 2: Ride the Wind as a plain move-and-ready whose move executes; no Vilemaw's Lair)
- `aphelios-jax-quickdraw-attach` — NOT TOUCHED (Q9, step 1: No Svellsongur or Shady Spectacles in the entry; each attach gives one Aphelios trigger)
- `renata-time-warp-ekko-refresh` — NOT TOUCHED (Q23, step 4: Hidden Blade is only the kill on Ekko; no Akali and no trigger-condition information; Q34, step 4: Hidden Blade is only the kill on Ekko; no response, no linked-instruction case arises)
- `dazzling-aurora-elder-dragon` — NOT TOUCHED (Q26, step 1: No competing play-location requirements appear in the entry; Q33, step 2: No kill-attribution claim, Imperial Decree or Immortal Phoenix in the entry)
- `garen-fiora-malzahar-facebreaker-recruits` — HOLDS (Q4 NOT TOUCHED, step 1: Stupefy without Mel: the printed -1 applies; Q18 NOT TOUCHED, step 1: Stupefy is only a spell the player casts; nothing here is stolen or counted; Q19 NOT TOUCHED, step 1: no Swain and no conjunctive played-card check in the entry; Q22, step 1: Garen is printed Might 5, so the floor never binds and Stupefy gives the full -1 the step counts; Q29, step 2: Garen is at 4 after the Stupefy and gets 5 only on entering the battlefield, a real crossing across two applications; Q31, step 5: Malzahar is under 5 while Garen is away and crosses to 5 when the aura returns, so the previously-below condition of FAQ 519 is met)
- `battle-mistress-gold-refund` — NOT TOUCHED (Q12, step 2: Twisted Fate is only the contrast case in FAQ 216, and the step does not rely on Hwei's template)
- `pack-of-wonders-fizz-spell-recursion` — HOLDS (Q1, step 2: a Fizz-played spell that resolves is recycled, which is what the step says)
- `death-from-below-recurring-kill` — HOLDS (Q33, step 4: The kill is attributed to the spell and triggers Immortal Phoenix, as FAQ 550-552 say for a spell's ability)
- `matriarch-of-war-empower-ready` — HOLDS (Q28, step 3: The step disempowers the player's own legend, which FAQ 479-482 and C10 191.1 confirm is legal; no Profiteer in the entry)
- `hextech-disc-defender-mech-token` — NOT TOUCHED (Q24, step 4: The Defender legend is used on its own; Heimerdinger is not in the entry)
- `ava-achiever-temporal-breach-trove-golem` — HOLDS (Q26 NOT TOUCHED, step 3: Temporal Breach is the only play-location instruction; no Dragon Roost or competing requirement; Q30, step 3: Temporal Breach plays the player's own Golem back to the player's own base, which FAQ 506 allows)
- `ava-achiever-hostile-takeover-conquer` — NOT TOUCHED (Q30, step 6: The stolen unit is recalled at end of turn; no Temporal Breach is played on it)
- `lotus-trap-morgana-excess-damage` — HOLDS (Q11, step 3: doubling is applied at assignment, and the entry assigns ceil(M/2))
- `twilight-reveler-svellsongur-stellacorn-draw` — HOLDS (Q9, step 1: Svellsongur is on Reveler A before the step-3 attack, where its copied attack trigger is read; Q10, step 3: Two instances of the attack trigger on the chain agrees with each being its own ability; nothing detaches; Q21 NOT TOUCHED, step 2: Back Off hits an enemy defender on the first pass only, with no Gangplank in the entry)
- `astral-heron-premonition-draw` — HOLDS (Q25, step 2: The steps discount the next card played after the trigger, as FAQ 423 and C10 420.5 say)
- `shady-spectacles-baron-copy` — HOLDS (Q8, step 3: Shady Spectacles copies printed traits (Might included) and no status; Baron Nashor has no [Empower] to leave behind, and the +2 is the other Baron's anthem; Q9, step 3: The attach is complete in step 2 and the choice and copy follow in step 3, the FAQ 171 order; Q10, step 4: The original anthem and the copy's anthem are separate abilities; the Spectacles are never detached or reattached; Q27 NOT TOUCHED, step 1: Baron Nashor is already on the board; the entry never plays him)
- `steel-paws-svellsongur-might` — HOLDS (Q9, step 3: The copied text is a static Might line applied after the attach; nothing triggers off the attach; Q10, step 3: The copied line is a second separate static instance; no once-per-turn clause is copied and nothing detaches)
- `elder-dragon-flurry-of-blades-wipe` — NOT TOUCHED (Q26, step 1: No competing play-location requirements appear in the entry; Q33, step 3: No kill-attribution claim, Imperial Decree or Immortal Phoenix in the entry)
- `heimerdinger-renata-remote-score` — HOLDS (Q24, step 2: FAQ 403 confirms the copy carries its restrictions, as R30 = B and the step's battlefield placement assume)
- `heimerdinger-vanguard-armory-recruits` — HOLDS (Q24, step 3: The copied Armory ability has an [E] cost and no restriction, so Heimerdinger's second activation works as the step says)
- `heimerdinger-malzahar-double-power` — HOLDS (Q24, step 3: FAQ 403: he gains the entire ability with its costs, so the second kill-and-exhaust activation stands)
- `heimerdinger-herald-legend-recruits` — HOLDS (Q24, step 4: FAQ 403: the copy includes its costs, and the step pays the 1 Energy again for Heimerdinger's copy)
- `corina-svellsongur-plaza` — HOLDS (Q9, step 3: The doubled move trigger fires on the step-5 Standard Move, after the attach; Q10, step 5: Two separate move-trigger instances resolve; nothing detaches or is capped per turn)
- `azir-sovereign-token-gather` — HOLDS (Q2, step 4: Azir's "this battlefield" is read at resolution (FAQ 62-63); step 4 sends the tokens to the battlefield he stands at)
- `miss-fortune-defender-hextech-double` — NOT TOUCHED (Q24, step 4: The Defender legend is used on its own; Heimerdinger is not in the entry)
- `threshold-reveler-infinite-energy` — NOT TOUCHED (Q21, step 1: Back Off hits an enemy defender on the first pass only, with no Gangplank in the entry)
- `reveler-svellsongur-jhin-infinite-power` — HOLDS (Q9, step 1: Svellsongur is on Reveler A in the setup; its copied trigger fires on later attacks; Q10, step 3: Two separate instances on the chain; the Svellsongur stays on Reveler A and nothing is capped per turn; Q21 NOT TOUCHED, step 2: Back Off hits an enemy defender on the first pass only, with no Gangplank in the entry)
- `desert-call-vi-sand-soldier-plaza` — HOLDS (Q9, step 1: The Svellsongur is attached in the referenced Reveler setup and read on later attacks; Q10, step 1: It reuses the Reveler line unchanged: separate instances, no detach, no capped copy; Q21 NOT TOUCHED, step 1: Back Off hits an enemy defender on the first pass only, with no Gangplank in the entry)
- `renekton-dominus-double-conquer` — HOLDS (Q31, step 3: Renekton goes from 5 to 10 on the doubling, so he was previously below 10 as FAQ 519 requires)
- `mel-matriarch-fizz-removal-chain` — HOLDS (Q1, step 5: Fizz recycles the spell it plays, as the step says; Q3, step 6: one chosen unit gets -3 under Empowered Mel, as the step says; Q4 NOT TOUCHED, step 6: the legend's -2 has no minimum clause, so the inheritance rule has nothing to inherit; Q5 NOT TOUCHED, step 6: Mel is used only for the extra -1 Might, not for can't-be-countered; Q6 NOT TOUCHED, step 6: no Rebuttal or counter in the entry; Q20 NOT TOUCHED, step 6: The entry puts Mel's extra -1 on a plain -2, with no swap anywhere in it)
- `vi-ride-the-wind-double-conquer` — NOT TOUCHED (Q34, step 2: Ride the Wind as a plain move-and-ready whose move executes; no Vilemaw's Lair)
- `annie-stubborn-star-crossed-lock` — NOT TOUCHED (Q17, step 3: No Akali, Silent in the line; Star-Crossed just bounces whatever enemy unit was landed; Q34, step 3: Star-Crossed is the bounce here, not played against a Hidden Blade; no linked instruction in play)
- `yasuo-windrider-ride-the-wind-chain` — NOT TOUCHED (Q34, step 4: Ride the Wind as a plain move-and-ready whose move executes; no Vilemaw's Lair)
- `gromp-arena-svellsongur-xp` — HOLDS (Q9, step 1: The copied [Hunt 3] fires on later Hold and conquer events, after the attach; Q10, step 4: Two separate [Hunt 3] instances each gain 3 XP; no cap and no detach)
- `anivia-svellsongur-double-burn` — HOLDS (Q9, step 1: The copied attack trigger is read on the step-3 attack, after the attach; Q10, step 3: Two separate attack-trigger instances each deal 3; nothing detaches or is capped per turn)
- `kaisa-evolutionary-arena-spell` — HOLDS (Q1, step 5: Kai'Sa's replayed spell resolves and is recycled, as the step says)
- `bellows-breath-imperial-decree-wipe` — HOLDS (Q33, step 1: Imperial Decree's delayed trigger kills each damaged unit, as the step says; attribution to the spell is not contradicted)
- `aurora-elder-dragon-garbage-grabber` — NOT TOUCHED (Q26, step 3: No competing play-location requirements appear in the entry; Q33, step 4: No kill-attribution claim, Imperial Decree or Immortal Phoenix in the entry)
- `yasuo-stellacorn-svellsongur-draw` — HOLDS (Q9, step 1: The doubled move trigger fires on the moves of steps 2 and 3, after the attach; Q10, step 2: Two separate move-trigger instances each draw 1; no cap and no detach)
- `azir-ascendant-stellacorn-draw` — NOT TOUCHED (Q10, step 5: Azir's own once-per-turn ability from one Azir; no copy effect and no detach, so the ruling does not reach it)
- `jae-medarda-choose-draw` — HOLDS (Q4 NOT TOUCHED, step 2: Stupefy without Mel: the printed -1 applies; Q18: prerequisites.notable[1]: play triggers fire at resolution, as the note says; Jae triggers on a choice; Q19 NOT TOUCHED, step 2: no Swain and no conjunctive played-card check in the entry; Q22, step 5: Jae goes 5, 4, 3, 2 over three casts, so every Stupefy gives a real -1 and the 1-Might case never arises; Q29 NOT TOUCHED, step 5: Stupefy is played with no Dragon Form or "becomes N" trigger in the entry, so the single-pass layer ruling has nothing to act on; Q31 NOT TOUCHED, step 5: Stupefy takes Jae from 5 to 4 with no "becomes N Might" trigger in the line)
- `hwei-move-draw-ready-runes` — HOLDS (Q12, step 3: each single-type discard puts its one trigger on the chain, as the step says)
- `blade-dancer-irelia-defiant-dance` — NOT TOUCHED (Q32, step 2: Irelia is chosen by the player's own spell and no Heisho is in the entry)
- `grand-duelist-fiora-mighty-crossings` — HOLDS (Q29, step 3: The unit ends the evaluation at 5 or more from under 5, a net crossing the FAQ does not hide; no Dragon Form is in the line)
- `vex-star-crossed-rebound-stun` — NOT TOUCHED (Q17, step 2: Star-Crossed is the generic bounce here; no Akali, Silent and no mistarget case; Q34, step 2: Star-Crossed is the bounce here, not played against a Hidden Blade; no linked instruction in play)
- `kayn-back-alley-bar-double-move` — NOT TOUCHED (Q34, step 4: Ride the Wind as a plain move-and-ready whose move executes; no Vilemaw's Lair)
- `malzahar-gate-sprite-fountain-power` — NOT TOUCHED (Q24: VEN-149 is only the Domain Identity shell; its abilities are never used and Heimerdinger is absent)
- `minah-ride-the-wind-mutual-discard` — NOT TOUCHED (Q34, step 5: Ride the Wind as a plain move-and-ready whose move executes; no Vilemaw's Lair)
- `renekton-public-execution-gate` — HOLDS (Q31, step 2: Renekton is pumped from 4, so he crosses 10 from below and the trigger fires; the 7 in the step should be 9)
- `renekton-stare-down-evacuate` — NOT TOUCHED (Q31, step 1: The Empower trigger is only a note-level aside, and a 4-to-10 pump crosses from below; no step depends on it)
- `warden-tianna-base-lock` — HOLDS (Q27, step 3: A prohibition beats the Roost's permission, as FAQ 454-456 say; Baron's replacement is not mentioned (finding))
- `warden-saboteur-hidden-lock` — HOLDS (Q27, step 1: A mandatory battlefield requirement against the Warden's restriction fails to finalize, as FAQ 457 and C10 355.17.b say)
- `ashe-fallen-feline-named-lock` — HOLDS (Q14, step 3: FAQ 243: the lock starts when the play effect resolves; step 3 names a legal spell and step 4 describes the lock after that)
- `vex-warden-accelerate-lock` — HOLDS (Q27, step 1: The step restates the Warden's play-location restriction; Baron's replacement gets past it and is not mentioned (finding))
- `hall-of-legends-bloodharbor-double-ripper` — HOLDS (Q1, step 3: Fizz's trigger text and recycle are unchanged by the ruling)
- `daisy-green-father-four-tag-attacker` — NOT TOUCHED (Q14, step 1: Fallen Feline is only the Cat body; no step depends on the spell it names)
- `blast-cone-moonfall-forced-attacker` — HOLDS (Q3 NOT TOUCHED, step 2: no Empowered Mel in the entry, so Moonfall gives the printed -2; Q21, step 3: The Cone's second trigger stuns the dragged unit without choosing it (FAQ 351, 354), and Note 3 cites the same no-restun paragraph)
- `profiteer-hextech-disc-empower-relay` — HOLDS (Q28, step 4: Step 4 disempowers a gear and empowers a unit; Note 4 says the relay reaches a legend, which FAQ 479-482 confirm; Q31 NOT TOUCHED, step 4: Profiteer disempowers a gear and empowers a unit; no Renekton and no Might threshold is in the line)
- `heimerdinger-ultrasoft-poro-plaza` — HOLDS (Q24, step 4: FAQ 403: the copy keeps the Poro's battlefield-only restriction, and step 3 puts Heimerdinger at the Plaza)
- `herald-heimerdinger-armory-plaza` — HOLDS (Q24, step 4: The copied Armory ability has an [E] cost and no restriction, so Heimerdinger's second activation works as the step says)
- `armory-heimerdinger-bottled-constellation` — HOLDS (Q24, step 2: The copied Armory ability has an [E] cost and no restriction, so Heimerdinger's second activation works as the step says)
- `svellsongur-eminent-benefactor-gold` — HOLDS (Q9, step 2: All three Svellsongur are attached before the step-3 Hold where the copied trigger is read; Q10, step 4: Four separate instances each fire once per Hold; nothing detaches or is capped per turn)
- `heimerdinger-armory-plaza` — HOLDS (Q24, step 4: The copied Armory ability has an [E] cost and no restriction, so Heimerdinger's second activation works as the step says)
- `svellsongur-rumble-scrapper-mechs` — HOLDS (Q9, step 2: The copied statics apply continuously and the hold trigger is read at step 4, after the attaches; Q10, step 5: Four separate instances of the hold trigger; nothing detaches or is capped per turn)
- `swain-shurelya-double-conquer` — HOLDS (Q19, step 2: a non-token gear, spell and unit satisfy the clause)
- `svellsongur-traveling-merchant-discard` — HOLDS (Q9, step 1: The copied move trigger fires on the step-2 move, after the attaches; Q10, step 3: Four separate instances resolve one at a time; nothing detaches or is capped per turn)
- `svellsongur-ribbon-dancer-fiora-mass-ready` — HOLDS (Q9, step 2: The copied move trigger fires on the step-3 move, after the attaches; Q10, step 4: Four separate instances each aim separately; nothing detaches or is capped per turn)
- `svellsongur-qiyana-victorious-modal` — HOLDS (Q9, step 1: The copied conquer trigger fires on the step-2 conquer, after the attaches; Q10, step 3: Four separate instances each choose their own mode; nothing detaches or is capped per turn)
- `yasuo-remorseful-svellsongur-nasus-conquer` — HOLDS (Q9, step 1: The copied attack trigger fires on the step-3 attack, after the attach; Q10, step 3: His trigger and the copy are two separate abilities; nothing detaches or is capped per turn)
- `dark-child-abandon-guaranteed-counter` — HOLDS (Q1, step 5: true for a hand-cast spell; a Flow-played target is banished instead, which the entry only touches in notable[2]; Q5 NOT TOUCHED: prerequisites.notable[0]: the entry has no Mel; its claim is that Abandon is castable every turn, not that every spell is countered; Q6 NOT TOUCHED, step 5: the entry never has the opponent Rebuttal a spell of its own)
- `katarina-reckless-hidden-blade` — HOLDS (Q23 NOT TOUCHED, step 5: Hidden Blade under Katarina's triggers; no Akali move trigger to read; Q34, step 5: Step 5 is the unopposed Hidden Blade (kill executes, controller draws 2); the FAQ only changes the opposed cases)
- `blade-dancer-azir-ascendant-ready` — NOT TOUCHED (Q10, step 2: Azir's own once-per-turn ability; the entry copies nothing, so the ruling does not reach it)
- `jae-medarda-ki-barrier` — CHANGES (Q11: prerequisites.notable[1]: lethal against Prevent 7 is Might + 7 = 12 for Jae, not 8; the line, class and count are unaffected)
- `grand-duelist-arena-bar-mighty-channel` — HOLDS (Q29, step 4: A single +1 takes the unit from 4 to 5 with nothing pulling it back, so the crossing is real; no Dragon Form is in the line)
- `relentless-storm-grimwyrm-mighty-ramp` — CHANGES (Q26 NOT TOUCHED, step 1: No competing requirements; the Grimwyrm restriction itself is scored under Q27; Q27, step 1: Step 1 plays Perched Grimwyrm with no mention of the conquer-this-turn restriction that FAQ 455 confirms)
- `forge-of-fluft-free-svellsongur` — HOLDS (Q9, step 3: No attach-triggered carrier is named; a moved Svellsongur copies the new carrier after its attach; Q10, step 5: A moved Svellsongur copies afresh from the new carrier, as the notable says; nothing relies on a copied cap surviving the move)
- `vilemaws-lair-bounty-hunter-lock` — HOLDS (Q34, step 3: FAQ 571/558: the Lair negates a move to base (the unit is still readied); step 3 says they cannot reach their base, true for moves, not for a Recall (finding))
- `aphelios-forge-of-the-fluft-attach-cycle` — NOT TOUCHED (Q9, step 4: The only Equipment is Soul Sword; no copy effect arrives after the attach, so Aphelios sees the attach as the step says)
- `vex-mocking-blast-cone-drag-and-tank` — HOLDS (Q21, step 4: Blast Cone's trigger stuns the moved unit, as FAQ 351 says it stuns Gangplank)
- `ravenbloom-diana-fizz-spell-stack` — HOLDS (Q1, step 4: a Fizz-replayed spell resolves and is recycled, as the step says; Q18, step 5: a resolving Fizz-played spell triggers Ravenbloom, as the step says)
- `grand-duelist-fiora-victorious-off-turn-crossing` — HOLDS (Q29, step 3: Fiora goes from 4 to 7 in one evaluation, a net crossing; her keywords follow in the Ability-Altering layer)
- `academy-ezreal-gust-double-bounce` — NOT TOUCHED (Q34, step 5: Gust has one instruction and the second execution picks a different unit; no linked instruction)
- `dragon-roost-mountain-drake-instant-garrison` — HOLDS (Q26 NOT TOUCHED, step 3: Dragon Roost is the only location instruction and its cost is optional, so there are no competing requirements; Q27: The entry already says Perched Grimwyrm cannot be carried by the Roost (054.2), as FAQ 456 and 461 say)
- `katarina-lotus-trap-sudden-storm-board-cap` — NOT TOUCHED (Q11, step 4: only non-combat damage is counted, and combat assignment is not involved)
- `irelia-fervent-forgotten-signpost-choose` — NOT TOUCHED (Q32, step 4: Irelia is chosen by the player's own effect and no Heisho is in the entry)
- `jae-medarda-dragon-form-flow-double-draw` — HOLDS (Q29, step 2: Dragon Form is a no-op on Jae's printed 5 and the draw rests on the choice; Note 2's "five damage" assumes no other layer effect)
- `scorn-of-the-moon-showdown-energy` — NOT TOUCHED (Q4, step 5: Stupefy without Mel: the printed -1 applies; Q18, step 5: Stupefy is only a spell the player casts; nothing here is stolen or counted; Q19, step 5: no Swain and no conjunctive played-card check in the entry; Q22, step 5: Stupefy is only a 1-Energy Reaction payoff here; nothing depends on the size of the -1; Q29, step 5: Stupefy is played with no Dragon Form or "becomes N" trigger in the entry, so the single-pass layer ruling has nothing to act on; Q31, step 5: Stupefy is only a Reaction payoff here; no "becomes N Might" trigger is in the line)
- `prodigal-explorer-two-choices-draw` — HOLDS (Q4 NOT TOUCHED, step 2: Stupefy without Mel: the printed -1 applies; Q18 NOT TOUCHED, step 2: Stupefy is only a spell the player casts; nothing here is stolen or counted; Q19 NOT TOUCHED, step 2: no Swain and no conjunctive played-card check in the entry; Q22, step 2: The step states the card's own floor and counts only the choice and the draw, which the -0 snapshot of FAQ 370 leaves intact; Q29 NOT TOUCHED, step 2: Stupefy is played with no Dragon Form or "becomes N" trigger in the entry, so the single-pass layer ruling has nothing to act on; Q31 NOT TOUCHED, step 2: Stupefy is a choice-and-draw enabler here; no "becomes N Might" trigger is in the line)
- `whiteflame-last-stand-zhonyas-double-might` — NOT TOUCHED (Q34, step 5: Zhonya's replaces a [Temporary] kill that has no linked instruction after it)
- `kayle-justified-aurok-general-triple-empower` — HOLDS (Q15 NOT TOUCHED, step 5: No step disempowers Kayle; the line only adds statuses, so the one-status removal never applies; Q16, step 3: The second and third Empower payments each add a status below three (FAQ 279); the entry stops at three, so line 280 is never reached; Q28 NOT TOUCHED: The Matriarch is only a lead in Note 6; no Profiteer or legend disempower is in the entry)
- `abandoned-hall-stupefy-swing` — HOLDS (Q4 NOT TOUCHED, step 3: Stupefy without Mel: the printed -1 applies; Q18, step 4: a play trigger fires when the spell resolves; the step's result holds for a resolving Stupefy; Q19 NOT TOUCHED, step 3: no Swain and no conjunctive played-card check in the entry; Q22, step 3: Note 1 applies 479.4.b per cast and the attacker stays above 1 (5, 4, 3, 2), so each -1 is real; Q29 NOT TOUCHED, step 3: Stupefy is played with no Dragon Form or "becomes N" trigger in the entry, so the single-pass layer ruling has nothing to act on; Q31 NOT TOUCHED, step 3: Stupefy shrinks an enemy attacker; no "becomes N Might" trigger is in the line)
- `heisho-challenge-deflect-off` — HOLDS (Q32, step 3: The step chooses an enemy at Heisho, so Deflect is ignored while paying, as FAQ 532-538 say)
- `akshan-mischievous-hexdrinker-stolen-gear` — HOLDS (Q9, step 5: The step has a stolen Equipment attach to Akshan, as FAQ 178 says; the entry counts nothing a later copy would change)
- `iascylla-teemo-strategist-forced-defend` — HOLDS (Q2, step 3: Iascylla's "this battlefield" is the battlefield she held, read from the trigger condition (FAQ 57, 60, 66); step 3 moves the unit there)
- `battering-ram-undying-legion-cards-played` — HOLDS (Q18, step 4: every counted card is finalized by you, so each lowers the cost; Q33 NOT TOUCHED, step 1: Hextech Ray is counted as a card played; no kill-attribution claim in the entry)
- `mageseeker-warden-vengeance-base-kill` — HOLDS (Q27, step 2: 054.1 makes the Warden's prohibition beat every permission, as FAQ 454 says; Baron's replacement is not mentioned (finding))
- `discipline-irelia-fervent-cantrip-choose` — NOT TOUCHED (Q32, step 4: Irelia is chosen by the player's own spell and no Heisho is in the entry)
- `gangplank-ambessa-empowered-removal-split` — HOLDS (Q20, step 2: Step 2 already turns a Might-lowering effect into +3 this turn, which is what FAQ 329 says for the swap's decrease half; Q21, step 2: Step 2 gates the replacement on choosing him, as FAQ 354 says; Notes 0 and 4 say "each attempt", which FAQ 355-357 limits to attempts that perform the stun; Q22, step 2: Step 2 presupposes the -[M] event of FAQ 369; Note 4's "each time one is tried" does not hold for a Stupefy on a 1-Might Gangplank (FAQ 370))
- `icathian-rain-annie-ravenborn-six-deal-actions` — NOT TOUCHED (Q32, step 5: No Deflect unit and no Heisho appear in the entry's six Deal choices)
- `switcheroo-pouty-poro-tryndamere-excess-swing` — HOLDS (Q20, step 4: The +6/-6 is the difference-first swap of FAQ 331-336, and no Gangplank or Mel is in the line)
- `overt-operation-fiora-victorious-rebuff-recross` — HOLDS (Q29, step 4: The two clauses are separate actions (303.1) with a real 4 between them, but the FAQ is silent on multi-clause spells, so the re-cross is a reading)
- `shuriken-flip-akali-deadly-weapon-move-ping` — HOLDS (Q23, step 5: FAQ 384: the battlefield she moved to or from was checked at trigger time and survives her leaving; step 5 reads it the same way)
- `rebuttal-mel-souls-reflection-offset-empower` — SUPERSEDED (Q6 HOLDS, step 2: counter and take are separate branches, as the ruling says; Q7, step 2: C10 753 requires remaking all choices; the entry says only that the targets are re-chosen; Q18 HOLDS: prerequisites.notable[4]: a stolen spell resolves for the taker, as the note says)
- `plundering-poro-patched-porobot-gold-gear-count` — HOLDS (Q12 NOT TOUCHED, step 3: Porobot is played here, not discarded to Hwei; Q19, step 3: Patched Porobot counts as a gear and a unit at once, as the ruling says)
- `akali-silent-twilight-shroud-cant-be-chosen` — HOLDS (Q17, step 1: Step 1 is FAQ 288: untargetable for enemy spells and abilities out of combat; 757-758.1 are not cited (finding))
- `here-to-help-warden-fizzle-still-played` — HOLDS (Q18, step 5: non-triggered checks read finalization and triggers need resolution, as the step says)
- `smite-gust-monk-banish-not-trash` — HOLDS (Q34, step 2: FAQ example 4 rests on the banish-instead replacement of step 2; the entry claims no linked draw (C10 SILENT on the example, outcome follows from e.6 and e.12))
- `flash-gem-jammer-move-both-ways` — NOT TOUCHED (Q17, step 4: Flash is the sweeper dodge here, not the move that makes a chosen Akali untargetable; Q34, step 6: Flash is a one-instruction dodge; step 6 matches C10 358.3.a but nothing is linked)
- `crumbling-sands-decree-of-focus-conditional-reactions` — CHANGES (Q13, step 2: FAQ 230: Crumbling Sands can counter the first spell once an opponent has played another after it; the entry name, notable, use note and step 2 say it never can (the line, class and count still hold))
- `immortal-phoenix-falling-star-cleanup-attribution` — HOLDS (Q33, step 4: Falling Star is attributed the Cleanup kills and its controller is responsible, the same conditions FAQ 551 names)
- `hidden-blade-tactical-retreat-linked-instruction-draw` — HOLDS (Q23 NOT TOUCHED, step 4: Hidden Blade on a shielded own unit; no Akali, no trigger-condition information (the linked draw is Q34); Q34, step 6: Steps 5, 6 and 8 are FAQ 575 and examples 2-3: a replaced kill still draws 2, a moved-away target ignores the whole spell)
- `riven-shattered-svellsongur-weaponmaster-pull` — HOLDS (Q9, step 4: The payoff is her step-5 attack, read after the attach, which counts the attached Svellsongur; Q10, step 5: The Svellsongur is detached and reattached to Riven and copies her text afresh; her attack trigger has no cap)
- `swain-brambleback-conquer-burst` — HOLDS (Q19, step 2: a non-token unit, gear and spell satisfy the clause)
- `noxian-emissary-matriarch-of-war-chained-dependent-keywords` — HOLDS (Q28, step 4: The step spends the player's own legend's state, which FAQ 479-482 and C10 191.1 confirm; no Profiteer in the entry)
- `swain-bard-brambleback-double-conquer-chain` — HOLDS (Q19, step 2: a non-token unit, gear and spell satisfy the clause)
- `cruel-patron-zhonyas-cost-paid-without-the-death` — HOLDS (Q34, step 7: FAQ 575: an "if you do" rider on a replaced kill is withheld, as step 7 says)
- `void-gate-ki-barrier-prevent-counts-bonus-damage` — HOLDS (Q11, step 5: lethal assignment against Prevent 7 is Might + 7, as the step says)
- `baron-pit-illaoi-third-battlefield-holds` — HOLDS (Q27, step 2: The step reads 369.3 as a replacement of where Baron enters, as FAQ 465-466 do)
- `baron-pit-fae-porter-reach-from-anywhere` — HOLDS (Q27, step 1: The step has Baron enter at the Pit, as FAQ 464 says)
- `azir-ascendant-steraks-gage-equipped-state-survives-inactive` — NOT TOUCHED (Q10, step 5: Azir's own once-per-turn ability with an Equipment moved onto him; no copy of the ability exists)
- `ki-barrier-shen-kinkou-prevent-pool` — HOLDS (Q11, step 4: lethal assignment is Might + Shield + Prevent = 12, as the step says)
- `academy-ruthless-strike-cost-once-effect-twice` — NOT TOUCHED (Q34, step 5: Repeat on a damage spell: the first execution does not remove the unit, so no later instruction is ignored)
- `blast-cone-iascylla-responsible-move-stun` — HOLDS (Q2, step 3: Iascylla's delayed move goes to the battlefield she held (FAQ 57); step 3 words that as "Iascylla's battlefield"; Q21, step 5: Blast Cone stuns the dragged body (FAQ 351) and Note 8 states the no-restun rule of FAQ 355-357)
- `shakedown-immortal-phoenix-reaction-add-at-finalization` — HOLDS (Q33, step 4: The kill is attributed to the spell and its controller is responsible, the conditions FAQ 551 names)
- `ride-the-wind-overzealous-fan-non-combat-showdown-conversion` — NOT TOUCHED (Q34, step 3: Ride the Wind as a plain move-and-ready whose move executes; no Vilemaw's Lair)
- `morgana-apothecary-hextech-ray-doubling-ladder` — NOT TOUCHED (Q33, step 1: Hextech Ray is used for damage only; no Imperial Decree or Immortal Phoenix in the entry)
- `ivern-ride-the-wind-double-conquer` — NOT TOUCHED (Q34, step 5: Ride the Wind as a plain move-and-ready whose move executes; no Vilemaw's Lair)
- `gutter-palace-chaos-dials` — NOT TOUCHED (Q17, step 5: Flash is a card-and-body counting dial; no chosen-then-untargetable case; Q34, step 5: Flash is a counting dial on own units; no Hidden Blade and no linked instruction)

**Totals: 3 CHANGES, 1 SUPERSEDED, 90 HOLDS, 40 NOT TOUCHED** (134 entries; 216 entry–question pairs: 3 changes, 1 superseded, 122 holds, 90 not touched).

## The three CHANGES

Three entries have a step or a prerequisite that breaks on a ruling still in force. None changes class, and none changes
the count it is ranked by. This PR edits no entry. Each went to the thinker as a finding with its evidence (the comments on
#748), and the thinker filed them as #809, which owns the edit to `data/combos.json` and quotes this file's FAQ lines 198,
228–232 and 452–457.

### `crumbling-sands-decree-of-focus-conditional-reactions` (Q13)

FAQ lines 228–230 read Crumbling Sands' "if an opponent has played another spell this turn" by Finalization, and line 230
draws the corollary:

> That means it can counter the first spell played, as long as another spell was played by an opponent after that one.

C10 420.4.b is the paragraph the FAQ cites (C07 419.4.b), with "and conditional clauses" added; C10 does not print the
corollary and does not contradict it, so it is in force. The entry already carries the Finalization half (its 2026-10-24
correction, #448). It still says the first spell of the turn is the one Crumbling Sands cannot answer: step 2, "Nor is it
the first spell Crumbling Sands cannot answer, only the first spell of the turn: Decree of Focus can, when that spell is
a Fury spell choosing your unit."; `notable[0]`, "so it can never answer the first spell of a turn"; and the `VEN-039` use
note, "dead against the first spell they cast" and "Crumbling Sands only as the second spell". By line 230 the first spell
of the turn is answerable once the opponent plays a second spell while it is still on the chain, and line 229 adds that the
second spell need not come from the same opponent ("not even necessarily the one who played this spell"). The entry's name
makes the same claim ("Crumbling Sands can never counter the first spell of a turn and Decree of Focus can, when it is a
Fury one"). The line (steps 1 and 3), the class ENGINE and the 61-of-62 reach hold; the sentences that make the first spell
unanswerable need correcting.

### `relentless-storm-grimwyrm-mighty-ramp` (Q27)

`SFD-015 Perched Grimwyrm` reads, in `data/cards.json`, "Play me only to a battlefield you conquered this turn. (You
can't play me anywhere else.)". FAQ lines 454–455:

> In Riftbound, “can’t” beats “can.”
> Perched Grimwyrm’s effect is a “can’t,” as in it can’t be played to any location but to a battlefield you’ve conquered this turn.

C10 355.17.b agrees and uses the Grimwyrm as its example ("If a player plays Perched Grimwyrm via Here to Help and they
haven’t conquered a battlefield this turn, Perched Grimwyrm will fail to finalize."). The entry's step 1 is "Play Perched
Grimwyrm (E4). It enters at Might 5, which is [Mighty] by 709's threshold." and step 4 ends "so most turns qualify without
building for it", and the `SFD-015` use note calls it "The cheapest 5-Might unit in the identity that prints no Power
cost". No step, prerequisite, note or use note says "conquer" (`jq -r '.combos[] |
select(.id=="relentless-storm-grimwyrm-mighty-ramp") | tostring' data/combos.json | grep -ci conquer` prints `0`). So the
Grimwyrm is the step-1 body only on a turn its controller has already conquered a battlefield, and it enters there, not in
base. The engine still runs on the other Mighty bodies step 4 counts (not re-checked here), the class ENGINE fits, and the
one rune per qualifying play holds. The entry omitted the card's own restriction; no rule changed.

### `jae-medarda-ki-barrier` (Q11)

The break is in a prerequisite, not a step. FAQ line 198 counts Ki Barrier's prevention at combat damage assignment:

> If Ki Barrier is first, your unit will take no damage and you will have 3 damage prevention remaining on your unit.

and line 203 says that was already so for prevention: "This was already the case for prevention effects like Ki Barrier
or Counterstrike, to prevent several strange edge cases.". C10 438.5.a (C07 437.5.a, same words) is the rule: "Damage can
be assigned to a Unit up to a value that would be Lethal considering the Prevent Value of all Prevent Actions on a Unit,
following the normal rules for damage assignment." Jae Medarda (`SFD-142`) has Might 5, so with Ki Barrier's Prevent 7 an
attacker must assign 12 to kill him. `notable[1]` says "so an attacker with enough Might simply assigns 8 or more and kills
Jae anyway": 8 assigned is 7 prevented and 1 dealt. Steps 1–5 hold (step 5 only says to count the attackers' summed
Might), the class ENGINE fits, and the count (one draw per choose, 7 prevented per Ki Barrier) holds. The two siblings
already state the right threshold: `void-gate-ki-barrier-prevent-counts-bonus-damage` step 5 ("the attacker must assign
Might + 7 to kill the chosen body") and `ki-barrier-shen-kinkou-prevent-pool` step 4 ("Might 3 + [Shield 2] + Prevent 7 =
12"). The sentence was wrong before the FAQ too, since 437.5.a is in C07. The same `notable[1]` calls 437.5 "the caveat the
card prints in its own reminder" and quotes the rule's words, not the card's: the reminder `VEN-126` Ki Barrier prints in
`data/cards.json` is "(Opponents can assign it extra combat damage to kill it.)".

## The superseded answers

One answer differs from C10, and by lines 20–22 C10 wins.

### Q7, lines 126–130: Rebuttal remakes any subset of the choices

> You can choose any number of targets or modes to make new choices for.
> The rest remain the same.

That is C07 753, "When making new choices in this way, a player can choose any subset of the possible choices to remake,
so long as doing so doesn’t lead to an illegal state." C10 753 replaces it: "When making new choices in this way, a player
must choose to remake all choices made for a chain item, even if they choose to make the same choice that was previously
made." C10 also deletes C07 751.1, which required choosing objects "that were previously not being chosen by the chain
item". Lines 129–130 (a choice not remade must stay legal) assume a choice can be left alone, which C10 753 no longer
allows. Lines 131–136 stand: the player may decline, and a face-down spell's restriction carries over to new choices,
which C10 753.3 now writes down. Line 138 promised "a future rules update" on this section; whether C10's rewrite of 751
to 754 is that update is UNVERIFIED.

The one entry the answer reaches, `rebuttal-mel-souls-reflection-offset-empower` (2026-10-09), says at step 2 "pay one
rainbow to take it and re-choose its targets". It makes no subset claim and reads the same under C10 753, so it already
follows the replacement. `mystic-reversal-charm-free-reaim` (2026-07-16) uses no card the article names and is not in
the count; its 751.1 sentence is under "Rules text the entries cite that C10 reworded" below.

## Findings that change no verdict

None of these breaks a step. Each is a wording or pricing gap, a rules note that the FAQ overtakes, or an entry the
rulings reach by keyword rather than by card, recorded here so the next re-walk can pick it up.

### The Spiritforged FAQ's Aphelios answer is reversed (Q9)

FAQ line 175: "Thus, the answer in the Spiritforged FAQ is no longer true: if you attach Svellsongur to Aphelios, he will
not trigger twice." The answer it reverses is `data/Riftbound-FAQ-Spiritforged-2026-01-14.txt` line 517, "He does have the
second copy of his ability in time, and it will trigger." Line 176 gives the reason: "Svellsongur doesn’t have the copied
effect text when the attach event executes." This FAQ (2026-08-14) is newer than the Spiritforged FAQ (2026-01-14), and C10
is silent on the order of Attach and Copy (Q9), so the reversal is in force. The restriction of Spiritforged line 518, that
"hasn't been chosen this turn" applies to each instance separately, is not touched: this FAQ never mentions it
(`grep -n -i "hasn\|chosen this turn"` on it prints nothing). The second instance answers only attaches made after the
Svellsongur is on him.

- `docs/rules-notes/rules-findings.md`, the #747 bullet, says "None of its 27 answers differs from 2026-10-09." and closes
  on the Aphelios restriction (line 518). Both get a dated note in this PR.
- `docs/phase0/walks/2026-12-02-spiritforged-faq.md` Q18 ends "The answer stands where the Core is silent." and its intro
  says Q18 "stands where the Core is silent". Both are true of the Core and are overtaken by line 175 for line 517. The walk
  is the dated record of that re-read and is not edited here; the rules note above is the living one.
- No verified entry depends on it. A scan of `data/combos.json` (every status, `uses[].card`) finds no entry that lists
  `SFD-059` Svellsongur or `VEN-137` Shady Spectacles together with an attach-triggered carrier (`RAD-179`/`SFD-049`/`SFD-224`
  Aphelios, `SFD-119` Jax, Unrelenting). The five verified entries with a carrier (`azir-aphelios-attach`,
  `aphelios-jax-quickdraw-attach`, `jax-angle-shot-attach-draw`, `aphelios-forge-of-the-fluft-attach-cycle`,
  `jax-unrelenting-forge-of-the-fluft-draw`) list neither card.

### R32 and a copied once-per-turn ability (Q10)

`docs/rules-notes/rules-findings.md` records R32 as looked at and not filed: "whether a Svellsongur copy of `SFD-050 Azir,
Ascendant`'s ability carries its own *"Use only once per turn"* count", with the walk's own vote A (each instance keeps
its own count). Q10 asks it of a Shady Spectacles copy of Azir that is detached and reattached, and answers "You can."
(line 187), because "Each instance of the copied ability is a different ability." (line 189), comparing it to a
Svellsongur copy being "refreshed" (line 191). That is reading A for the refresh case. Whether Riot meant line 189 to
settle R32 for two instances present at once (a printed ability plus a Svellsongur copy), and the related open question
`OQ-SVELL-CAP` in `docs/rules-notes/rules-pairs.md`, is UNVERIFIED. No verified entry depends on either: the three Azir
entries copy nothing.

- `azir-ascendant-stellacorn-draw` `notable[1]`: "There is no way to buy a third swap with Energy." True of the board it
  builds; a Shady Spectacles copy of Azir reattached would be a further swap bought with the [Equip] cost (line 187–191).
  UNVERIFIED that any legal board reaches it.
- `blade-dancer-azir-ascendant-ready` `notable[2]`: "or Azir himself, whose swap is once per turn by its own text and so
  cannot be doubled." True of one Azir; a Shady Spectacles copy of him is a separate instance (line 189).

### Wording gaps in the entries

- `platewyrm-egg-defender-gate` (Q24) step 3, "Defender of Tomorrow (Empowered): 1E and exhaust the legend to ready two
  Eggs", prices the legend's Empowered line, and no step or prerequisite Empowers the legend: its `notable[0]` prices the
  three Eggs' Empower only. `VEN-149` prints its Empower at 2 Energy and 2 rainbow Power, and line 401 says the condition
  "is that the source of the ability is empowered". The sibling `hextech-disc-defender-mech-token` step 1 pays it: "Empower
  Defender of Tomorrow once, for 2 Energy and 2 rainbow Power." The ruling Q24 makes (Heimerdinger gaining the whole line)
  does not reach the entry, so its verdict is NOT TOUCHED; the gap is older than the FAQ. Sent to the thinker (comment
  7352292373 on #748), it is item 4 of #809: the legend's one-time Empower becomes a prerequisite and step 3's +3E stays.
- `svellsongur-copy-hold` (Q9) step 2, "725.1 lets its attach-time passive run despite 718.2", and its notes, "725.1 carves
  out exactly an attach-time passive". Line 163 says Svellsongur and Shady Spectacles "are replacement effects". 725.1
  covers "a Passive or Replacement ability that applies during the process of Attaching", so the citation holds; only the
  word "passive" is off. `shady-spectacles-baron-copy` `notable[5]` already says "Replacement".
- `ashe-fallen-feline-named-lock` (Q14): step 3 does not give the opponent the window lines 239 and 246 give: they may
  respond to the play trigger before the name is chosen, and a spell already on the chain is unaffected (line 245).
- `daisy-green-father-four-tag-attacker` step 1 ("Build the four tags out with the four E2 Order bodies — Bird, Cat, Dog,
  Poro — anywhere on the board.") and `starhound-undying-loyalty-four-tag-recursion` step 5 ("With a Cat in the deck
  (VEN-132 Fallen Feline, or Ivern choosing Cat as he is played)") use `VEN-132` Fallen Feline as the Cat. Playing it still
  names a spell (line 241), which neither entry mentions.
- `azir-sovereign-token-gather` (Q2): the FAQ gives the opponent a response window the entry does not model. If Azir is
  not at a battlefield when his trigger resolves, the tokens do not move (line 63), and if he has moved, they go to his
  current battlefield. Step 4 sends them "there".
- `akali-silent-twilight-shroud-cant-be-chosen` (Q17) cites 054.1 and 355.10.d, not 757.1, 758 and 758.1, the paragraphs
  line 294 cites for "untargetable" and "mistarget".
- `vilemaws-lair-bounty-hunter-lock` (Q34) step 3 says the garrisoned bodies are "stranded: they cannot reach their base".
  True of a Standard Move and an effect move (lines 558 and 571), not of a Recall: C10 458.3, "A Recall cannot be prevented
  by actions and Game Effects that restrict or block Movement." (C07 456.3, same words).
- `astral-heron-premonition-draw` (Q25) step 3, "Its [Reaction] timing means the discounted play can also happen inside a
  showdown", does not say that Premonition waits until the Heron's trigger has resolved (line 423, "after the ability
  resolves"). The count (2 Energy + 2 rainbow Power less) is unchanged.
- `heisho-challenge-deflect-off` (Q32) step 3, "Because the enemy unit is here, 809.1.c's additional Power cost is not
  paid, however large its Deflect Value.", scopes the exemption to the unit at Heisho. Line 534 is wider: "you ignore all
  instances of deflect on units" while at least one target is there.
- Three Mageseeker Warden entries (Q27) describe the lock without naming Baron Nashor, who gets past it (lines 464–467):
  `warden-tianna-base-lock` step 5, "Every body that comes at the wall does so from their base, one Standard Move at a time
  (144.4.a)"; `vex-warden-accelerate-lock` step 1, "From here every enemy unit can only be played to their base."; and
  `mageseeker-warden-vengeance-base-kill` step 3, "They accumulate bodies at the base". Whether a Baron at the Pit can then
  reach the battlefield the Tianna entry defends is UNVERIFIED.
- The `heimerdinger-*` entries (Q24) say he has the same ability; line 403 says he gains "all activated abilities that
  have the [E] symbol in their cost", restrictions and costs included, which is the printed `OGN-111` text in the FAQ's
  words. None of the eight has him gain an [Empowered] line.
- `dark-child-abandon-guaranteed-counter` (Q1, Q5). Step 5, "it returns to their hand rather than their trash", and
  `notable[2]`, "they may cast it again next turn", are not scoped to a spell cast from hand: a spell played for its Flow
  cost and countered by Abandon is banished (line 45). `notable[0]`, "Dark Child therefore guarantees a counterspell on
  every opponent turn", reads as if every spell is countered; against an Empowered Mel, Abandon does nothing (lines
  106–112). Its own `notable[4]` already scopes the claim: "the honest claim is 'the three counters in your deck are always
  castable'".
- `swain-double-conquer` `notable[3]` attributes the trash placement of a countered card to 426.1.b ("426.1.b makes a
  countered card"). C10 426.1.b is the half about triggers ("A card that is Countered is not considered to have been played
  for abilities that trigger on cards being played."), and the trash placement is 426.1.a.1 ("Cards that are cleared from
  the chain in this way are placed in the trash."). Its Mel sentence is in the next item.
- Eight verified entries call `VEN-069` Mel, Newly Awakened the pool's one answer to counters (Q6): `renata-mastermind-points`,
  `swain-double-conquer`, `jayce-mesmerize-renata`, `arise-sand-soldiers-plaza`, `lady-luminosity-loop-comet`,
  `desert-call-vi-sand-soldier-plaza`, `yasuo-windrider-ride-the-wind-chain` and `keeper-of-masks-flurry-plaza-window`;
  `swain-double-conquer` `notable[3]` says "AND THE POOL'S ONE ANSWER TO THAT WINDOW IS LEGAL HERE". Lines 119–120 say
  "gaining control of a spell is not the same thing as countering that spell" and "Effects that prevent spells being
  countered don’t prevent their controller from changing", so Mel does not stop a paid `VEN-152` Rebuttal. The sentences
  are about counters and none is wrong as written; which spell each one guards, and so whether Rebuttal (Energy cost no more
  than 4) can reach it, was not checked (UNVERIFIED).
- `gentlemens-duel-onslaught-challenge-ceiling` `notable[4]` keeps its first clause, "Onslaught carries no keyword at all",
  ahead of its own correction, "Onslaught carries [Flow]."; the closing "It has no [Flow]." is about Primal Strength.
- `abandoned-hall-stupefy-swing` (Q18) step 4, "The Hall triggers on that play": a play trigger fires when the spell
  resolves (C10 420.4.a, the rule line 307 applies to Ravenbloom Student), and not at all if Stupefy is countered
  (420.4.a.1). The result holds for a Stupefy that resolves.
- `hwei-move-draw-ready-runes` (Q12), the `UNL-080` use note: "Modal, and you pick the mode by choosing what to discard".
  Line 216 says Hwei is not a "do one of the following" card, and line 218 says a card with several types puts several
  triggers on the chain. No step discards a card with several types, so nothing breaks.
- `renekton-public-execution-gate` (Q31) step 2, "If the target is 7 Might or more, the pump crosses 10 on the way", has
  the wrong threshold. Its own `notable[3]` says "Renekton enters at M4, so killing an enemy of Might M needs M+1", so a
  Might 7 target stops the pump at 8, and Renekton reaches 10 only against a target of Might 9 or more; `notable[3]`'s M10
  case and `renekton-stare-down-evacuate` `notable[4]` ("Against a garrison whose largest body is M9, 6 Energy of pump
  takes him to 10") have it right. Q31's ruling (lines 519–521, "becomes 10 or more" needs a prior Might below 10) still
  holds for the entry, so its verdict is HOLDS. Sent to the thinker (comment 7352545012 on #748), it is item 5 of #809: 7
  becomes 9 in step 2.
- `gangplank-ambessa-empowered-removal-split` (Q21, Q22) `notable[0]` says Gangplank, Naval "turns each attempt into '+3
  :rb_might: this turn'", and `notable[4]` that he "grows to 9 for the turn each time one is tried". Lines 355–357 and
  369–371 limit that to attempts that perform the event he replaces: a Back Off on a Gangplank already stunned "will be
  negated" (line 356), and a Stupefy on a 1 [M] unit gives no -[M] ("it is snapshot to -0 [M]", line 370). The steps agree
  with the FAQ, and `notable[2]` already gates the replacement on "a spell or ability that chooses me".
- `jae-medarda-dragon-form-flow-double-draw` (Q29) `notable[2]`, "Dragon Form on a 1- or 2-Might token turns it into a
  5-Might body, and 143.2.b then needs five damage to kill it", assumes nothing else changes the unit's Might: line 493 says
  the layer evaluation "includes all existing applied layer alterations", and line 495 has a Stupefied unit at 4 [M] once
  Dragon Form applies.
- `kayle-justified-aurok-general-triple-empower` (Q28) `notable[6]` names only the Matriarch's own ability as the way her
  Empowered state is spent; line 479 adds Profiteer: "Yes, you can disempower Ambessa, Matriarch of War with Profiteer."
  The Matriarch is a deckbuilding lead kept out of the entry's `uses`.

### Rules text the entries cite that C10 reworded

- `mystic-reversal-charm-free-reaim` (2026-07-16) is not in the count, since it uses no card the article names, but it is
  the entry for Q7's rule. Step 4: "gain control of your own Charm and make new choices for it (750, 751.1 - at least one
  choice must change)". C07 751.1 is gone from C10, and C10 753 lets the player make "the same choice that was previously
  made". The sentence is right on the edition the entry is walked on, and has no C10 counterpart; a walk on C10 drops
  the "must change". Its step 8 (753.1) matches C10.
- C07 358.3.a carried a worked example, a Mageseeker Warden against Here to Help, ending "On resolution, no unit will be
  played."; C10 358.3.a has a Flash and Vilemaw's Lair example instead, and C10 355.17.b says a play the Warden forbids "will
  fail to finalize". Three C07 entries lean on the old example: `here-to-help-warden-fizzle-still-played` step 4, "358 finds
  it legal, it is finalized onto the Chain, and 358.3.a skips the instruction at resolution: no unit is played.";
  `rell-magnetic-recurve-bow-per-attack` and `karthus-glasc-mixologist-double-reanimate`, "and the 358.3.a worked example".
  Whether Here to Help against a Warden fails to finalize or fizzles at resolution under C10 is UNVERIFIED here; the Rell and
  Karthus entries use the example for another point.
- `hidden-blade-tactical-retreat-linked-instruction-draw` step 5 says "the first instruction executed"; C10 359.3.e.14.a
  reads "must have executed or been negated", and a replaced kill is negated. `undercover-agent-karthus-empty-hand-draw` step
  4, "422.4 and 359.3.e.11 ignore the discard instruction entirely, and the draw 2 still executes.", and
  `here-to-help-warden-fizzle-still-played` step 4 ("skips") use C07's words where C10 says "negated". The outcomes are the
  same.
- Q9's order (Attach first, then the copy) is the FAQ's (line 174), and C10 does not state it in words: the paragraphs the
  FAQ cites are unchanged in C10, and the one new paragraph, 370.1.c.1, orders a replacing event for secret-zone
  replacements only. Whether 370.1.c.1 is meant to reach a replacement on the board is UNVERIFIED.
- `kayle-justified-aurok-general-triple-empower` (2026-07-16) cites 441.1.c.1, 441.2 and 441.1.b, right on its edition.
  In C10 they are 442.1.c.1, 442.2 and 442.1.b, and 442.1.c.1 adds the FAQ's own word for Kayle (line 269): "For these Game
  Objects, Empowered is not a binary state but a stacking status." `docs/rules-diff/2026-07-16-to-2026-10-09.md` maps C07
  441.1.c.1 to C10 427.1.b.2 (its line "- **441.1.c.1** -> **427.1.b.2** (sim 0.9)"), which is the Buff paragraph; the
  counterpart is 442.1.c.1, which the diff lists as new.
- `switcheroo-pouty-poro-tryndamere-excess-swing` (2026-07-16) cites 433.1.b and 433.1.c, which are 434.1.b and 434.1.c in
  C10; C10 433 is now Double. C10 also adds 434.1.d, "If the attributes being swapped are Units’ Mights, this effect is the
  equivalent to giving those units a Might increasing effect and a Might decreasing effect respectively.", which is the half
  of Q20 that says a swap makes two effects (lines 331–332).
- C07 477.2.b lists "become(s)" among the Ability-Altering phrases; C10 lists it for both the Trait-Altering layer
  (479.2.b) and the Ability-Altering layer (479.3.b). Line 494 puts Dragon Form's "base Might becomes 5" in the
  Trait-Altering layer, and neither edition says how a phrase on both lists is placed.

### Entries a ruling reaches by keyword, not by card

These entries use a ruling's mechanic without listing the card the article names, so they have no verdict line. None of
them contradicts a ruling.

- Attach triggers (Q9): `jax-angle-shot-attach-draw` and `jax-unrelenting-forge-of-the-fluft-draw` (`SFD-119` Jax,
  Unrelenting) have no Svellsongur or Shady Spectacles, so line 175 has nothing to reverse in them;
  `conscription-forge-of-the-fluft-equipment-outlives-the-theft` `notable[1]` names "SFD-049 Aphelios' trigger" among the
  pool's attach effects. Of the 21 verified entries that name Svellsongur in prose without listing it, the first mention
  in each was read, and none says the copy exists at its own attach.
- Untargetable and mistarget (Q17): `kings-edict-sandshifter-targeted-and-untargeted-order-removal` step 1 ("VEN-038 Akali
  out of combat") and `alpha-wildclaw-discipline-mistarget` step 4 ("758.1 checks targetability again as the enemy spell
  resolves: the body is untargetable now, so the spell mistargets") agree with lines 288–292.
- Linked instructions and Vilemaw's Lair (Q34): `gemdragon-henge-vi-blind-fury` (Dancing Grenade's replay) agrees with
  lines 564–565. `ride-the-wind-overzealous-fan-non-combat-showdown-conversion` and `yasuo-windrider-ride-the-wind-chain`
  name no Lair; at one, the move to base would be negated (C10 358.3.a) and the unit would still be readied (line 558).
- Prevent at combat damage assignment (Q11): `counter-strike-tianna-crownguard-in-place-save` uses `SFD-194` Counter Strike,
  which line 203 spells "Counterstrike". Its step 4, "437.5.a lets them assign up to lethal on her counting the Prevent, so
  the assignment happens", agrees with line 203 and C10 438.5.a.
- Re-choosing (Q7): `mystic-reversal-defy-counter-tiers` step 3, "191.3.a lets you re-choose its targets", agrees with C10
  753; `mystic-reversal-charm-free-reaim` is above.
- Abandon (Q1): `renata-mastermind-points`, `gutter-palace-keeper-time-warp`, `swain-double-conquer`,
  `jayce-mesmerize-renata` and `darius-trifarian-thrill` say Abandon returns the countered spell to hand, and none mentions
  Flow, where line 45 banishes it instead.
- Rebuttal (Q7): 16 verified entries name it in prose (as priced out by a Time Warp, bounded at 4 Energy, or a worse
  counter); none says anything about remaking choices but `mystic-reversal-charm-free-reaim`.
- Flow (Q1): of the 42 verified entries that mention [Flow] or 829.1, only `gentlemens-duel-onslaught-challenge-ceiling`
  puts Flow and a counter in one sentence, and that sentence is a play's file name. Its step 5, "829.1.b banishes it
  afterwards", agrees with lines 45–49.
- Swain (Q19): `jayce-mesmerize-renata`, `kennen-stargazer-arena-flow`, `ivern-bard-four-tag-double-conquer` and
  `draven-yasuo-battle-mistress-contested-chain` name him without saying how his three conditions are met.
- "Becomes N or more" (Q31, Q29): seven verified entries outside the count have a unit "become Mighty" by 709
  (`renata-mastermind-points`, `fiora-vault-breaker-jhin`, `vi-hotheaded-excess-threshold`,
  `svellsongur-ribbon-dancer-fiora-mass-ready`, `peak-guardian-fiora-mass-ready`, `arena-bar-fiora-untap`,
  `radiant-dawn-leona-fiora-stun-ready`). Each crosses from below 5, the reading Q31 gives for 10; only the matching step
  of each was read.
- Disempowering your own legend (Q28): five verified entries disempower a legend or unit they control by its own ability
  (`master-of-shadows-banish-rummage`, `souls-reflection-questionable-tome-disempower-cycle`,
  `zed-shadow-clone-renewable-banish-loot`, `rebuttal-mel-souls-reflection-offset-empower`,
  `lightning-rush-heart-of-the-tempest-flow-fires-its-own-legend`); none uses Profiteer in the step that matched.
- Swap (Q20): nine verified entries swap, and every matching step swaps locations, a hand or a battlefield, never Might.

### Card data

- `SFD-140` Fizz, Trickster carries an errata marker in `data/cards.json` (`effective` 2026-07-23, source
  https://playriftbound.com/en-us/news/announcements/vendetta-errata-updates) but `data/errata.json` has no entry for it
  (`grep -c SFD-140 data/errata.json` prints `0`). Its current text already reads "Then recycle it.", which is all Q1
  needs; what the 2026-07-23 erratum changed is UNVERIFIED here.
- Two paragraphs the passes needed start their line with a form feed in `data/Riftbound-Core-Rules-2026-10-09.txt`, so a
  line-anchored grep misses them: 359.3.f.3.b (line 3683) and 753 (line 7342). `grep -n -P '^\f753\.'` finds them.
- The FAQ names "Ambessa, Matriarch of War" (lines 476 and 479) and "Fiora, Grand Duelist" (line 487);
  `data/cards.json` names `VEN-153`/`VEN-196` "Matriarch of War" and `SFD-205`/`SFD-251` "Grand Duelist", each a legend
  tagged with the champion. The count matches them by that name and tag; the FAQ prints no card code.

## Status and class changes

None. `data/combos.json` is outside this issue's Change (the re-scope of 2026-12-02 on #748): each CHANGES above went to
the thinker as a finding, and the issue filed from it owns the edit. The one rules note this FAQ overtakes, the #747
bullet in `docs/rules-notes/rules-findings.md`, gets a dated inline note in this PR, and the FAQ's rulings in force are
recorded there in a #748 bullet.
