# 2026-12-02 — the Riftbound Origins FAQ (2025-10-16) against the catalogue: 132 verified entries re-read (#746)

Issue #746. Riot published the **Riftbound Origins FAQ** on 2025-10-16:
https://playriftbound.com/en-us/news/rules-and-releases/riftbound-origins-faq/. It was read on 2026-12-02 (curl of the
page, then its `__NEXT_DATA__` page data) and is pasted whole in `data/Riftbound-FAQ-Origins-2025-10-16.txt`, one sentence
per line. Line numbers below are that file's. The article opens with Riot's own banner (lines 11–12):

> “The below document may no longer reflect Riftbound’s rules.
> Visit the Rules Hub to find the most up-to-date rules references.”

The precedence is the one #734 recorded for the Radiance FAQ (`docs/rules-notes/rules-findings.md`): "When a new Core
Rules Document is released, it will take precedence over any points that differ from this document." Both Core Rules
editions in the repo, 2026-07-16 and 2026-10-09, are newer than this FAQ. So an answer stands only where it agrees with the
Core, and where it differs the Core wins and the answer is **superseded**. An entry walked on 2026-07-16 is read against
that edition, and every other entry against 2026-10-09. "C10" and "C07" below mean `data/Riftbound-Core-Rules-2026-10-09.txt`
and `data/Riftbound-Core-Rules-2026-07-16.txt`.

