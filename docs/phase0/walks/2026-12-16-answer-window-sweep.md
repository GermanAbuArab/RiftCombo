# Answer-window sweep: which scoring event pays the 8 in the twelve entries that say the gear can NEVER be stripped in the window that pays

Issue #931, 2026-12-16, on `4f7bcca`. The reading is #925's (its PR #929): the boilerplate notable "So the opponent can NEVER strip the gear in the window that pays - every answer has to be cast on their own turn, one full turn before" is true when the paying score is a Hold, and wrong when a Conquer pays all or part of the 8, because a Conquer is gained only when a Showdown ends and a Showdown admits [Action] cards on any player's turn. Rules edition: 2026-10-09 (`data/Riftbound-Core-Rules-2026-10-09.txt`), the `rulesVersion` of all twelve entries.

Instrument: `for f in $(git ls-tree --name-only origin/master data/combos/); do git show origin/master:$f | grep -qi "can NEVER strip" && echo $f; done` on `4f7bcca` printed 14 files: the twelve below plus #925's two (`brambleback-trinity-skyfall-conquer`, `dragonstorm-brambleback-trinity-conquer`, out of scope here). Each entry's `steps` and `terminatesIn` were read in full; the step that scores is the entry's own step number.

## The rule paragraphs, pasted

- 315.2.b.2 (the Hold, in the Beginning Phase's Scoring Step): "1. The Turn Player Holds all Battlefields they Control."
- 473.2.b: "Hold abilities trigger at a Battlefield that was Held."
- 473.2.a: "Conquer abilities trigger at a Battlefield that was Conquered."
- 468.5.d (end of a combat): "Establishing Control results in a Conquer if that player has not yet scored this Battlefield this turn."
- 348.2.a.1 (end of a Non-Combat Showdown): "This results in a Conquer if that player has not yet scored that Battlefield this turn."
- 316.8.c: "A Showdown is a structured Window of Opportunity where Players may play cards and activate abilities with Action or Reaction."
- 806.1.c.1: "On Cards: "This can be played during showdowns on any player's turn.""
- 194.1.c: "Spells, Triggered Abilities and Activated Abilities that instruct them to gain one or more points."

## The twelve

| id | class, status | scoring event(s) that pay the 8 | step that scores | rule | verdict |
|---|---|---|---|---|---|
| `skyfall-ahri-conquer` | BURST, verified | one CONQUER: 1 Score plus A x (1 + K) conquer-ability Gains, 10 from zero at A=3, K=2 (the Hold of step 5 comes a turn later and is not needed for 8) | steps 3 and 4 | 348.2.a.1 (the empty-battlefield count of 10), 468.5.d against a garrison, 473.2.a | `rewritten` |
| `swain-shurelya-double-conquer` | CHAIN, verified | two CONQUERS in one turn: 4 at A, 4 at B (1 Score plus 3 Swain triggers each) | steps 4 and 8 | 468.5.d (garrisoned) or 348.2.a.1 (empty), 473.2.a | `rewritten` |
| `trinity-force-yasuo-battle-mistress-hold-and-moves` | CHAIN, verified | a HOLD (points 1 and 2 the Scores, 3 to 5 the Trinity Force triggers) and then three Yasuo "The third time I move in a turn, you score 1 point" triggers (points 6 to 8). No Conquer: the moves of steps 5, 7 and 9 go to base or to a battlefield already controlled, so no Contested and no Showdown. The gear feeds only the Hold points | steps 3 and 4 (Hold), step 9 (moves) | 315.2.b.2, 473.2.b; 194.1.c for the move triggers | `stands (Hold only)` |
| `sentinel-trinity-time-warp-chain` | CHAIN, verified | three HOLDS on three uninterrupted turns, 3 points each | steps 2, 4 and 6 | 315.2.b.2, 473.2.b | `stands (Hold only)` |
| `power-nexus-atlas-sentinel-time-warp` | CHAIN, verified | two HOLDS of Power Nexus, the casting turn's and the Additional Turn's, 4 points each | steps 3 and 5 | 315.2.b.2, 473.2.b | `stands (Hold only)` |
| `ahri-trinity-svellsongur-hold` | BURST, candidate | one HOLD: 1 Score plus seven hold triggers | steps 4 and 5 | 315.2.b.2, 473.2.b | `stands (Hold only)` |
| `blue-sentinel-trinity-force-hold` | BURST, verified | one HOLD: 1 Score plus 9 hold-trigger Gains | steps 3 and 4 | 315.2.b.2, 473.2.b | `stands (Hold only)` |
| `ivern-arena-trinity-body-order-hold` | BURST, verified | one HOLD at Reckoner's Arena: 1 Score, 6 hold triggers, and 3 Ivern conquer faces that the Arena's own "When you hold here" activates inside the same Hold (no Conquer happens) | steps 3, 4 and 5 | 315.2.b.2, 473.2.b | `stands (Hold only)` |
| `svellsongur-copy-hold` | BURST, verified | one HOLD: 1 Score plus N x (1 + K) = 9 Gains | step 5 | 315.2.b.2, 473.2.b | `stands (Hold only)` |
| `veteran-poro-weaponmaster-trinity-sentinel-hold` | BURST, verified | one HOLD: 1 Score plus 9 Gains | steps 5 and 6 | 315.2.b.2, 473.2.b | `stands (Hold only)` |
| `ivern-svellsongur-four-tags-hold` | ENGINE, candidate | one HOLD, 7 points; it pays no 8 (its `terminatesIn`: "one short of the Victory Score") | step 5 | 315.2.b.2, 473.2.b | `stands (Hold only)` |
| `shen-kinkou-svellsongur-hold` | ENGINE, candidate | one HOLD, 5 points; it pays no 8 (its `terminatesIn`: "three short of the Victory Score") | step 6 | 315.2.b.2, 473.2.b | `stands (Hold only)` |

The issue's last column guessed three ids as "unclear" or "Hold plus moves; a move may Conquer". Walked: `trinity-force-yasuo-battle-mistress-hold-and-moves`'s moves never Contest anything (its step 7: "190.3.a.1 applies no Contested because you already control it, so no Showdown is staged"), and both Time Warp CHAINs score only Holds.

## What changed in the two rewritten entries

Only `prerequisites.notable`; the notable count, status, class and every other field are unchanged (the `jq -S 'del(.prerequisites.notable)'` diff against `origin/master` is empty for both).

- `skyfall-ahri-conquer`, the `THE TIMING CUTS BOTH WAYS` notable: #929's wording for `brambleback-trinity-skyfall-conquer`, which has the same shape (a Conquer that pays, then a Hold next turn). The NEVER claim now covers only the Hold (step 5); the 8 come on the Conquer (steps 3 and 4), won when the Showdown ends, a window for [Action] cards in which Thermo Beam and Salvage strip the gear and SFD-135 Factory Recall does it for 1 Energy and leaves 7 (the entry's `BREAKS TO` notable, whose arithmetic is A = 2, 1 + 2 x 3 = 7).
- `skyfall-ahri-conquer`, the `7 ENERGY ANSWERS THE GARRISON` notable: its `WHEN THE ANSWER LANDS` paragraph said "the opponent cannot answer in the Hold window itself; they answer on THEIR turn", which the second verify line of #931 also reaches (a claim that the line cannot be answered in the window that pays). #929's wording limits it to the Hold and names the Showdown and the `BREAKS TO` notable. OGN-123 Unchecked Power's text has no [Action] ("Exhaust all friendly units, then deal 12 to all units at battlefields."), so it cannot be cast in that Showdown, as #929 says.
- `swain-shurelya-double-conquer`, the `THE TIMING CUTS BOTH WAYS` notable: #929's `dragonstorm-brambleback-trinity-conquer` wording (a line with no Hold at all), with two Conquers (steps 4 and 8) and both gear played on the Conquers' own turn (steps 2, 5 and 6). The entry has no `BREAKS TO` notable, so the rewrite points to its `A BLOODLESS CONQUER` notable, which already names the [Action] answers that cost points in those Showdowns. It also says what a gear strip in that window takes, as an inference from the steps and not a walk of every removal: Swain, Visionary (VEN-065) reads "if you've played a non-token unit, a non-token gear, and a spell this turn", which a later removal does not unplay; Shurelya's Requiem (SFD-192) is not on the board during the Showdown at A and its [Ganking] is spent on the step 7 move before the Showdown at B opens; its +2 Might does not decide B against the empty battlefield or the 1 to 5 summed Might garrison the declared 8 needs.

## Side-finding, not changed (out of scope: "Any other notable in these files")

`swain-shurelya-double-conquer`'s `OGN-133 FLURRY OF BLADES` notable says the removal that reaches Watchful Sentry at base "has to be cast on the opponent's own turn, a full turn ahead". The line plays Watchful Sentry in the finishing turn's Main Phase (step 2), so no opponent turn comes between, and killing it after it is played does not unplay it for Swain's condition. Recorded on #931 as a side-finding.
