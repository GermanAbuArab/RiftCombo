# Watchful Sentry after step 2 of `swain-shurelya-double-conquer`: does anything need it on the board?

Issue #939, 2026-12-16, on `b76450f` (`origin/master`). The entry's notable 12 (index 12 of `prerequisites.notable`, headed `OGN-133 FLURRY OF BLADES DOES NOT REACH THIS BODY`) named a single-target kill of `OGN-096 Watchful Sentry` as the answer to the line, to be cast "a full turn ahead". The line plays the Sentry in the finishing turn's own Main Phase (step 2). This walk asks whether any step after 2, or the win in 194.2, reads the Sentry on the board, and then sorts every sentence of notable 12. Rules edition: 2026-10-09 (`data/Riftbound-Core-Rules-2026-10-09.txt`), the entry's `rulesVersion`. Card text: `data/corpus_flat.txt`.

## The cards, pasted

```
$ grep -E '^(VEN-065|OGN-096|SFD-192|SFD-064|VEN-061|OGN-133|OGN-229) ' data/corpus_flat.txt
```

- VEN-065 Swain, Visionary (Mind unit, E6 P1 M6): "[Vision] (When you play me, look at the top card of your Main Deck. You may recycle it.) When I conquer, if you've played a non-token unit, a non-token gear, and a spell this turn, you score 1 point."
- OGN-096 Watchful Sentry (Mind unit, E2 M1): "[Deathknell] — Draw 1. (When I die, get the effect.)"
- SFD-192 Shurelya's Requiem (Calm/Mind gear, E4 P2): "[Unique] (Your deck can have only 1 card with this name.) [Equip] :rb_rune_rainbow: (:rb_rune_rainbow:: Attach this to a unit you control.) When you play this, ready your units."
- SFD-064 Cloth Armor (Mind gear, E1): "[Quick-Draw] (This has [Reaction]. When you play it, attach it to a unit you control.) [Equip] :rb_rune_mind: (:rb_rune_mind:: Attach this to a unit you control.)"
- VEN-061 Decree of Insight (Mind spell, E1): "[Reaction] (Play any time, even before spells and abilities resolve.) Ignore [Deflect] while paying this spell's cost. Give an enemy Body (:rb_rune_body:) unit -5 :rb_might: this turn."
- OGN-133 Flurry of Blades (Body spell, E1): "[Reaction] (Play any time, even before spells and abilities resolve.) Deal 1 to all units at battlefields."
- OGN-229 Vengeance (Order spell, E4 P2): "Kill a unit."

Swain's condition is about what you have PLAYED this turn. It names no location and reads no unit on the board.

## The rule paragraphs, pasted

Printed with the repo's own parser, which is what `test/rule-refs.test.ts` hashes:

```
$ node --input-type=module -e 'import { paragraphs } from "./scripts/rules-editions.mjs"; const n = paragraphs("2026-10-09","core"); for (const k of process.argv.slice(1)) console.log(k, "|", n.get(k));' 350.1 352.1 354.2 359.1 359.2 359.2.c 315.1.b 144.2 144.3 144.4.a 468.5.d 473.2.a 383.4.c.2.a 144.4.c.1 190.4.c 194.2 143.2.b 813.1.c.1 316.8.c
```

When a card is Played:

- 350.1: *"A card is Played when it has finished this process in its entirety."*
- 352.1: *"When initially being played cards are Pending, as Pending Chain Items."*
- 354.2: *"This item becomes Pending, awaiting the finalization process (steps 2 - 5)"*
- 359.1: *"This card is no longer Pending."*
- 359.2: *"A Permanent leaves the Chain and becomes a Game Object."*
- 359.2.c: *"If it is a Unit, it enters the Board exhausted at the Location that was chosen."*

The paragraphs the steps cite:

- 315.1.b: *"1. The Turn Player readies all Game Objects they control that are able to be readied. See rule 416. Ready for more information."*
- 144.2: *"Exhausting the Unit is the Cost for this action."*
- 144.3: *"Players may perform multiple Units' standard move simultaneously. This is treated as one game action performed on multiple Units."*
- 144.4.a: *"Units may move from their Base to a Battlefield."*
- 468.5.d: *"Establishing Control results in a Conquer if that player has not yet scored this Battlefield this turn. See rule 188. Control for more information on Control. See rule 471.1. for more information on Conquering."*
- 473.2.a: *"Conquer abilities trigger at a Battlefield that was Conquered."*
- 383.4.c.2.a: *"The Conquer Abilities of Units are put on the Chain as Pending Items after the Unit(s) these effects correspond to are present at a Battlefield when a player gains control of it and gains 1 Victory Point from Conquering."*
- 144.4.c.1: *"Units with Ganking may use their Standard Move to Move from Battlefield to Battlefield. See rule 810. Ganking for more information."*
- 190.4.c: *"If a player has no Units at a Battlefield and the turn is in an Open state, they lose Control of that Battlefield in the following cleanup unless there is a Combat or Showdown ongoing there."*
- 194.2: *"A player wins the game if, in a cleanup, they have points greater than or equal to the Victory Score and more points than any other player. See rule 318. Cleanups for more information."*