Each question gets its ruling, its cards, the Core paragraph that agrees with it or replaces it, and the verified entries
that use those cards. Each entry gets one verdict per question: **HOLDS** (the ruling reaches the entry and its steps
agree), **CHANGES** (a step breaks on a ruling still in force), **NOT TOUCHED** (the card is named but the ruling does not
reach the entry's use) or **SUPERSEDED** (the ruling reaches the entry, the Core or Riot's current card text replaces it,
and the entry follows the replacement). This PR edits no entry. A CHANGES goes to the thinker as a finding, and the entry
is fixed in its own issue (the re-scope of 2026-12-02 on #746).

The re-read was split across seven reading passes over disjoint line ranges (Q1–Q33, Q34–Q46, Q47–Q58, Q59–Q76, Q77–Q81,
Q82–Q97 and the targeting appendix). The CHANGES, the SUPERSEDED answers and the data findings below were checked again by
hand against the files named.

## What was counted

- **97 questions.** The article has 97 accordion questions, each labelled "Q:" (`grep -c '^Q:'` prints `97`). Together they
  ask 138 question sentences, and with one sentence per line `grep -c '?' data/Riftbound-FAQ-Origins-2025-10-16.txt` prints
  `138`. Every `?` line is inside a question label, and one label (Q64, line 820: "When you play a card from hidden, it gains several additional restrictions.") is a statement with
  no `?`. After the questions, a targeting appendix (lines 1310–1363) has none. The file's article text is 10,960 words,
  the same as the page data's rich text and labels word for word (checked 2026-12-02).
- **74 card names, 84 base codes.** Every card whose `data/cards.json` name occurs in the article, matched whole-word and
  case-sensitive. Two hits are left out: "Cull", which occurs only inside "Cull the Weak", and the Recruit token, which
  the article uses only as filler in the Fox-Fire and Garen examples. Five cards that the article names by their first
  name only are added. The FAQ prints "Yasuo, Remorseless" for `OGN-076 Yasuo, Remorseful`.

| Card name | Base codes | Named in the FAQ as |
|---|---|---|
| Ava Achiever | `OGN-107` |  |
| Back to Back | `OGN-206` |  |
| Baited Hook | `OGN-242` |  |
| Blind Fury | `OGN-025` |  |
| Captain Farron | `OGN-015` |  |
| Carnivorous Snapvine | `OGN-149` |  |
| Challenge | `OGN-128` |  |
| Charm | `OGN-043` |  |
| Convergent Mutation | `OGN-108` |  |
| Cruel Patron | `OGN-208` |  |
| Cull the Weak | `OGN-209` |  |
| Darius, Executioner | `OGN-243` `SFD-236` |  |
| Darius, Trifarian | `OGN-027` |  |
| Dark Child - Starter | `OGS-017` |  |
| Dazzling Aurora | `OGN-160` |  |
| Disintegrate | `OGN-005` |  |
| Dragon's Rage | `OGN-258` |  |
| Dune Drake | `OGN-131` |  |
| Ember Monk | `OGN-167` |  |
| Falling Star | `OGN-029` |  |
| Fox-Fire | `OGN-256` |  |
| Garen, Commander | `OGS-013` |  |
| Hallowed Tomb | `OGN-281` |  |
| Hidden Blade | `OGN-213` |  |
| Highlander | `OGS-020` |  |
| Icathian Rain | `OGN-248` |  |
| Immortal Phoenix | `OGN-037` |  |
| Jinx, Demolitionist | `OGN-030` `VEN-168` |  |
| Jinx, Rebel | `OGN-202` |  |
| Karma, Channeler | `OGN-235` `SFD-237` |  |
| Kinkou Monk | `OGN-141` |  |
| Kog'Maw, Caustic | `OGN-190` |  |
| Last Breath | `OGN-260` |  |
| Lee Sin, Centered | `OGN-151` |  |
| Nocturne, Horrifying | `OGN-194` |  |
| Noxus Saboteur | `OGN-018` |  |
| Pack of Wonders | `OGN-181` |  |
| Portal Rescue | `OGN-102` |  |
| Possession | `OGN-203` |  |
| Promising Future | `OGN-115` |  |
| Ravenborn Tome | `OGN-032` |  |
| Rebuke | `OGN-172` |  |
| Relentless Storm | `OGN-249` `OGN-300` |  |
| Sabotage | `OGN-156` |  |
| Showstopper | `OGN-270` |  |
| Sigil of the Storm | `OGN-287` |  |
| Sona, Harmonious | `OGN-073` `VEN-SP2` |  |
| Stacked Deck | `OGN-183` |  |
| Stand United | `OGN-053` |  |
| Stormbringer | `OGN-250` |  |
| Stupefy | `OGN-095` |  |
| Sun Disc | `OGN-021` |  |
| Symbol of the Solari | `OGN-227` |  |
| Targon's Peak | `OGN-289` |  |
| Taric, Protector | `OGN-074` |  |
| Teemo, Strategist | `OGN-121` `SFD-230` |  |
| The Boss | `OGN-269` `OGN-310` |  |
| The Harrowing | `OGN-198` |  |
| The Syren | `OGN-184` |  |
| Tideturner | `OGN-199` |  |
| Trifarian War Camp | `OGN-294` |  |
| Unchecked Power | `OGN-123` |  |
| Unforgiven | `OGN-259` `OGN-305` |  |
| Unlicensed Armory | `OGN-023` |  |
| Unyielding Spirit | `OGN-145` |  |
| Void Gate | `OGN-296` |  |
| Void Seeker | `OGN-024` |  |
| Wraith of Echoes | `OGN-118` |  |
| Zhonya's Hourglass | `OGN-077` |  |
| Vi, Destructive | `OGN-036` `VEN-167` | “Vi” |
| Yasuo, Remorseful | `OGN-076` | “Yasuo, Remorseless” |
| Malzahar, Fanatic | `OGN-113` | “Malzahar” |
| Kayn, Unleashed | `OGN-189` `RAD-182` | “Kayn” |
| Twisted Fate, Gambler | `OGN-200` | “Twisted Fate” |

- **132 verified entries.** On master `cd80f1e`, 132 of the 748 verified entries have at least one `uses[].card` among
  those 84 bases. 78 are walked on 2026-07-16 and 54 on 2026-10-09. The command:

```
jq -r --arg b "OGN-005 OGN-015 OGN-018 OGN-021 OGN-023 OGN-024 OGN-025 OGN-027 OGN-029 OGN-030 OGN-032 OGN-036 OGN-037 OGN-043 OGN-053 OGN-073 OGN-074 OGN-076 OGN-077 OGN-095 OGN-102 OGN-107 OGN-108 OGN-113 OGN-115 OGN-118 OGN-121 OGN-123 OGN-128 OGN-131 OGN-141 OGN-145 OGN-149 OGN-151 OGN-156 OGN-160 OGN-167 OGN-172 OGN-181 OGN-183 OGN-184 OGN-189 OGN-190 OGN-194 OGN-198 OGN-199 OGN-200 OGN-202 OGN-203 OGN-206 OGN-208 OGN-209 OGN-213 OGN-227 OGN-235 OGN-242 OGN-243 OGN-248 OGN-249 OGN-250 OGN-256 OGN-258 OGN-259 OGN-260 OGN-269 OGN-270 OGN-281 OGN-287 OGN-289 OGN-294 OGN-296 OGN-300 OGN-305 OGN-310 OGS-013 OGS-017 OGS-020 RAD-182 SFD-230 SFD-236 SFD-237 VEN-167 VEN-168 VEN-SP2" '($b|split(" ")) as $B | .combos[] | select(.status=="verified") | select(any(.uses[].card|ascii_upcase; . as $c | $B|index([$c]))) | .id' data/combos.json | wc -l
```

  It prints `132`, and the verdicts below have one line for each of those ids.

## The questions

### Q1. How do I score? (FAQ line 49)
Cards: none named.
> When you take control of a battlefield you didnʼt already control and which you havenʼt scored yet this turn, you score 1 point. (line 52)
> If you control a battlefield at the start of your turn, you score 1 point. (line 55)

Core 471.1: "Conquer: A player gains Control of a Battlefield they did not yet Score this turn." 471.2: "Hold: A player maintains Control of a Battlefield they did not yet Score this turn during their Beginning Phase." 472: "A player may only Score, from either method, once per Battlefield per turn." AGREES. (07-16: 469.1, 469.2, 470, same text.)
Reaches: `vi-ride-the-wind-double-conquer` step 4 "Win there and Establish Control: that is a Conquer ... and Scores 1 point", step 6 "a second point, because 470 caps per battlefield and this is a different one": HOLDS (the "470" citation is the 07-16 number, correct for its edition). `confront-vi-stormbringer` step 5 "a Showdown opens and Control is established ... which is a Conquer" and step 6: HOLDS. `desert-call-vi-sand-soldier-plaza` step 7 "at your Beginning Phase the Plaza's hold trigger": HOLDS (a hold happens at the start of your turn).

### Q2. How does the last point work? (line 58)
Cards: none.
> If you try to score the last point by conquering, you will only get the last point if you have already scored all of the other battlefields this turn. Otherwise, youʼll draw a card instead. (lines 61-62)

Core 473.1.b.1: "If the player has Scored every Battlefield this turn, that player Gains the Final Point. If the player has not Scored every Battlefield this turn, that player draws a card instead." AGREES. 473.1.a.1: "points Gained from sources that are not Conquer are not beholden to these restrictions." (07-16: 471.1.a and 489.8.g.1, 489.8.g.2.)
Reaches: `jhin-virtuoso-ekko-malzahar-vi` step 5 "Renata scores 1 ... Repeat to 8". Renata (SFD-088) reads "Score 1 point." from an ability, not a conquer, so the restriction does not apply: HOLDS. No other entry in chunk A ends on points.

### Q3. What's the standard move? (line 83)
Cards: none.
> If a unit is exhausted, you canʼt move it using the standard move. (line 87)

Core 144.1.a "This action can be done any time during a player's Main Phase."; 144.1.b/144.1.c no Closed State, Showdown or Combat; 144.2 "Exhausting the Unit is the Cost for this action." AGREES (same in 07-16).
Reaches: `vi-ride-the-wind-double-conquer` step 5 "Standard Move ... exhausting her": HOLDS (she was readied by Ride the Wind in step 2). `confront-vi-stormbringer` step 6 "She is still ready, so [Ganking] Standard Move": HOLDS. `kayn-back-alley-bar-double-move` step 2-3 "enter exhausted; the next Awakening Phase readies him ... Standard-Move him ... paying only his own exhaust": HOLDS. `desert-call-vi-sand-soldier-plaza` step 5 "Standard Move it once" (Stellacorn Herder, a ready spare): HOLDS.

### Q4. Exhaust a unit moved with a spell or ability? (line 89)
Cards: none.
> Moving a unit with a spell or ability wonʼt change its ready or exhausted state unless the effect specifies that it does. (line 91)

Core: 421.2.a "Players may only move Game Objects when instructed to do so by Game Effects or costs."; 421.3.a "The Cost is Exhausting one or more Units." (that is the standard move's cost). Nothing in the Core states that a spell move leaves state alone. No paragraph found (grep -i "does not.*exhaust|move.*ready" found only 7530, a token-enters-ready example). The FAQ is consistent with the Core and adds the sentence.
Reaches: `vi-ride-the-wind-double-conquer` step 2 "move Vi ... and ready her. The move is by effect, so nothing exhausts": HOLDS (Ride the Wind also says "and ready it", but the entry's step does not depend on that). `confront-vi-stormbringer` step 4-6 "moves her there ... She is still ready": HOLDS. `kayn-back-alley-bar-double-move` step 4 "move him again and ready him": HOLDS.

### Q5. Move multiple units together? (line 94)
Cards: none.
> Yes, you can use the standard move of your units all at once to move them as a group together to the same legal destination. (line 96)

Core 144.3 "Players may perform multiple Units' standard move simultaneously." 144.3.a "the units' Destination must be the same." AGREES (same in 07-16).
Reaches: no chunk-A entry moves a group (every standard move is of one unit). NOT TOUCHED for `vi-ride-the-wind-double-conquer` (step 5, single unit) and `confront-vi-stormbringer` (step 6).

### Q6. Does Ganking allow an extra move? (line 99)
Cards: none named; Vi (OGN-036) and Kayn (OGN-189) have the keyword.
> No, Ganking is an extra way to use the standard move. (line 102)
> If a unit has Ganking, it can also move between two battlefields. (line 104)

Core 144.4.c.1 "Units with Ganking may use their Standard Move to Move from Battlefield to Battlefield."; 810.1.c.3 "It does not give additional abilities or activations of Movement, only new options for the Standard Move." AGREES (same in 07-16).
Reaches: `vi-ride-the-wind-double-conquer` step 5 "Standard Move battlefield to battlefield with [Ganking] ... exhausting her": HOLDS (one standard move, not an extra one). `confront-vi-stormbringer` step 6: HOLDS. `kayn-back-alley-bar-double-move` step 3 "Standard-Move him out of Back-Alley Bar" and step 4 Ride the Wind for the second move: HOLDS (it does not count Ganking as a second move).

### Q7. Move more units in before a combat starts? (line 107)
Cards: none.
> ...you can only move additional units afterward if you use a spell or ability with the Action or Reaction keyword, after the combat starts as part of the showdown. (line 109)

Core: no paragraph found. Greps run: `grep -n -i "before.*combat|Contested.*staged|stage a Showdown"` (hits 2540, 6035: staging rules only, nothing on adding units).
Reaches: the question is about moving additional units beyond a first group. `vi-ride-the-wind-double-conquer` step 2 and `confront-vi-stormbringer` step 4 move one unit with a spell in the Main Phase and add no second unit: NOT TOUCHED. Ride the Wind is itself an [Action].

### Q8. Same total Might in combat? (line 113)
Cards: none.
> ...both sides will assign damage to the other side equal to the total Might of all units there, which will end up killing all units on both sides. (line 115)

Core 467.2.c "each player assigns an amount of damage equal to their summed Might among the other's Units." AGREES.
Reaches: no chunk-A entry depends on equal Might. NOT TOUCHED (`kayn-back-alley-bar-double-move` step 5 fights at 7 Might against whatever is there).

### Q9. Both sides survive, because of Kayn or a stun? (line 118)
Cards: `OGN-189 Kayn, Unleashed` ("If I have moved twice this turn, I don't take damage.").
> Units will still die if they are assigned damage equal to or greater than their Might (unless they donʼt die, for example because of Kaynʼs ability). (line 121)
> Then if units from both sides remain alive at the battlefield, any remaining attacking units will be recalled to base and the defending player will maintain control (no score, though). (line 122)

Core 468.1.a.2 "Insert “3d. Recall Attackers present at the Battlefield if Defenders are still present.”"; 468.3.d "There is “No Result” if units were recalled during step 3d of the Combat Cleanup, if both Players have units present during this task..." (07-16: 466.1.a.1, 466.3.d). AGREES.
Reaches: `kayn-back-alley-bar-double-move` step 5 "He fights at 7 Might and the damage assigned to him does nothing". The entry says nothing about winning or scoring; it is an engine and claims only the immunity. HOLDS. Loose note: if Kayn attacks and an enemy survives he is recalled and nothing is conquered; the entry does not claim a conquer.

### Q10. Do units heal from combat damage? (line 124)
Cards: none.
> ...units everywhere will heal from damage at the end of every combat and at the end of every turn. (line 127)

Core 143.3.b.1 "At the end of each player's turn."; 143.3.b.2 "During a Combat Cleanup."; 468.1.a.1 "Heal all Units." AGREES (same in 07-16).
Reaches: `tibbers-annie-fiery-dark-child-sweep` step 7 "143.3.b.1 heals the survivors at the end of the turn": HOLDS (the entry cites one of the two heal times; Tibbers' effect is not combat, so only the end-of-turn heal matters).

### Q11. How do runes work? (line 132)
Cards: none.
> You can recycle a rune (even an exhausted one) to produce 1 power of that runeʼs domain/color. (line 141)
> Rune abilities have the Reaction keyword, which means they can be used anytime. (line 144)

Core 164.2.a "[Reaction][>] [E]: Add [1]."; 164.2.b "[Reaction][>] Recycle this: Add [C]." (no exhaust in the cost); 430.3 "Activated abilities that Add resources and have the Reaction tag can be activated at any time that spells or abilities require resources be paid." AGREES. Note: "anytime" is the FAQ's shorthand; 430.3 limits it to when resources are required, and 381 is for other activated abilities.
Reaches: `jhin-virtuoso-ekko-malzahar-vi` step 4 "recycle four already-exhausted runes for 4 Power ... a rune's Recycle this: Add Power has no exhaust in its cost": HOLDS (the FAQ states this directly). `dark-child-inferna-off-turn-ambush` step 3, `dark-child-abandon-guaranteed-counter` step 4, `dark-child-hard-bargain-repeat-tax` step 4 "tapping the runes ... (164.2.a)": HOLDS. `relentless-storm-grimwyrm-mighty-ramp` step 5 "1 Power at once through 164.2.b at the price of the rune": HOLDS.

### Q12. Limit to how many runes? (line 146)
Cards: none.
> Yes, all Riftbound decks are built with exactly 12 runes, so once you have channeled all of them, you canʼt get more runes on the board. (line 148)

Core 161.2.a "Exactly 12 Rune cards chosen during Deck Construction." AGREES (same in 07-16).
Reaches: `jhin-virtuoso-ekko-malzahar-vi` step 4 "once all twelve runes are on the board (430.3)": HOLDS. `relentless-storm-grimwyrm-mighty-ramp` step 4-5 ("Repeat on any turn", channelled rune each time) never counts past twelve; loose note: the engine stops adding runes at twelve and the entry does not say so. Still HOLDS.

### Q13. Do Seals add energy? (line 150)
Cards: none.
> No, Seals canʼt generate energy. They can be exhausted to produce 1 power of Sealʼs domain/color. (lines 153-154)

Core: no paragraph found (`grep -n -i "Seals\? \|Seal:"` printed nothing in 10-09). No chunk-A entry uses a Seal. NOT TOUCHED (all entries).

### Q14. How much for an Accelerate cost? (line 157)
Cards: none.
> Accelerate costs 1 energy and also 1 power of the unitʼs domain/color. (line 159)

Core 805.1.b "As you play me, you may pay [1][C] as an additional cost. If you do, I enter ready." AGREES. No chunk-A entry pays Accelerate. NOT TOUCHED.

### Q15. What does Mighty mean? (line 165)
Cards: `OGN-249 Relentless Storm` ("When you play a [Mighty] unit, you may exhaust me to channel 1 rune exhausted.").
> A unit is Mighty if it has 5 or more Might. (line 167)
> When you play a unit with 5 or more Might, you can exhaust your Relentless Storm Legend to channel a rune exhausted. (line 169)

Core 708 "A Unit "is Mighty" as long as its Might is 5 or greater." AGREES. The FAQ's description of the Legend equals the current card text in `data/cards.json`.
Reaches: `relentless-storm-grimwyrm-mighty-ramp` step 1-2 "enters at Might 5, which is [Mighty] by 709's threshold ... trigger fires on the play. Exhaust the legend": HOLDS (the entry cites 709 for a threshold that 708 states; the number is loose, the content is right). `relentless-storm-ambush-mighty-off-turn-channel` step 3 "Might 6 body ... [Mighty] as he is played" and step 5 "Might 5, so [Mighty] on the play": HOLDS. `sky-splitter-volibear-free-removal` step 2 "Relentless Storm sees a [Mighty] unit played: exhaust it to channel 1 rune exhausted, once per turn": HOLDS ("once per turn" is true because the Legend exhausts and readies only at Awaken). `gemdragon-henge-vi-blind-fury` step 3, 7 (Vi Mighty by recycling, "eight Mighty units"): HOLDS (threshold is 5).

### Q16. Legion on a token or an ability? (line 171)
Cards: none.
> No, Legion will only be active if youʼve played a card this turn. Tokens are not cards, and abilities arenʼt either. (lines 173-174)

Core 812.1.b.1 "If you have played another card this turn, this card gains [Text]."; 812.1.c "As long as a card different than the one with the Legion ability has been Finalized by you on the same turn". AGREES. No chunk-A entry uses Legion. NOT TOUCHED.

### Q17. How do I hide a card? (line 178)
Cards: none.
> Hiding a card costs [A] (one power of any domain/color) and you place the card face down at that battlefield. (line 182)

Core 811.1.b "you may pay [A] to hide this facedown at a battlefield you control that doesn't already have a facedown card hidden there". AGREES.
Reaches: `jhin-virtuoso-ekko-malzahar-vi` step 2 plays Consult the Past (OGN-083, [Hidden] [Reaction]) "for 4 Energy", from hand, never hidden; Core 811.3 "Instead of being hidden, a card with Hidden may be played for its cost as normal". NOT TOUCHED (Q17 to Q23 all).

### Q18. Does hiding count for Legion? (line 184)
Cards: none. > Hiding isn't playing, and doesn't count as playing a card for abilities like Legion. (line 186)
Core 811.1.c.1 "Hide is not a subset of Play." AGREES. NOT TOUCHED (no entry hides).

### Q19. Play a card I hid the same turn? (line 188)
Cards: none. > No. You can't play cards the same turn you hide them. (lines 190-191)
Core 811.1.b "Beginning on the next turn, this gains [Reaction]"; 811.6. AGREES. NOT TOUCHED.

### Q20. Play a hidden card when not reacting? (line 193)
Cards: none. > You can play them any time you can normally play a reaction, which includes when you're not actually reacting to anything. (line 195)
Core 813.2 "The corresponding card or effect with this keyword is not restricted to Closed States or Showdowns."; 811.6. AGREES. NOT TOUCHED.

### Q21. Hidden unit played where? (line 198)
Cards: none. > A hidden unit must be played to that battlefield if able. (line 201)
Core 811.1.d.1 "A hidden permanent must be played to that battlefield." AGREES. NOT TOUCHED.

### Q22. Hidden spell targets? (line 203)
Cards: none. > ...those targets must be chosen from among options at that battlefield, unless the ability explicitly restricts targeting in a way that makes this impossible. (line 206)
Core 811.1.d.2 and 811.1.d.3, same wording. AGREES. NOT TOUCHED.

### Q23. Units played by a hidden card? (line 209)
Cards: none. > ...you must choose to have that unit enter the board at that battlefield. (line 212)
Core 811.1.d.5 "you must choose to play that unit at that battlefield." AGREES. NOT TOUCHED.

### Q24. Exhaust ability of a unit in combat? (line 216)
Cards: none.
> If you just moved a unit into combat using the standard move, then you already exhausted the unit as the cost to do that, so you wonʼt be able to use its ability with the exhaust symbol that same turn. (line 219)
> If the unit is defending, it might be ready and then you can use abilities that require exhausting it in combat (as long as those abilities have the Action or Reaction keyword). (line 220)

Core 144.2 (standard move exhausts), 310.1.a "By default, cards can be played and abilities activated only when a player has priority on their turn in a Neutral Open state.", 813.1.b/c. AGREES.
Reaches: `jhin-virtuoso-ekko-malzahar-vi` step 5 "Renata scores 1; Comedy readies her": Renata's score ability costs her exhaust (SFD-088) and the entry readies her each time, in the Main Phase, not in combat. HOLDS. No other chunk-A entry uses a unit's exhaust ability.

### Q25. When can I use Vi's ability? (line 222)
Cards: `OGN-036 Vi, Destructive` ("Recycle 1 from your trash: Give me +1 [M] this turn.").
> Abilities can only be used in your Main Phase, outside of a showdown, unless they have the Action or Reaction keyword. Viʼs ability does not, so it canʼt be used in combat/showdown. (lines 224-225)

Core 310.1.a (above); 381 "All Activated Abilities can only be activated on the appropriate Player's Turn and during an Open State."; 381.1 "If the source of the Activated Ability is controlled by a player, that is the controller's Main Phase during an Open State." (07-16: 381 "...on the Controlling Player's Turn and during an Open State."). AGREES. Vi's printed text has no keyword (`data/cards.json`).
Reaches (every entry that activates Vi; all activate her between spells in the Main Phase, which a Neutral Open State allows):
- `jhin-virtuoso-ekko-malzahar-vi` step 2 "Vi: recycle Upstage Comedy from the trash (free, +1 Might)" and step 5 "Vi recycles Comedy": HOLDS (Main Phase, Chain empty; step 5 has Vi at a battlefield, which is fine as long as no showdown is open).
- `gemdragon-henge-vi-blind-fury` steps 3, 5, 9 "Vi recycles ...": HOLDS (each follows the previous spell's resolution).
- `desert-call-vi-sand-soldier-plaza` step 4 "Activate Vi": HOLDS.
- `confront-vi-stormbringer` step 3 "Activate ... as often as the trash allows" before Stormbringer: HOLDS.
- `vi-ride-the-wind-double-conquer` step 3 "as many times as the trash allows, before or after the move": HOLDS, with a LOOSE note. If Ride the Wind moves Vi to a battlefield with enemy units, a showdown/combat opens and Q25 / 310.1.a bar the ability there. "After the move" is only legal if that battlefield stays uncontested; "before" is always legal. Step 4 "Win there" implies the contested case, so "after" is not available then. The entry is not broken because "before" works.

### Q26. Legend ability on the opponent's turn? (line 227)
Cards: none.
> Some Legends donʼt have these keywords, so those canʼt be used on an opponent's turn. (line 230)

Core 381, 813.1.c.2 "On Activated Abilities: "This can be activated during Closed States on any player's turn."" AGREES for activated abilities. The Core limits only Activated Abilities (381). Triggered abilities (383.1, "when ... / at ...") are not limited to the controller's turn.
Reaches: `relentless-storm-ambush-mighty-off-turn-channel` step 3 "On the opponent's turn ... the Storm's trigger fires. Exhaust the Storm and channel 1 rune exhausted." Relentless Storm's text "When you play a [Mighty] unit, you may exhaust me to ..." is a triggered ability, so Q26 (about using abilities) does not bar it: HOLDS. This is the one place a reader could take the FAQ's word "abilities" as reaching the entry; the Core says activated only.

### Q27. Reaction spell at the end of the opponent's turn? (line 232)
Cards: `OGS-017 Dark Child - Starter`.
> No. The only time you can do this is if another ability triggers at the end of your opponentʼs turn, such as the Dark Child - Starter legend. (lines 235-236)

Core 813.1.c.1 "This can be played during Closed States on any player's turn." AGREES in substance: a Reaction needs a Closed State. FAQ vs card text DIFFERS: `data/cards.json` and the revised wording at FAQ line 602 both read "At the end of your turn, ready up to 2 runes." (line 602 is in the same FAQ), so the Legend triggers at the end of its controller's turn, not the opponent's. Raw evidence only, no verdict: the FAQ line 236 and FAQ line 602 disagree, and the entries follow the card text. The `Dark Child - Starter` "ready 2 runes." to "ready up to 2 runes." errata is in `data/errata.json` (effective 2025-10-28) and in `cards.json`.
Reaches: `dark-child-inferna-off-turn-ambush` step 2-3 "when they attack a battlefield ... wait for a Closed State ... play Inferna as an [Ambush]": HOLDS (a Closed State on their turn, not the end of it). `dark-child-abandon-guaranteed-counter` step 4 "when they cast something worth answering": HOLDS. `dark-child-hard-bargain-repeat-tax` step 3-4 "they play a spell. That opens a Closed State": HOLDS. `tibbers-annie-fiery-dark-child-sweep` step 3 only banks Energy with Dark Child's own end-of-your-turn trigger: NOT TOUCHED. `relentless-storm-ambush-mighty-off-turn-channel` step 2 "On the opponent's turn, [Ambush] Rengar": no time named; the Ambush must come in a Closed State (813.1.c.1) and not at the end of their turn; HOLDS with a LOOSE note (step 2 does not name the window).

### Q28. Free-for-all: Actions and Reactions in a showdown with no units? (line 238)
Cards: none. > Yes. ... players each get a chance to play an Action or Reaction. (lines 240-241)
Core: no FFA-specific paragraph found (347, 347.2.b are two-player generic; `grep -n -i "free-for-all"` found none). No chunk-A entry is multiplayer. NOT TOUCHED.

### Q29. Maximum hand size? (line 247)
Cards: none. > No, you can have any number of cards in your hand. (line 249)
Core: no paragraph found (`grep -n -i "hand size|maximum.*hand|Hand limit"` printed nothing). Entries that draw large hands (`gemdragon-henge-vi-blind-fury` step 4, 7 draws) rely on the FAQ and Core silence. HOLDS (`gemdragon-henge-vi-blind-fury`, Q29: no cap, step 7 draws 8).

### Q30. Maximum units in base or on a battlefield? (line 251)
Cards: none. > No. You can have any number of units in a location. (lines 254-255)
Core 170.6 "Any number of Units can be present at a Battlefield." AGREES (same in 07-16).
Reaches: `desert-call-vi-sand-soldier-plaza` step 7 "the Plaza holds well past 7": HOLDS. `gemdragon-henge-vi-blind-fury` step 1 six Dragons plus Gemdragons on the board: HOLDS.

### Q31. Out of cards in the Main Deck? (line 257)
Cards: none.
> If you run out of cards in your Main Deck, and then you need to draw 1, you will Burn Out. This means you take your Trash, recycle it into your deck, shuffle, and then choose an opponent to score 1 point. (lines 259-260)
> If you have no Trash to recycle when you Burn Out, then youʼll grant an infinite number of points and pick an opponent to win the game. (line 262)

Core 432.1.a "If a player must Draw cards in excess to the number of cards in their Main Deck, they will Draw as many as possible, perform this action, then Draw the remaining amount instructed."; 432.2.b-c; 432.3.a "this will result in them burning out repeatedly, giving 1 point to an opponent each time". AGREES (07-16: 431.1, 431.4-431.5).
Reaches: `gemdragon-henge-vi-blind-fury` step 7 "draw exactly the 8 cards in the deck. Deck 0.": HOLDS (exact draw, no excess). Step 9 "Vi recycles the spent Show of Strength: deck 1. Confront draws it back. Deck 0.": HOLDS. `desert-call-vi-sand-soldier-plaza` step 5 "The Main Deck is empty again and nothing burns out": HOLDS (the draw is exactly the one card Vi put there). `jhin-virtuoso-ekko-malzahar-vi` step 2 "draw 2 ... off the bottom of the empty deck": HOLDS (Ekko and Comedy are both recycled first, so the deck holds exactly two); LOOSE wording: "empty deck" is before the two recycles.

### Q32. Out of cards in the Rune Deck? (line 264)
Cards: none. > Nothing. You canʼt channel any more runes, but thereʼs no penalty beyond that. (lines 266-267)
Core 315.3.b.1 "If there are fewer than 2 runes in the Rune Deck, they channel as many as possible." AGREES for the channel step; nothing else found (`grep -n -i "Can't channel|no runes|fewer.*runes"`).
Reaches: `jhin-virtuoso-ekko-malzahar-vi` step 4 "channel 4 runes do anything once all twelve runes are on the board": HOLDS (nothing happens, no penalty; the entry sidesteps it by recycling first).

### Q33. Chosen Champion back to the Champion Zone? (line 269)
Cards: none. > No. ... When it dies, it goes to the Trash. (lines 271-273)
Core: no paragraph found for dying; 705.1 "Champions do not retain Buffs in the Champion Zone, even if they return there somehow." No chunk-A entry uses a Chosen Champion. NOT TOUCHED.


### Q34. Playing a card during the resolution of another (pending items)

Cards: `OGN-198 The Harrowing`, `OGN-107 Ava Achiever` (examples).

Ruling: a card or token a spell or ability tells you to play, or a trigger whose condition is met, during another item's playing or resolution is first put on the chain as a pending item and nothing more. The rest of the current effect finishes, then each pending item's controller completes choices, costs and legality in the order the items were put there; units and gear resolve immediately, and a play that cannot be finished is taken off the chain and the card goes back where it came from.

> (287) When a spell or ability instructs you to play a card or play a token—or when a triggered ability has its trigger condition met—during the playing or resolution of another card or ability, you’ll perform the very first step of playing that card or using that ability by putting it on the chain, then stop.

> (291) Then, in the order the items were put on the chain, each pending item’s controller goes through the other steps of putting it on the chain: Make choices, pay costs, and evaluate legality.

> (293) If it’s legal to play and it’s a unit or gear, it resolves immediately as usual.

> (297) If at any point during that process that player is unable to proceed with playing the pending chain item for any reason, the item is removed from the chain and, if it’s a card, is put back where it came from.

Core 2026-10-09: AGREES (the Core already has the machinery; the FAQ is a worked reading).

> 354.3. If another Card Effect or ability is currently resolving, continue resolving it before proceeding with any further steps of this process.

> 329.1. Pending Items are on the Chain. / 329.2. Chain Items are Pending until the “Check Legality” step of playing a card.

> 337.1.b. Chain Items are Finalized in the order they were appended to the Chain. / 337.2. If, after finalizing the Chain Item, that item is a Unit, Gear, or an ability that Adds resources, it resolves immediately—Move to Step 4: Resolve.

> 358.5. If any of the above checks fail, the actions taken in this process are undone, any effects that those actions caused to occur are treated as having never happened, and the action is cancelled.

"Put back where it came from" is stated for a card as such only in 806.4.b / 813.4.b ("it is returned to the zone it was played from if it is a card"); 358.5 says "undone ... cancelled". No paragraph found for the general sentence; the two agree in effect. 2026-07-16 has 329.2, 337.1.b, 354.3, 358.5 with the same words (grep checked).

Entries reached (the unit or spell is played "during resolution" of the ability that grants the play):

- `the-harrowing-soulgorger-double-reanimation`: HOLDS. Step 3 "Play Soulgorger from the trash, ignoring his 8 Energy but paying his 2 Chaos Power" and step 4 "His own play trigger fires: play a second unit from your trash". Under the pending model The Harrowing finishes resolving before Soulgorger is finalized; Soulgorger is a unit so it resolves at once and its trigger then goes on the chain. The result (two bodies) is the same.
- `ava-achiever-temporal-breach-trove-golem`: HOLDS. Step 3 "play Temporal Breach from hand for 0 ... Banish the Golem; you play it back to the same location". Breach is a spell that lingers on the chain; the Golem's replay is itself a pending item put down during Breach's resolution and finalized after, then resolves at once (a gear unit), step 4 "the Golem's 'When you play me' completes on resolution".
- `ava-achiever-hostile-takeover-conquer`: HOLDS. Step 3 "play Hostile Takeover from hand for 0 ... as a Limited Action" then step 4 takes the defender; the spell is a pending item that lingers on the chain and resolves in turn; nothing in step 4-5 needs it to resolve inside Ava's trigger.
- `ava-achiever-mischievous-marai-attacking-reinforcement`: HOLDS. Step 3 "play Mischievous Marai from hand, ignoring its cost. 'If it's a unit, play it here'". The location is chosen at step 2 of finalizing (355.2) after Ava's trigger has finished; "here" still reads the battlefield she attacks at (the entry's 359.3.f.2 reading), and the unit resolves at once so its play trigger (step 4) goes on the chain after.
- `guerilla-warfare-ava-achiever-hidden-outside-facedown`: HOLDS. Step 4-5 "play it from hand ignoring its cost ... her own text places it at her battlefield". Same reasoning as Marai.
- `blind-fury-kennen-deck-theft`: HOLDS. Step 2 "banish it and play it ignoring its cost ... Blind Fury goes to your trash". The stolen card is pending while Blind Fury finishes and reaches the trash; no later step depends on the order.
- `dazzling-aurora-elder-dragon` (step 1-2) and `aurora-elder-dragon-garbage-grabber` (step 3-4): HOLDS. The Dragon is a pending item put down during Aurora's trigger, finalized after, a unit so it resolves at once, then "When you play me, choose up to one enemy unit at each location" goes on the chain (step 2 "deal 1 to up to one enemy unit at each location").
- `baited-hook-sprite-queen-free-unit` step 5, `vanguard-helm-baited-hook-buff-ladder` step 2, `baited-hook-galio-printed-might-fetch` step 5: HOLDS. The fetched unit is a pending item; "Recycle the other four" finishes first. Nothing in those steps needs the unit on the board before the recycle.

### Q35. Blind Fury, Promising Future (and Baited Hook, Dazzling Aurora): the banish errata

Cards: `OGN-025 Blind Fury`, `OGN-115 Promising Future`, `OGN-242 Baited Hook`, `OGN-160 Dazzling Aurora`.

Ruling: four set 1 cards that play a card out of a deck now banish the card before instructing the play; if the card cannot be played it just stays banished (no recycle, no return to the deck).

> (309) To provide a clear and easy answer to this question, four cards in set 1 that let you play other cards from decks are receiving errata.
> (310) They’ll each banish the card before instructing a player to play it.
> (311) If the card can’t be played for any reason, it just stays banished.

Revised texts printed at lines 320-323 (Baited Hook), 331-334 (Blind Fury), 342-343 (Dazzling Aurora), 351-353 (Promising Future). Compared with cards.json: all four identical (see the errata status list above).

Core 2026-10-09: no paragraph found for the errata itself (`grep -n -E 'Baited Hook|Blind Fury|Dazzling|Promising Future' data/Riftbound-Core-Rules-2026-10-09.txt` returns only the Baited Hook example at 3534 and the Promising Future example at 7250). Neither contradicts it. Nothing differs, nothing SUPERSEDED.

Entries reached:

- `baited-hook-sprite-queen-free-unit`: HOLDS. Step 5 "Banish a unit among them with Might up to 4 and play it ignoring its cost" is the revised order (banish, then play).
- `vanguard-helm-baited-hook-buff-ladder`: HOLDS. Step 2 "banish a unit of Might up to one more than the killed one, and play it for free".
- `baited-hook-galio-printed-might-fetch`: HOLDS. Step 5 "Banish one Might 7 or smaller unit from among them and play it ignoring its cost".
- `dazzling-aurora-elder-dragon`: HOLDS. Step 1 "reveal until a unit, banish it, play it for free, recycle the rest".
- `aurora-elder-dragon-garbage-grabber`: HOLDS. Step 3 "reveals from the top until it hits a unit, banishes it and plays it ignoring its cost".
- `blind-fury-kennen-deck-theft`: HOLDS. Step 2 "banish it and play it ignoring its cost"; step 5 "That copy is spent for the game" concerns Blind Fury itself, not the stolen card.
- `promising-future-force-deck`: HOLDS. Step 1 "both players pick one of their top 5 and play it, ignoring Energy"; the `uses` note for OGN-115 already cites the errata (2025-10-28).
- `promising-future-time-warp-queue`: HOLDS on this point. Step 3 "You banish OGN-122 Time Warp". Loose: step 6 says Time Warp's own "Banish this" "has nothing to do, since the card is already in Banishment (108.6.c)". A card played from banishment moves to the chain first (354.1), so on resolution "Banish this" does have a card to move; the end state (banished) is the same, so the sentence is loose, not broken.
- `gemdragon-henge-vi-blind-fury`: NOT TOUCHED. Blind Fury appears only in the notes ("the Blind Fury finish really is not a deck-out (431.2)"); no step casts it, and its `uses` list does not include OGN-025.

### Q36. What happens when someone plays Promising Future

Cards: `OGN-115 Promising Future`, `OGN-208 Cruel Patron` (example of a mandatory additional cost).

Ruling: the turn player looks, banishes one, recycles four; each other player does the same in turn order, seeing earlier picks. Then, starting with the NEXT player in turn order, each player puts their chosen card on the chain as a pending item, the turn player LAST. Promising Future finishes; the pending items are finalized in that same order (Power still paid, mandatory additional costs paid, optional ones may be). Units and gear resolve at once, a card that cannot be played stays banished, spells sit on the chain "in the same order they were put onto it", possibly above other items, then the chain resolves as normal.

> (361) Then, starting with the next player in turn order this time, those players put the cards they chose onto the chain as pending items, with the player whose turn it is putting their item on the chain last.
> (369) Once this process is done, any units or gear that were successfully played this way will be on the board, while spells chosen this way will all be on the chain in the same order they were put onto it.
> (370) (This may result in spells that don’t have Action or Reaction being on the chain above other items, which is usually not possible.
> (371) That’s fine.)
> (372) Then, resolve the chain as normal.
> (295, Q34) The most recent items to be placed on the chain will resolve first as usual.

Core 2026-10-09: AGREES, and the Core's own example already fixes the order (identical in 2026-07-16):

> 738 Example: The First Player plays Promising Future during their turn, during the resolution of which the Second and Fourth Player choose, banish, and play one Time Warp each. The Fourth Player’s Time Warp resolves first, inserting an Additional Turn for them in the queue as such: [> A > D* > B > C > D >]. The Second Player’s Time Warp resolves afterwards, inserting that turn: [> A > B* > D* > B > C > D >].

> 358.4 (the Core's legality check is "appropriate permissions to be played at this timing"; the FAQ's "That's fine" for a non-Action spell is stated only in the FAQ. No paragraph found that exempts it: `grep -n -i 'above other items' data/Riftbound-Core-Rules-2026-10-09.txt` prints nothing.)

Entries reached:

- `promising-future-time-warp-queue`: **CHANGES** (steps 4 and 5). Step 4: "'Starting with the next player' - in a Duel the opponent plays their banished card first ... If it is their own Time Warp, their Additional Turn is inserted now: the queue reads [> you > them* > them >]." Step 5: "735 creates your Additional Turn and 738 inserts it immediately after the current turn, i.e. AHEAD of theirs: [> you > you* > them* > them >]." The FAQ puts the opponent's Time Warp on the chain FIRST (bottom) and the turn player's LAST (top), and the newest item resolves first. So YOUR Time Warp resolves first and inserts your turn; THEN the opponent's resolves and inserts theirs immediately after the current turn, AHEAD of yours: [> you > them* > you* > them >]. Apply the Core example above to two players: A's (last placed) resolves first, B's inserted ahead of it, the same shape as the Core's D-then-B. The entry took "the opponent plays first" to mean "the opponent's Time Warp resolves first"; a spell lingers on the chain, so play order is the reverse of resolution order. Another legal ordering was tried: there is none, 361 says the turn player goes last. What survives: you still get one Additional Turn from the line (step 7 "Take the extra turn"), but only after the opponent's extra turn if their top 5 held a Time Warp and they chose it. If the opponent chooses nothing relevant, the queue is [> you > you* > them >] and steps 5-7 stand.
- `promising-future-force-deck`: HOLDS. Step 1 "both players pick one of their top 5 and play it, ignoring Energy"; step 3 "Repeat until the opponent's deck is on the board" is the entry's catalogued engine claim and nothing in 361-372 changes it (cards that cannot be played simply stay banished, which only makes the loop slower).
- `wraith-of-echoes-cruel-patron-sacrifice-body`: NOT TOUCHED. Cruel Patron is the FAQ's example of a mandatory additional cost; the entry plays it from hand (step 3 "Play Cruel Patron for 4 Energy, paying its additional cost by killing that body") and never through Promising Future.
- `cruel-patron-zhonyas-cost-paid-without-the-death`: NOT TOUCHED, same reason (steps 2-4 play it from hand at "step 3 of playing ... step 4, pay the costs").

### Q37. Nocturne and Promising Future ("doesn't he also let you play a card from a deck?")

Cards: `OGN-194 Nocturne, Horrifying`.

Ruling: "Nocturne is his own thing" (line 378); a lead-in to Q38.

Core 2026-10-09: no paragraph found (a transition, no rule). Entries: none reached beyond Q38.

### Q38. How does Nocturne work; is it triggered; look vs reveal

Cards: `OGN-194 Nocturne, Horrifying`.

Ruling: the old "When you look ..." wording was not a real triggered ability (it could not be on the chain while he is still being looked at), it had the put-back problem, and it should work for both look and reveal. Errata makes it a non-triggered ability using banishment as a holding zone; the rules will say "reveal" means "allow all players to look at".

> (390) His ability is worded like a triggered ability (“when”), but it can’t really work like one.
> (396) The rules will be changed to clarify that last one—they will now explain that to “reveal” means the same thing as “allow all players to look at.”
> (399) This errata makes it clear that this ability is not a triggered ability, and it uses banishment as a holding zone.
> Revised text (409-410): As you look at or reveal me from the top of your deck, you may banish me. If you do, you may play me for [A].

cards.json OGN-194 text: "As you look at or reveal me from the top of your deck, you may banish me. If you do, you may play me for :rb_rune_rainbow:." Identical to the revised text.

Core 2026-10-09: AGREES that it is a replacement, not a trigger.

> 370.1.c.1. Example: Nocturne, Horrifying reads in part “As you look at or reveal me from the top of your deck, you may banish me. If you do, you may play me for [A].” Because Nocturne’s replacement effect replaces an event that applies while he is in a secret zone, it applies to the event of him being looked at or revealed from the top of a player’s Main Deck simultaneously with that event occurring.

(2026-10-09 only; absent from 2026-07-16.) The sentence "reveal means the same as allow all players to look at": no paragraph found. `grep -n -i -E 'allow all players|same thing as' data/Riftbound-Core-Rules-2026-10-09.txt` prints nothing; 425.1 reads "Revealing is the act of presenting a card to all players from a zone that one or more players do not have access to the information of." The promised rule text is not in 2026-10-09. The card text now says "look at or reveal", so entries do not need it.

Entries reached:

- `nocturne-stacked-deck-cheat`: HOLDS. Step 2 "If Nocturne is among them, his trigger applies as you look: banish him." Loose wording: the FAQ (399) says it is not a triggered ability; "trigger" should read "replacement effect" (370.1.c.1). The step's content (banish as you look) is right.
- `gemcraft-seer-nocturne-vision-replacement-deploy`: HOLDS. Step 3 "apply his Replacement Effect: 370.1.b.1 makes the look BE the banish and the play". The entry already treats it as a replacement effect, as the FAQ does.
- `mystic-poro-nocturne-mono-chaos-look-package`: HOLDS. Step 3 "apply his Replacement Effect (370.1.b.1): the look IS the banish and the play". Same.

### Q39. How exactly does Nocturne work (Stacked Deck walk)

Cards: `OGN-194 Nocturne, Horrifying`, `OGN-183 Stacked Deck`.

Ruling: you look at the top 3 with Stacked Deck, see Nocturne, choose to banish him, and he is put on the chain as a pending item; you finish Stacked Deck (one into hand, recycle the other), then finish putting him on the chain, paying [A] instead of his cost. He resolves at once, enters exhausted; if he cannot be played he stays banished.

> (421) If you choose to banish him, you immediately begin the process of playing him from banishment, placing him on the chain as a pending item.
> (422) Then you continue resolving Stacked Deck.
> (424) Then, since Stacked Deck has finished resolving, you’ll finish the steps of putting Nocturne onto the chain from banishment, paying [A] (that’s one power of any type) instead of his base cost.
> (426) If you weren’t able to play him for any reason, he’ll just stay banished.

Core 2026-10-09: AGREES: 354.3 ("If another Card Effect or ability is currently resolving, continue resolving it before proceeding with any further steps of this process") and 370.1.c.1 (quoted at Q38).

Entries reached:

- `nocturne-stacked-deck-cheat`: HOLDS. Step 1 looks at 3; step 3 "Play him from banishment for 1 rainbow Power"; step 4 "Put one of the remaining two into hand and recycle the other". Loose on order: steps list the play (3) before Stacked Deck's pick (4), where the FAQ finishes Stacked Deck first and only then finishes putting him on the chain. The outcome (Nocturne on the board for one Power, one of two to hand, the other recycled) is identical, and nobody can react in between.
- `gemcraft-seer-nocturne-vision-replacement-deploy`: HOLDS. Step 4 "Pay one rainbow Power and put him on the board". Loose: step 3 says the look "BE the banish and the play, with no Chain Item in between". The FAQ has him as a pending chain item (329.1: "Pending Items are on the Chain") until the effect that looked finishes. The entry's point (no window for a reaction between look and arrival) is right; "no Chain Item" is the loose part. The same loose reading is in step 5's "take the instructed play with no Priority".
- `mystic-poro-nocturne-mono-chaos-look-package`: HOLDS. Step 3 "the look IS the banish and the play. Pay one rainbow Power and he arrives"; same loose "IS the play" wording as above.

### Q40. Several Nocturnes at once

Cards: `OGN-194 Nocturne, Horrifying`, `OGN-183 Stacked Deck`.

Ruling: yes, more than one can be played; effects with no eligible cards left ignore their further instructions.

> (431) Yes, you can play more than one Nocturne at a time this way.
> (432) If there aren’t any eligible cards left for the original effect you were resolving, any further instructions will be ignored.

Core 2026-10-09: no paragraph found for the multi-copy case (the 359.3.e.12 "ignored instructions" family covers the second sentence). `grep -n -i -E 'more than one Nocturne' data/Riftbound-Core-Rules-2026-10-09.txt` prints nothing.

Entries reached: `nocturne-stacked-deck-cheat`: NOT TOUCHED. It walks one Nocturne in the three ("If Nocturne is among them") and never claims or relies on two or three; the single-copy walk is a subset.

### Q41. Nocturne banished by a player during Promising Future

Cards: `OGN-194 Nocturne, Horrifying`, `OGN-115 Promising Future`.

Ruling: a player may banish one or more Nocturnes from their looked-at top 5 before banishing a card with Promising Future; those go on the chain as pending items before that player's Promising Future card, remain pending through the whole resolution, then are finalized and resolve at once as units.

> (438) As you go around in turn order and each player looks at their top 5, they can choose to banish one or more Nocturnes before they banish a card with Promising Future.
> (439) Any such Nocturnes will go on the chain as pending items before whatever that player chooses with Promising Future.

Core 2026-10-09: AGREES in shape with 370.1.c.1 and 354.3; no paragraph found naming the combination.

Entries reached: none of the 24 uses both OGN-194 and OGN-115 (`promising-future-*` entries list OGN-115 with OGN-104 or OGN-122; the Nocturne entries list OGN-183, OGN-100, OGN-171). No verdict row.

### Q42. Dazzling Aurora reveals Nocturne

Cards: `OGN-160 Dazzling Aurora`, `OGN-194 Nocturne, Horrifying`.

Ruling: Aurora stops at Nocturne (a revealed unit); you may banish him and play him for [A] with his own ability, or leave him and play him free through Aurora.

> (445) No, Dazzling Aurora stops when it finds Nocturne.
> (447) If you banish him, you can play him for [A] using his own ability.
> (448) If you don’t, you can play him for free using Dazzling Aurora’s ability (probably better, but you do you).

Core 2026-10-09: AGREES in shape with 370.1.c.1 (revealed-from-top counts). No paragraph found naming the pair.

Entries reached:

- `dazzling-aurora-elder-dragon`: NOT TOUCHED. Step 1 "reveal until a unit" stops at the first unit as the FAQ says; Nocturne is not in the entry's cards and no step reveals him.
- `aurora-elder-dragon-garbage-grabber`: NOT TOUCHED. Step 3 "reveals from the top until it hits a unit"; same, Nocturne is not a piece.

### Q43. Preventing the death of the unit Baited Hook kills (Unlicensed Armory)

Cards: `OGN-242 Baited Hook`, `OGN-023 Unlicensed Armory`.

Ruling: if the death is prevented, or the unit dies before Hook resolves, there is no "killed unit", its Might checks as null, and no unit can be played.

> (458) If you prevent that unit’s death, there’s no killed unit, so Baited Hook can’t evaluate its Might.
> (459) As a result, the check for the Might of the “killed unit” returns a null value, and you’re not able to play any unit.
> (460) If the unit is killed before the ability of Baited Hook resolves, the outcome is the same.

Core 2026-10-09: AGREES (same null reading, in both editions):

> 359.3.e.12. If the spell checks information about a target that is no longer legal or a card or permanent whose location, zone, or status has changed such that that information is no longer available, that check returns "null" and all instructions based on it are Ignored. ... Baited Hook says "[1][C], [E]: Kill a friendly unit. Look at the top 5 cards of your Main Deck. You may banish a unit from among them that has Might up to 1 more than the killed unit and play it, ignoring its cost. Then recycle the rest." While Baited Hook’s ability is on the chain, an opponent reacts with a spell that returns the friendly unit to its owner's hand. Because the friendly unit is no longer a legal target, it can't be killed and its Might is treated as null. Baited Hook’s controller looks at the top 5 cards of their Main Deck, but can’t choose any unit from among them.

Entries reached (each kills a unit with the Hook and nothing prevents the death in the entry; the ruling restricts only a prevented or pre-empted kill):

- `baited-hook-sprite-queen-free-unit`: HOLDS. Step 4 "Kill the Sprite" (a [Temporary] token, nothing prevents it), step 5 "Might up to 4" read off the killed 3 Might Sprite.
- `vanguard-helm-baited-hook-buff-ladder`: HOLDS. Step 4 "Kill the body it fetched ... reads the corpse at PRINTED Might"; the kill succeeds, so a killed unit exists. The FAQ does not touch 711's printed-Might reading of the killed unit.
- `baited-hook-galio-printed-might-fetch`: HOLDS. Step 3 "killing Galio", step 4 "Read the ceiling off the CORPSE: ... 711 evaluates him at his printed 6". Galio has no prevention (Deflect, Tank only). One thing the entry does not say and the FAQ implies: an opponent who kills or bounces Galio in response makes the Hook fetch nothing; that is a risk in the line, not a broken step.
- `jinx-rebel-unlicensed-armory-repeatable-shield`: NOT TOUCHED. Unlicensed Armory is the FAQ's example of a prevention; this entry uses it as its own shield (steps 3-4) and never with Baited Hook.

### Q44. Convergent Mutation, missing "this turn"

Cards: `OGN-108 Convergent Mutation`.

Ruling: the English printing is in error; "this turn" is added by errata; the English "increase" wording is kept.

> (469) The English version is a printing error.
> (470) Convergent Mutation will receive errata to correct this oversight.
> Revised text (482-483): Choose a friendly unit. This turn, increase its Might to the Might of another friendly unit.

cards.json OGN-108: "[Reaction] (Play any time, even before spells and abilities resolve.) Choose a friendly unit. This turn, increase its Might to the Might of another friendly unit." Already identical (the gallery carries it; no errata.json entry).

Core 2026-10-09: AGREES with the arithmetic-layer reading and the snapshot rule:

> 143.2.a.1 Example: A card reads in part “Choose a unit. Increase its Might to 5 this turn.” This applies an effect in the arithmetic layer.
> 479.4.b Example: A spell reads “Increase a friendly unit’s Might to 5 [M].” This effect is applied once, with an unlimited duration. Because it isn’t from a passive ability, it will snapshot.

The second example matches the pre-errata printing (unlimited duration), which is the printing error.

Entries reached: `convergent-mutation-might-transfer`: HOLDS. Step 3 "increased to Mundo's current Might, and that amount is fixed then (143.2.a.1, 479.4.b)"; step 4 "The second unit keeps that Might for the rest of the turn". Both match "This turn" and the snapshot. The entry's step 4 ends "At the start of your next Beginning Phase Mundo recycles 3 and shrinks again" about Mundo, not the second unit, so nothing in it claims the boost outlasts the turn.

### Q45. Dune Drake, missing "this turn"

Cards: `OGN-131 Dune Drake`.

Ruling: a printing error missed in both languages; errata adds "this turn".

> (490) This is also a printing error, one that wasn’t caught in time to fix the Chinese version.
> (491) It will also receive errata.
> Revised text (499): When I attack, give me +2 [M] this turn if there is a ready enemy unit here.

cards.json OGN-131: "When I attack, give me +2 :rb_might: this turn if there is a ready enemy unit here." Already identical.

Core 2026-10-09: no paragraph found (`grep -n 'Dune Drake' data/Riftbound-Core-Rules-2026-10-09.txt` returns only the unrelated example at 3129-3137 about the Accelerate-style additional cost).

Entries reached:

- `direwing-dune-drake-ready-attacker`: HOLDS. Step 2 "Play Dune Drake for E3. He enters exhausted (143.4) and is next turn's attacker"; the `uses` note quotes 'give me +2 Might this turn if there is a ready enemy unit here', the revised text. No step needs the bonus to persist.
- `gemdragon-henge-vi-blind-fury`: NOT TOUCHED. OGN-131 is used as a 5 Might Dragon that is played and recycled (step 6, 10); its attack trigger is never used, so the missing "this turn" cannot matter.

### Q46. Ravenborn Tome and later turns

Cards: `OGN-032 Ravenborn Tome`.

Ruling: no, the bonus is for a spell this turn; "this turn" was missing.

> (505) No.
> (506) This is another card that’s missing “this turn.”
> Revised text (514-515): [E]: The next spell you play this turn deals 1 Bonus Damage.

cards.json OGN-032: ":rb_exhaust:: The next spell you play this turn deals 1 Bonus Damage. (Each instance of damage the spell deals is increased by 1.)" Identical.

Core 2026-10-09: AGREES (already worded with "this turn" in the example, same in 2026-07-16):

> 392 Example: Ravenborn Tome reads “The next spell you play this turn deals 1 Bonus Damage.” This is a Delayed Passive Ability that passively adds 1 Bonus Damage to just the next spell played. The next spell is a specific time, and the 1 Bonus Damage is a passive ability.

Entries reached:

- `ravenborn-tome-falling-star-two-deal-actions`: HOLDS. Step 3 "In your Main Phase, exhaust the Tome. The next spell you play this turn deals 1 more Bonus Damage"; step 4 plays Falling Star the same turn.
- `icathian-rain-annie-ravenborn-six-deal-actions`: HOLDS. Step 3 "On a later turn, in your Main Phase, exhaust the Tome: the next spell you play this turn deals 1 Bonus Damage"; step 4 plays Icathian Rain the same turn. Loose and conservative, not broken: step 1 says the Tome "is live from your next Awakening (416.3.a)" although a gear enters ready (359.2.d); the line waits a turn it did not need to.


### Q47. Which choices are targets (Making Choices for Spells and Abilities)
Cards: none by name (general rule; Charm, Showstopper named in the next block).
> Targets must be chosen as the spell or ability is placed on the chain, and they must still meet all targeting requirements as the spell or ability resolves. (l.525)
> An object or player mentioned in a spell or ability is a target if all of the following are true: ... something publicly visible to all players; ... that you and you alone choose; ... that isn't part of a targeting restriction, cost, trigger condition, replacement effect, or an action that "must" be taken. (l.530-536)
> The location to which a unit will be played ... The destination or destinations for any spell or ability whose effect is moving one or more units, whether or not it mentions a destination by name. (l.544-546)
Core: AGREES. 355.9/355.10 ("A game object, player, or zone mentioned in the text of a spell, activated ability, or triggered ability is a target UNLESS ..."), 355.10.a public zone, 355.10.b restriction, 355.10.c cost/trigger/replacement, 355.10.d programmatic, 355.10.e other players, 355.10.f "It is identified in an instruction that a player "must" complete.", 355.2 and 355.4 for location and destination. The Core states it more fully; the FAQ's "next version of the rules" is this edition. Not superseded.
Entries: no entry is reached by the general text alone; each card-specific block is judged below.

### Q48. Charm: destination chosen on the chain
Cards: OGN-043 Charm, OGN-270 Showstopper (example).
> Yes. This is a change from prior rulings. This means that move effects that don't mention a destination (like Charm) work the same way as those that do (like Showstopper). (l.554-556)
Core: AGREES. 355.4: "For Spells and Abilities that Move one or more Units, choose a valid Location as the Move Destination for each Move that will be performed."
Entries:
- charm-evacuate-conquer: HOLDS. Step 1 "(355.4 chooses the destination)".
- teemo-strategist-rabadons-deathcrown-bonus-kill: HOLDS. Step 4 "(355.4 lets you choose the destination)".
- mystic-reversal-charm-free-reaim: HOLDS. Step 2 "choosing an enemy unit ... and a destination", step 6 "Choose the new destination too - 752.1".
- charm-nasus-evacuation-conquer: HOLDS, loose. Step 2 "move the lone enemy unit off the battlefield" never says the destination is chosen on the chain, but nothing in the line depends on when. (The entry does not cite 355.4 as its siblings do.)
- the-boss-showstopper-redeploy: HOLDS. Step 4 "Showstopper buffs it in your base and moves it back to a battlefield"; the card names its destination ("then move it to a battlefield"), and the FAQ says it already worked this way.

### Q49. Standard move does not target
Cards: none.
> No. The standard move is a special action that doesn't use the chain and can't be reacted to, so the concept of targeting doesn't apply. You announce which units are moving and what destination they're moving to, then move those units there immediately. (l.561-563)
Core: AGREES. 448.3.c: "Moving does not use the Chain, nor is it able to be Reacted to."; 144.3 (several units, one destination).
Entries: names no card, so no verdict pair. The Standard Moves in charm-evacuate-conquer (step 3), charm-nasus-evacuation-conquer (step 4), sprite-queen-targon-peak-conquer-cycle (step 2), foxfire-unfloored-reduction-sweep (step 6), mystic-reversal-charm-free-reaim (step 7), prepared-neophyte-disintegrate-energy-threshold (step 5) cite 144.2/144.4.a and claim no target; consistent.

### Q50. Back to Back needs both targets to be played
Cards: OGN-206 Back to Back.
> Yes. You must choose two different friendly units to play Back to Back, although it still resolves even if one or both of its targets are no longer valid when it resolves. (l.571-572)
Core: AGREES. 355.8: "In order to put a spell or ability on the chain, valid choices must be made for all targets."; 359.3.e.1: "The spell resolves even if some or all of its targets are illegal." "Different" is not stated by any Core paragraph (grep "two different|different units|more than once": no hit); the card itself says "two friendly units".
Entries:
- galio-back-to-back-divining-shells-toll: HOLDS. Step 3 "+2 on Galio and +2 on a second body of yours": two distinct units, both chosen at play.

### Q51. Triggered abilities with multiple targets; the "up to" errata (Sona, Targon's Peak, Dark Child, Kinkou Monk)
Cards: OGN-073 Sona, Harmonious (and VEN-SP2); OGN-289 Targon's Peak; OGS-017 Dark Child - Starter; OGN-141 Kinkou Monk.
> The same is true of triggered abilities with multiple targets. For triggered abilities, however, this causes some cards—Sona in particular—to work in unintended ways. (l.580-581)
> Going forward, we'll put the words "up to" on most triggered abilities. In the meantime, several cards are receiving errata so that their triggered abilities behave intuitively. (l.583-584)
Revised texts (l.592, 600, 608, 616): Sona "At the end of your turn, if I'm at a battlefield, ready up to 4 friendly runes."; Targon's Peak "When you conquer here, ready up to 2 runes at the end of this turn."; Dark Child "At the end of your turn, ready up to 2 runes."; Kinkou Monk "When you play me, buff up to two other friendly units."
Core: AGREES. 355.13: "If a card specifies that a player chooses "any number" or "up to" some number of Game Objects to be affected, they may choose any number of available targets, including zero. If they choose zero, the spell or ability can be played without any targets."; 355.5.b Targon's Peak example: "Readying up to 2 runes at the end of the turn is the effect of a delayed trigger; any choices involved are not made when finalizing the conquer effect but when finalizing the resulting delayed trigger at the end of the turn."; 383.2.a.1 Sona example.
Data: all four current texts equal the revised texts (jq on cards.json, OGN-073, OGN-289, OGS-017, OGN-141); errata.json has dated entries for all four.
Entries:
- sona-viktor-opponent-turn: HOLDS. Step 1 "ready up to 4 runes".
- sona-wind-wall-condition-not-effect: HOLDS. Steps 3-4 "'if I'm at a battlefield' AT THAT MOMENT ... Up to 4 friendly runes are readied" (383.2.a.1 is the Core example for the same card).
- sprite-queen-targon-peak-conquer-cycle: HOLDS. Step 5 "readies up to 2 runes at the end of this turn".
- targons-peak-defy-delayed-ready: HOLDS. Steps 3-5 "creates a DELAYED ability ... readies up to 2 runes" (matches 355.5.b and 359.3.e.16).
- dark-child-inferna-off-turn-ambush: HOLDS. Step 1 "readies up to 2 of them".
- dark-child-abandon-guaranteed-counter: HOLDS. Step 3 "readies up to 2 runes".
- dark-child-hard-bargain-repeat-tax: HOLDS. Step 2 "readies up to 2 runes".
- tibbers-annie-fiery-dark-child-sweep: HOLDS. Step 3 "readies up to 2 runes".
- vanguard-helm-kinkou-monk-buff-conservation: HOLDS. Step 2 "buff up to two other friendly units"; the "up to" is why it may buff fewer than two, which the entry's bound "min(deaths of buffed bodies, unbuffed bodies left)" already allows.

### Q52. Sigil of the Storm does not target
Cards: OGN-287 Sigil of the Storm.
> Sigil of the Storm is receiving errata using a new wording to make sure that it doesn't target. This uses a new wording, "must," that indicates an action that must be taken. None of the choices made for such an ability are targets, and they are chosen as the ability resolves. (l.626-628)
Core: AGREES. 355.10.f ("You must recycle one of your runes" doesn't target anything. You choose from among your runes as the spell or ability resolves.)
Data: cards.json OGN-287 text "When you conquer here, you must recycle one of your runes. (This doesn't choose anything.)" carries the revision.
Entries: no entry in chunk C uses OGN-287.

### Q53. Fox-Fire: group targets
Cards: OGN-256 Fox-Fire.
> As you play Fox-Fire, you'll choose any number of units at a single battlefield whose current total Might is 4 or less. Then, after any appropriate Reactions, Fox-Fire resolves and checks target legality again. If the units no longer meet the group targeting restriction because some of them have gained Might, you choose any number of the original targets whose Might adds up to no more than 4. (l.648-650)
Core: AGREES. 355.11.a/b (with the Fox-Fire example of two Recruits +1), 355.11.b.1.
Data: the Core's 355.11 examples are Fox-Fire's text; cards.json text "Kill any number of units at a battlefield with total Might 4 or less." (no errata in the FAQ).
Entries:
- ahri-foxfire-might-threshold: HOLDS, loose. Step 4 "If the sum is 4 or less, play Fox-Fire" and step 5 "Kill all of them at once". The entry reads Might at the moment of play, which is the FAQ's first sentence. It does not mention the opponent gaining Might in reaction (the FAQ's re-pick), so a Reaction could shrink the kill to a subset; the line is not broken, only the guarantee is stated without that caveat.
- foxfire-unfloored-reduction-sweep: HOLDS. Step 4 "Add up the survivors at their CURRENT Might (710). If the total is 4 or less ... choose the group (355.11.a)"; step 5 "They all die at once" carries the same unmentioned Reaction caveat.

### Q54. Fox-Fire cannot add new units
Cards: OGN-256 Fox-Fire.
> No. You can only kill units from among the ones you initially chose. (l.680-681)
Core: AGREES. 355.11.b: "They can't choose to affect units at the same battlefield that weren't initially chosen as targets."
Entries:
- ahri-foxfire-might-threshold: NOT TOUCHED. No step picks extra units after the fact; step 4 chooses the whole group at play.
- foxfire-unfloored-reduction-sweep: NOT TOUCHED. Same; step 4 chooses the group once.

### Q55. Dragon's Rage: reflexive trigger
Cards: OGN-258 Dragon's Rage.
> As you start to play Dragon's Rage, you only need to choose an enemy unit and a battlefield to move it to. Then, assuming Dragon's Rage resolves, you'll put a separate triggered ability on the chain, choosing another enemy unit at its destination (if one is available). That triggered ability can then be responded to separately. If there's no enemy there, or if you didn't actually move the unit you chose for any reason ..., the trigger isn't put on the chain at all. (l.703-706)
Core: AGREES. 388.1 (07-16: 387.1) "Reflexive Triggers can be recognized by the phrase "Do this:" ..."; 389.1 "A new ability is created and added to the chain as a Pending Item."; 359.3.e.14 example ("Then if you do, do this: ...") shows the trigger placed even when the move was replaced.
Data: cards.json text "Move an enemy unit. Then do this: Choose another enemy unit at its destination. They deal damage equal to their Mights to each other." carries the revision (errata.json 2025-10-28 entry present).
Entries:
- dragons-rage-discipline-reflexive-double-kill: HOLDS. Step 3 "move the Might 4 enemy unit to the battlefield where the Might 6 stands", step 4 "387.1 / 388.1 put the second clause on the Chain as a NEW Pending Item ... you choose the Might 6", step 5 Discipline in the window. This is the FAQ's "responded to separately" word for word. Step 3's "move" is not the opponent's replaced or unmoved case.

### Q56. Disintegrate: reflexive "do this: draw 1"
Cards: OGN-005 Disintegrate.
> Units dealt lethal damage by a spell aren't killed immediately, they're killed right after that spell resolves. To solve this little rules conundrum, we're using the new reflexive trigger wording here as well. (l.716-717)
Revised: "Deal 3 to a unit at a battlefield. If this kills it, do this: draw 1." (l.727-728)
Core: AGREES (no paragraph restates Disintegrate; 388.1/388.2 give the mechanism, 143.2.a kills happen in cleanup). Grep: `grep -n -i Disintegrate Core-2026-10-09` returns no line.
Data: cards.json OGN-005 text equals the revision.
Entries:
- prepared-neophyte-disintegrate-energy-threshold: HOLDS, loose. Step 2 "3 damage, and a card if it dies": the draw is now a separate trigger after the kill, which changes nothing the line uses (the Neophyte's Might comes from Energy spent to play a spell, step 3).

### Q57. Falling Star and Icathian Rain as reflexive triggers

Cards: `OGN-029 Falling Star`, `OGN-248 Icathian Rain`. The answer is "Yes!":

> This means that these two spells no longer actually have any targets of their own—you play them with no choices.
> If they resolve, you then put each instance of their reflexive trigger on the chain separately, choosing the same or different units as you like.

The question asks about the cards' "do this" wording, and the FAQ shows each card only as an image. Riot's current text has no
"do this". `data/cards.json` (the gallery API) gives OGN-029 as "Deal 3 to a unit." twice and OGN-248 as "Deal 2 to a unit."
six times. `data/corpus_flat.txt` agrees, and `data/errata.json` has no entry for either card. 388.1 recognises a Reflexive
Trigger by "the phrase “Do this:” or “Do one of the following:”" (2026-10-09), so the reflexive reading has no wording left
to apply to. The Core still uses "Do this twice: Deal 3 to a unit." in 429.5.d's Immortal Phoenix example, but that is a
hypothetical spell. The same edition's 758.2 example reads Falling Star as a targeted spell: "That unit is targeted by an
enemy Falling Star". **SUPERSEDED**: the current Riot text and 758.2 replace the answer. Each "Deal" instruction picks its
own unit when the spell is put on the chain (355.14.b), and nothing is put on the chain a second time.

- `ravenborn-tome-falling-star-two-deal-actions`: SUPERSEDED. Step 4 ("its second is a separate Deal action with its own choice and deals 3 + 2 = 5 to another") reads the current two-instruction text, which is the reading that applies now.
- `icathian-rain-annie-ravenborn-six-deal-actions`: SUPERSEDED. Steps 4–5 ("six independent instructions, at any units") read the current six-instruction text.
- `immortal-phoenix-falling-star-cleanup-attribution`: SUPERSEDED. Step 3 ("Its two 'Deal 3' instructions each choose a target") reads the current text, and step 4 attributes both kills to the spell by 428.5.c (2026-07-16; 429.5.c on 2026-10-09). With no reflexive trigger, the spell is the only source, so the attribution is direct.

### Q58. Twisted Fate
Cards: OGN-200 Twisted Fate, Gambler.
> Yes, Twisted Fate's "do one of the following" is also a reflexive trigger. (l.749)
Core: AGREES. 388.1 and 388.1.b: ""Do one of the following" can instead be "Do X of the following" or "Do the following". The effect will specify which of the related Reflexive Triggers will go on the chain when the condition is met."
Data: cards.json OGN-200 already reads "Do one of the following based on its domain:" (no revised text in the FAQ).
Entries:
- battle-mistress-gold-refund: HOLDS. Step 2 "'reveal the top rune of your rune deck, then recycle it' ... a free extra trigger on top of the revealed rune's own mode": the recycle is the first part of the ability, the mode is the reflexive trigger placed after it.


### Q59. 2v2: same legend, same battlefields? (FAQ 753)
Cards: none.
FAQ 756-757: "No and no." / "The updated rules will clarify that you and your ally must bring different legends and different battlefields."
Core: 491.8.h "Teammates may not utilize the same Champion Legend." and 491.8.i "Teammates may not utilize the same Battlefields." AGREES (07-16: 489.8.h, 489.8.i, same words).
Entries reached: none. No entry in the chunk is a 2v2 line (steps say "the opponent"; `renata-time-warp-ekko-refresh` only mentions the legend's ally-hold half in its notes).

### Q60. "Friendly unit" in 2v2 (FAQ 759)
Cards: none.
FAQ 761-762: "In most games of Riftbound, "friendly [something]" means the same thing as "[something] you control."" / "In our 2v2 team format, however, "friendly" includes both things you control and things your ally controls."
Core: 491.8.e "Friendly describes controlled Game Objects by a player or their Teammate." and 740.1.a "Two Game Objects are friendly if they share a controller, or if one's controller is teammates with the other's." AGREES (07-16: 489.8.e, 740.1.a).
Entries reached: none. Every "friendly unit" in the chunk is the player's own unit in a 1v1 line.

### Q61. "Your units" (FAQ 764)
Cards: none.
FAQ 767-769: "No." / ""Your" refers exclusively to things you control (on the board or on the chain) or things you own (everywhere else)."
Core: no paragraph found. Grep run: `grep -n -i '"your"\|“your”\|refers to.*you control' data/Riftbound-Core-Rules-2026-10-09.txt` gives only 355.9.a's example "A "spell in your trash" refers to a spell card in your trash because the effect specifies the zone in question." (line 652) and 190.6.d (battlefield "you"). Not a conflict.
Entries reached: none.

### Q62. Sharing control of battlefields (FAQ 771)
Cards: none.
FAQ 773-775: "No, you and your ally can never have units at the same battlefield." / "A maximum of two players can have units at a battlefield." / "Those players must be opponents, and a combat will result."
Core: 449.2.b "In Modes of Play with teammates, Battlefields occupied by a player's teammates are Invalid Destinations for Moves of all kinds (Standard Moves or otherwise) by Units that player controls." and 464 "Combat can only occur between Units controlled by exactly two players." and 491.8.c "Control is not shared." AGREES.
Entries reached: none (all 1v1 lines).

### Q63. Unforgiven moving an ally's unit; errata to The Syren, Unforgiven, Portal Rescue (FAQ 777)
Cards: OGN-259 Unforgiven, OGN-184 The Syren, OGN-102 Portal Rescue; Possession (OGN-203) and Tideturner (OGN-199) in passing.
FAQ 780-781: "No, you can't do this." / "Any time you try to move something you don't control into your base, it moves to its controller's base instead."
FAQ 783: "Similarly, you and your ally can never both have units at the same battlefield; the rules prevent any move that tries to make that happen."
FAQ 786: "Those cards are receiving errata to clarify what they can and can't do." FAQ 812: "For The Syren and Unforgiven, this is not functional errata, just a clarification."
Revised texts (FAQ 794, 802, 810): Syren "Move a friendly unit at a battlefield to its base."; Unforgiven "Move a friendly unit to or from its base."; Portal Rescue "Banish a friendly unit, then its owner plays it to their base, ignoring its cost."
Core: no paragraph found for "moves to its controller's base". Grep run: `grep -n -i "controller's base\|owner's base\|its controller's" ...` returns 107.1.c "Permanents and Runes controlled by a player reside in that player's Base.", 056.2 "If a card would enter such a zone, it goes to its owner's corresponding zone instead.", 464.2.a "...instead the Unit is played to its controller's Base." and 449.2.b/449.2.c above. The closest agree; nothing differs. AGREES (no conflicting paragraph).
Data: cards.json Syren OGN-184 = "Move a friendly unit at a battlefield to its base." (carries it; errata.json has "to your base." -> "to its base."). Portal Rescue OGN-102 carries it (errata.json). **Unforgiven OGN-259 reads "Move a friendly unit to or from your base." (the revised text is "its base"); OGN-305 Unforgiven (both printings) already reads "its base". `data/errata.json` has no Unforgiven entry.** (Data finding; FAQ calls it a clarification, not functional.)
Entries reached:
- `yasuo-syren-unforgiven-point`: NOT TOUCHED. Steps 1-2 move Yasuo himself ("move Yasuo from his base to a battlefield", "move Yasuo from that battlefield to his base"); the ruling is about a unit you do not control.
- `yasuo-windrider-ride-the-wind-chain`: NOT TOUCHED. Step 2 "move Yasuo from his base to O": own unit.
- `yasuo-stellacorn-svellsongur-draw`: NOT TOUCHED. Step 3 "move her back to her base": own unit.
- `last-breath-beast-below-unforgiven-unit-damage-ready`: NOT TOUCHED. Step 5 "2 Energy on Unforgiven to move it to or from your base": own Beast.
- `possession-action-defender-flip`: NOT TOUCHED. Possession is named in the FAQ only in the Portal Rescue note (FAQ 813-814, "interaction with cards like Possession"); step 5 takes control first ("You take control of it ... and it is recalled to your base"), and no Portal Rescue replay is used.
- `portal-rescue-trove-golem-industrialist`: HOLDS. Step 4 "It banishes the Golem and its owner plays it to their base": already the revised wording, and the Golem is the player's own.
- `thousand-tailed-watcher-portal-rescue-double-shrink`: HOLDS. Step 5 "The same spell plays him to your base": own Watcher, owner = controller. Loose note: the card's words are "its owner plays it to their base"; "your base" is the same thing only because the Watcher is the caster's own unit (a Possession-stolen Watcher would go back to its owner under the revised text).

### Q64. Restrictions on a card played from hidden (FAQ 820)
Cards: none named (rule restatement); Tideturner is the next question.
FAQ 826: "A hidden unit must be played to that battlefield if able."
FAQ 828-829: "If a hidden spell or a play effect of a hidden permanent chooses any targets, those targets must be chosen from among options at that battlefield, unless the ability explicitly restricts targeting in a way that makes this impossible." / "If a hidden spell or a play effect of a hidden permanent causes you to play a unit, you must choose to have that unit enter the board at that battlefield."
Core 811.1.d.1 "A hidden permanent must be played to that battlefield."; 811.1.d.2 "If a hidden spell chooses any targets, those targets must be chosen from among options at the battlefield it was played from, unless it explicitly restricts targeting in such a way that makes this impossible."; 811.1.d.3 "If a play effect of a hidden permanent chooses any targets, those targets must be chosen from among options at the battlefield it was played to, unless the ability explicitly restricts targeting in a way that makes this impossible."; 811.1.d.5 "If a hidden spell or a play effect of a hidden permanent causes you to play a unit, you must choose to play that unit at that battlefield." AGREES. On 07-16 the same rules are 811.1.d.1, 811.1.d.2 (spell and play effect together: "at that battlefield"), 811.1.d.3; so 07-16 entries citing "811.1.d.2" are right on their edition. Only Core 10-09 splits the play-effect case into d.3 and words it "the battlefield it was played to" (equal to the FAQ's "that battlefield" for a unit played from its hiding place; they differ only if another effect lets the unit be played elsewhere, which 811.1.d.3's third example covers).
Entries reached (every entry that plays a hidden card from facedown):
- `renata-time-warp-ekko-refresh`: HOLDS. Step 1 hides Hidden Blade "at Ekko's battlefield"; step 4 plays it "to kill Ekko" there: target at the hiding battlefield.
- `katarina-reckless-hidden-blade`: HOLDS. Step 5 "kills a unit at the battlefield it was hidden at (811.1.d.2)".
- `hidden-blade-tactical-retreat-linked-instruction-draw`: HOLDS, with a loose note. Step 1 hides Blade "at a battlefield you control" and step 4 targets "your own saved unit"; step 2 only says "a friendly unit standing at a battlefield". Under 811.1.d.2 the saved unit must be at the battlefield the Blade was hidden at. Nothing breaks, but the setup should say "the same battlefield".
- `kharox-tornado-warrior-pack`: HOLDS. Steps 1-2: hidden "at that same battlefield" as Kharox; "you may empower something here".
- `tideturner-mega-mech-swap`, `blade-dancer-tideturner-free-swap-and-ready`: HOLDS (see Q65).
- `peak-guardian-stand-united-hidden-garrison-pump`: HOLDS (see Q66).
- `taric-block-stalwart-poro-shield-stack`: HOLDS. Steps 3-4 hide Block "at that battlefield" and play it there; Block's target is a Poro at that battlefield.
- `guerilla-warfare-ava-achiever-hidden-outside-facedown`: NOT TOUCHED by Q64's restrictions for the Ava payload: step 4 "811.1.d never confines it because it was not hidden" (Q67).

### Q65. Tideturner under the Hidden changes (FAQ 833)
Cards: OGN-199 Tideturner.
FAQ 836: "Tideturner is receiving minor errata, both to restrict its targeting to a unit you control and to make sure that it can target a unit at another location under these rules."
Revised text (FAQ 846-847): "When you play me, you may choose a unit you control at another location. Move me to its location and it to my original location."
Core: 811.1.d.3's example "Tideturner is a unit with Hidden and "When you play me, you may choose a unit you control at another location. Move me to its location and it to my original location." Because its play effect has a targeting restriction that can never be fulfilled by a unit at its battlefield, its target may be chosen freely from among the available options." AGREES. Also 383.3.a's example carries the same text. cards.json OGN-199 already reads "you may choose a unit you control at another location" (errata.json entry present).
Entries reached:
- `tideturner-mega-mech-swap`: HOLDS. Step 3 "its play effect chooses the Mega-Mech at your base - another location, which 811.1.d.2's exception permits"; Mega-Mech is the player's own unit (revised "you control"). On Core 10-09 the paragraph is 811.1.d.3; the entry is on 07-16 where it is d.2.
- `blade-dancer-tideturner-free-swap-and-ready`: HOLDS. Step 3 "chooses a unit you control at another location - unconfined, per 811.1.d.2's own worked example".

### Q66. Zhonya's Hourglass and Stand United played from hidden (FAQ 851)
Cards: OGN-077 Zhonya's Hourglass, OGN-053 Stand United.
FAQ 856-859: "Only effects that choose are restricted." / "Zhonya's Hourglass saves the next friendly unit that dies anywhere." / "Stand United can only give a buff to a unit at the battlefield where it was hidden, but its other effect, which causes buffs to grant an additional bonus, applies everywhere." / "This is a change from previous rulings on these cards, intended to simplify the question of what hidden cards can and can't do."
Core 811.2: "Abilities and instructions of hidden cards other than the choices listed above function as normal. Example: Stand United is a spell that has Hidden and says "Buff a friendly unit. Buffs give an additional +1 might to friendly units this turn." If it's played from facedown, the first part of its ability must choose a friendly unit at the same battlefield, but the second part of its ability affects all friendly units with buffs, no matter where they are." AGREES (07-16: same example, "played from Hidden").
Entries reached:
- `peak-guardian-stand-united-hidden-garrison-pump`: HOLDS. Step 5 "Its first sentence buffs one more friendly unit, chosen at that battlefield (811.1.d.2). Its second sentence gives every buffed friendly unit an additional +1 Might for the turn."
- `cruel-patron-zhonyas-cost-paid-without-the-death`: HOLDS. Step 1 hides Zhonya's; step 5 "The Hourglass replaces the death"; the nominated unit may stand anywhere (step 2 "at least one friendly unit standing").
- `whiteflame-last-stand-zhonyas-double-might`: HOLDS. Step 1 "hide it for one rainbow Power and play it later for 0"; step 5 the Hourglass replaces the Protector's death at the next Beginning Phase, with no battlefield restriction needed.

### Q67. Does Ava hide cards? (FAQ 865)
Cards: OGN-107 Ava Achiever.
FAQ 867: "No, it lets you play cards with Hidden from your hand."
Core: no paragraph found on Ava. Grep run: `grep -n -i "Ava Ach" ...` returns nothing. Related: 811.1.c.1 "Hide is not a subset of Play." and 811.3 "Instead of being hidden, a card with Hidden may be played for its cost as normal, at its normal timing with no restrictions on targeting." Consistent; no conflict.
Entries reached (all four play the payload from hand):
- `ava-achiever-temporal-breach-trove-golem`: HOLDS. Step 3 "play Temporal Breach from hand for 0".
- `ava-achiever-hostile-takeover-conquer`: HOLDS. Step 3 "play Hostile Takeover from hand for 0".
- `ava-achiever-mischievous-marai-attacking-reinforcement`: HOLDS. Step 1 "keep a Mischievous Marai in hand rather than hiding it"; step 3 "play Mischievous Marai from hand".
- `guerilla-warfare-ava-achiever-hidden-outside-facedown`: HOLDS. Step 4 "play it from hand ignoring its cost".

### Q68. Ava's "here" (FAQ 869)
Cards: OGN-107 Ava Achiever.
FAQ 872: "Ava's restriction of "here" is meant to apply only to units." Revised text (FAQ 881-882): "When I attack, you may pay [C] to play a card with [Hidden] from your hand, ignoring its cost. If it's a unit, play it here." cards.json OGN-107 reads exactly this; errata.json entry present.
Core: no paragraph addresses Ava. Grep as Q67. Nothing differs.
Entries reached:
- `ava-achiever-temporal-breach-trove-golem`: HOLDS. Temporal Breach is a spell, so "here" does not reach it; step 3 has it banish the Golem standing "at your base" (not at the attacked battlefield) and play it "to the same location". The revised text is what makes that legal.
- `ava-achiever-hostile-takeover-conquer`: HOLDS. Step 4's target is the lone defender at the attacked battlefield, "here" anyway.
- `ava-achiever-mischievous-marai-attacking-reinforcement`: HOLDS. Step 3 "'If it's a unit, play it here'": the Marai is a unit, played to the attacked battlefield.
- `guerilla-warfare-ava-achiever-hidden-outside-facedown`: HOLDS. Step 5 "If the payload is a unit, her own text places it at her battlefield".

### Q69. What can Pack of Wonders return? (FAQ 886)
Cards: OGN-181 Pack of Wonders.
FAQ 888-890: "Pack of Wonders can choose a friendly gear, a friendly unit, or a friendly facedown card hidden at a battlefield." / "It cannot return a card with the [Hidden] keyword from anywhere else, such as a player's trash." / "To make that clearer, it's receiving minor errata to say "facedown card" rather than "[Hidden] card.""
Revised text (FAQ 898): "Return another friendly gear, unit, or facedown card to its owner's hand." cards.json OGN-181 reads exactly this (errata.json entry present).
Core: 355.9.a.3 ""Facedown card" refers to a card in a Facedown Zone unless specified otherwise."; 107.3.a-b (each Battlefield has one Facedown Zone, maximum occupancy one). AGREES.
Entries reached:
- `pack-of-wonders-bewitching-discard`: HOLDS. Step 2 returns the Spirit (a unit on the board).
- `pack-of-wonders-fizz-spell-recursion`: HOLDS. Step 3 returns Fizz (a unit).
- `pack-of-wonders-treasure-trove`: HOLDS. Step 2 returns Treasure Trove (a gear).
- `pack-of-wonders-rippers-bay-permanent-channel`: HOLDS. Step 3 "return one of your own units standing at the Bay".
- `kharox-tornado-warrior-pack`: HOLDS. Step 5 returns "the Tornado Warrior - or the next hidden copy": a unit, or a friendly facedown card hidden at a battlefield, the second case the FAQ names.

### Q70. Can it return a card from the deck? (FAQ 900)
Cards: OGN-181 Pack of Wonders.
FAQ 903-905: "No." / "(Nice try, though.)" / ""Facedown card" always means a card that's hidden facedown on the board unless a card's text specifies otherwise."
Core: 355.9.a.3 as above; 107.3.c "Cards can only be placed in or occupy the Facedown Zone if the controller of the card also controls the associated Battlefield." AGREES.
Entries reached: none of the five Pack entries returns a deck card, so NOT TOUCHED for each (verdict lines below).

### Q71. Replacing a unit's death: damage, wording (FAQ 909)
Cards: OGS-020 Highlander, OGN-023 Unlicensed Armory, OGN-077 Zhonya's Hourglass, OGN-269 The Boss; Hidden Blade in passing.
FAQ 912-913: "The intent behind these four cards is to save your unit from dying, whether it died due to direct kill like Hidden Blade or due to lethal damage." / "To better communicate this, these cards will receive updated wordings."
Revised texts (FAQ 925, 936, 949-950, 963): Highlander "The next time it dies this turn, heal it, exhaust it, and recall it instead."; Armory "...you may pay [C] to heal it, exhaust it, and recall it instead."; Zhonya "If a friendly unit would die, kill this instead. Heal that unit, exhaust it, and recall it."; The Boss "If a buffed unit you control would die, you may pay [C], exhaust me, and spend its buff to heal it, exhaust it, and recall it instead." cards.json: all four carry them (OGS-020 says "would die", errata.json has all four; The Boss OGN-269 and OGN-310). Core 369.1, 370.1.a.1 and 357.2.a quote Zhonya's as "If a friendly unit would die, kill this instead. Heal that unit, exhaust it, and recall it." (3820), though 369.1's own example (3782) still reads "The next time a friendly unit would die".
Core: 370.1.a.1 "Zhonya's Hourglass reads in part "If a friendly unit would die, kill this instead. Heal that unit, exhaust it, and recall it." A unit's death being replaced by Zhonya's Hourglass is the same as the kill action that caused that death not occurring." and 143.3.b "Damage is Healed from Units at two specific times" -- the heal in the replacement is the only way marked damage goes. AGREES.
Entries reached:
- `highlander-towering-combatant-spell-shield`: HOLDS. Step 3 "replace the death: heal, exhaust, recall", for a Combatant dying "in combat, to a burn spell, or to a kill by effect" (the intent the FAQ states).
- `jinx-rebel-unlicensed-armory-repeatable-shield`: HOLDS. Step 4 "you may pay 1 Fury Power to heal, exhaust and recall it instead".
- `whiteflame-last-stand-zhonyas-double-might`: HOLDS. Step 5 "the Hourglass is killed instead, the Protector is healed, exhausted and recalled".
- `the-boss-showstopper-redeploy`: HOLDS. Step 2 "When that unit would die, pay 1 rainbow Power, exhaust The Boss and spend the unit's buff: it is healed, exhausted and recalled"; step 3 "'When you conquer, ready me'".
- `hidden-blade-tactical-retreat-linked-instruction-draw`: HOLDS. Tactical Retreat (UNL-175) is a fifth card of the same family and already reads "heal it, exhaust it, and recall it instead"; step 3 "healed, exhausted and recalled".
- `cruel-patron-zhonyas-cost-paid-without-the-death`: HOLDS. Step 5 "kills itself instead and heals, exhausts and recalls the nominated unit".

### Q72. Saving a unit already in base or already exhausted (FAQ 968)
Cards: Highlander, Unlicensed Armory (named); the family.
FAQ 972-976: "Yes." / "You can save any unit that meets the description in the replacement ability's condition." / "...you'll do as much as you can: heal the unit (if it's damaged), exhaust it (if it's ready), and recall it (if it's somewhere other than its base)." / "And yes, you exhaust the unit even if you don't recall it".
Core: no paragraph found on a unit already in base or exhausted. Grep run: `grep -n -i "heal\|recall it" ...` gives 419.1-419.3 (healing is a limited action), 460 / 460.1 "Recalls do not affect the state of the Permanent being recalled. Unless otherwise stated by the source of the Recall, Damage and statuses of a permanent will all remain unaffected by a Recall."; 3892-3899 (Replacement examples that recall). Consistent, not decisive; nothing differs.
Entries reached:
- `highlander-towering-combatant-spell-shield`: HOLDS. Step 4 "457 sends it to your BASE" and step 5 "It is exhausted until your next Awakening".
- `jinx-rebel-unlicensed-armory-repeatable-shield`: HOLDS. Step 4 "(455 -- to its base)".
- `whiteflame-last-stand-zhonyas-double-might`: HOLDS. Step 5 "healed, exhausted and recalled to your base"; the Protector attacked, so it is already exhausted and the exhaust is a no-op.
- `the-boss-showstopper-redeploy`: HOLDS. Step 2 as Q71.
- `hidden-blade-tactical-retreat-linked-instruction-draw`: HOLDS. Step 7 "The unit is at your base, exhausted".
- `cruel-patron-zhonyas-cost-paid-without-the-death`: HOLDS. Step 6 "at your base and exhausted"; the ruling means it is exhausted even if it had already been at base.

### Q73. Cruel Patron's additional cost when the death is replaced (FAQ 978)
Cards: OGN-208 Cruel Patron (the family: Zhonya's Hourglass etc.).
FAQ 982-984: "Yes." / "You made the decision to pay the cost and took the action to pay it." / "What happened after that doesn't matter."
Core 357.2.a: "Costs that are replaced with other events by replacement effects are still considered paid. Example: A player plays Cruel Patron, which says "As an additional cost to play me, kill a friendly unit." They also control Zhonya's Hourglass ... The cost is considered paid, and the player can continue playing Cruel Patron." AGREES (07-16: 357.2.a, same words).
Entries reached:
- `cruel-patron-zhonyas-cost-paid-without-the-death`: HOLDS. Step 6 "357.2.a: the cost is still considered paid, so Cruel Patron resolves."
- `wraith-of-echoes-cruel-patron-sacrifice-body`: NOT TOUCHED. Step 3 kills a spent body with no replacement card on the board; step 4 "That death is the first friendly death of your turn, so Wraith of Echoes draws you 1" would simply not fire if a Zhonya's were present (the trigger needs a death), and the entry does not use one.

### Q74. Hidden Blade when a replacement saves the unit (FAQ 986)
Cards: OGN-213 Hidden Blade; OGN-242 Baited Hook in the closing comparison.
FAQ 990-993: "Yes." / "Hidden Blade attempts to kill a unit, then says that "its controller" draws 2." / "Even if the unit doesn't die, it's still on the board and information about its controller is still available, so that player draws 2." / "This is different from Baited Hook, which requests information about "the killed unit," and can't find any information if no unit was actually killed."
Core 359.3.e.14.b: "If the Game Action performed in an earlier linked instruction is Negated, this will not affect the later linked instruction, unless the later linked instruction directly references the Game Action being performed. An instruction is Negated if the event its execution generates is replaced or skipped, ... Example: Hidden Blade reads "Kill a unit at a battlefield. Its controller draws 2." ... The later linked instruction doesn't reference an action directly, so it will execute even if the kill action of the earlier linked action is negated." and the Baited Hook example (line 3534-3540: "Because the friendly unit is no longer a legal target, it can't be killed and its Might is treated as null."). AGREES (07-16 has the same 359.3.e.14.b; the entry cites it).
Entries reached:
- `hidden-blade-tactical-retreat-linked-instruction-draw`: HOLDS. Step 5 "Tactical Retreat REPLACES the death", step 6 "359.3.e.14.b: the second instruction ... does not reference the kill action, so it executes. You draw 2." Same answer as the FAQ.
- `renata-time-warp-ekko-refresh`: NOT TOUCHED. Step 4 kills Ekko with no replacement.
- `katarina-reckless-hidden-blade`: NOT TOUCHED. Step 5 "its controller draws 2": a plain kill, no replacement.
- `baited-hook-sprite-queen-free-unit`: HOLDS. Step 5 reads the Might ceiling off the Sprite the Hook actually killed (step 4); the line contains no replacement.
- `vanguard-helm-baited-hook-buff-ladder`: HOLDS. Step 4 reads "the corpse at PRINTED Might" of an actually killed unit.
- `baited-hook-galio-printed-might-fetch`: HOLDS. Step 4 "Read the ceiling off the CORPSE: he is in the trash"; Galio has no replacement effect.

### Q75. Healing damage at the end of combat; Garen, Commander (FAQ 997)
Cards: OGS-013 Garen, Commander; also named: Captain Farron OGN-015, Taric, Protector OGN-074, Darius, Executioner OGN-243.
FAQ 1002-1003: "No." / "Under the revised rules, combat damage is dealt, any units with lethal damage on them are killed, and then units are immediately healed of all damage before lethal damage is checked again."
FAQ 1007-1008: "This means that if one of your units that died was providing a Might boost to other units, they're healed of any damage before losing that Might boost." / "This is a change from previous rulings that impacts cards including Captain Farron; Taric, Protector; Garen, Commander; and Darius, Executioner."
Core 468.1.a.1 "Insert "3c. Heal all Units."" (inside a Combat Special Cleanup, 468.1.a); 323.4 "3a. All Units that have Lethal Damage marked on them are killed and placed in their owners' Trash."; 143.3.b.2 "During a Combat Cleanup."; 322 "If an event occurs during a Cleanup that qualifies for a Cleanup, another Cleanup will occur immediately after the first completes". AGREES (07-16: 466.1.a.1, same text; so 07-16 entries read the same).
Entries reached (each uses a named card; none states what happens to a damaged unit after its aura source dies in combat):
- `garen-fiora-malzahar-facebreaker-recruits` (OGS-013): NOT TOUCHED. Step 3 "Facebreaker on Garen and the defender" stuns both, so no combat damage is dealt; Garen survives and goes home (step 5).
- `lucian-gunslinger-farron-blood-rush-assault-as-damage` (OGN-015): NOT TOUCHED. Step 6 "Lucian fights that combat at Might 8" reads Might at the damage step; Farron's death comes after damage is dealt.
- `taric-block-stalwart-poro-shield-stack` (OGN-074): NOT TOUCHED. Step 6 forces the damage onto the [Tank] bodies first; the ruling only protects a Poro that lost Taric's [Shield] after damage, and no step claims such a Poro dies.
- `caitlyn-taric-backline-last-assignment` (OGN-074): NOT TOUCHED. Step 4 "An attack that cannot pay for the whole garrison never legally reaches her" is about assignment, before any death.
- `darius-executioner-vanguard-captain-legion-clause-boundary` (OGN-243): NOT TOUCHED. Step 5's sweeper is a spell (1 damage from Flurry of Blades) and Darius dying "in that combat" is at a different battlefield from the Recruits.
- `leblanc-zilean-reflection-doubling` (OGN-243): NOT TOUCHED. Step 3 uses Darius's +1 Might for a hold or a Grand Plaza count, with no combat.
- `darius-trifarian-thrill` (OGN-027): NOT TOUCHED. Name match only: OGN-027 Darius, Trifarian is a different card ("give me +2 Might this turn", no aura).

### Q76. Kog'Maw's Deathknell and healing (FAQ 1010)
Cards: OGN-190 Kog'Maw, Caustic.
FAQ 1014-1018: "After." / "Under the revised rules, all damage currently on units will be healed before Kog'Maw's Deathknell ability resolves." / "This does mean, however, that any units that survive his Deathknell will still have 4 damage on them after combat, and you can use a spell or another combat to finish them off." / "This is a change from previous rulings.."
Core: 468.1.a.1 and 320 "While a Cleanup is occurring, Chain Items cannot be Finalized or Resolved." (320.1: "...Finalized Items cannot be executed"). The Deathknell is placed on the chain after the cleanup that heals (383.2.c.3.a), so AGREES by those two; no paragraph names Kog'Maw (grep -i "kog" gives only the tag list, line 7433).
Entries reached:
- `blade-kogmaw-karthus-wipe`: NOT TOUCHED. Step 3 kills Kog'Maw as the Blade's [Equip] cost, and step 4 resolves three Deathknells; his death is not by combat damage, so no combat heal precedes it. Step 5 "Twelve damage is marked on each of them" is unchanged.


### Q77. What counts as "spell and ability damage?" (Unyielding Spirit, line 1024)

Cards: `OGN-145 Unyielding Spirit`. Ruling: the phrase covers damage dealt by spells and abilities, not damage other objects deal as a result of them. Errata announced.

> line 1027: "“Spell and ability damage” on Unyielding Spirit is meant to encompass damage dealt by spells and abilities, but not damage dealt by other things as a result of spells or abilities."
> line 1028: "It will receive errata to clarify this."
> line 1036 (revised text): "Prevent all damage that would be dealt this turn by spells and abilities."

Core 2026-10-09 418.6.b.3: "When a spell or ability specifies a Unit as the source of the Damage for the Deal action, it is not in addition to the spell or ability that instructed it." AGREES (same text at 07-16 417.6.b.3). The Core has no paragraph on the card's phrase itself: `grep -n -i "unyielding" data/Riftbound-Core-Rules-2026-10-09.txt` prints nothing.

Errata check: `data/errata.json` has no OGN-145 entry. Current `cards.json` text: "Prevent all spell and ability damage this turn." The revised text is NOT carried (data finding, see Part 3).

Entries reached: `unyielding-spirit-challenge-unit-damage` (OGN-145). HOLDS: step 1 "the 417.6.b.3 family — spells whose damage is dealt by the chosen units" and step 5 "your own Challenge-family removal, being unit damage, is untouched" are the FAQ's reading. Loose, not broken: step 5 and the card paraphrase "All spell and ability damage is prevented" use the old unerrata'd wording; the meaning is the same.

### Q78. So... what does this card do? (Unyielding Spirit, line 1038)

Cards: `OGN-145 Unyielding Spirit`, `OGN-024 Void Seeker`, `OGN-250 Stormbringer`, `OGN-076 Yasuo, Remorseful`, `OGN-128 Challenge`, `OGN-260 Last Breath`, `OGN-149 Carnivorous Snapvine`. Ruling: damage a spell or ability deals with no named source is stopped; damage where the spell or ability names a unit as the dealer is not.

> line 1049: "If a spell or ability instructs a particular object to deal damage, including the card the ability is on, then that object is dealing the damage, not the spell or ability."
> line 1050: "So Unyielding Spirit does stop damage from Void Seeker, Stormbringer, or Yasuo, Remorseless, but does not stop damage from Challenge, Last Breath, or Carnivorous Snapvine."

Core 2026-10-09 418.6.a: "If a game effect does not specify a source, the game effect describing the Deal action is the source. Example: Void Seeker is a spell that reads “Deal 4 to a unit at a battlefield. Draw 1.” The damage that Void Seeker instructs you to deal is dealt by Void Seeker." and 418.6.b.3 (above, with the Challenge example). AGREES; the Core does not say which spells Spirit stops (that is the card's wording), only who deals the damage. Same at 07-16 (417.6.a, 417.6.b.3). Note "Yasuo, Remorseless" in the FAQ is the card named "Yasuo, Remorseful" in `cards.json` (OGN-076): Yasuo's own text "deal damage equal to my Might to an enemy unit here" names no other dealer, so Spirit stops it.

Entries reached:
- `unyielding-spirit-challenge-unit-damage` (OGN-145, OGN-128): HOLDS. Step 2 casts Challenge, step 5 "your own Challenge-family removal, being unit damage, is untouched". Exactly the FAQ's "does not stop damage from Challenge".
- `carnivorous-snapvine-rampage-tank-bypass` (OGN-149): HOLDS. Step 2 "makes that unit damage rather than spell damage ... a spell-and-ability fog does not stop it".
- `last-breath-beast-below-unforgiven-unit-damage-ready` (OGN-260): NOT TOUCHED. Step 3 "deals 8 to an enemy unit" makes no claim about Spirit or prevention; its citation 417.6.b.3 is the same rule the FAQ confirms.
- `heisho-challenge-deflect-off` (OGN-128): NOT TOUCHED. No prevention in the line.
- `vex-cheerless-void-seeker-combat-discount` (OGN-024): NOT TOUCHED. Void Seeker's damage is stopped by Spirit, but no step involves Spirit or any prevent.
- `confront-vi-stormbringer` (OGN-250): NOT TOUCHED. Step 4 "deals her whole Might to every enemy unit" is spell damage per the FAQ; no step involves prevention.
- `yasuo-remorseful-svellsongur-nasus-conquer` (OGN-076): NOT TOUCHED. Step 3 "each dealing 6" is ability damage per the FAQ; no step involves prevention.

### Q79. What does it mean to "kill a unit with a spell?" (Immortal Phoenix, line 1054)

Cards: `OGN-037 Immortal Phoenix`, `OGN-213 Hidden Blade`, `OGN-024 Void Seeker`, `OGN-023 Unlicensed Armory`, `OGN-209 Cull the Weak`, `OGN-128 Challenge`, `OGN-095 Stupefy`, `OGN-043 Charm`, `OGN-294 Trifarian War Camp`, `OGN-172 Rebuke`, `OGN-151 Lee Sin, Centered`. Ruling: the trigger fires right after a spell you control resolves if (1) it instructs you to kill a unit and that unit goes to the trash, or (2) it instructs you to deal damage to a unit and the unit goes to the trash in the Cleanup right after the resolution. Everything else (damage marked earlier, Might lowered, a unit dealing the damage via Challenge, another player's spell, a replaced or prevented death) does not count.

> line 1060: "“When you kill a unit with a spell” triggers immediately after a spell you control resolves if either of the following is true:"
> line 1064: "1. That spell instructs you to kill a unit during its resolution, and that unit is put into the trash this way."
> line 1066: "2. A spell instructs you to deal damage to a unit during its resolution, and that unit is put into the trash during the cleanup immediately following that spell’s resolution."
> line 1070: "In all cases, the unit has to actually die—if that death is replaced by a card like Unlicensed Armory, then you didn’t kill a unit with a spell."
> line 1082: "* You use a spell to mark damage on a unit and the unit dies later in the turn, even if that damage later became lethal damage for any reason."

Core 2026-10-09 429.5.c: "When one or more Units is killed due to a Cleanup, that kill action is attributed to the spell or ability that resolved immediately prior to that Cleanup that dealt damage to the Unit or Units." 429.5.b: "A spell or ability that contains a Kill instruction is responsible for Killing the Unit or Gear." 412.6: "Some Game Effects may check if a player has performed a Game Action “with” a Game Object. In order to do so, the Game Action must be attributed to the spell or ability of that Game Object if necessary, the player must control that spell or the ability of that Game Object, and the player must be responsible for the Game Action." 418.6.b.3 puts Challenge's damage on the units, not the spell. AGREES on every listed case (a Challenge, a Stupefy, a Charm or a Rebuke deals no damage itself, so 429.5.c attributes nothing to it; another player's spell fails 412.6's "you control" and "responsible"). The Core is silent on the Stupefy/Charm/Rebuke Might-lowering cases by name: `grep -n -i "lower\|stupefy" data/Riftbound-Core-Rules-2026-10-09.txt` finds no attribution paragraph, but the 429.5.c text excludes them by its own words. 07-16 has the same text at 428.5.b, 428.5.c, 411.6.

Entries reached (the three that use Immortal Phoenix, then the rest):
- `death-from-below-recurring-kill` (OGN-037, UNL-186): HOLDS. Step 4 "Each kill also satisfies Immortal Phoenix's trigger (429.5.b)": Death from Below's "Kill a unit at a battlefield" is case 1.
- `immortal-phoenix-falling-star-cleanup-attribution` (OGN-037, OGN-029): HOLDS. Steps 3-5: Falling Star "Deal 3 to a unit." twice, "Nothing dies yet ... At that Cleanup both units die and 428.5.c attributes both kills to Falling Star": case 2 word for word. Step 7 "428.5.c.2 attributes a Combat Cleanup's kills to the units" agrees with the FAQ's Challenge bullet.
- `shakedown-immortal-phoenix-reaction-add-at-finalization` (OGN-033, OGN-037): HOLDS. Step 3-4 "Shakedown resolves and deals 6 ... 143.2.a kills the body in the following Cleanup ... 428.5.c attributes that kill to Shakedown": case 2. Condition in step 3 ("If the opponent takes the damage") is the branch that dies; if they give two cards, no kill and no trigger, as the entry already says.
- `renata-time-warp-ekko-refresh`, `katarina-reckless-hidden-blade` (OGN-213 Hidden Blade): NOT TOUCHED. Hidden Blade is the FAQ's "direct kill" case, but neither entry has a "kill a unit with a spell" payoff; Katarina triggers on hiding and playing face down.
- `hidden-blade-tactical-retreat-linked-instruction-draw` (OGN-213): NOT TOUCHED. Step 5 has Tactical Retreat replace the death (the FAQ's "you didn't kill a unit with a spell" case), but the entry claims no kill attribution, only the draw 2 (step 6, 359.3.e.14.b).
- `jinx-rebel-unlicensed-armory-repeatable-shield` (OGN-023): NOT TOUCHED. Armory replacement (step 4) is the FAQ's example, but Jinx's payoff is the discard (step 3), not a kill.
- `cull-the-weak-loyal-poro` (OGN-209): NOT TOUCHED. The FAQ's Cull the Weak bullets concern a "kill with a spell" trigger; the entry has none (step 4 is a Deathknell draw).
- `vex-cheerless-void-seeker-combat-discount` (OGN-024): NOT TOUCHED. Step 5 "143.2.b kills anything up to 4 Might" is case 2, but no payoff reads "kill with a spell".
- Stupefy entries `garen-fiora-malzahar-facebreaker-recruits`, `jae-medarda-choose-draw`, `scorn-of-the-moon-showdown-energy`, `prodigal-explorer-two-choices-draw`, `abandoned-hall-stupefy-swing` (OGN-095): NOT TOUCHED. They use Stupefy for the -1 Might and the draw; none uses a kill payoff.
- Charm entries `charm-evacuate-conquer`, `charm-nasus-evacuation-conquer`, `teemo-strategist-rabadons-deathcrown-bonus-kill`, `mystic-reversal-charm-free-reaim` (OGN-043): NOT TOUCHED. Charm moves units; the FAQ's point about Charm lowering Might at Trifarian War Camp matters only for a "kill with a spell" payoff, which none has. (Teemo's "bonus kill" is deathcrown Bonus Damage, not an attribution.)
- `trifarian-war-camp-illaoi-tentacles` (OGN-294): NOT TOUCHED. No kill payoff; step 5 only reads Tentacle Might.
- `draven-rebuke-bloodless-combat`, `marai-spire-syndra-granted-repeat-discount` (OGN-172 Rebuke): NOT TOUCHED. Rebuke returns defenders, no kill payoff.
- `pit-rookie-lee-sin-centered-buffed-garrison` (OGN-151): NOT TOUCHED. The FAQ names Lee Sin only as an example of a recall lowering a buffed unit's Might; the entry (step 4, "a continuous modifier") has no kill payoff.
- `heisho-challenge-deflect-off` (OGN-128): NOT TOUCHED. Challenge with no kill payoff.

### Q80. Can Immortal Phoenix return if it is the unit that was killed? (line 1097)

Cards: `OGN-037 Immortal Phoenix`, `OGN-213 Hidden Blade`. Ruling: Yes.

> line 1101: "Yes."
> line 1102: "Triggers like this are evaluated immediately after the event that takes place, at which point Phoenix is in the trash."

Core 2026-10-09 383.2.c.1 example: "Immortal Phoenix says “When you kill a unit with a spell, you may pay [1][C] to play me from your trash.” This ability triggers if Immortal Phoenix is in your trash immediately after you kill a unit with a spell, even if the unit you killed with a spell was that Immortal Phoenix." AGREES (identical at 07-16, 383.2.c.1).

Entries reached:
- `death-from-below-recurring-kill` (OGN-037): HOLDS. Step 1 "Kill a unit at a battlefield — yours or theirs" allows the Phoenix itself; the entry's notes already say 383.2.c.1's worked example is that case.
- `immortal-phoenix-falling-star-cleanup-attribution`: NOT TOUCHED. Step 1 has the Phoenix already in the trash; the kills are enemy bodies.
- `shakedown-immortal-phoenix-reaction-add-at-finalization`: NOT TOUCHED. Step 1 same: Phoenix already in the trash.
- Hidden Blade entries `renata-time-warp-ekko-refresh`, `katarina-reckless-hidden-blade`, `hidden-blade-tactical-retreat-linked-instruction-draw`: NOT TOUCHED (no Phoenix).

### Q81. Void Gate with damage at the Gate and elsewhere (line 1106)

Cards: `OGN-296 Void Gate`. Ruling: Bonus Damage applies only to damage dealt to units at Void Gate. Errata announced; Bonus Damage fully defined in the rules.

> line 1108: "The Bonus Damage from Void Gate is only for damage being dealt to units at Void Gate."
> line 1109: "It will receive errata to clarify this."
> line 1118 (revised text): "Spells and abilities deal 1 Bonus Damage to units here."

Core 2026-10-09 715.2: "If the Deal action has multiple targets, the amount of Damage dealt to each target is increased by Bonus Damage individually and separately." 715.4.a example: "A unit has prevent 3 applied to them. The unit is located at the Void Gate battlefield. An opponent targets the unit with Hextech Ray. Hextech Ray deals 4 damage to the unit, including the Bonus Damage from Void Gate, which the prevent effect will prevent 3 of. The unit takes 1 damage." AGREES; the Core has no paragraph restricting Gate's bonus to units here: `grep -n -i "void gate" data/Riftbound-Core-Rules-2026-10-09.txt` prints only the 715.4.a example. The restriction is in the revised card text. Same at 07-16 (715.2, 715.4.a, 712-715).

Errata check: `cards.json` OGN-296 text is "Spells and abilities deal 1 Bonus Damage to units here. (Each instance of damage the spell deals to a unit here is increased by 1.)". The revised text is already carried; `data/errata.json` has no OGN-296 entry (the build text is already revised).

Entries reached:
- `void-gate-bellows-breath` (OGN-296, SFD-080): HOLDS. Step 2 "choose up to three units at Void Gate" and step 3 "Each of the three takes 1 from the spell and 1 more from the Gate (715.2)": all targets are at the Gate, so every instance gets the bonus. Bellows Breath's text "Deal 1 to up to three units at the same location" means the three are at one location, so the mixed case cannot arise.
- `void-gate-ki-barrier-prevent-counts-bonus-damage` (OGN-296, VEN-126): HOLDS. Step 3 "add 1 per Deal action it will perform into the Gate (715.2, 715.4.a)": "into the Gate" is the FAQ's restriction. Step 5 (combat damage from units) is untouched.


### Q82. Darius played as the second card of the turn (FAQ line 1126)
Cards: `OGN-027 Darius, Trifarian` ("When you play your second card in a turn, give me +2 [M] this turn and ready me.").
> 1128 Yes, this works.
> 1129 Triggers like this are evaluated immediately after the event that takes place, at which point Darius is on the board.

Core: AGREES. C10 383.2.c: "The Condition of a Trigger is evaluated after a potentially inciting event has been processed, unless the event the Condition checks is the source of the triggered ability leaving the board." and C10 420.4.a: "Any such triggered abilities trigger when the act of playing the card has been completed by the resolution of the card." (C07 419.4.a, same words.)
Entries:
- `darius-trifarian-thrill` HOLDS. Darius is already on a battlefield (step 1), Thrill is card one (step 2), the unit it plays is card two: step 3 "That play is your second card", step 4 "Darius triggers: +2 Might this turn and ready me". The note says the walk declines the version where Thrill replays Darius himself; the FAQ now answers that case (yes), but the entry does not use it.

### Q83. Darius played as the third card, or another card after him (FAQ line 1131)
Cards: `OGN-027 Darius, Trifarian`.
> 1136 No.
> 1137 If Darius isn't present immediately after you play your second card, he won't trigger that turn.

Core: AGREES, same 383.2.c as Q82 (evaluation happens after the inciting event, so a Darius who is not yet on the board then never sees it).
Entries:
- `darius-trifarian-thrill` NOT TOUCHED. The entry has Darius on the board before the first card; step 1 "nothing played yet this turn". It never plays him as card three.

### Q84. Hallowed Tomb returning another copy of the Chosen Champion (FAQ line 1141)
Cards: `OGN-281 Hallowed Tomb` ("When you hold here, you may return your Chosen Champion from your trash to your Champion Zone if it is empty.").
> 1144 You can return another copy of the same card.
> 1147 Because of this, the updated rules treat all copies of the card you designated as your Chosen Champion as interchangeable.

Core: AGREES. C10 103.3.a.3: "A player's Chosen Champion is both the specific card chosen for this slot during Deck Building and also any Champion Unit with the same name as the specific card selected for this specific slot during the course of play." (C07 103.2.a.3, same words.)
Entries:
- `hallowed-tomb-leblanc-shadows-call` HOLDS. Step 1 puts LeBlanc in the Chosen Champion slot, step 6 returns "her from the trash to the empty Champion Zone". The ruling only widens which copy may come back; the entry's copy qualifies either way.

### Q85. Hallowed Tomb and a different card with the same champion tag (FAQ line 1149)
Cards: `OGN-202 Jinx, Rebel` (example Chosen Champion), `OGN-030 Jinx, Demolitionist` (example target); the ruling is on `OGN-281 Hallowed Tomb`.
> 1154 No.
> 1155 You can only get back a card with the exact full card name of the one you chose at the start of the game.

Core: AGREES with 103.3.a.3 (same name only). The Jinx tag example is C10 103.3.a.2 ("Jinx, Rebel or Jinx, Demolitionist" both fit the tag for the slot).
Entries:
- `hallowed-tomb-leblanc-shadows-call` HOLDS. Step 6 returns the same-named LeBlanc, no tag-matching substitute.
- Jinx entries (`flame-chompers-discard-recursion` for OGN-030; `get-excited-flame-chompers-jinx`, `minah-ride-the-wind-mutual-discard`, `jinx-rebel-discard-event-ready`, `jinx-rebel-square-up`, `jinx-rebel-lunar-boon-reaction`, `jinx-rebel-unlicensed-armory-repeatable-shield`, `jinx-rebel-zaun-warrens-free-outlet` for OGN-202): NOT TOUCHED. The Jinxes are named only as the example in the Tomb ruling; none uses Hallowed Tomb or a Chosen Champion return.

### Q86. Karma and recycling runes (FAQ line 1159)
Cards: `OGN-235 Karma, Channeler`.
> 1161 No.
> 1162 When the text of Riftbound cards refers to "cards," it means Main Deck cards only.

Core: AGREES. C10 052: "Card, when written in card effects, is shorthand for "Main Deck card." Runes, legends, and battlefields are not considered cards when executing the abilities and effects of game objects." Also 417.1.a/b ("Main Deck cards are Recycled to the Main Deck." / "Runes are Recycled to the Rune Deck.").
Entries (all HOLD; none counts a rune recycle as a trigger):
- `karma-lux-recycle-buff-army` HOLDS. Step 3: "recycling an exhausted rune. 417.1.b / 161.2.b send it to the Rune Deck, so Karma does not trigger." This is the ruling.
- `sett-kingpin-karma-army-might-wall` HOLDS. Step 2 runs the lux pass and counts one buff per pass; it inherits karma-lux step 3.
- `gemcraft-karma-herald-buff-faucet` HOLDS. Step 3 recycles "the looked-at card to the Main Deck".
- `karma-ornn-hold-recycle-buff` HOLDS. Step 4 "recycle the rest to the Main Deck".
- `karma-forgotten-library-spell-buff` HOLDS. Step 5 "one recycle to your Main Deck".
- `karma-ravenbloom-defend-buff` HOLDS. Step 6 "recycle it ... to the bottom" of the Main Deck.
- `karma-double-trouble-repeat-two-buffs` HOLDS. Steps 3 and 5 recycle Main Deck cards.
- `karma-divine-judgment-wipe-buff` HOLDS. Step 4 sends "the runes to the Rune Deck" and step 5 has Karma fire once "for your own recycle only", which matches the ruling.

### Q87. Karma and recycling into another player's Main Deck (Sabotage) (FAQ line 1165)
Cards: `OGN-235 Karma, Channeler`; `OGN-156 Sabotage` (the named example).
> 1167 No.
> 1168 The updated rules will clarify that regardless of who is instructed to do the recycling in card text, players always recycle their own cards.
> 1169 To reflect this, Karma is receiving errata.

Core: AGREES. C10 417.1.c: "Each player Recycles cards to their own Main Deck and Rune Deck, regardless of which player is instructed to perform the Recycle action." (C07 416.1.c, same words.)
Errata (data finding): FAQ 1171-1181 revised text vs cards.json. The ability sentence is identical ("When you recycle one or more cards to your Main Deck, buff a friendly unit."). The reminder differs: FAQ "(If it doesn't have a buff, it gets a +1 [M] buff.)" against cards.json "(If it doesn't have a buff, it gets a +1 :rb_might: buff. Runes aren't cards.)". So the rule words are carried; the extra "Runes aren't cards." sentence in cards.json is not in the FAQ's revised text.
Entries:
- `decree-sabotage-hand-strip` HOLDS. Step 3 "recycle their best non-unit card": the card goes to their own Main Deck (the notes call it "a delay rather than a removal"), which is what 417.1.c says.
- `karma-lux-recycle-buff-army` HOLDS. Step 2's "recycle up to 4 cards from trashes" recycles the player's own Forge, Shadow's Call and Sacrifice; an opponent's card would go to their deck and not feed Karma.
- `karma-divine-judgment-wipe-buff` HOLDS. Step 4 "417.1.c sends your cards to your Main Deck and the opponent's to theirs" and step 5 "ONCE, for your own recycle only" match the ruling.
- `sett-kingpin-karma-army-might-wall`, `gemcraft-karma-herald-buff-faucet`, `karma-ornn-hold-recycle-buff`, `karma-forgotten-library-spell-buff`, `karma-ravenbloom-defend-buff`, `karma-double-trouble-repeat-two-buffs`: NOT TOUCHED. Each recycles only its own Main Deck cards; nothing instructs an opponent's recycle.

### Q88. Sun Disc's ability the turn it is played, counting itself for Legion (FAQ line 1185)
Cards: `OGN-021 Sun Disc` ("[exhaust]: [Legion] - The next unit you play this turn enters ready. (Get the effect if you've played another card this turn.)").
> 1189 Yes.
> 1190 Although Legion normally requires "another" card for spells and play effects, Sun Disc's activated ability is not Sun Disc.
> 1191 On subsequent turns, you'll need to play another card to turn on Legion.

Core: no paragraph found that addresses an activated ability's Legion. The nearest wording differs on its face: C10 812.1.c "As long as a card different than the one with the Legion ability has been Finalized by you on the same turn then the Dependent Ability is Active on the card with Legion." and 812.1.b.1 "Legion is functionally short for "If you have played another card this turn, this card gains [Text]."" (C07 812.1.b.1/812.1.c same.) Greps: `grep -n -i "legion" data/Riftbound-Core-Rules-2026-10-09.txt` (812 is the only keyword section). The FAQ reads the activated ability as not being the card; the Core text does not carve that out. Left as a flagged difference, not decided.
Entries:
- `vayne-hunter-sun-disc-two-conquers` HOLDS. Step 1 plays Sun Disc "a turn early" and step 5 says "[Legion] is satisfied because Vayne was Finalized this turn (812.1.c)". The entry never leans on Sun Disc counting itself, so either reading gives the same line.

### Q89. What a "tie" is (FAQ line 1195)
Cards: none by name except `OGN-189 Kayn, Unleashed` (as an example of a unit ineligible for damage), and the definition feeds `OGN-227 Symbol of the Solari`.
> 1203 A combat ends in a tie if either:
> 1205 Neither player has units left at the battlefield (e.g. they all died to combat damage).
> 1207 Both players have units left at the battlefield (e.g. one or more units was ineligible to deal or receive combat damage-stunned units, Kayn, etc).
> 1212 When combat ends in a tie, all attacking units are recalled to their base and the defender retains control of the battlefield.

Core: AGREES for the both-present case; **SUPERSEDED** for the neither-present case. C10 740.3.a: "A tie occurs when there are units controlled by different players located at a battlefield where combat is taking place during the step 3d of the combat cleanup." C10 468.3.d: "There is "No Result" if units were recalled during step 3d of the Combat Cleanup, if both Players have units present during this task, or if neither player has units present during this task." 468.3.a/b match the FAQ's win/lose bullets. The FAQ's "neither has units" tie is Core's "No Result", not 740.3.a's "tie"; nothing in an entry depends on it (nothing to recall).
Entries:
- `symbol-of-solari-tie-evacuation` HOLDS. Step 3 quotes 740.3.a and has "Both sides still have units at the battlefield", the both-present tie.
- `kayn-back-alley-bar-double-move` NOT TOUCHED. Kayn is the FAQ's example of a unit that takes no damage; step 5 claims only "the damage assigned to him does nothing" and no combat result, win or conquer.

### Q90. Symbol of the Solari recalls only the units in the tie (FAQ line 1215)
Cards: `OGN-227 Symbol of the Solari`.
> 1217 No, just the units that were involved in the tie.
> 1218 It's receiving minor errata to clarify this.

Revised text (FAQ 1226): "If a combat where you are the attacker ends in a tie that would recall any of your units, recall all units at that battlefield instead." cards.json OGN-227: "If a combat where you are the attacker ends in a tie, recall ALL units instead. (Send them to base. This isn't a move. Ties are calculated after combat damage is dealt.)". NOT carried (no errata row).
Core: no paragraph found on Symbol's scope (it is card text); C10 740.3.a and 468.3.d as in Q89. AGREES in that a recall is to base without a move (C10 458 "Recalls are not Moves.").
Entries:
- `symbol-of-solari-tie-evacuation` HOLDS. Step 4 recalls "ALL units, so the enemy garrison goes to their base as well", all at that battlefield, which is the revised wording. The step does not claim units at other battlefields move.

### Q91. What Symbol of the Solari does (FAQ line 1231)
Cards: `OGN-227 Symbol of the Solari`.
> 1233 Symbol of the Solari has a replacement effect that applies to a combat if 1) you are the attacker, and 2) the combat ends in a tie because both players have units remaining.
> 1234 ... Symbol of the Solari instead causes all units at that battlefield to be recalled, leaving the battlefield open and uncontested.

Core: AGREES. C10 468.3.d.1: "If "No Result" was reached, and both players have units remaining, stage a Showdown and a Combat at this battlefield." and 468.5.b: "If there are no Units remaining here controlled by any player, the Battlefield becomes Uncontrolled." (the recall empties it, so no re-staging).
Entries:
- `symbol-of-solari-tie-evacuation` HOLDS. Step 2 attacks with two or more units into a garrison, step 4 recalls everyone, step 5 "The battlefield is now unoccupied. At the next Cleanup 323.6 takes their Control away", step 7 walks Xin Zhao into the empty battlefield. This is "open and uncontested".

### Q92. Teemo's trigger, and attack and defend triggers generally (FAQ line 1238)
Cards: `OGN-121 Teemo, Strategist`.
> 1260 Under the updated rules, attack and defend triggers trigger any time a unit becomes an attacker or defender-whether that's because combat began, because the unit was moved into combat using a spell or ability, or because the unit was played into combat somehow.
> 1261 (And yes, this means that a unit that starts in combat, moves out somehow, and then moves back can trigger these abilities twice.
> 1267 ...we're issuing errata to clarify that it only triggers once as intended, whether Teemo is played into combat or was there from the start.

Core: SUPERSEDED for the "twice" sentence; AGREES for the rest. C10 383.4.f: "Defend Triggers are Triggered Abilities that trigger when a Unit or Player gains the Defender designation for the first time during a combat." and 383.4.f.2.a: "These triggers will only have their condition checked once per combat, despite a Unit being able to gain and lose the Defender designation multiple times in the same combat." (383.4.e.2.a is the attack twin; both in C07 too.) A unit played into combat gains the designation at C10 466.2.c.3.a: "If a Unit controlled by the Attacker or Defender becomes present at this Battlefield after this moment, it will gain the Attacker or Defender designation during the Cleanup phase following the action that caused it to become present."
Errata: cards.json OGN-121 already reads "[Hidden] ... When I defend, choose an enemy unit here and reveal the top 5 cards of your Main Deck. Deal 1 to that unit for each card with [Hidden] revealed this way, then recycle the revealed cards." This equals the FAQ's revised text (1255-1258). Carried.
Entries (none uses a second trigger from leaving and re-entering combat; each fires Teemo once on the Defender designation):
- `teemo-strategist-swift-scout-hidden-flood` HOLDS. Step 5 "464.2.c.3 designates Teemo; 383.4.f fires".
- `teemo-strategist-rabadons-deathcrown-bonus-kill` HOLDS. Step 5 "464.2.c.3 designates Teemo; 383.4.f fires".
- `teemo-strategist-undertitan-mind-order-reveal` HOLDS. Step 2 "464.2.c.3.a does, in the next Cleanup, if you flip him in from face down inside the Combat Showdown"; step 3 "383.4.f fires". One trigger either way.
- `iascylla-teemo-strategist-forced-defend` HOLDS. Step 4 "464.2.c.3 designates your bodies as Defenders, so Teemo's trigger becomes Pending".
- `bandle-tree-blastcone-fae-teemo-double-hidden` HOLDS. Step 5 "he takes the Defender designation (464.2.c.3)". Step 3's "play Teemo out" is also one trigger. The "double" in the id is two hidden cards, not two triggers.

### Q93. How many targets Teemo has and when it is chosen (FAQ line 1270)
Cards: `OGN-121 Teemo, Strategist`.
> 1272 Teemo has only a single target, an enemy unit, chosen when his triggered ability is placed on the chain.
> 1273 That ability will deal a variable amount of damage to that unit based on how many units with Hidden you reveal.

Core: AGREES. C10 355.14.b: "The Targets are chosen when the spell or ability is finalized on the chain." and C10 715.4's example has the Rabadon's Deathcrown Teemo reveal five cards and "reveals no cards with Hidden" so "no deal action is performed". 
Entries:
- `teemo-strategist-swift-scout-hidden-flood` HOLDS. Step 5 "deal 1 per [Hidden] revealed to the dragged unit".
- `teemo-strategist-rabadons-deathcrown-bonus-kill` HOLDS. Step 6 "deal k + 3 to the chosen unit ... If k is 0, deal nothing"; one chosen unit, one deal. The note's refusal to claim the bonus per unit is consistent.
- `teemo-strategist-undertitan-mind-order-reveal` HOLDS. Step 5 "Deal 1 per [Hidden] revealed to the chosen unit". LOOSE: step 3 puts the choice at resolution ("340.1 resolves it first. Choose an enemy unit there and reveal the top 5"); the FAQ and 355.14.b put the choice at placement on the chain. The unit and the arithmetic are the same.
- `iascylla-teemo-strategist-forced-defend` HOLDS. Step 6 "Choose the dragged unit, reveal the top 5 ... deal it 1 for each [Hidden] card revealed" (the dragged unit is the only enemy there).
- `bandle-tree-blastcone-fae-teemo-double-hidden` HOLDS. Step 5 "dealing 1 to a chosen enemy unit per [Hidden] card among them".

### Q94. Which cards count for Teemo (FAQ line 1276)
Cards: `OGN-121 Teemo, Strategist`; `OGN-167 Ember Monk`; `OGN-018 Noxus Saboteur`.
> 1280 Teemo counts cards that have the Hidden keyword, but not cards that mention Hidden but don't actually have it.
> 1281 Ember Monk and Noxus Saboteur do not have the Hidden keyword.

Core: AGREES. C10 811.5: "Hidden, and whether or not a card has Hidden, is a characteristic of the card and may be checked or referenced by other Game Effects." and 811.5.a: "This is true as long as the card is not facedown. A facedown card is not a card with Hidden."
Entries:
- `teemo-strategist-swift-scout-hidden-flood` HOLDS. Its census counts "Hide now for" (39) and names OGN-018 among cards that mention the keyword without carrying it. LOOSE: that note lists four mention-only cards (OGN-018, OGN-107, OGN-263, OGN-264) and does not list OGN-167 Ember Monk, whose text also contains "[Hidden]"; the 39 count excludes it anyway.
- `teemo-strategist-rabadons-deathcrown-bonus-kill` HOLDS. Step 6 "If k carry [Hidden]".
- `teemo-strategist-undertitan-mind-order-reveal` HOLDS. Step 5 "[Hidden] revealed".
- `iascylla-teemo-strategist-forced-defend` HOLDS. Step 6 "each [Hidden] card revealed".
- `bandle-tree-blastcone-fae-teemo-double-hidden` HOLDS. Step 5 "per [Hidden] card among them".
- `black-market-broker-ember-monk-hidden`, `ember-monk-edge-of-night`: NOT TOUCHED. They use Ember Monk's own "play a card from [Hidden]" trigger; no Teemo.
- `ember-monk-teemo-scout-facedown-wall`: NOT TOUCHED. The Teemo is OGN-197 Teemo, Scout, which has no reveal count.
- `warden-saboteur-hidden-lock`: NOT TOUCHED. Noxus Saboteur is used for its "can't be revealed here" text, not as a Hidden card.

### Q95. Wraith of Echoes on its own death (FAQ line 1285)
Cards: `OGN-118 Wraith of Echoes`.
> 1287 No.
> 1288 Units don't "see" themselves die unless they have an ability such as Deathknell that explicitly allows them to.
> 1289 For clarity, we are issuing an errata that adds the word "another" to Wraith of Echoes.

Core: AGREES. C10 383.2.c.2: "A Game Object will not be able to successfully evaluate its Trigger Condition, however, if it leaves the zone that its Trigger is active from at the same time that its Trigger is satisfied." C10/C07 383.1.b's worked example already prints the revised wording: "Wraith of Echoes reads "The first time another friendly unit dies each turn, draw 1.""
Errata (data finding): revised (FAQ 1297) "The first time another friendly unit dies each turn, draw 1." cards.json OGN-118: "The first time a friendly unit dies each turn, draw 1." NOT carried; `data/errata.json` has no row for OGN-118.
Entries:
- `malzahar-wraith-centaur-sacrifice` HOLDS. Step 3 kills the Sprite token, step 4 "The death fires both watchers"; the dying unit is another unit.
- `wraith-of-echoes-cruel-patron-sacrifice-body` HOLDS on its steps (step 3 "killing that body", step 4 "the first friendly death of your turn" is another unit). LOOSE note: the entry's notes say "the printed text carries no 'another', unlike the rules' paraphrase, so the Wraith's own death pays". The FAQ and 383.2.c.2 say it does not. No step uses it.

### Q96. Wraith of Echoes and units that die at the same time as it (FAQ line 1299)
Cards: `OGN-118 Wraith of Echoes`; `OGN-123 Unchecked Power` (the example).
> 1301 No.
> 1302 Units that die also don't "see" anything else that dies at the same time they do.

Core: AGREES. C10 383.2.c.2's example is the same case: "It does not trigger if Viktor and another non-Recruit unit you control die during the same game action (for instance, if they are both killed in the same Cleanup due to the damage dealt by Unchecked Power)."
Entries:
- `unchecked-power-whiteflame-one-sided-wipe` NOT TOUCHED. Unchecked Power is only the FAQ's example; the entry has no Wraith or other death watcher (uses OGN-123, OGN-082).
- `malzahar-wraith-centaur-sacrifice`, `wraith-of-echoes-cruel-patron-sacrifice-body`: NOT TOUCHED. The Wraith stays alive and watches one death at a time; no mass kill with the Wraith in it.

### Q97. First time a unit dies, two or more at once (FAQ line 1304)
Cards: `OGN-118 Wraith of Echoes`.
> 1307 Just once.
> 1308 If an ability triggers "the first time" something happens and that trigger condition is met multiple times simultaneously, you'll pick one to count as the first.

Core: AGREES. C10 383.1.b: "If an ability triggers "the [Nth] time" something happens and that trigger condition is met multiple times simultaneously, the ability's controller picks one of those instances to serve as the trigger condition. The ability triggers only once, due to the chosen condition." (C07 383.1.b same.)
Entries:
- `malzahar-wraith-centaur-sacrifice` HOLDS. Step 4 "the Wraith's first-time-each-turn trigger draws 1 (383.1.b)".
- `wraith-of-echoes-cruel-patron-sacrifice-body` HOLDS. Its note says "383.1.b caps the Wraith at ONE card however many bodies die at once"; step 4 draws 1.


### Appendix. What constitutes a target (lines 1310-1363)

Cards: `OGN-209 Cull the Weak`, `OGN-208 Cruel Patron`, `OGN-113 Malzahar, Fanatic` (all named in passing as examples), `OGN-287 Sigil of the Storm` (named; not in any entry of this chunk). No revised card text is announced in this section, so there is no errata to compare.

Ruling: an object or player is a target if it is publicly visible, chosen by you alone, and not part of a targeting restriction, cost, trigger condition, replacement effect or "must" action. Three of its examples reach this chunk:

> line 1338: First, it excludes choices that are made in whole or in part by other players, like the units killed by Cull the Weak.
> line 1339: Cull the Weak doesn’t have any targets, because you’re instructed to kill a unit as part of an instruction for all players to choose and kill a unit.
> line 1351: “Cost” excludes anything that’s listed before the colon in an activated ability or as part of an additional cost.
> line 1352: Cruel Patron’s additional cost and Malzahar’s activated ability don’t have any targets.
> line 1353: They are chosen as the card or ability is placed on the chain, but that’s because they’re costs, not because they’re targets.

Core 2026-10-09 comparison: AGREES, word for word in substance.
- 355.10.e: "It is part of a set of objects chosen in whole or in part by other players. e.g., “Each player kills a unit they control” does not target. Each player, including the one who played the spell, chooses a unit to kill as the spell or ability resolves."
- 355.10.c: "It is included only as part of a cost, trigger condition, or replacement effect. e.g., “As an additional cost to play me, kill a friendly unit” doesn’t target anything."
- 355.10.f: "It is identified in an instruction that a player “must” complete. e.g., “You must recycle one of your runes” doesn’t target anything." (the FAQ's Sigil of the Storm paragraph, lines 1362-1363)
- 355.10.d.2 agrees with FAQ line 1344 ("a spell that says “Kill an enemy unit” always targets that enemy unit, even if it’s currently the only enemy unit on the board").
- 355.10.a agrees with lines 1325-1334 (hand is not Public; "You may play a unit from your hand, ignoring its costs” does not target a unit card in your hand").
- 355.10.b agrees with lines 1348-1349.
- One wording difference, not a ruling difference: the FAQ says a "reference to 'your legend'" is not a target (line 1342); Core 355.10.g says "It is a legend “you” control." Same result. Core also adds 355.10.d.1.
- 2026-07-16 has the same 355.10.a-f (355.10.e at line 2449, 355.10.f at line 2453, 355.10.d.2 at line 2443). 355.10.g does not exist there, and its 355.10.d carries "Ready your legend" / "Ready a friendly legend" examples instead. That does not affect any entry here.

Entries reached:
- `cull-the-weak-loyal-poro` (2026-10-09): HOLDS. Step 2: "It targets nothing (355.10.e), so no Deflect Value is added" is exactly line 1339. Step 3: "each player chooses one of their own units and kills it" matches line 1338.
- `cruel-patron-zhonyas-cost-paid-without-the-death` (2026-07-16): HOLDS. Step 4: "The kill is an Active Kill under 428.1.a.1, because it is taken as a COST", and step 3's "nominate the friendly unit for the additional cost" match line 1353 (chosen as the card is placed on the chain, as a cost, not a target). Loose note: the entry never says "not a target" and never cites 355.10.c, so a reader cannot see that no Deflect tax or targeting check applies. Not broken.
- `wraith-of-echoes-cruel-patron-sacrifice-body` (2026-10-09): HOLDS. Step 3: "paying its additional cost by killing that body (203.3: the cost must be payable)". The unit is a cost, not a target. Same loose note: 355.10.c is not cited.
- Malzahar entries, Core rule 355.10.c / FAQ line 1352 "Malzahar’s activated ability don’t have any targets". The kill sits before the colon ("Kill a friendly unit or gear, :rb_exhaust:: [Action] — [Add]..."). Each entry uses it as a cost: `gutter-palace-keeper-time-warp` step 3 "Malzahar: kill Ekko, exhaust, Add 2 Power"; `sprite-fountain-malzahar-jayce` step 2 "kill the Fountain as the ability's cost"; `garen-fiora-malzahar-facebreaker-recruits` step 4 "Malzahar kills one Recruit: +2 rainbow"; `jhin-virtuoso-ekko-malzahar-vi` step 1 "Malzahar kills Ekko: +2 rainbow"; `heimerdinger-malzahar-double-power` steps 2-3 "kill a friendly unit or gear and exhaust Malzahar"; `malzahar-gate-sprite-fountain-power` step 2 "kills the Fountain as the ability's cost" (cites 429.1.a.1); `malzahar-wraith-centaur-sacrifice` step 3 "pay Malzahar's cost: kill the Sprite". All HOLD. None treats the victim as a target (no Deflect, no hexproof check, no response-fizzle), and none depends on one. Loose notes: `garen-fiora-...` step 4, `jhin-virtuoso-...` step 1 and `gutter-palace-...` step 3 say "kills" without saying "as the cost"; the reading is still the same.

## Verdicts, one line per entry

One line per verified entry the command above lists. The verdict is the strongest one any question gave the entry, in the
order CHANGES, SUPERSEDED, HOLDS, NOT TOUCHED. The parenthesis gives the reason for that verdict and then names the
questions that gave the other verdicts.

- `gutter-palace-keeper-time-warp` — HOLDS (Appendix: step 3 "Malzahar: kill Ekko, exhaust, Add 2 Power" is a cost, no target (FAQ 1352, Core 355.10.c; 355.10.c identical in 2026-07-16))
- `promising-future-force-deck` — HOLDS (Q35: step 1 "both players pick one of their top 5 and play it"; uses note already cites the 2025-10-28 errata; Q36: step 1 pick-and-play by both players; step 3 engine claim unchanged by 361-372)
- `sprite-fountain-malzahar-jayce` — HOLDS (Appendix: step 2 "kill the Fountain as the ability's cost" is a cost, no target)
- `sona-viktor-opponent-turn` — HOLDS (Q51: step 1 "ready up to 4 runes")
- `renata-time-warp-ekko-refresh` — HOLDS (Q64: step 1 hides Hidden Blade "at Ekko's battlefield", step 4 kills Ekko there; not touched by Q74, Q79, Q80)
- `dazzling-aurora-elder-dragon` — HOLDS (Q34: step 2 Elder Dragon trigger goes on the chain after the unit resolves; Q35: step 1 "reveal until a unit, banish it, play it for free, recycle the rest"; not touched by Q42)
- `garen-fiora-malzahar-facebreaker-recruits` — HOLDS (Appendix: step 4 "Malzahar kills one Recruit: +2 rainbow" is the cost, nothing relies on targeting it (loose: does not say 'as a cost'); not touched by Q75, Q79)
- `jhin-virtuoso-ekko-malzahar-vi` — HOLDS (Q2: step 5 Renata "Score 1 point" is an ability, not a Conquer, so the final-point rule does not apply; Q11: step 4 recycles already-exhausted runes for Power, as the FAQ allows; Q12: step 4 "once all twelve runes are on the board"; Q24: step 5 Renata's exhaust ability is used in the Main Phase and re-readied each time; Q25: steps 2 and 5 activate Vi between spells in the Main Phase, no showdown; Q31: step 2 draws exactly the two recycled cards (loose wording "empty deck"); Q32: step 4 channel with twelve runes out does nothing, no penalty; Appendix: step 1 "Malzahar kills Ekko: +2 rainbow" is the cost, nothing relies on targeting it (loose: does not say 'as a cost'); not touched by Q17)
- `gemdragon-henge-vi-blind-fury` — HOLDS (Q15: steps 3 and 7 count Vi and the Dragons as Mighty at 5+; Q25: steps 3, 5, 9 activate Vi in the Main Phase between spells; Q29: step 7 draws 8, no hand cap; Q30: step 1 six Dragons on the board, no unit limit; Q31: steps 7 and 9 draw exactly the cards in the deck, deck 0 and no Burn Out; not touched by Q35, Q45)
- `leblanc-zilean-reflection-doubling` — NOT TOUCHED (Q75: step 3 uses Darius's aura for a hold count, no combat)
- `pack-of-wonders-bewitching-discard` — HOLDS (Q69: step 2 returns the Spirit, a friendly unit; not touched by Q70)
- `yasuo-syren-unforgiven-point` — NOT TOUCHED (Q63: steps 1-2 move Yasuo himself, a unit you control)
- `battle-mistress-gold-refund` — HOLDS (Q58: step 2 recycle then the revealed rune's mode as the reflexive trigger)
- `pack-of-wonders-fizz-spell-recursion` — HOLDS (Q69: step 3 returns Fizz, a friendly unit; not touched by Q70)
- `death-from-below-recurring-kill` — HOLDS (Q79: step 4 "Each kill also satisfies Immortal Phoenix's trigger" is case 1 (spell kills, unit to trash); Q80: step 1 "yours or theirs" allows Phoenix itself; 383.2.c.1 example is that case)
- `ava-achiever-temporal-breach-trove-golem` — HOLDS (Q34: step 3-4 Breach lingers, Golem replay is a pending item finalized after it, then resolves at once; Q67: step 3 plays Temporal Breach from hand; Q68: step 3 Golem stays at base; "here" reaches units only)
- `ava-achiever-hostile-takeover-conquer` — HOLDS (Q34: step 3-4 Hostile Takeover is a pending spell on the chain; steps need no earlier resolution; Q67: step 3 plays Hostile Takeover from hand; Q68: step 4 target is the lone defender at the attacked battlefield)
- `nocturne-stacked-deck-cheat` — HOLDS (Q38: step 2 "his trigger applies as you look: banish him" (wording loose: the FAQ says not a triggered ability, 370.1.c.1); Q39: steps 1-4 same outcome; step 3 before step 4 is loose against the FAQ order (finish Stacked Deck first); not touched by Q40)
- `decree-sabotage-hand-strip` — HOLDS (Q87: step 3 "recycle their best non-unit card" goes to their own deck (417.1.c))
- `heimerdinger-malzahar-double-power` — HOLDS (Appendix: steps 2-3 "kill a friendly unit or gear and exhaust Malzahar" is a cost, no target)
- `charm-evacuate-conquer` — HOLDS (Q48: step 1 "(355.4 chooses the destination)"; not touched by Q79)
- `desert-call-vi-sand-soldier-plaza` — HOLDS (Q1: step 7 the Plaza's hold happens at the start of your turn; Q3: step 5 Standard Move of a ready spare; Q25: step 4 Vi activated in the Main Phase after Desert's Call resolves; Q30: step 7 "Plaza holds well past 7", no unit limit; Q31: step 5 "Main Deck is empty again and nothing burns out", the draw is exactly the one card)
- `vi-ride-the-wind-double-conquer` — HOLDS (Q1: steps 4 and 6 two Conquers on two different battlefields; Q3: step 5 Standard Move exhausting a ready Vi; Q4: step 2 "move is by effect, so nothing exhausts"; Q6: step 5 Ganking is one standard move, not an extra move; Q25: step 3 "before or after the move": LOOSE, after the move is barred if a showdown opens at the battlefield; before is legal; not touched by Q5, Q7)
- `confront-vi-stormbringer` — HOLDS (Q1: steps 5 and 6 Conquer by Control, then a second battlefield; Q3: step 6 Ganking Standard Move while ready; Q4: step 4 spell move leaves Vi ready ("She is still ready"); Q6: step 6 Ganking is the standard move between battlefields; Q25: step 3 Vi activated in the Main Phase before Stormbringer; not touched by Q7, Q78)
- `darius-trifarian-thrill` — HOLDS (Q82: step 3-4 the unit play is card two and Darius is already on the board; not touched by Q75, Q83)
- `yasuo-windrider-ride-the-wind-chain` — NOT TOUCHED (Q63: step 2 legend ability moves Yasuo himself)
- `aurora-elder-dragon-garbage-grabber` — HOLDS (Q34: step 3-4 Dragon pending then resolves at once, its play trigger follows; Q35: step 3 "banishes it and plays it ignoring its cost"; not touched by Q42)
- `yasuo-stellacorn-svellsongur-draw` — NOT TOUCHED (Q63: step 3 moves her own Stellacorn to base)
- `pack-of-wonders-treasure-trove` — HOLDS (Q69: step 2 returns Treasure Trove, a friendly gear; not touched by Q70)
- `kharox-tornado-warrior-pack` — HOLDS (Q64: steps 1-2 hidden at Kharox's battlefield, "empower something here"; Q69: step 5 returns the Tornado Warrior or the next hidden copy (facedown card at a battlefield); not touched by Q70)
- `tideturner-mega-mech-swap` — HOLDS (Q64: step 3 swap target chosen under the "explicitly restricts" exception; Q65: step 3 Mega-Mech at your base, a unit you control at another location)
- `convergent-mutation-might-transfer` — HOLDS (Q44: step 3-4 increase snapshotted and kept "for the rest of the turn" matches "This turn")
- `jae-medarda-choose-draw` — NOT TOUCHED (Q79: Stupefy (step 2) used for choice and draw only)
- `the-boss-showstopper-redeploy` — HOLDS (Q48: step 4 Showstopper buffs then moves, destination named on the card; Q71: step 2 "healed, exhausted and recalled" matches the revised replacement text; Q72: step 2 recall to base plus exhaust)
- `flame-chompers-discard-recursion` — NOT TOUCHED (Q85: OGN-030 Jinx, Demolitionist is only the Tomb ruling's example)
- `sky-splitter-volibear-free-removal` — HOLDS (Q15: step 2 Relentless Storm triggers on a 9 Might unit, "once per turn" via the exhaust)
- `ahri-foxfire-might-threshold` — HOLDS (Q53: steps 4-5 sum at current Might then kill all; reaction-gain caveat not stated (loose); not touched by Q54)
- `kayn-back-alley-bar-double-move` — HOLDS (Q3: steps 2-3 Kayn enters exhausted, readies at Awaken, then standard-moves; Q4: step 4 Ride the Wind move and ready; Q6: steps 3-4 second move comes from Ride the Wind, not from Ganking; Q9: step 5 immunity only; the entry claims no conquer; not touched by Q89)
- `malzahar-gate-sprite-fountain-power` — HOLDS (Appendix: step 2 "kills the Fountain as the ability's cost" is a cost, no target)
- `get-excited-flame-chompers-jinx` — NOT TOUCHED (Q85: Jinx, Rebel only the Tomb ruling's example)
- `minah-ride-the-wind-mutual-discard` — NOT TOUCHED (Q85: Jinx, Rebel only the Tomb ruling's example)
- `foxfire-unfloored-reduction-sweep` — HOLDS (Q53: step 4 "choose the group (355.11.a)"; reaction-gain caveat not stated (loose); not touched by Q54)
- `warden-saboteur-hidden-lock` — NOT TOUCHED (Q94: Noxus Saboteur used for "can't be revealed here", not as a Hidden card)
- `karma-lux-recycle-buff-army` — HOLDS (Q86: step 3 rune recycle goes to the Rune Deck and Karma does not trigger; Q87: step 2 recycles only its own trash cards (417.1.c))
- `sett-kingpin-karma-army-might-wall` — HOLDS (Q86: step 2 runs the lux pass, which inherits the rune step; not touched by Q87)
- `blind-fury-kennen-deck-theft` — HOLDS (Q34: step 2 stolen card is a pending item while Blind Fury reaches the trash; no step depends on the order; Q35: step 2 "banish it and play it ignoring its cost" is the revised order)
- `baited-hook-sprite-queen-free-unit` — HOLDS (Q34: step 5 fetched unit is pending while the other four recycle; nothing needs it on the board first; Q35: step 5 "Banish a unit among them with Might up to 4 and play it ignoring its cost"; Q43: step 4-5 the Hook kills the Sprite itself, nothing prevents it, "Might up to 4" read off the killed Might 3; Q74: step 5 reads Might off the Sprite actually killed in step 4)
- `possession-action-defender-flip` — NOT TOUCHED (Q63: step 5 takes control first; no Portal Rescue replay)
- `teemo-strategist-swift-scout-hidden-flood` — HOLDS (Q92: step 5 "464.2.c.3 designates Teemo; 383.4.f fires", one trigger; Q93: step 5 one dragged unit, "deal 1 per [Hidden] revealed"; Q94: census counts "Hide now for" (39) and names OGN-018 as mention-only; loose: OGN-167 not in its list of four)
- `teemo-strategist-rabadons-deathcrown-bonus-kill` — HOLDS (Q48: step 4 "(355.4 lets you choose the destination)"; Q92: step 5 "383.4.f fires", once; Q93: step 6 one chosen unit, k + 3, nothing if k is 0; Q94: step 6 "If k carry [Hidden]"; not touched by Q79)
- `teemo-strategist-undertitan-mind-order-reveal` — HOLDS (Q92: step 2-3 designation by 464.2.c.3 or 464.2.c.3.a, 383.4.f once; Q93: step 5 one chosen unit; loose: step 3 chooses at resolution, FAQ and 355.14.b at placement; Q94: step 5 "[Hidden] revealed")
- `gemcraft-karma-herald-buff-faucet` — HOLDS (Q86: step 3 recycles the looked-at card to the Main Deck; not touched by Q87)
- `portal-rescue-trove-golem-industrialist` — HOLDS (Q63: step 4 "its owner plays it to their base" is the revised wording, own Golem)
- `dark-child-inferna-off-turn-ambush` — HOLDS (Q11: step 3 taps readied runes with their Reaction ability; Q27: steps 2-3 Ambush played in a Closed State on their attack, not at end of turn; Q51: step 1 "readies up to 2 of them")
- `direwing-dune-drake-ready-attacker` — HOLDS (Q45: step 2 Dune Drake is next turn's attacker; uses note quotes the "this turn" text)
- `malzahar-wraith-centaur-sacrifice` — HOLDS (Q95: step 3-4 the dying unit is the Sprite, another unit; Q97: step 4 one draw per turn (383.1.b); Appendix: step 3 "pay Malzahar's cost: kill the Sprite" is a cost, no target; not touched by Q96)
- `draven-rebuke-bloodless-combat` — NOT TOUCHED (Q79: Rebuke (step 4) returns the defender; no kill payoff)
- `black-market-broker-ember-monk-hidden` — NOT TOUCHED (Q94: uses Ember Monk's own trigger; no Teemo)
- `charm-nasus-evacuation-conquer` — HOLDS (Q48: step 2 moves the lone unit off; destination timing not cited (loose); not touched by Q79)
- `yasuo-remorseful-svellsongur-nasus-conquer` — NOT TOUCHED (Q78: Yasuo's attack damage (step 3) is ability damage per FAQ; no prevention in the line)
- `dark-child-abandon-guaranteed-counter` — HOLDS (Q11: step 4 taps the two runes for Energy as a Reaction; Q27: step 4 casts Abandon when they cast a spell (Closed State), not at end of turn; Q51: step 3 "readies up to 2 runes")
- `blade-kogmaw-karthus-wipe` — NOT TOUCHED (Q76: step 3 Kog'Maw dies as the Equip cost, not in combat damage)
- `jinx-rebel-discard-event-ready` — NOT TOUCHED (Q85: Jinx, Rebel only the Tomb ruling's example)
- `vanguard-helm-baited-hook-buff-ladder` — HOLDS (Q34: step 2 fetched unit is pending, recycle finishes first; no dependence on order; Q35: step 2 "banish a unit of Might up to one more than the killed one, and play it for free"; Q43: step 4 the kill succeeds, killed unit read at printed Might (711); Q74: step 4 reads the killed unit at printed Might, no replacement)
- `karma-ornn-hold-recycle-buff` — HOLDS (Q86: step 4 "recycle the rest to the Main Deck"; not touched by Q87)
- `jinx-rebel-square-up` — NOT TOUCHED (Q85: Jinx, Rebel only the Tomb ruling's example)
- `katarina-reckless-hidden-blade` — HOLDS (Q64: step 5 "kills a unit at the battlefield it was hidden at (811.1.d.2)"; not touched by Q74, Q79, Q80)
- `ember-monk-edge-of-night` — NOT TOUCHED (Q94: uses Ember Monk's own trigger; no Teemo)
- `relentless-storm-grimwyrm-mighty-ramp` — HOLDS (Q11: step 5 recycle a channelled rune for 1 Power; Q12: steps 4-5 repeated channels; LOOSE: the cap of twelve is not stated; Q15: steps 1-2 Might 5 is Mighty and the trigger fires)
- `jinx-rebel-lunar-boon-reaction` — NOT TOUCHED (Q85: Jinx, Rebel only the Tomb ruling's example)
- `jinx-rebel-unlicensed-armory-repeatable-shield` — HOLDS (Q71: step 4 "heal, exhaust and recall it instead"; Q72: step 4 recall to base; not touched by Q43, Q79, Q85)
- `jinx-rebel-zaun-warrens-free-outlet` — NOT TOUCHED (Q85: Jinx, Rebel only the Tomb ruling's example)
- `sprite-queen-targon-peak-conquer-cycle` — HOLDS (Q51: step 5 "readies up to 2 runes at the end of this turn")
- `hallowed-tomb-leblanc-shadows-call` — HOLDS (Q84: step 1 and 6 same-named LeBlanc returns; copies interchangeable (103.3.a.3); Q85: step 6 returns the exact same name, no tag-matched substitute)
- `relentless-storm-ambush-mighty-off-turn-channel` — HOLDS (Q15: steps 3 and 5 Might 6 and Might 5 bodies are Mighty on the play; Q26: step 3 the Storm's use is a trigger, not an activated ability (381 limits activated only); Q27: step 2 Ambush needs a Closed State; LOOSE: the step names no window)
- `ember-monk-teemo-scout-facedown-wall` — NOT TOUCHED (Q94: the Teemo is OGN-197 Teemo, Scout, no reveal count)
- `wraith-of-echoes-cruel-patron-sacrifice-body` — HOLDS (Q95: step 3-4 another body dies; loose: note says the Wraith's own death pays; Q97: step 4 draws 1; note cites 383.1.b one card per turn; Appendix: step 3 "paying its additional cost by killing that body" is a cost, no target (loose: 355.10.c not cited); not touched by Q36, Q73, Q96)
- `vanguard-helm-kinkou-monk-buff-conservation` — HOLDS (Q51: step 2 "buff up to two other friendly units")
- `blade-dancer-tideturner-free-swap-and-ready` — HOLDS (Q64: step 3 swap target unconfined per 811.1.d exception; Q65: step 3 "a unit you control at another location")
- `karma-forgotten-library-spell-buff` — HOLDS (Q86: step 5 one recycle to the Main Deck; not touched by Q87)
- `karma-ravenbloom-defend-buff` — HOLDS (Q86: step 6 recycle to the Main Deck; not touched by Q87)
- `karma-double-trouble-repeat-two-buffs` — HOLDS (Q86: steps 3 and 5 recycle Main Deck cards; not touched by Q87)
- `karma-divine-judgment-wipe-buff` — HOLDS (Q86: step 4 runes to the Rune Deck, only cards trigger Karma; Q87: step 4-5 opponent's cards go to their deck, Karma fires once for your own recycle)
- `void-gate-bellows-breath` — HOLDS (Q81: steps 2-3 choose three units at Void Gate, each takes 1 from the Gate (715.2))
- `scorn-of-the-moon-showdown-energy` — NOT TOUCHED (Q79: Stupefy (step 5) only lowers Might and draws)
- `prodigal-explorer-two-choices-draw` — NOT TOUCHED (Q79: Stupefy (step 2) and Gust (step 3) are choices only; no kill payoff)
- `whiteflame-last-stand-zhonyas-double-might` — HOLDS (Q66: steps 1 and 5 Zhonya's hidden or played, saves a unit anywhere; Q71: step 5 "healed, exhausted and recalled"; Q72: step 5 Protector already exhausted, exhaust is a no-op)
- `taric-block-stalwart-poro-shield-stack` — HOLDS (Q64: steps 3-4 Block hidden at the garrison's battlefield, target a Poro there; not touched by Q75)
- `unyielding-spirit-challenge-unit-damage` — HOLDS (Q77: step 5 "being unit damage, is untouched" matches the FAQ reading (card text not yet erratad); Q78: steps 1, 2, 5: Challenge damage is dealt by the units, Spirit does not stop it)
- `pit-rookie-lee-sin-centered-buffed-garrison` — NOT TOUCHED (Q79: Lee Sin named only as a Might-lowering example; no kill-with-spell payoff (step 4 is a static modifier))
- `dark-child-hard-bargain-repeat-tax` — HOLDS (Q11: step 4 taps the runes for Energy as a Reaction; Q27: steps 3-4 Hard Bargain in the Closed State opened by their spell; Q51: step 2 "readies up to 2 runes")
- `abandoned-hall-stupefy-swing` — NOT TOUCHED (Q79: Stupefy (step 3) lowers Might for combat; no kill-with-spell payoff)
- `heisho-challenge-deflect-off` — NOT TOUCHED (Q78: Challenge (step 3) with no prevention in the line; Q79: Challenge (step 4) kills by unit damage; no kill-with-spell payoff)
- `trifarian-war-camp-illaoi-tentacles` — NOT TOUCHED (Q79: War Camp named for Charm's Might drop; no kill payoff in the entry)
- `the-harrowing-soulgorger-double-reanimation` — HOLDS (Q34: step 3-4 Soulgorger pending after The Harrowing finishes, resolves at once, its trigger plays the second unit)
- `vayne-hunter-sun-disc-two-conquers` — HOLDS (Q88: step 5 satisfies Legion with Vayne, never relies on Sun Disc counting itself)
- `symbol-of-solari-tie-evacuation` — HOLDS (Q89: step 3 both sides have units, 740.3.a tie; Q90: step 4 recalls all units at that battlefield, matches the revised wording; Q91: step 4-5 all recalled, battlefield open and uncontested)
- `vex-cheerless-void-seeker-combat-discount` — NOT TOUCHED (Q78: Void Seeker (step 5) is spell damage per FAQ; no prevention in the line; Q79: Void Seeker kill (step 5) is case 2 but no kill-with-spell payoff)
- `unchecked-power-whiteflame-one-sided-wipe` — NOT TOUCHED (Q96: Unchecked Power only the FAQ's example; no Wraith or death watcher)
- `peak-guardian-stand-united-hidden-garrison-pump` — HOLDS (Q64: step 5 first sentence chosen at that battlefield; Q66: step 5 buff at the battlefield, "additional +1" to every buffed friendly unit)
- `cull-the-weak-loyal-poro` — HOLDS (Appendix: step 2 "It targets nothing (355.10.e)" is FAQ line 1339; not touched by Q79)
- `ava-achiever-mischievous-marai-attacking-reinforcement` — HOLDS (Q34: step 3 location chosen at finalization, "here" still her battlefield; unit resolves at once, step 4 trigger follows; Q67: steps 1 and 3 Marai kept in hand and played from hand; Q68: step 3 "If it's a unit, play it here")
- `thousand-tailed-watcher-portal-rescue-double-shrink` — HOLDS (Q63: step 5 plays the caster's own Watcher to base (loose: "your base" vs "its owner ... their base"))
- `pack-of-wonders-rippers-bay-permanent-channel` — HOLDS (Q69: step 3 returns one of your own units at the Bay; not touched by Q70)
- `ravenborn-tome-falling-star-two-deal-actions` — SUPERSEDED (Q57: step 4 reads two separate Deal instructions, which is the current Riot text; the reflexive reading is gone with the "do this" wording; holds by Q46)
- `iascylla-teemo-strategist-forced-defend` — HOLDS (Q92: step 4 designation by 464.2.c.3, one Pending trigger; Q93: step 6 one dragged unit chosen, 1 per [Hidden]; Q94: step 6 "each [Hidden] card revealed")
- `galio-back-to-back-divining-shells-toll` — HOLDS (Q50: step 3 +2 on Galio and +2 on a second body, both chosen at play)
- `tibbers-annie-fiery-dark-child-sweep` — HOLDS (Q10: step 7 damage heals at end of turn (143.3.b.1); Q51: step 3 "readies up to 2 runes"; not touched by Q27)
- `carnivorous-snapvine-rampage-tank-bypass` — HOLDS (Q78: step 2 "a spell-and-ability fog does not stop it" matches FAQ)
- `bandle-tree-blastcone-fae-teemo-double-hidden` — HOLDS (Q92: step 5 one Defender designation, one trigger; Q93: step 5 one chosen enemy unit, 1 per [Hidden]; Q94: step 5 "per [Hidden] card among them")
- `icathian-rain-annie-ravenborn-six-deal-actions` — SUPERSEDED (Q57: steps 4-5 read six separate Deal 2 instructions, which is the current Riot text; the reflexive reading is gone with the "do this" wording; holds by Q46)
- `lucian-gunslinger-farron-blood-rush-assault-as-damage` — NOT TOUCHED (Q75: step 6 Might read at the damage step, before Farron could die)
- `caitlyn-taric-backline-last-assignment` — NOT TOUCHED (Q75: step 4 is about assignment, not post-death Might)
- `last-breath-beast-below-unforgiven-unit-damage-ready` — NOT TOUCHED (Q63: step 5 moves its own Beast; Q78: step 3 deals 8 with no claim about prevention (notes cite 417.6.b.3, which the FAQ confirms))
- `dragons-rage-discipline-reflexive-double-kill` — HOLDS (Q55: steps 3-5 move first, new Pending Item second, Discipline in the window)
- `mystic-reversal-charm-free-reaim` — HOLDS (Q48: steps 2 and 6 choose a destination with the target; not touched by Q79)
- `promising-future-time-warp-queue` — CHANGES (Q36: steps 4-5 queue order: FAQ puts the turn player's Time Warp on the chain last so it resolves first, giving [you, them*, you*, them], not [you, you*, them*, them]; holds by Q35)
- `prepared-neophyte-disintegrate-energy-threshold` — HOLDS (Q56: step 2 "3 damage, and a card if it dies" (draw is now a reflexive trigger, line unaffected))
- `immortal-phoenix-falling-star-cleanup-attribution` — SUPERSEDED (Q57: steps 3-5 read two Deal 3 instructions on the current Riot text and attribute both kills to Falling Star by 428.5.c, the 2026-07-16 number of 2026-10-09's 429.5.c; holds by Q79; not touched by Q80)
- `highlander-towering-combatant-spell-shield` — HOLDS (Q71: step 3 "heal, exhaust, recall" on a death in combat or by effect; Q72: step 4-5 sent to base, exhausted)
- `hidden-blade-tactical-retreat-linked-instruction-draw` — HOLDS (Q64: loose: step 2 should say the saved unit stands at the battlefield where the Blade was hidden; Q71: step 3 Tactical Retreat already reads heal, exhaust, recall; Q72: step 7 at base, exhausted; Q74: step 6 "You draw 2", same as the FAQ and 359.3.e.14.b; not touched by Q79, Q80)
- `targons-peak-defy-delayed-ready` — HOLDS (Q51: steps 3-5 delayed ability readies up to 2 runes at end of turn)
- `cruel-patron-zhonyas-cost-paid-without-the-death` — HOLDS (Q66: step 1 Zhonya's hidden or played, step 5 replaces a friendly unit's death; Q71: step 5 heals, exhausts and recalls; Q72: step 6 at base and exhausted; Q73: step 6 "357.2.a: the cost is still considered paid"; Appendix: steps 3-4 "nominate the friendly unit for the additional cost" / "taken as a COST" match FAQ 1353 (loose: 355.10.c not cited); not touched by Q36)
- `sona-wind-wall-condition-not-effect` — HOLDS (Q51: steps 3-4 condition at end of turn, "Up to 4 friendly runes are readied")
- `darius-executioner-vanguard-captain-legion-clause-boundary` — NOT TOUCHED (Q75: step 5 sweeper is a spell and Darius's combat is elsewhere)
- `guerilla-warfare-ava-achiever-hidden-outside-facedown` — HOLDS (Q34: step 4-5 Ava's play ignoring cost, "here" read where she stands; pending model changes no step; Q67: step 4 plays the card from hand; Q68: step 5 "here" applies to a unit payload only; not touched by Q64)
- `void-gate-ki-barrier-prevent-counts-bonus-damage` — HOLDS (Q81: step 3 "add 1 per Deal action it will perform into the Gate" matches "only for damage being dealt to units at Void Gate")
- `shakedown-immortal-phoenix-reaction-add-at-finalization` — HOLDS (Q79: steps 3-4: Shakedown deals 6, unit dies in the following Cleanup, kill attributed to Shakedown: case 2; not touched by Q80)
- `baited-hook-galio-printed-might-fetch` — HOLDS (Q34: step 5 fetched unit pending while the other four recycle; Q35: step 5 "Banish one Might 7 or smaller unit from among them and play it ignoring its cost"; Q43: step 3-4 the Hook kills Galio itself, no prevention in the entry, ceiling read off the corpse at printed 6; Q74: step 4 ceiling read off the actually killed Galio)
- `marai-spire-syndra-granted-repeat-discount` — NOT TOUCHED (Q79: Rebuke (step 4) returns defenders; no kill payoff)
- `gemcraft-seer-nocturne-vision-replacement-deploy` — HOLDS (Q38: step 3 already a Replacement Effect (370.1.b.1), matches the errata; Q39: steps 3-4 pay one rainbow Power; "no Chain Item in between" is loose, the FAQ has a pending item)
- `mystic-poro-nocturne-mono-chaos-look-package` — HOLDS (Q38: step 3 "apply his Replacement Effect (370.1.b.1)"; Q39: step 3 "Pay one rainbow Power and he arrives"; "the look IS the play" loose against the pending item)

**Totals: 95 HOLD, 33 NOT TOUCHED, 3 SUPERSEDED, 1 CHANGES** (132 entries; 293 entry–question pairs: 202 holds, 90 not touched, 1 changes before the Q57 re-reading, which moves three of those holds to superseded).

## The one CHANGES: `promising-future-time-warp-queue`

Step 4 has the opponent's Time Warp take effect first ("their Additional Turn is inserted now: the queue reads [> you > them* > them >]"). Step 5 then plays yours, which 738 inserts "immediately after the current turn, i.e. AHEAD of theirs", for `[> you > you* > them* > them >]`. The FAQ (lines 361 and 369–372) has each player put their chosen card on the chain starting with the next player, with the turn player's put on last. The spells stay on the chain in that order, so the turn player's Time Warp **resolves first**. The Core says the same in both editions. The 738 example (C07 and C10, line 7250 of C10) reads: "The Fourth Player’s Time Warp resolves first, inserting an Additional Turn for them in the queue as such: [> A > D* > B > C > D >]. The Second Player’s Time Warp resolves afterwards, inserting that turn: [> A > B* > D* > B > C > D >]." In that example the item put on last resolves first, and the turn that comes from the item resolving second is inserted ahead of the first. So in a Duel where both players pick Time Warp, the turn player's resolves first, the opponent's resolves second, and the opponent's extra turn comes first: `[> you > them* > you* > them >]`. Step 7 ("take the extra turn") still happens, one turn later. The ruling is still in force, since it agrees with both Core editions. This PR does not edit the entry: it goes to the thinker as its own issue (#746's re-scope).

## Findings this walk does not act on

These go to the thinker, who files each as its own issue. None changes a verdict above.

- **Errata the FAQ announces that neither `data/cards.json` nor `data/errata.json` carries.** `grep -c -E 'OGN-145|OGN-118|OGN-227|OGN-259' data/errata.json` prints `0`.
  - `OGN-145 Unyielding Spirit`: the FAQ (line 1036) has "Prevent all damage that would be dealt this turn by spells and abilities." `cards.json` has "Prevent all spell and ability damage this turn."
  - `OGN-118 Wraith of Echoes`: the FAQ (line 1297) has "The first time another friendly unit dies each turn, draw 1." `cards.json` has "The first time a friendly unit dies each turn, draw 1."
  - `OGN-227 Symbol of the Solari`: the FAQ (line 1226) has "If a combat where you are the attacker ends in a tie that would recall any of your units, recall all units at that battlefield instead." `cards.json` has "If a combat where you are the attacker ends in a tie, recall ALL units instead."
  - `OGN-259 Unforgiven`: the FAQ (line 802) has "Move a friendly unit to or from its base." `cards.json` has "…to or from your base". `OGN-305`, the other printing, already reads "its base", and the FAQ calls this change a clarification.
  - `OGN-029 Falling Star` and `OGN-248 Icathian Rain`: the "do this" wording behind Q57 is not in Riot's current text (see Q57).

  Riot's gallery is the source of card text (CLAUDE.md, "Data"), so whether these reach `errata.json` is a data question for its own issue. This walk reads the entries against the text in `cards.json`.
- **`promising-future-force-deck`: the step and the `uses` list name different cards.** Step 2 reads "Recycle it with Forge of the Future". Its `uses` lists `OGN-115` and `OGN-104`, and `cards.json` names `OGN-104` "Retreat". Forge of the Future is `OGN-212`.
- **Loose wording, not broken (verdicts above stand):**
  - `relentless-storm-grimwyrm-mighty-ramp` step 1 cites 709 where 708 is meant.
  - The Nocturne entries call his ability a trigger, but C10 370.1.c.1 makes it a replacement effect.
  - The Fox-Fire entries' "kill all of them at once" leaves out the forced subset of 355.11.b.
  - Teemo's target is written as chosen at resolution. C10 355.14.b chooses it when the ability is finalized.
  - `wraith-of-echoes-cruel-patron-sacrifice-body` has a note, "Wraith's own death pays", that no step uses, and that 383.2.c.2 rules out.
- **Core internals the FAQ brings out:**
  - The "reveal" definition the FAQ promises is not in either Core edition; 425.1 is the nearest paragraph.
  - C10 369.1's example still quotes Zhonya's Hourglass's old text, while 370.1.a.1 quotes the revised one.
  - 811.1.d.2 (C07) is renumbered 811.1.d.3 in C10.

## Status and class changes

None in this PR. The one CHANGES (`promising-future-time-warp-queue`) and the `promising-future-force-deck` mismatch go to the thinker. `data/combos.json` is outside #746's Change list.