What Flurry of Blades does to this line:

- 143.2.b: *"If a Unit ever has nonzero damage marked on it equalling or exceeding its Might, it is Killed."*
- 813.1.c.1: *"On Cards: "This can be played during Closed States on any player's turn.""*
- 316.8.c: *"A Showdown is a structured Window of Opportunity where Players may play cards and activate abilities with Action or Reaction. See rule 341. Showdowns for more information."*

## The steps, one by one

Each step pasted from `jq -r '.steps[]' data/combos/swain-shurelya-double-conquer.json`, then the question: does it read the Sentry on the board?

**Step 1.** "Earlier turns: land three Swain, Visionary. Awaken (315.1.b) readies them on the finishing turn."
The Sentry is not played yet. Nothing to read.

**Step 2.** "Main Phase: play Cloth Armor (E1, the non-token gear), Decree of Insight (E1, the spell) and Watchful Sentry (E2, the non-token unit). Swain's three-part condition is now satisfied for the rest of the turn."
This is where the Sentry is played, and the order inside the process of play settles when a kill can first find it. While it is being played it is a Pending Chain Item (352.1, 354.2). It first stands on the board at the last step, where it stops being Pending (359.1), leaves the Chain as a Game Object (359.2) and enters the Board (359.2.c). That last step finishes the process, and 350.1 calls the card Played exactly then. So no instant exists at which the Sentry is on the board and not yet played: any kill that can target it there comes after Swain's non-token-unit clause is already true for the turn. In the step's order, Cloth Armor is played before the Sentry, so its Quick-Draw attaches it to a unit already on the board, a Swain in this line. No later step reads where Cloth Armor is.

**Step 3.** "Standard-Move all three Swains from base to battlefield A as ONE action (144.3, shared destination; 144.4.a). Each exhausts as its own cost (144.2)."
The units moved are the three Swains. The Sentry stays at base and plays no part in the move. **Does not read the Sentry.**

**Step 4.** "Win at A and establish Control: that is a Conquer (468.5.d). 1 point from the Score, then each Swain's trigger scores 1 — four points. CORRECTED 2026-10-26 (#472, the follow-up PR #471 listed for #464): four only if all three Swains survived: an empty battlefield, or a garrison of 1 to 5 summed Might (the fragility notable)."
The Conquer is the Swains': 383.4.c.2.a puts the Conquer abilities of the units present at the battlefield on the Chain, and 473.2.a fires them at A. Each trigger then checks "if you've played a non-token unit, a non-token gear, and a spell this turn". That is a fact about the past, settled in step 2, and the Sentry is at base, not at A. **Does not read the Sentry on the board.**

**Step 5.** "Play Shurelya's Requiem (E4 + 2 Power). 'When you play this, ready your units' stands all three Swains back up."
"ready your units" readies whatever units you control, and the step needs it for the three Swains, which step 7 moves again. A Sentry still at base gets readied too and is never used. A Sentry already killed takes nothing from the step. **Does not need the Sentry.**

**Step 6.** "[Equip] Shurelya's to one of the Swains at A for 1 rainbow. Its Effect now grants [Ganking] to your units there."
The attachment goes to a Swain, and "your units there" are the Swains at A. **Does not read the Sentry.**

**Step 7.** "Standard-Move all three from A to B as one action — 144.4.c.1 allows battlefield to battlefield with [Ganking], and 190.4.c only costs you Control of A, which you had already Scored."
The units moved are the three Swains. **Does not read the Sentry.**

**Step 8.** "Conquer B: 1 Score plus 3 ability Gains. Eight points across two scoring events in one turn, and 194.2 wins it in the cleanup. CORRECTED 2026-10-26 (#472, the follow-up PR #471 listed for #464): eight only with all three Swains alive at B, which needs both garrisons at 1 to 5 summed Might or the battlefields empty (the fragility notable)."
The Swain triggers check the same three plays as in step 4, still true this turn. 194.2 reads points: "they have points greater than or equal to the Victory Score and more points than any other player". **Neither reads the Sentry.**

**Answer: no step after 2, and not the win in 194.2, reads Watchful Sentry on the board.** The Sentry is needed only to have been played, and 350.1 with 359.2.c makes it played from the moment a kill could reach it. A removal of the Sentry after step 2 costs the line nothing, on any turn. Nor is there an earlier opponent turn on which the Sentry stands: step 2 is the first time it is played, in the finishing turn itself. "A full turn ahead" therefore points at a board that has no Sentry on it.

What Flurry of Blades does reach is the three Swains, at A and then at B. Its 1 damage on a Might-6 Swain does not kill by itself (143.2.b). 813.1.c.1 lets it land in any Closed State on either player's turn, and 316.8.c admits a Reaction in a Showdown. The fragility notable (notable 4) counts its garrison table "with no damage marked and nothing else changing Might in the combat", so a Flurry before combat damage is outside that table. Notable 4 is out of this issue's scope, and the arithmetic of Flurry plus a garrison was not walked here; it is recorded as a side-finding on #939.

## Notable 12, sentence by sentence

Printed with `git show origin/master:data/combos/swain-shurelya-double-conquer.json | jq -r '.prerequisites.notable[12]'` on `b76450f`. The second half (from S6 on) is the adversarial emitter's old Might-1 sweeper notable with its headline removed. `scripts/adversarial-check.mjs`, the block that pushes `ONE ENERGY ANSWERS THE MIGHT-1 BODY THIS LINE NEEDS`, still builds the same sentences (its string pieces include "so it kills every 1-Might body on the board", "no amount of going wider answers it" and "FIVE OF THE SIX DOMAINS PRINT ONE"). `docs/rules-notes/method.md` (#200 batch 17) records that this emitted notable reached this entry, whose Might-1 body is declared at `zone: "BASE"`. That text was written for a Might-1 body standing at a battlefield, and this line has none.

**S1.** OGN-133 FLURRY OF BLADES DOES NOT REACH THIS BODY, AND THE CARD'S OWN TEXT IS WHY.
`stands`. Flurry reads "Deal 1 to all units at battlefields" and the Sentry is declared at `BASE`.

**S2.** OGN-096 Watchful Sentry satisfies Swain's 'non-token unit played this turn' clause, and this entry declares it in zone BASE because the clause it serves reads "your units" with no location - it never has to leave.
`rewritten`. The first half stands. The quoted words are wrong: Swain's clause reads "if you've played a non-token unit, a non-token gear, and a spell this turn". "your units" is Shurelya's Requiem's text. The new sentence says the clause names no location.

**S3.** OGN-133 Flurry of Blades is Body, E1, "[Reaction] (Play any time, even before spells and abilities resolve.) Deal 1 to all units at battlefields", so a body at your base is outside it entirely; 143.2.b would kill it on 1 damage if it were ever there, which is exactly why the body stays home.
`rewritten`. The card text and "outside it entirely" stand. The last clause rests on the Sentry having to survive, and step 2 through step 8 show it does not have to. The body stays home because nothing after step 2 moves it or reads it. The 143.2.b clause moves into the new sentence about the Swains, the bodies Flurry does reach.

**S4.** THE BODY IS STILL ANSWERABLE, JUST NOT BY THE SWEEPER: what reaches a base is single-target removal with no location clause - OGN-229 Vengeance (Order, 4 Energy + 2 Power, "Kill a unit.") is the pool's only one with neither a location clause nor any other gate, with VEN-154 Public Execution (Body/Order, 2 Energy + 1 Power) and SFD-158 Sandshifter (Order, 5 Energy + 2 Power, Might 3 or less) beside it.
`rewritten`. A kill with no location clause does reach the base, but it answers nothing: by 350.1 and 359.2.c it finds a Sentry that is already played. The new sentence keeps OGN-229 Vengeance as the example of such a kill and says it costs the line nothing. The census ("the pool's only one", the two beside it) answered a question the line never asks, and is cut with it.

**S5.** And none of the three carries [Reaction], so the answer has to be cast on the opponent's own turn, a full turn ahead and fully telegraphed.
`cut`. This is the defect. No opponent turn comes between the Sentry's play and the Conquers (step 2 is in the finishing turn), and a kill on any turn after step 2 does not unplay it for Swain.

**S6.** OGN-133 Flurry of Blades is Body, E1: "[Reaction] (Play any time, even before spells and abilities resolve.) Deal 1 to all units at battlefields."
`cut`. It repeats S3's card text. It is the start of the emitter's Might-1 sweeper notable.

**S7.** 143.2.b kills on marked damage at or above Might, so it kills every 1-Might body on the board SIMULTANEOUSLY however many there are - the binding constraint is Might PER BODY, not the number of bodies, so no amount of going wider answers it - and 813.1.c.1 lets it land in any Closed State on either player's turn.
`rewritten`. "every 1-Might body on the board" and "going wider" are about a line that stands on many 1-Might bodies at battlefields. This line's only 1-Might body is at base. The 143.2.b and 813.1.c.1 facts stand and move into the new sentence: on a Might-6 Swain, 1 damage kills nothing by itself, and Flurry can land in a Closed State on either player's turn.

**S8.** CORRECTED 2026-09-13: this sentence read that the repairs are narrow and that UNL-077 Soul Shepherd is the ONLY permanent board-wide one, which narrowed the shell to Mind.
`cut`. The "repairs" are Might buffs that save 1-Might bodies from Flurry. This line has no 1-Might body that Flurry can reach.

**S9.** It is not.
`cut`, with S8.

**S10.** FIVE OF THE SIX DOMAINS PRINT A FIX (re-swept 2026-09-13, every hit read rather than classified from the match): board-wide and ungated are VEN-018 Rage Amplifier (fury, E4 + 1 Power, a GEAR - so no body slot and no location clause - and STRICTLY WIDER than the Shepherd, since "Your units have +1 [M]" reaches every unit and not only tokens), UNL-077 Soul Shepherd (mind), UNL-147 Baron Nashor (chaos, E10 + 3 Power, +2) and UNL-191 Wuju Master (calm/body, a LEGEND at [Level 6], so no card slot at all); location-scoped, which costs a body slot AND fills one of the seven, are OGS-013 Garen, Commander and OGN-243 Darius, Executioner (both order).
`cut`. It is the same fix census, for a problem this line does not have. Nothing in this entry has seven of anything: three Swains, one Sentry. The emitter's own wording at that spot is "fills one of the places the bodies have to stand". That "the seven" means a Grand Plaza line's seven bodies is an inference.

**S11.** Excluded and named so nobody re-finds them: OGN-294 Trifarian War Camp, UNL-T03 Brush and VEN-159 Kinkou Temple are BATTLEFIELDS, which 487.4.a with 103.5.c makes mutually exclusive with a battlefield the line already needs; OGN-151 Lee Sin, Centered is buff-gated and location-scoped; SFD-089 Rumble, Scrapper is Mech-scoped; and VEN-130 Aurok General reaches only units that are [Empowered], which a token never is.
`cut`. Exclusions from the same fix census. "a token never is": this line has no token (the entry's `notes`: "no token, so 185 / 186.1 never arise").

**S12.** UNL-077 Soul Shepherd ("Your token units have +1 Might") is one of them and is Mind, OGN-266 Siphon Power is one turn and one battlefield, and UNL-T03 Brush reaches only Bird, Cat, Dog, Poro and Ivern units.
`cut`. The same census, about token Might.

## The ledger

The new notable cites 143.2.b once (it was twice), 813.1.c.1 once (unchanged), 194.2 and 316.8.c (rows already there, counts already met elsewhere in the entry), and 350.1 and 359.2.c, which the entry never cited before. It no longer cites 487.4.a or 103.5.c, which only S11 cited. `data/rules-remap-2026-10-09/swain-shurelya-double-conquer.json` follows that. A row's middle field is how often the entry cites the number, and `ledgerFaults` in `test/rereads/shared.ts` fails a row cited fewer times than it counts. So 143.2.b's count goes from 2 to 1, and the 487.4.a and 103.5.c rows are dropped because the entry no longer cites either. 350.1 and 359.2.c are added with the hash of their text. Both print the same words in 2026-07-16 and 2026-10-09 (`hash` of `scripts/rules-editions.mjs`: 350.1 `dcd93c89b448edfe` in both, 359.2.c `ee15190339ae7cf1` in both), so neither is a paragraph new in 10-09.

## What does not change

Status (`verified`), class (`CHAIN`), steps and every other notable stay as they are, and the `notable` array keeps its 14 items. The walk finds nothing after step 2 that needs the Sentry, so the line's 8 and its cost are unchanged.
