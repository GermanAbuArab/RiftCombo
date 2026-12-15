# Play — Identity coverage by legend pair: Chaos/Fury has two finishers and none that pays by turn four

Issue #491 (a slice of #200), 2026-10-27. Constructed, Duel (485). Rules version 2026-07-16. This is
the first slice of the identity-first pass decided on #200 on 2026-10-27: count the finishers each
legend domain pair can play, take the pair with the fewest, and try to build lines for it that beat the
free Hold curve of [the unopposed clock](2026-09-12-the-unopposed-clock.md).

**Chaos/Fury is the target pair, and Body/Calm is the runner-up.** No Chaos/Fury finisher in the
catalogue pays by T4, and it has two finishers in all, the fewest of the fifteen pairs. This slice
walked two new Chaos/Fury lines. One beats the pair's Hold baseline on the clock and enters the
catalogue as a candidate; the other pays on the baseline's own turn and is a negative result.

---

## 1. What is counted

**The pairs.** A deck's Domain Identity is its legend's domains, 103.1.b.2: *"Your deck’s Domain
Identity is dictated by the domains of your Champion Legend."* A card fits it by 103.1.b.3: *"If a card
has a single Domain, then that card is permitted in the Domain Identity that corresponds to the same
Domain."* and 103.1.b.4: *"If a card has more than one Domain, then that card is permitted only in a
Domain Identity that contains all of the indicated Domains on that card."* Six domains give fifteen
pairs.

**The entries.** Every `data/combos.json` entry of class INFINITE, BURST, CHAIN or ALT_WIN, 85 at
`e3101e5`. An entry fits a pair when every card in its `uses` does: each card's `domains` from
`data/cards.json`, matched on base codes, and a colourless card fits every pair. A mono-domain entry
fits the five pairs that contain its domain, so the columns do not sum to 85. Both statuses are
counted: 83 of the 85 are `verified` and 2 are `candidate`, power-nexus-sentinel-renata-time-warp-chain
and power-nexus-sentinel-three-time-warps, both Mind CHAINs at T6.

**The clock.** `npm run adversarial -- --turns` prints a turn for every finisher: the turn its card
set is first paid for on a perfect curve, plus one if it pays at a Hold, with nothing cast against it.
The clock prices an entry together with the entries it folds in for fuel or payoff, and prints the
domains of that whole set. A row counts as paying by T4 in a pair when it pays by T4, those printed
domains fit the pair, and none of its cards is banned in Constructed (`data/legality.json`). This
matters on one row: bottled-constellation-time-warp uses only Mind cards, but its T4 needs
lux-infinite-energy and lux-infinite-power, which are Mind/Order, so its T4 counts in Mind/Order
and nowhere else. Six of the 85 entries have a priced set wider than their own cards, all listed in §4.

**ALT_WIN sits apart.** An ALT_WIN does not score points; The Grand Plaza or Gutter Palace ends the
game. The clock still prints a turn for it, and that turn is reported in its own column and not used
to pick the target.

**The baseline.** The clock's Hold baseline is T5 for a pair with Body or Calm in it, because only
those two domains print a unit at Energy 1 or less, and T6 for the other six pairs. The derivation is
in the unopposed clock play.

**The target rule.** Fewest INFINITE, BURST and CHAIN entries paying by T4; ties broken on fewest
finishers of all four classes, then alphabetically.

## 2. The table

One current table (#537 collapsed the five that slices 1 to 5 appended here). It is the command of §7
run on this PR's tree: master `f5ccbbd` plus slice 15's entry (`scripts/` byte-identical to master;
`data/combos/` is master's plus steel-paws-svellsongur-ahri-alluring-hunters-circle-hold-curve-turn-four). 95 finishers. [2026-12-03, #879: the entry ids inside a cell now come in id order,
because §7 reads the entries through `loadCombos()`, which sorts them; that is the only change in
calm/fury's cell and in the order of mind/order's banned list.] [2026-12-02, #712: §7's command now marks a row the clock could not
fully price (its fuel or payoff is missing, `NEEDS UNSATISFIABLE` or `no legal consumer` on the clock
line) and never counts it as paying by T4; without that, renata-bubble-bot-ready, whose Mind/Order fuel
lux-infinite-energy is banned since 2026-11-23 (#669), would read as paying T4 in every Mind pair.]

| pair | Hold baseline | INFINITE | BURST | CHAIN | clocked, pay by T4 | ALT_WIN | ALT_WIN, pay by T4 | all four |
|---|---|---|---|---|---|---|---|---|
| body/calm | T5 | 0 | 1 | 3 | 2 (ahri-alluring-power-nexus-hold-curve-turn-four T4, two-sentries-trinity-force-turn-two-hold-curve-turn-four T3) | 3 | 2 | 7 |
| body/chaos | T5 | 0 | 0 | 5 | 1 (two-sentries-trinity-force-turn-two-hold-curve-turn-four T3) | 4 | 2 | 9 |
| body/fury | T5 | 1 | 3 | 3 | 1 (two-sentries-trinity-force-turn-two-hold-curve-turn-four T3) | 2 | 1 | 9 |
| body/mind | T5 | 2 | 2 | 7 | 1 (two-sentries-trinity-force-turn-two-hold-curve-turn-four T3) | 5 | 2 | 16 |
| body/order | T5 | 0 | 1 | 1 | 1 (two-sentries-trinity-force-turn-two-hold-curve-turn-four T3) | 7 | 3 | 9 |
| calm/chaos | T5 | 0 | 0 | 7 | 2 (ahri-alluring-power-nexus-hold-curve-turn-four T4, steel-paws-evelynn-in-control-facedown-hold-curve-turn-four T3) | 4 | 3 | 11 |
| calm/fury | T5 | 2 | 4 | 2 | 3 (ahri-alluring-power-nexus-hold-curve-turn-four T4, reveler-loop-nasus-brambleback-conquer T4, threshold-reveler-infinite-energy T4) | 3 | 2 | 11 (desert-call-vi-sand-soldier-plaza banned) |
| calm/mind | T5 | 2 | 3 | 9 | 2 (ahri-alluring-power-nexus-hold-curve-turn-four T4, steel-paws-blue-sentinel-ahri-alluring-hold-curve-turn-four T4) | 9 | 6 | 23 |
| calm/order | T5 | 0 | 0 | 2 | 1 (ahri-alluring-power-nexus-hold-curve-turn-four T4) | 9 | 5 | 11 |
| chaos/fury | T6 | 0 | 1 | 2 | 0 | 2 | 1 | 5 |
| chaos/mind | T6 | 2 | 1 | 7 | 0 | 8 | 4 | 18 (gutter-palace-keeper-time-warp banned) |
| chaos/order | T6 | 1 | 0 | 4 | 0 | 7 | 4 | 12 (pursuer-herald-recruits banned) |
| fury/mind | T6 | 3 | 2 | 6 | 0 | 4 | 2 | 15 (jhin-virtuoso-ekko-malzahar-vi banned) |
| fury/order | T6 | 2 | 2 | 1 | 2 (hand-of-noxus-seal-of-rage-turn-one-rearguard-shen-hold-turn-four T4, jhin-fiora-facebreaker-recall T4) | 5 | 2 | 10 |
| mind/order | T6 | 8 | 2 | 11 | 1 (lillia-accelerated-chem-baroness-gold-power-nexus-renata-turn-four T4) | 12 | 5 | 33 (lady-luminosity-loop-comet banned, lux-infinite-energy banned, renata-time-warp-ekko-refresh banned) |

[2026-12-03, #879: the six T6 rows (chaos/fury, chaos/mind, chaos/order, fury/mind, fury/order,
mind/order) are T5 by hand. The Hold baseline column is the clock's, as §7 prints it, and the clock
counts only Energy-1 bodies. Each of the six pairs holds Fury, Chaos or Mind, and each of those has an
[Accelerate] body at Energy 3 or less: Fury and Chaos at E2 (OGN-010 Legion Rearguard, UNL-127 Mister
Root), Mind at E3 (UNL-082 Lillia, Fae Fawn, its only one); slice 9's play lists all ten in its §6.
One of them paid on T2 enters ready and takes the second battlefield that turn, so the free curve
is 2, 4, 6, 8 and wins at the start of T5. Walked for Fury/Mind in
[slice 9's play](2026-12-03-one-accelerated-legion-rearguard-puts-the-fury-mind-hold-curve-at-turn-five-so-renata-glasc-only-ties-it-and-radiant-dawn-trades-her-away-on-turn-three.md),
§2 and §6. A line in one of these pairs counts only if it pays by T4.]

The order, (clocked by T4, all four): chaos/fury (0, 5), chaos/order (0, 12), fury/mind (0, 15),
chaos/mind (0, 18), body/chaos (1, 9), body/fury (1, 9), body/order (1, 9), calm/order (1, 11),
body/mind (1, 16), mind/order (1, 33), body/calm (2, 7), fury/order (2, 10), calm/chaos (2, 11),
calm/mind (2, 23), calm/fury (3, 11). Slices 1 to 15 worked Chaos/Fury, Body/Calm, Body/Chaos,
Body/Fury, Body/Order, Chaos/Order, Calm/Order, Body/Mind, Fury/Mind, Chaos/Mind, Mind/Order,
Calm/Chaos, Fury/Order, Calm/Mind and Calm/Fury: **all fifteen pairs have a slice**, and no pair is
left not yet worked. §4 lists the entries whose priced set is wider than their own cards, now one of
95; eleven of 95 are unpriced (§4). Every row now has at least one INFINITE, BURST
or CHAIN clocked by T4 except the four T6 pairs chaos/fury, chaos/order, fury/mind and chaos/mind,
which slices 1, 6, 9 and 10 worked.

**Changelog, one line per slice.** Each line is the same command at the sha named, before that slice
added anything, and what moved since the line above. The earlier tables are in git history
(`git show 07a93ad:docs/plays/2026-10-27-identity-coverage-by-legend-pair.md`).

- 2026-10-27, `e3101e5`, #491 (slice 1): 85 finishers; target Chaos/Fury (0, 2), runner-up Body/Calm (0, 4).
- 2026-10-27, `d8f796b`, #496 (slice 2): slice 1's up-from-the-deep-flow-grand-plaza (mono-Chaos ALT_WIN, T4) adds an ALT_WIN, an ALT_WIN paying by T4 and one to "all four" in every Chaos pair; #494's anyBodies charge moves no row across T4; Body/Calm (0, 4) worked.
- 2026-10-27, `c200d59`, #512 (slice 3): slice 2's frisky-hunter-grand-plaza (mono-Calm ALT_WIN, T4) does the same in every Calm pair; the readying (#509) and [Accelerate] (#518) models move no row across T4; 87 finishers; Body/Chaos (0, 5) worked.
- 2026-10-27, `2fbe030`, #524 (slice 4): slice 3's towering-combatant-up-from-the-deep-grand-plaza (Body/Chaos ALT_WIN, T4) gives Body/Chaos (0, 6); 88 finishers; Body/Fury (0, 7) worked, ahead of Body/Order at the same count alphabetically.
- 2026-10-31, `07a93ad`, #529 (slice 5): slice 4's towering-combatant-hidden-marai-grand-plaza (Body/Fury ALT_WIN, T4) gives Body/Fury (0, 8); dragonstorm-confront-grand-plaza clocks T7, not T12; 89 finishers; Body/Order (0, 7) worked.
- 2026-10-31, `aec0933`, #537 (slice 6): slice 5's galio-vanguard-captain-grand-plaza (Body/Order ALT_WIN, T4) gives Body/Order 7 ALT_WINs; #528 (`18374ab`) prices ready-recruits-grand-plaza by Order alone at T4, so it now pays by T4 in every Order pair (ALT_WIN, pay by T4: body/order 1 to 3 with Galio, calm/order 4 to 5, chaos/order 3 to 4, fury/order 1 to 2) and leaves §4; #532 and #544 move dragonstorm-confront-grand-plaza T7 to T6 to T5; #530 and #540 move no row; no clocked count moved; 90 finishers; Chaos/Order (0, 10) worked. Then slice 6's own entry, yasuo-ride-the-wind-hold-curve-turn-five (mono-Chaos CHAIN, T5), adds one CHAIN and one to "all four" in every Chaos pair and moves no clocked count, because it pays on T5: 91 finishers.
- 2026-11-16, `9c11e01`, #553 (slice 7): no row moved from `aec0933` to `9c11e01` (the table at `9c11e01` is byte-identical to the one above it); 91 finishers; Calm/Order (0, 12) worked. Then slice 7's own entry, ahri-alluring-power-nexus-hold-curve-turn-four (mono-Calm plus a colourless battlefield, CHAIN, T4), adds one CHAIN, one clocked by T4 and one to "all four" in every Calm pair (body/calm, calm/chaos, calm/fury, calm/mind, calm/order): the table above, 92 finishers.
- 2026-11-16, `b6086e9`, #639 (no slice): at `b6086e9` the command still printed the slice 7 table byte for byte (backticks aside). #639 gives the turn clock a points-at-turn-start precondition (`pointsAtStart` in `data/combos.json`), and yasuo-windrider-ride-the-wind-chain, corrected by #551 to win only from 5 at the start of its turn, declares 5: it clocks T5 (tying the Calm/Chaos baseline), not T4, so calm/chaos goes from 2 to 1 clocked by T4 and moves from (2, 10) to (1, 10) in the order; no other row moved; 92 finishers; Body/Mind is still the first pair not yet worked. #552's spell sequencing is not what moved it.
- 2026-12-02, `cd80f1e`, #712 (slice 8): from `b6086e9` to `cd80f1e`, six Svellsongur BURSTs left the class, re-classed ENGINE by the R36 = B re-walks (#722, #766, #776, #778, #779: draven-svellsongur-bloodless-combat-burst, ivern-svellsongur-four-tags-hold, nasus-svellsongur-conquer-burst, shen-kinkou-svellsongur-hold, swain-svellsongur-conquer-burst, tryndamere-svellsongur-excess-burst), so BURST falls in body/calm (2 to 1), calm/chaos (2 to 0), calm/fury (6 to 4), calm/mind (5 to 3) and calm/order (3 to 0); evelynn-in-control-blue-sentinel-hold (Chaos/Mind BURST, T6) was added; the Constructed bans of 2026-11-23 (#669: OGN-110 and SFD-048) mark desert-call-vi-sand-soldier-plaza, gutter-palace-keeper-time-warp, jhin-virtuoso-ekko-malzahar-vi, lady-luminosity-loop-comet, lux-infinite-energy and renata-time-warp-ekko-refresh banned; with lux-infinite-energy banned, the rows it fuelled lose their Mind/Order closure, and time-warp-hold-burst (T4 to T9) and bottled-constellation-time-warp (T4 to T10) no longer pay by T4, so mind/order goes from 2 to 0 clocked by T4; §7's command now leaves the ten unpriced rows uncounted (§2's note); 87 finishers; Body/Mind (0, 15) worked, still first not yet worked. Then slice 8's own entry, two-sentries-trinity-force-turn-two-hold-curve-turn-four (mono-Body CHAIN, T3 on the clock, T4 by the hand count), adds one CHAIN, one clocked by T4 and one to "all four" in every Body pair (body/calm, body/chaos, body/fury, body/mind, body/order): the table above, 88 finishers.
- 2026-12-03, `93ee976`, #879 (slice 9): from `cd80f1e` to `93ee976`, #851 (`1d3268c`) added empyrean-retreat-infinite-power (Mind/Order INFINITE, candidate, T6 on the clock and unpriced), so mind/order goes from 7 to 8 INFINITEs and from 31 to 32 in "all four", and the unpriced rows go from ten to eleven; `f612563` (#827, Refs #810) demoted lux-infinite-power from verified to candidate, which moves no count; #807's split of `data/combos.json` into `data/combos/<id>.json` (`c995f6f`) made §7's command read `loadCombos()`, which lists the ids inside a cell in id order (calm/fury's cell and mind/order's banned list reorder); no other row moved; 89 finishers; Fury/Mind (0, 15) worked, first not yet worked. Slice 9 adds no entry, so the table above is the command on `93ee976` unchanged.
- 2026-12-09, `86c20b1`, #882 (slice 10): no row moved from `93ee976` to `86c20b1` (the table at `86c20b1` is byte-identical to the one above it, backticks aside); the commits between touch only `scripts/build-cards.mjs` and `scripts/refresh-check.mjs` (#883, #885), which §7 does not read; 89 finishers; Chaos/Mind (0, 17) worked, first not yet worked. Then slice 10's own entry, mister-root-accelerated-yasuo-power-nexus-turn-four (mono-Chaos plus a colourless battlefield, CHAIN, T5 on the clock, T4 by the hand count), adds one CHAIN and one to "all four" in every Chaos pair (body/chaos, calm/chaos, chaos/fury, chaos/mind, chaos/order) and moves no clocked count, because the clock prints it at T5: the table above, 90 finishers.
- 2026-12-10, `476439a`, #889 (slice 11): no row moved from `86c20b1` to `476439a` (the table at `476439a` is byte-identical to the one above it, backticks aside); the commits between are slice 10's own entry (#886, already in the table above), `data/synergies.json` (#887) and the dev server (#890), none of which §7 reads beyond `data/combos/`; 90 finishers; Mind/Order (0, 32) worked, first not yet worked. Then slice 11's own entry, lillia-accelerated-chem-baroness-gold-power-nexus-renata-turn-four (mono-Mind cards plus a colourless battlefield, with the Mind/Order legend SFD-201 Chem-Baroness as an ingredient, CHAIN, T4 on the clock and by the hand count), adds one CHAIN, one clocked by T4 and one to "all four" in mind/order only, which moves from (0, 32) to (1, 33) in the order: the table above, 91 finishers.
- 2026-12-14, `2a606c5`, #892 (slice 12): no row moved from `476439a` to `2a606c5` (the table at `2a606c5` is byte-identical to the one above it, backticks aside); the commits between are slice 11's own entry (#891, already in the table above), the README (#896) and Riot's gallery refresh (#895: `data/cards.json`, `data/corpus_flat.txt`, `data/errata.json`, `data/synergies.json`, `scripts/build-cards.mjs`), which moved no clock line; 91 finishers; Calm/Chaos (1, 9) worked, first not yet worked. Then slice 12's own entry, steel-paws-evelynn-in-control-facedown-hold-curve-turn-four (mono-Calm Steel Paws and mono-Chaos Evelynn, In Control, CHAIN, T3 on the clock, T4 by the hand count), adds one CHAIN, one clocked by T4 and one to "all four" in calm/chaos only, which moves from (1, 9) to (2, 10) in the order: the table above, 92 finishers.
- 2026-12-14, `d197e31`, #902 (slice 13): no row moved from `2a606c5` to `d197e31` (the table at `d197e31` is byte-identical to the one above it, backticks aside); the commits between are slice 12's own entry (#899, already in the table above), AdSense site verification (#898: README, scripts and src/render, test files) and `CLAUDE.md` with `docs/rules-notes/method.md` (#903), none of which §7 reads beyond `data/combos/`; 92 finishers; Fury/Order (1, 9) worked, first not yet worked. Then slice 13's own entry, hand-of-noxus-seal-of-rage-turn-one-rearguard-shen-hold-turn-four (mono-Fury Legion Rearguard and Seal of Rage, mono-Order Shen, Leader of the Kinkou Order, with the Fury/Order legend OGN-253 Hand of Noxus as an ingredient, CHAIN, T4 on the clock and by the hand count), adds one CHAIN, one clocked by T4 and one to "all four" in fury/order only, which moves from (1, 9) to (2, 10) in the order: the table above, 93 finishers.
- 2026-12-15, `db87d63`, #905 (slice 14): no row moved from `d197e31` to `db87d63` (the table at `db87d63` is byte-identical to the one above it, backticks aside); the one commit between is slice 13's own entry (#904, already in the table above); 93 finishers; Calm/Mind (1, 21) worked, first not yet worked. Then slice 14's own entry, steel-paws-blue-sentinel-ahri-alluring-hold-curve-turn-four (mono-Calm Steel Paws and Ahri, Alluring, mono-Mind Blue Sentinel, CHAIN, T4 on the clock and by the hand count), adds one CHAIN, one clocked by T4 and one to "all four" in calm/mind only, which moves from (1, 21) to (2, 22) in the order: the table above, 94 finishers.
- 2026-12-15, `f5ccbbd`, #913 (slice 15): no row moved from `db87d63` to `f5ccbbd` (the table at `f5ccbbd` is byte-identical to the one above it, backticks aside); the commits between are slice 14's own entry (#914, already in the table above), the shape-3 adversarial batches A and B (#915, #917: the cheapest legal answer named in eleven existing INFINITE entries), #916 (OGN-133 Flurry of Blades named in four existing entries, and `adversarial-check --strict` gated in the suite) and the second Chaos/Fury pass (#918: two plays, no entry), none of which moved a clock line or a count; 94 finishers; Calm/Fury (3, 10) worked, the last pair not yet worked. Then slice 15's own entry, steel-paws-svellsongur-ahri-alluring-hunters-circle-hold-curve-turn-four (mono-Calm Steel Paws, Svellsongur and Ahri, Alluring plus the colourless battlefield Hunters' Circle, CHAIN, T5 on the clock, T4 by the hand count on Hunters' Circle), adds one CHAIN and one to "all four" in every Calm pair (body/calm, calm/chaos, calm/fury, calm/mind, calm/order) and moves no clocked count, because the clock does not read Hunters' Circle's first-unit discount and prints it at T5; calm/chaos moves from (2, 10) to (2, 11) and now sorts after fury/order (2, 10): the table above, 95 finishers.

### Why each slice took its pair

**Slice 1 (#491, at `e3101e5`): Chaos/Fury.** 0 clocked finishers by T4 and 2 finishers in all:
tryndamere-brambleback-conquer (mono-Fury BURST, T7 against T6) and spiderling-swarm-grand-plaza
(mono-Chaos ALT_WIN, T6). Eleven pairs had 0 clocked finishers by T4; the count of all four classes is
the tiebreak, and 2 was the lowest of the fifteen. The runner-up was Body/Calm, 0 by T4 and 4 in all,
tied with Body/Chaos and first alphabetically: ahri-trinity-svellsongur-hold (BURST, T6),
nasus-svellsongur-conquer-burst (Calm BURST, T6), flurry-of-feathers-grand-plaza-win (Calm ALT_WIN, T3;
T4 after #494 / PR #497) and dragonstorm-confront-grand-plaza, a Body ALT_WIN counted in Body/Calm only
by its own cards.

**Slice 2 (#496, at `d8f796b`): Body/Calm.** By the target rule alone Chaos/Fury was still first, but it
was the pair slice 1 worked, and #200's decision takes one pair at a time and counts consecutive pairs
for its stop rule, so a slice moves to the next pair in the order that has not been worked. That was
Body/Calm, at (0, 4); Body/Chaos had gone to 5 with slice 1's Chaos ALT_WIN.

**Slice 3 (#512, at `c200d59`): Body/Chaos,** at (0, 5), the first pair not yet worked once the
slice-1 and slice-2 candidates were counted. Its five: two CHAINs
(trinity-force-yasuo-battle-mistress-hold-and-moves T7, draven-yasuo-battle-mistress-contested-chain
T9) and three ALT_WINs (up-from-the-deep-flow-grand-plaza T4, spiderling-swarm-grand-plaza T6,
dragonstorm-confront-grand-plaza priced with its Fury fuel at T12).

**Slice 4 (#524, at `2fbe030`): Body/Fury,** at (0, 7), tied with Body/Order and first
alphabetically. Its seven: gemdragon-henge-vi-blind-fury (INFINITE, T12), three BURSTs
(brambleback-trinity-skyfall-conquer T6, tryndamere-brambleback-conquer T7,
dragonstorm-brambleback-trinity-conquer T12), two CHAINs (trinity-skyfall-arena-second-battlefield-chain
T5, trinity-tryndamere-both-phases-chain T7) and dragonstorm-confront-grand-plaza.

**Slice 5 (#529, at `07a93ad`): Body/Order,** at (0, 7). Its seven: one BURST
(ivern-arena-trinity-body-order-hold T7) and six ALT_WINs (grand-plaza-recruit-vanguard T5,
karthus-machine-evangel-renata-plaza T6, plaza-armory-miss-fortune T6, vanguard-captain-manufactor-plaza
T4, ready-recruits-grand-plaza priced Mind/Order at T4, dragonstorm-confront-grand-plaza priced
Body/Fury at T7). Only vanguard-captain-manufactor-plaza paid by T4 inside the pair.

**Slice 6 (#537, at `aec0933`): Chaos/Order,** at (0, 10), the first pair not yet worked: the five
worked before it are the first five in the order. Its ten: one INFINITE, pursuer-herald-recruits,
which clocks T4 and is banned in Constructed; two CHAINs, ivern-ride-the-wind-double-conquer T6 and
ivern-arena-draven-chaos-order-chain T7; and seven ALT_WINs, four of them paying by T4
(ready-recruits-grand-plaza, zed-clone-eye-recruits, vanguard-captain-manufactor-plaza and
up-from-the-deep-flow-grand-plaza). No legal INFINITE, BURST or CHAIN of the pair paid by T4, which is why the issue asked for a BURST or CHAIN shape
(§5).

**Slice 7 (#553, at `9c11e01`): Calm/Order,** at (0, 12), the first pair not yet worked: the six
worked before it are the first six in the order at `9c11e01`. Its twelve: three BURSTs, all on Svellsongur (shen-kinkou-svellsongur-hold T6,
nasus-svellsongur-conquer-burst T6, ivern-svellsongur-four-tags-hold T8), no INFINITE, no CHAIN, and
nine ALT_WINs, five of them paying by T4, all on The Grand Plaza. No INFINITE, BURST or CHAIN of the
pair paid by T4, so the issue asked for a BURST or CHAIN shape (§5).
[2026-11-29, #777: these class labels are the catalogue at the named shas, which priced Svellsongur at
2^v. On 2026-10-09 R36 = B (#706) counts it at v + 1, and #722 re-classed shen-kinkou-svellsongur-hold
(5), nasus-svellsongur-conquer-burst (5) and ivern-svellsongur-four-tags-hold (7) as candidate ENGINE;
ahri-trinity-svellsongur-hold stays a candidate BURST, at 8 with three Svellsongur. The counts above are
history at their shas and are not re-derived here.]

**Slice 8 (#712, at `cd80f1e`): Body/Mind,** at (0, 15), the first pair not yet worked, ahead of
Fury/Mind at the same count alphabetically. Its fifteen: two INFINITEs (jayce-mesmerize-renata T5 and
renata-bubble-bot-ready T4, both unpriced since their Mind/Order fuel lux-infinite-energy is banned),
two BURSTs (blue-sentinel-trinity-force-hold and veteran-poro-weaponmaster-trinity-sentinel-hold, both
T6), six CHAINs (power-nexus-atlas-sentinel-time-warp, power-nexus-sentinel-renata-time-warp-chain,
power-nexus-sentinel-three-time-warps and sentinel-trinity-time-warp-chain at T6;
bottled-constellation-time-warp T10 and swain-double-conquer T7, both unpriced) and five ALT_WINs, two
of them paying by T4. No legal, priced INFINITE, BURST or CHAIN of the pair paid by T4, so the issue
asked for a BURST or CHAIN shape (§5).

**Slice 9 (#879, at `93ee976`): Fury/Mind,** at (0, 15), the first pair not yet worked. Its fifteen:
three INFINITEs (jhin-virtuoso-ekko-malzahar-vi T5, banned; jayce-mesmerize-renata T5 and
renata-bubble-bot-ready T4, both unpriced), two BURSTs (swain-brambleback-conquer-burst and
tryndamere-brambleback-conquer, both T7), six CHAINs (power-nexus-atlas-sentinel-time-warp,
power-nexus-sentinel-renata-time-warp-chain and power-nexus-sentinel-three-time-warps at T6;
swain-bard-brambleback-double-conquer-chain T7; bottled-constellation-time-warp T10 and
swain-double-conquer T7, both unpriced) and four ALT_WINs, two of them paying by T4. No legal, priced
INFINITE, BURST or CHAIN of the pair paid by T5, so the issue asked for a BURST or CHAIN shape (§5).

**Slice 10 (#882, at `86c20b1`): Chaos/Mind,** at (0, 17), the first pair not yet worked. Its
seventeen: two INFINITEs (jayce-mesmerize-renata T5 and renata-bubble-bot-ready T4, both unpriced), one
BURST (evelynn-in-control-blue-sentinel-hold T6), six CHAINs (yasuo-ride-the-wind-hold-curve-turn-five
T5; power-nexus-atlas-sentinel-time-warp, power-nexus-sentinel-renata-time-warp-chain and
power-nexus-sentinel-three-time-warps at T6; bottled-constellation-time-warp T10 and
swain-double-conquer T7, both unpriced) and eight ALT_WINs, four of them paying by T4
(gutter-palace-keeper-time-warp, a ninth, is banned). No legal, priced INFINITE, BURST or CHAIN of the
pair paid by T4, the turn a Chaos/Mind line has to pay by (the note under the table), so the issue
asked for a BURST or CHAIN shape (§5).

**Slice 11 (#889, at `476439a`): Mind/Order,** at (0, 32), the first pair not yet worked. Its
thirty-two: eight INFINITEs (renata-mastermind-points and renata-bubble-bot-ready T4,
jayce-mesmerize-renata T5, lux-infinite-power T3, empyrean-retreat-infinite-power T6, all five
unpriced; garen-fiora-malzahar-facebreaker-recruits T6; lux-infinite-energy and
lady-luminosity-loop-comet banned), two BURSTs (ivern-arena-sentinel-hold T6, ivern-sentinel-hold T7),
ten CHAINs (six at T6: power-nexus-atlas-sentinel-time-warp, power-nexus-benefactor-sentinel-time-warp,
power-nexus-sentinel-renata-time-warp-chain, power-nexus-sentinel-three-time-warps,
shen-sentinel-time-warp-chain and ivern-bard-four-tag-double-conquer; renata-time-warp-ekko-refresh
banned; swain-double-conquer T7, time-warp-hold-burst T9 and bottled-constellation-time-warp T10, all
three unpriced) and twelve ALT_WINs, five of them paying by T4. No legal, priced INFINITE, BURST or
CHAIN of the pair paid by T4, the turn a Mind/Order line has to pay by (the note under the table), so
the issue asked for a BURST or CHAIN shape (§5).

**Slice 12 (#892, at `2a606c5`): Calm/Chaos,** at (1, 9), the first pair not yet worked. Its nine:
five CHAINs (ahri-alluring-power-nexus-hold-curve-turn-four T4; mister-root-accelerated-yasuo-power-nexus-turn-four,
yasuo-ride-the-wind-hold-curve-turn-five and yasuo-windrider-ride-the-wind-chain T5;
ahri-draven-wildclaw-calm-chaos-opposite-boards T9, unpriced) and four ALT_WINs
(flurry-of-feathers-grand-plaza-win, frisky-hunter-grand-plaza and up-from-the-deep-flow-grand-plaza
T4, spiderling-swarm-grand-plaza T5); no INFINITE and no BURST. Its one CHAIN paying by T4, slice 7's
Ahri line, needs a Power Nexus, which 487.5 picks one game in three, and the issue asked for a BURST or
CHAIN shape (§5).

**Slice 13 (#902, at `d197e31`): Fury/Order,** at (1, 9), the first pair not yet worked. Its nine:
two INFINITEs (jhin-fiora-facebreaker-recall T4, twilight-reveler-eye-facebreaker-recruits T5), two
BURSTs (ivern-brambleback-conquer-burst T6, tryndamere-brambleback-conquer T7) and five ALT_WINs
(ready-recruits-grand-plaza and vanguard-captain-manufactor-plaza T4, grand-plaza-recruit-vanguard T5,
ferrous-forerunner-karthus-mech-plaza and karthus-machine-evangel-renata-plaza T6); no CHAIN. Its one
INFINITE paying by T4, the Jhin loop, needs an enemy unit defending a battlefield they control and wins
only through Azir, Sovereign or a Grand Plaza hold, and the issue asked for a BURST or CHAIN shape (§5).

**Slice 14 (#905, at `db87d63`): Calm/Mind,** at (1, 21), the first pair not yet worked. Its
twenty-one: two INFINITEs (renata-bubble-bot-ready T4 and jayce-mesmerize-renata T5, both unpriced),
three BURSTs (ahri-blue-sentinel-hold and svellsongur-copy-hold T6, nasus-ascended-sentinel-arena-hold
T7), seven CHAINs (ahri-alluring-power-nexus-hold-curve-turn-four T4; power-nexus-atlas-sentinel-time-warp,
power-nexus-sentinel-renata-time-warp-chain, power-nexus-sentinel-three-time-warps and
swain-shurelya-double-conquer T6; swain-double-conquer T7 and bottled-constellation-time-warp T10, both
unpriced) and nine ALT_WINs, six of them paying by T4 (gutter-palace and
keeper-of-masks-flurry-plaza-window T3; flurry-of-feathers-grand-plaza-win, frisky-hunter-grand-plaza,
leblanc-bashful-bloom-trevor-plaza and leblanc-temporary-plaza T4). Its one CHAIN paying by T4, slice
7's mono-Calm Ahri line, runs in a Calm/Mind deck but needs a Power Nexus, which 487.5 picks one game in
three, and the issue asked for a BURST or CHAIN shape (§5).

**Slice 15 (#913, at `f5ccbbd`): Calm/Fury,** at (3, 10), the last pair not yet worked. Its ten: two
INFINITEs (threshold-reveler-infinite-energy T4, reveler-svellsongur-jhin-infinite-power T5), four
BURSTs (reveler-loop-nasus-brambleback-conquer T4, nasus-ascended-brambleback-conquer and
tryndamere-brambleback-conquer T7, skyfall-ahri-conquer T8), one CHAIN
(ahri-alluring-power-nexus-hold-curve-turn-four T4) and three ALT_WINs, two of them paying by T4
(flurry-of-feathers-grand-plaza-win and frisky-hunter-grand-plaza, both on The Grand Plaza) and
desert-call-vi-sand-soldier-plaza banned. It had the most rows clocked by T4 of any pair, three, and
none of them pays by T4 in an ordinary Calm/Fury game: slice 7's Ahri line needs a Power Nexus, the
Reveler INFINITE needs an opponent who controls a Threshold of the Gray, and the Reveler BURST adds two
Nasus, Ascended by T3 on top of it (the play's §6). The issue asked for a BURST or CHAIN shape (§5).

## 3. The four Chaos/Fury lines

| line | class | pays | Chaos/Fury Hold baseline | beats it | catalogue |
|---|---|---|---|---|---|
| [Up from the Deep on the Plaza](2026-10-27-up-from-the-deep-puts-seven-on-the-plaza-by-turn-three-and-the-two-bodies-they-already-had-kill-five-of-them.md) | ALT_WIN | T4 (the clock prints T3, without its three bodies); CORRECTED 2026-10-27 (#494 / PR #497): the clock now prints T4 for this row. | T6 | yes, by two turns | up-from-the-deep-flow-grand-plaza, `status: candidate` |
| [Seal of Rage and Upstage Comedy under Tryndamere](2026-10-27-seal-of-rage-and-upstage-comedy-bring-tryndameres-nine-to-turn-six-the-turn-the-free-hold-curve-wins-and-one-hextech-ray-holds-it-to-three.md) | BURST | T6 | T6 | no, same turn | not entered: negative result |
| [A hidden Bushwhack readies Tryndamere on turn four](2026-12-15-a-hidden-bushwhack-readies-tryndamere-on-turn-four-but-the-hold-first-conquer-scores-seven-at-most-there-so-chaos-fury-only-ties-the-free-curve-at-turn-five.md) | BURST | T5 (7 at most on T4) | T6 on the clock, T5 by hand (#879) | no, same turn as the hand-walked curve | not entered: negative result (#502, PR #918) |
| [Without a Power Nexus, Yasuo tops Chaos/Fury at seven on turn four](2026-12-15-without-a-power-nexus-yasuo-tops-chaos-fury-at-seven-on-turn-four-and-draven-audacious-cannot-join-him-so-the-pair-has-no-new-chain-before-turn-five.md) | CHAIN | T5 (7 after T4) | T6 on the clock, T5 by hand (#879) | no, same turn as the hand-walked curve | not entered: negative result; the T4 Nexus line is slice 10's mister-root-accelerated-yasuo-power-nexus-turn-four (#502, PR #918) |

**The Plaza line** puts three Energy-2 bodies on The Grand Plaza by the end of T2, and one Up from the
Deep cast twice ([Flow]) adds four Tentacles on T3: seven units for twelve Energy and no Power, and the
T4 Hold wins. On the clock that is two turns ahead of the Hold curve. In the walk, the opponent's
ready bodies attack the Plaza on their T3 and kill five of the seven, because four of them are 1-Might
Tentacles. The cheapest answer costs nothing.

**The Tryndamere line** is the pair's only BURST. Its 1 + T x (1 + K) needs two Tryndamere, Barbarian
and three Red Brambleback in one attack. Seal of Rage brings that attack from T7 to T6, and T5 is out
of reach: a Tryndamere costs E7, so going first the two can only be bought on T4 and T5, and that
leaves no turn with 4 Energy for the third Brambleback. T6 is the Hold curve's own turn, so the line
is a negative result. Each play doc carries its own Breaks to, Needs and Not verified.

So Chaos/Fury now has one finisher paying by T4 on the clock's terms, and it is an ALT_WIN. The
clocked count for the pair stays at **0**: no Chaos/Fury BURST pays before T6, and no CHAIN was
searched.
[2026-10-31, #537: slice 6's yasuo-ride-the-wind-hold-curve-turn-five is a mono-Chaos CHAIN at T5, so it
fits Chaos/Fury too and beats its T6 baseline on the clock; it pays on T5, so the clocked column, which
counts pay by T4, stays at 0.]
[2026-12-15, #913: #502's second Chaos/Fury pass (PR #918) walked the Tryndamere play's Hold-first
Conquer lead and the CHAIN it left unsearched, the two rows added above. Both stop at 7 after T4 and win
at the T5 Hold, the hand-walked accelerated curve's turn, so neither entered the catalogue and the
pair's clocked count stays at 0. Section retitled from "The two Chaos/Fury lines".]

## 4. The six entries whose priced set is wider than their own cards

The clock folds fuel and payoff entries into a row, and for six finishers that widens the domains.
They count in a pair by their own cards in the "all four" column and by the priced set in the "pay by
T4" columns:

| entry | own cards | priced set | clock |
|---|---|---|---|
| renata-bubble-bot-ready | Mind | Mind/Order | T5 |
| swain-double-conquer | Mind | Mind/Order | T5 |
| bottled-constellation-time-warp | Mind | Mind/Order | T4 |
| ready-recruits-grand-plaza | Order | Mind/Order | T4 |
| jayce-mesmerize-renata | Mind | Mind/Order | T5 |
| dragonstorm-confront-grand-plaza | Body | Body/Fury | T12 |

Read by own cards alone, bottled-constellation-time-warp would count as paying by T4 in all five
Mind pairs. It cannot: its T4 is bought with the output of two Mind/Order loops.
[2026-10-31, #529: at `07a93ad` dragonstorm-confront-grand-plaza clocks T7, not T12; the other five
turns are unchanged, and the six are still the six of 89 (§2).]
[2026-10-31, #537: at `aec0933` they are five of 90. #528 prices ready-recruits-grand-plaza by its own
Order cards, so it is no longer wider; dragonstorm-confront-grand-plaza clocks T5 (#532, #544); the
other four turns are unchanged.]
[2026-12-02, #712: at `cd80f1e` only dragonstorm-confront-grand-plaza (Body, priced Body/Fury, T5) is
wider, one of 88. The four Mind rows lost their Mind/Order fuel when lux-infinite-energy was banned
(OGN-110, #669) and now print a turn for their own cards only: renata-bubble-bot-ready T4,
swain-double-conquer T7, bottled-constellation-time-warp T10, jayce-mesmerize-renata T5. §7's command
lists them with six more as unpriced (ten of 88) and never counts an unpriced row as paying by T4.]
[2026-12-03, #879: at `93ee976` dragonstorm-confront-grand-plaza is still the only wider row, one of
89; #851's empyrean-retreat-infinite-power (Mind/Order, T6) is the eleventh unpriced row.]

## 5. Stop rule

The #200 decision switches to the adversarial pass after three consecutive pairs with no line that
beats its baseline.

| slice | pair | a line that beats the baseline | consecutive pairs without one |
|---|---|---|---|
| #491 | Chaos/Fury | yes: up-from-the-deep-flow-grand-plaza, T4 against T6 on the clock | 0 |
| #496 | Body/Calm | yes: frisky-hunter-grand-plaza, T4 against T5 on the clock | 0 |
| #512 | Body/Chaos | yes: towering-combatant-up-from-the-deep-grand-plaza, T4 against T5 on the clock | 0 |
| #524 | Body/Fury | yes: towering-combatant-hidden-marai-grand-plaza, T4 against T5 on the clock | 0 |
| #529 | Body/Order | yes: galio-vanguard-captain-grand-plaza, T4 against T5 on the clock | 0 |
| #537 | Chaos/Order | yes: yasuo-ride-the-wind-hold-curve-turn-five, T5 against T6 on the clock (walked: T6) | 0 |
| #553 | Calm/Order | yes: ahri-alluring-power-nexus-hold-curve-turn-four, T4 against T5 on the clock (walked: T5) | 0 |
| #712 | Body/Mind | yes: two-sentries-trinity-force-turn-two-hold-curve-turn-four, T3 against T5 on the clock (hand count T4, walked: T5) | 0 |
| #879 | Fury/Mind | no: Renata Glasc, Mastermind on the Hold curve, T4 on the clock (hand count T5, walked: 6 after T5), against a free curve that is T6 on the clock and T5 by hand once one Legion Rearguard pays [Accelerate] ([walk](2026-12-03-one-accelerated-legion-rearguard-puts-the-fury-mind-hold-curve-at-turn-five-so-renata-glasc-only-ties-it-and-radiant-dawn-trades-her-away-on-turn-three.md), §2 and §6); no entry | 1 |
| #882 | Chaos/Mind | yes: mister-root-accelerated-yasuo-power-nexus-turn-four, T5 against T6 on the clock, and T4 by the hand count against the free curve's T5 by hand ([walk](2026-12-09-mister-root-accelerated-and-a-power-nexus-let-yasuo-score-the-eighth-point-on-turn-four-so-chaos-mind-beats-the-free-curve-by-a-turn-unopposed-and-radiant-dawn-breaks-it-on-their-turn-two.md): 5 after T4 against Radiant Dawn) | 0 |
| #889 | Mind/Order | yes: lillia-accelerated-chem-baroness-gold-power-nexus-renata-turn-four, T4 against T6 on the clock, and T4 by the hand count against the free curve's T5 by hand ([walk](2026-12-10-chem-baroness-banks-a-gold-for-the-fourth-power-nexus-rainbow-so-renata-glasc-scores-the-eighth-point-on-turn-four-and-mind-order-beats-the-free-curve-by-a-turn-unopposed.md): 6 after T4 against Radiant Dawn) | 0 |
| #892 | Calm/Chaos | yes: steel-paws-evelynn-in-control-facedown-hold-curve-turn-four, T3 against T5 on the clock, and T4 by the hand count against the free curve's T5 ([walk](2026-12-14-evelynn-in-control-lands-on-turn-two-over-a-facedown-card-so-calm-chaos-wins-at-the-turn-four-hold-unopposed-and-a-daring-poro-on-the-lone-steel-paws-holds-it-to-turn-five.md): 7 after T4 against Radiant Dawn, a win at the T5 Hold) | 0 |
| #902 | Fury/Order | yes: hand-of-noxus-seal-of-rage-turn-one-rearguard-shen-hold-turn-four, T4 against T6 on the clock, and T4 by the hand count against the free curve's T5 ([walk](2026-12-14-hand-of-noxus-and-a-seal-of-rage-accelerate-a-legion-rearguard-on-turn-one-so-shen-scores-the-eighth-point-at-the-turn-four-hold-unopposed-and-a-daring-poro-on-the-second-rearguard-holds-it-to-turn-five.md): 7 after T4 against Radiant Dawn, a win at the T5 Hold) | 0 |
| #905 | Calm/Mind | yes: steel-paws-blue-sentinel-ahri-alluring-hold-curve-turn-four, T4 against T5 on the clock, and T4 by the hand count against the free curve's T5 ([walk](2026-12-15-blue-sentinel-lands-on-turn-two-so-ahri-alluring-scores-twice-at-the-turn-four-hold-and-calm-mind-wins-unopposed-and-a-daring-poro-on-the-lone-steel-paws-holds-it-to-turn-five.md): 7 after T4 against Radiant Dawn, a win at the T5 Hold) | 0 |
| #913 | Calm/Fury | yes: steel-paws-svellsongur-ahri-alluring-hunters-circle-hold-curve-turn-four, T4 by the hand count on Hunters' Circle (one game in three, 487.5) against the free curve's T5, T5 on the clock, which does not read the Circle's discount ([walk](2026-12-15-on-hunters-circle-ahri-alluring-costs-four-so-svellsongur-is-equipped-before-the-turn-four-hold-and-calm-fury-wins-unopposed-and-two-radiant-dawn-attackers-take-her-battlefield-on-their-turn-three.md): 3 after T4 against Radiant Dawn, who stand at 5) | 0 |

The next pair in the order is **Body/Calm** (baseline T5). [2026-10-27, #496: Body/Calm was slice 2;
the next pair not yet worked is **Body/Chaos** (baseline T5), §2.] [2026-10-27, #512: Body/Chaos was slice 3; the next
pair not yet worked is **Body/Fury** (baseline T5), §2.] [2026-10-27, #524: Body/Fury was slice 4; the next pair
not yet worked is **Body/Order** (baseline T5), §2.] [2026-10-31, #529: Body/Order was slice 5; the next
pair not yet worked is **Chaos/Order** (baseline T6), §2.] [2026-10-31, #537: Chaos/Order was slice 6; the next pair not
yet worked is **Calm/Order** (baseline T5), §2.] [2026-11-16, #553: Calm/Order was slice 7; the next
pair not yet worked is **Body/Mind** (baseline T5), §2.] [2026-12-02, #712: Body/Mind was slice 8;
the next pair not yet worked is **Fury/Mind** (baseline T6), §2.] [2026-12-03, #879: Fury/Mind was slice 9;
the next pair not yet worked is **Chaos/Mind** (baseline T6 on the clock, T5 by hand with Mister Root
or Lillia, Fae Fawn), §2.] [2026-12-09, #882: Chaos/Mind was slice 10, and it found a line, so the
count of consecutive pairs without one goes from 1 back to 0; the next pair not yet worked is
**Mind/Order** (baseline T6 on the clock, T5 by hand with Lillia, Fae Fawn), §2.] [2026-12-10, #889:
Mind/Order was slice 11, and it found a line, so the count of consecutive pairs without one stays at
0; the next pair not yet worked is **Calm/Chaos** (baseline T5), §2.] [2026-12-14, #892: Calm/Chaos was
slice 12, and it found a line, so the count of consecutive pairs without one stays at 0; the next pair
not yet worked is **Fury/Order** (baseline T6 on the clock, T5 by hand with Legion Rearguard), §2.] [2026-12-14, #902: Fury/Order was
slice 13, and it found a line, so the count of consecutive pairs without one stays at 0; the next pair
not yet worked is **Calm/Mind** (baseline T5), §2.] [2026-12-15, #905: Calm/Mind was
slice 14, and it found a line, so the count of consecutive pairs without one stays at 0; the next pair
not yet worked, and the last of the fifteen, is **Calm/Fury** (baseline T5), §2.] [2026-12-15, #913: Calm/Fury was
slice 15, and it found a line, so the count of consecutive pairs without one stays at 0. **All fifteen
pairs have a slice**; no pair is left not yet worked, and the #200 stop rule never fired.]

**Slice 2, Body/Calm (#496).** One line was walked:
[two Frisky Hunters on the Plaza](2026-10-27-two-frisky-hunters-put-seven-on-the-plaza-by-turn-three-a-tank-raises-the-free-answer-to-three-might-and-their-six-still-kill-four.md).
Two Energy-1 bodies take The Grand Plaza on T2, a Frisky Hunter and its Bird join them on T2 and
another on T3 with a Mutated Mouser: seven units for twelve Energy and no Power, and the T4 Hold wins.
That is T4 on the clock against the Body/Calm Hold baseline of T5, so it enters as a candidate. In the
walk, against the same deck and draws as slice 1's Plaza play, the Mouser's [Tank] raises the price of
killing one of the seven from 1 Might to 3, and the opponent's two T2 bodies attack with 6 anyway: 3 to
3 after their T4. It is castable by T3 in 0.56% of games. No other line was walked: the other Body/Calm
cards that put two or more units on the board by T3 are Flurry of Feathers, already catalogued in
flurry-of-feathers-grand-plaza-win, and Desert's Call, which makes units at the Hunter's rate as a spell
and rests on [Repeat] (the play's Leads). The pair's two catalogued BURSTs pay at T6 on the clock, and no new BURST or CHAIN was searched, so
its clocked count stays at **0**.

**Slice 3, Body/Chaos (#512).** One line was walked:
[a Towering Combatant on the Plaza](2026-10-27-a-towering-combatant-makes-one-plaza-kill-cost-six-their-six-kill-only-it-and-the-turn-four-rebuild-wins-the-turn-five-hold.md).
Two Determined Sentries take The Grand Plaza on T2 and Towering Combatant, a [Tank] that is 5 Might as
a defender, is played onto it. On T3 Up from the Deep, a third Sentry and Pit Rookie, whose buff makes
the Combatant 6, make seven: twelve Energy, no Power, and the T4 Hold wins. That is T4 on the clock
against the Body/Chaos Hold baseline of T5, so it enters as a candidate, and its kill price is 6 where
slice 1's was 1 and slice 2's 3. In the walk, against the same deck and draws as the two earlier Plaza
plays, their T3 attack with exactly 6 kills the Combatant and nothing else, so the T4 Hold sees six.
The [Flow] casting and a second Combatant rebuild to nine behind a new 6-Might Tank, their 6 can again
kill only it, and **the T5 Hold wins the game**: the first identity-first Plaza walk to win, on the
baseline's own turn. It is castable with its Tank by T3 in 0.36% of games. No other line was walked:
the pair's other cheap multi-unit card is Up from the Deep itself, already the slice-1 entry, and its
two catalogued CHAINs pay at T7 and T9 on the clock. No new BURST or CHAIN was searched, so its clocked
count stays at **0**.

**Slice 4, Body/Fury (#524).** One line was walked:
[a hidden Marai on the Plaza](2026-10-27-a-hidden-marai-is-the-seventh-unit-for-no-energy-so-a-tank-fits-by-turn-three-and-their-six-still-take-it-to-six.md).
Body/Fury has no card at Energy 4 or less that makes two units for one card, so going first the seven
cards seen by T3 have to be the seven units, and under a legend that adds no Energy seven with Towering
Combatant among them cost 13 Energy against 12.
Mischievous Marai (Fury) is hidden at the Plaza on T2 for one Power from a rune already exhausted for
Energy, and played from there for no Energy: two Sentries on T1, the Combatant and the hide on T2, a
third Sentry, Pit Rookie and Pouty Poro on T3. Seven units, 11 Energy and 1 Power, kill price 6. That is
T4 on the clock against the Body/Fury Hold baseline of T5, so it enters as a candidate. In the walk,
against the same deck and draws as the three earlier Plaza plays, their two 3-Might attackers kill only
the Combatant; Marai, played inside that showdown, deals 2 and kills neither, and the T4 Hold sees six.
The hand is empty after T3, so there is no rebuild, and **it does not win by T5**. It is castable with
its Tank on the board by the end of T3 in 0.0011% of games (0.0077% counting a T3 hide that needs the
opponent's window). No other line was walked: the pair's catalogued CHAINs and BURSTs pay at T5 or later
on the clock. The same shell under the other Fury/Body legend, Butcher of the Sands, pays the
thirteenth Energy with no Marai and is about fifteen times as castable (0.0160%); it is a Lead of the
play, not walked. No new BURST or CHAIN was searched, so its clocked count stays at **0**.

**Slice 5, Body/Order (#529).** One line was walked:
[Galio and a Vanguard Captain on the Plaza](2026-10-31-galio-is-a-six-might-tank-for-three-energy-and-a-vanguard-captain-makes-three-so-eight-hold-the-plaza-and-their-six-kill-nothing.md).
Order has both things the Body slices lacked: a [Tank] that is 6 Might for three Energy, Galio,
Indefatigable, and a card that is three units, Vanguard Captain, once another card has been played that
turn. Two Determined Sentries take The Grand Plaza on T2, and Galio and a third Sentry are played onto
it; on T3 Pit Rookie buffs Galio to 7 and turns the Captain's [Legion] on. Eight units for 11 Energy and
2 Order Power, both Powers runes that had already paid their Energy, and two kills cost 8 Might. That is
T4 on the clock against the Body/Order Hold baseline of T5, so it enters as a candidate. In the walk,
against the same deck and draws as the four earlier Plaza plays, their two 3-Might attackers bring 6,
all of it must go to Galio, he survives, both of theirs die, and **the T4 Hold wins the game**: the first
identity-first Plaza walk to win on T4. Eight with Galio by the end of T3 happen in 0.0116% of games and
seven with Galio in 0.4405%; the two Order Powers fail on 5.63% of six-and-six rune splits. No other
line was walked: the pair's other cheap multi-unit cards, Faithful Manufactor and Royal Guard, make one
token each, and the Manufactor shape is already catalogued. No new BURST or CHAIN was searched, so its
clocked count stays at **0**.

**Slice 6, Chaos/Order (#537).** One line was walked:
[Yasuo fires on turn four off the Hold curve](2026-10-31-yasuo-fires-on-turn-four-off-the-hold-curve-so-chaos-order-wins-turn-five-unopposed-and-their-free-turn-three-attack-makes-it-six.md).
This slice had to search a BURST or CHAIN shape, and **none in the pair reaches 8 by T4**: the T4
ceiling is the Hold curve's 5, plus one Yasuo point, plus Power Nexus's 1, which is 7. Shapes checked:
Yasuo, Windrider with Ride the Wind (a point per copy per turn); Shen, Leader of the Kinkou Order (E6
P2, T5 at best); Power Nexus (four rainbow Power at a Hold, one game in three); Draven, Audacious
(needs a combat won); the two catalogued Ivern CHAINs (T6, T7); Reckoner's Arena and Karthus, Eternal.
The CHAIN that pays is the Yasuo one, on T5. One Yasuo played to base on T3 shuttles base to A, A to
base with Ride the Wind, which readies him, and base to A again on T4. He starts T5 at A, so T5 runs the
mirror, A to base, Ride the Wind to A, and A to base. The point is a
194.1.c gain, so 470 does not cap it. On top of the Hold curve that is 6 on T4 and 8 on T5. The
Chaos/Fury shuttle play had the same cards at T6 because it fired three Yasuos together. That is T5 on
the clock against the Chaos/Order Hold baseline of T6, so it enters as a candidate CHAIN. In the walk,
against the same deck and draws as the Galio walk, their free T3 attack takes the second battlefield
back while Yasuo has used the T3 mana, and **it wins on T6**, against the free curve's T8 on the same
board. Like the slice-4 entry, the walk loses to the clock. The cheapest break is Hidden Blade, in
their own identity: hidden for one Power, played for no Energy. On curve it happens in 6.76% of games
with nine Energy-2 bodies. Its entry is mono-Chaos and adds a CHAIN to every Chaos pair, but it pays
on T5, so the pair's clocked count stays at **0**.

**Slice 7, Calm/Order (#553).** One line was walked:
[Ahri lands on turn three and a Power Nexus pays the eighth point](2026-11-16-ahri-lands-on-turn-three-and-a-power-nexus-pays-the-eighth-point-so-calm-order-wins-turn-four-unopposed-and-turn-five-when-they-take-b.md).
The slice had to search a BURST or CHAIN shape. **No BURST in the pair reaches 8 by T4:** all three
run through Svellsongur, and Ahri, Alluring with an equipped Svellsongur costs E9 + 3 Power, so it
fires on T5 at the earliest. The pair had no CHAIN, and one pays by T4. Two Steel Paws on T1 give
Calm its T5 Hold curve, which stands at 4 after T3. Ahri, Alluring is played onto battlefield A on T3
for E5 and one recycled Calm rune. A is Power Nexus, and the T4 Beginning Phase comes before the
Channel Phase. So T4 Holds both battlefields (6), fires Ahri's hold trigger (7, a 194.1.c gain that
470 does not cap) and the Nexus (8, its four rainbow paid by recycling the four runes left on the
board). That is T4 on the clock against the Calm/Order Hold baseline of T5, so it enters as a
candidate CHAIN. Shen, Leader of the Kinkou Order on T3 leaves the same four runes and is the same
T4; it is a Lead of the play, not an entry. In the walk, against the same deck and draws as the
slice-6 Yasuo walk, their T3 attack (nine Might) takes B, so T4 is 7, and **it wins on T5**. On the
same board the free curve wins on T7. Had they attacked A, a hidden Block kills all three attackers
and the line wins on T4. The cheapest break is Charm, in their own identity: one Energy and one Power
move Ahri off A before her trigger. With the Nexus chosen (one game in three) it happens in 0.47% of
games. The clock prices deployment and not the point sum: it prints T4 for the entry with the Nexus
removed, which the hand count makes T5. Its entry adds a CHAIN, and one clocked by T4, to every Calm
pair, so **Calm/Order's clocked count goes from 0 to 1**.

**Slice 8, Body/Mind (#712).** One line was walked:
[one Trinity Force on turn two puts the Body Hold curve at eight on turn four](2026-12-02-one-trinity-force-on-turn-two-puts-the-body-hold-curve-at-eight-on-turn-four-and-body-mind-wins-turn-five-when-they-kill-the-carrier.md).
The slice had to search a BURST or CHAIN shape. **No BURST in the pair reaches 8 by T4:** both run on
Blue Sentinel and three Trinity Force and clock T6. The pair's priced CHAINs clock T6, and one more
pays by T4. Two Determined Sentry on T1 give Body its T5 Hold curve, which stands at 2 after T2's two
Conquers. One Trinity Force on T2 (E4, all four runes) is equipped to the Sentry at A for one recycled
Body rune, so its *"When I hold, score 1 point"* fires at the T3 Hold (5) and the T4 Hold (8, a 194.1.c
gain that 472 does not cap). The clock prints T3 for the entry, one turn too soon because it prices
deployment and not the point sum; the hand count is T4, against the Body/Mind Hold baseline of T5, so
it enters as a candidate CHAIN. In the walk, against the same deck and draws as the slice-7 walk, the
T2 gear leaves B to a lone Might-1 Sentry and their Daring Poro takes it. A Blue Sentinel on A on T3
would make the carrier's T4 point fire twice (7) and a third Sentry's Conquer of B the eighth, so their
T3 attack kills the carrier instead, and **it wins on T5**; without that attack it wins on T4. On the
same board the free curve does not reach 8 inside the walk. The cheapest break is Hidden Blade or Soul
Harvest on the carrier on their T2, one Power and two Energy in their own identity. The cards are in
hand in 1.15% of deals going first. The entry is mono-Body and adds a CHAIN, and one clocked by T4, to
every Body pair, so **Body/Mind's clocked count goes from 0 to 1**.

**Slice 9, Fury/Mind (#879).** One line was walked:
[one Accelerated Legion Rearguard puts the Fury/Mind Hold curve at turn five](2026-12-03-one-accelerated-legion-rearguard-puts-the-fury-mind-hold-curve-at-turn-five-so-renata-glasc-only-ties-it-and-radiant-dawn-trades-her-away-on-turn-three.md).
The slice had to search a BURST or CHAIN shape. **No BURST in the pair reaches 8 by T5:** both need
Red Brambleback's doubled Conquer plus Swain (E6) or two Tryndamere (E7 + 2 each), and clock T7. The
pair's priced CHAINs clock T6 (three Power Nexus and Time Warp lines) or T7 (Swain). The synthesized
CHAIN is Renata Glasc, Mastermind on the Hold curve: two Energy-2 bodies take both battlefields, Renata
(E5) lands on A on T3, and her E4 + four Mind Power point on T4 makes the Hold at the start of T5 the
ninth. `--price SFD-088:1 --bodies 2` pays it on T4, against the clock's T6. But the walk found that
`OGN-010 Legion Rearguard` paid with its [Accelerate] on T2 (E3 and one recycled Fury rune) enters
ready and conquers B the same turn, so **the free Fury/Mind curve is 2, 4, 6, 8 and wins at the start
of T5 as well**; Renata adds one point of margin and no turn. The clock's own `--price OGN-010:2` pays
both bodies on T2, while its baseline counts only Energy-1 bodies. Against the same deck and draws as
slices 7 and 8, their T3 attack trades Ramhound and Sunlit Guardian for Renata and a Rearguard, and the
line stands at 6 after T5. **No entry is promoted, and the count of pairs without a line that beats
its baseline goes from 0 to 1.** The same reading puts every T6 pair's free curve at T5 by hand, since
each holds Fury, Chaos (`UNL-127 Mister Root`, E2) or Mind (`UNL-082 Lillia, Fae Fawn`, E3); slice 6's
yasuo-ride-the-wind-hold-curve-turn-five (Chaos/Order, T5 on the clock) ties that curve rather than
beating it. Neither the slice 1 nor the slice 6 row above is rewritten here.

**Slice 10, Chaos/Mind (#882).** One line was walked:
[Mister Root Accelerated and a Power Nexus let Yasuo score the eighth point on turn four](2026-12-09-mister-root-accelerated-and-a-power-nexus-let-yasuo-score-the-eighth-point-on-turn-four-so-chaos-mind-beats-the-free-curve-by-a-turn-unopposed-and-radiant-dawn-breaks-it-on-their-turn-two.md).
The slice had to search a BURST or CHAIN shape, and had to pay by T4 to beat the free curve's T5 by
hand. **No BURST in the pair reaches 8 by T4:** its only multiplier, Blue Sentinel, doubles Hold
effects (Evelynn, In Control's point, the Nexus's) that the T4 runes pay once at most, and Evelynn on
the accelerated curve is 7 at the T4 Hold. The pair's priced CHAINs clock T5 (slice 6's Yasuo shuttle,
7 after T4) or T6 (three Power Nexus and Time Warp lines). The synthesized CHAIN puts slice 6's shuttle
on slice 9's accelerated curve: Mister Root paid with [Accelerate] on T2 takes B the turn it lands,
Yasuo, Windrider (E5 P1) lands on T3 and leaves exactly four runes on the board, the T4 Hold of both
battlefields is 6, a Power Nexus Hold point paid with those four runes is 7, and the two channelled
runes pay Ride the Wind for Yasuo's third move and the eighth point, all inside T4. The clock prints it
at T5 (it charges a Hold payoff after the last card, here Ride the Wind, paid after the Hold); either
way it beats the baseline, so it enters as `status: candidate`. Against the same deck and draws as
slices 7 to 9, Daring Poro kills Mister Root on B on their T2, and the line stands at 5 after T4.
**The count of pairs without a line that beats its baseline goes from 1 back to 0.** The entry is
mono-Chaos plus a colourless battlefield, so it adds a CHAIN in all five Chaos pairs; it adds no clocked
count, because the clock reads T5.

**Slice 11, Mind/Order (#889).** One line was walked:
[Chem-Baroness banks a Gold for the fourth Power Nexus rainbow, so Renata Glasc scores the eighth point on turn four](2026-12-10-chem-baroness-banks-a-gold-for-the-fourth-power-nexus-rainbow-so-renata-glasc-scores-the-eighth-point-on-turn-four-and-mind-order-beats-the-free-curve-by-a-turn-unopposed.md).
The slice had to search a BURST or CHAIN shape, and had to pay by T4 to beat the free curve's T5 by
hand. **No BURST in the pair reaches 8 by T4:** its two BURSTs are Ivern, Friend to All (E6) with Blue
Sentinel, whose first Hold after landing is T5 at the earliest. The pair's priced CHAINs all clock T6
(Time Warp is E10 P4; Shen, Leader of the Kinkou Order and Ivern are E6). Slice 10's play put Renata
Glasc, Mastermind at 7 on T4 on the accelerated curve, because the four runes a Power Nexus takes at
the T4 Hold leave three for her four. The synthesized CHAIN closes that gap with the pair's own legend:
Lillia, Fae Fawn paid with [Accelerate] on T2 takes the second battlefield the turn she lands, the T3
Hold is 4 and `SFD-201 Chem-Baroness` turns it into a Gold, Renata (E5) comes from the Champion Zone on
T3 and leaves all five runes on the board, the T4 Hold is 6, the Gold and three runes pay the Nexus for
7, and the two left plus the two channelled pay Renata's point for 8, all inside T4. The clock prints it
at T4, two turns ahead of its T6 and a turn ahead of the hand count's T5, so it enters as `status:
candidate`. Against the same deck and draws as slices 7 to 10, Daring Poro kills the T1 body on B on
their T2 and they keep B, and the line stands at 6 after T4. **The count of pairs without a line that
beats its baseline stays at 0.** The entry needs Chem-Baroness, so it counts in Mind/Order only.

**Slice 12, Calm/Chaos (#892).** One line was walked:
[Evelynn, In Control lands on turn two over a facedown card](2026-12-14-evelynn-in-control-lands-on-turn-two-over-a-facedown-card-so-calm-chaos-wins-at-the-turn-four-hold-unopposed-and-a-daring-poro-on-the-lone-steel-paws-holds-it-to-turn-five.md).
The slice had to search a BURST or CHAIN shape, and had to pay by T4 to beat the free curve's T5 (two
Steel Paws on T1; T5 on the clock and by hand). **The pair has no BURST, and none reaches 8 by T4:**
the pool's only multiplier of a Hold, Blue Sentinel, is Mind. Of the pair's five CHAINs, slice 7's Ahri
line pays by T4 only on a Power Nexus, one game in three; slice 10's Mister Root line and the two Yasuo
lines clock T5; ahri-draven-wildclaw-calm-chaos-opposite-boards is unpriced at T9. The synthesized CHAIN
spends the T2 runes the free curve leaves idle: two Steel Paws on T1 take both battlefields on T2,
Evelynn, In Control (E4 P1) lands at one of them the same turn over a card hidden there for a second
recycled rune, and her hold trigger adds a point at the T3 and the T4 Holds: 8 at the T4 Hold, on any
battlefield. The clock prints it at T3 (it charges the first Hold after the last card, and the line
needs two), a turn ahead of the hand count's T4, which beats the free curve's T5; it enters as
`status: candidate`. A Yasuo shuttle on Unforgiven with a Power Nexus clocked T5, a tie, and was not
entered (the play's §6). Against the same deck and draws as slices 7 to 11, Daring Poro takes the
battlefield left to the lone Steel Paws on their T2; a Sunlit Guardian that Unforgiven moves there
retakes it on T4, and the line stands at 7 after T4 and wins at the T5 Hold. **The count of pairs
without a line that beats its baseline stays at 0.** Steel Paws is Calm and Evelynn is Chaos, so the
entry counts in Calm/Chaos only.

**Slice 13, Fury/Order (#902).** One line was walked:
[Hand of Noxus and a Seal of Rage accelerate a Legion Rearguard on turn one](2026-12-14-hand-of-noxus-and-a-seal-of-rage-accelerate-a-legion-rearguard-on-turn-one-so-shen-scores-the-eighth-point-at-the-turn-four-hold-unopposed-and-a-daring-poro-on-the-second-rearguard-holds-it-to-turn-five.md).
The slice had to search a BURST or CHAIN shape, and had to pay by T4 to beat the free curve's T5 by hand
(one Legion Rearguard to base on T1 and a second accelerated on T2; T6 on the clock). **No BURST in the
pair reaches 8 by T4:** its two are Red Brambleback multipliers of a Conquer for E26 and E28. The pair
has no CHAIN, and its one INFINITE clocked by T4, the Jhin loop, runs in a Fury/Order deck but needs a
defended enemy battlefield and Azir or the Plaza to win. The synthesized CHAIN uses the pair's own
legend: `OGN-253 Hand of Noxus` and a Seal of Rage, the Seal paid by a Fury rune spent on Energy and
recycled, pay a Legion Rearguard's [Accelerate] on T1, so it takes a battlefield a turn before the free
curve; a second Rearguard takes the other on T2; on T3 a second Seal turns the legend on again and
Shen, Leader of the Kinkou Order (E6 P2) lands beside the first Rearguard, and his hold trigger is the
eighth point at the T4 Hold, on any battlefield. The clock prints it at T4 and the hand count agrees, a
turn ahead of the free curve's T5 and two of the clock's T6; it enters as `status: candidate`. A Power
Nexus variant (the T1 trick and the Nexus paid at the T4 Hold, no Shen) is commoner but asks the
battlefield, and was not entered (the play's §6). Against the same deck and draws as slices 7 to 12,
Daring Poro takes the second Rearguard's battlefield on their T2; an accelerated Rek'Sai, Breacher
retakes it on T4, and the line stands at 7 after T4 and wins at the T5 Hold. **The count of pairs
without a line that beats its baseline stays at 0.** The entry needs Hand of Noxus, so it counts in
Fury/Order only.

**Slice 14, Calm/Mind (#905).** One line was walked:
[Blue Sentinel lands on turn two, so Ahri, Alluring scores twice at the turn-four Hold](2026-12-15-blue-sentinel-lands-on-turn-two-so-ahri-alluring-scores-twice-at-the-turn-four-hold-and-calm-mind-wins-unopposed-and-a-daring-poro-on-the-lone-steel-paws-holds-it-to-turn-five.md).
The slice had to search a BURST or CHAIN shape, and had to pay by T4 to beat the free curve's T5 (two
Steel Paws on T1, the same 2, 4, 6, 8 on the clock and by hand). **No BURST in the pair reaches 8 by
T4:** beside one Blue Sentinel a Hold is worth 1 + 2N for N Ahri, and eight asks three Ahri, E19 P4 with
the Sentinel, against 12 Energy by T3; the pair's three BURSTs clock T6 and T7. Its one CHAIN clocked by
T4 is slice 7's Ahri line, which needs a Power Nexus, and its two INFINITEs are unpriced. The synthesized
CHAIN is slice 12's shape with the four-cost slot spent on a multiplier: on the free curve,
`UNL-087 Blue Sentinel` (Mind, E4 P1) lands on T2 beside one Steel Paws; its T3 hold trigger adds the
rainbow that pays `OGN-066 Ahri, Alluring` (Calm, E5 P1) from the Champion Zone under
`OGN-255 Nine-Tailed Fox` (tag Ahri) onto the same battlefield on T3; and at the T4 Hold the Sentinel
fires her hold point twice: 8, on any battlefield. The clock prints it at T4 and the hand count agrees, a
turn ahead of the free curve's T5; it enters as `status: candidate`. Renata Glasc, Mastermind on T3 and
Svellsongur on Ahri each reach 7 after T4, and a Power Nexus asks four rainbow at a T3 Hold with three
runes (the play's §6). The six ALT_WINs paying by T4 count apart, and all but gutter-palace need The
Grand Plaza. Against the same deck and draws as slices 7 to 13, Daring Poro takes the battlefield left to
the lone Steel Paws on their T2; an accelerated Lillia, Fae Fawn retakes it on T4, and the line stands at
7 after T4 and wins at the T5 Hold. **The count of pairs without a line that beats its baseline stays
at 0.** Blue Sentinel is Mind and Steel Paws and Ahri are Calm, so the entry counts in Calm/Mind only.

**Slice 15, Calm/Fury (#913).** One line was walked:
[On Hunters' Circle Ahri, Alluring costs four, so Svellsongur is equipped before the turn-four Hold](2026-12-15-on-hunters-circle-ahri-alluring-costs-four-so-svellsongur-is-equipped-before-the-turn-four-hold-and-calm-fury-wins-unopposed-and-two-radiant-dawn-attackers-take-her-battlefield-on-their-turn-three.md).
The slice had to search a BURST or CHAIN shape, and had to pay by T4 to beat the free curve's T5 (two
Steel Paws on T1, 2, 4, 6, 8 on the clock and by hand). **No BURST in the pair reaches 8 by T4:** a
single Hold worth eight asks five Svellsongur on one Ahri, past the three-copy cap (E20 P10), and the
pair's four BURSTs clock T4 only through the Reveler loop's enemy Threshold, then T7 and T8. Of its three
rows clocked by T4, none pays in an ordinary Calm/Fury game (the slice paragraph in §2). The synthesized
CHAIN is slice 14's Svellsongur lead, one rune short there, with the rune given back by a battlefield:
on the free curve `SFD-059 Svellsongur` (Calm, E3 P1) goes to base on T2 with the idle runes; on T3
`RAD-163 Hunters' Circle` makes `OGN-066 Ahri, Alluring` (Calm, E5 P1), the first unit played there,
cost E4, so the fifth rune pays the equip (E1 plus Calm); and at the T4 Hold her hold point fires twice,
printed and copied (R36 = B): 8. Calm/Fury's only legend, `VEN-139 Rogue Assassin`, is Akali, so Ahri
is drawn. The hand count is T4 on Hunters' Circle, one game in three, and T5 off it; the clock prints
T5 because it prices Ahri at E5 (side-finding on #913). The entry is promoted on the hand count and
enters as `status: candidate`. Against the same deck and draws as slices 7 to 14, Daring Poro takes
the battlefield left to the lone Steel Paws on their T2; on their T3 Trusty Ramhound and Sunlit Guardian
attack the Circle at 6 against Ahri's 4, kill her and the Paws and take it, and the line stands at 3
after T4 against their 5. **The count of pairs without a line that beats its baseline stays at 0, and
all fifteen pairs have a slice.** Steel Paws, Svellsongur and Ahri are Calm and the Circle is
colourless, so the entry counts in every Calm pair; it beats the baseline only on the Circle.

## 6. Not verified

The table counts entries, not decks. An entry fits a pair if its cards do; whether a real list in that
pair would run it is not asked. The clock is the optimistic lower bound its own header states: perfect
draws, nothing cast against the line, no interaction. It also does not charge an entry's `anyBodies`,
and §3 shows one row where that moves the turn. The other pay-by-T4 rows were not re-priced by hand. SETTLED 2026-10-27: #494 / PR #497 made the clock charge `anyBodies`.
ALT_WIN turns are reported, not ranked.

## 7. The command

Run from the repository root of a checkout of `e3101e5`, with `coverage.mjs` saved anywhere. On a
later checkout the table moves: this slice's own entry, up-from-the-deep-flow-grand-plaza, is a
mono-Chaos ALT_WIN and adds one to the ALT_WIN and "all four" columns of every Chaos pair. [2026-10-31, #537: §2 now holds one table, this command on `aec0933` plus slice 6's entry, and its
changelog names the sha and the movers of each earlier measurement.] [2026-11-16, #553: the same
command on `9c11e01` printed the §2 table of #537 byte for byte; the table now in §2 is that command
on `9c11e01` plus slice 7's entry.] [2026-12-02, #712: the command below now reads the rest of each clock line and
marks a row unpriced when it says `NEEDS UNSATISFIABLE` or `no legal consumer`; such a row is never
counted as paying by T4, and a last line lists them. The table in §2 is this command on `cd80f1e` plus
slice 8's entry.] [2026-12-03, #879: #807 (`c995f6f`) split `data/combos.json` into one file per entry
under `data/combos/`, and on `93ee976` the command stopped with `ENOENT` on `data/combos.json`. It now
reads the entries through `loadCombos()` from `scripts/lib/combos.mjs`, which returns the old file's
`{ notes, combos }` shape sorted by id. The table in §2 is this command on `93ee976`.]

```
npm run -s adversarial -- --turns | node coverage.mjs
```

```js
// #491: finishers by legend domain pair. stdin = `npm run adversarial -- --turns`.
import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
// #879: #807 split data/combos.json into data/combos/<id>.json; loadCombos() returns the old file's shape.
const { loadCombos } = await import(pathToFileURL(`${process.cwd()}/scripts/lib/combos.mjs`).href);
const read = (f) => JSON.parse(readFileSync(f, "utf8"));
const dom = new Map(read("data/cards.json").cards.map((c) => [c.base.toUpperCase(), c.domains || []]));
const banned = new Set(read("data/legality.json").entries
  .filter((r) => r.format === "constructed" && r.status === "banned").flatMap((r) => r.bases.map((b) => b.toUpperCase())));
const clock = new Map();
for (const l of readFileSync(0, "utf8").split("\n")) {
  const m = l.match(/^\s+T\s*(\d+) vs T\d baseline\s+(?:SLOWER)?\s+\w+\s+(\S+)\s+(\S+)(.*)/);
  // #712: a row whose fuel or payoff the clock could not find prints a turn for its own cards only.
  if (m) clock.set(m[3], { pays: +m[1], closure: m[2] === "colourless" ? [] : m[2].split("/"),
    unpriced: /NEEDS UNSATISFIABLE|no legal consumer/.test(m[4]) });
}
const F = ["INFINITE", "BURST", "CHAIN", "ALT_WIN"];
const fin = loadCombos().combos.filter((e) => F.includes(e.class)).map((e) => ({
  id: e.id, cls: e.class, ...clock.get(e.id),
  own: [...new Set(e.uses.flatMap((u) => dom.get(u.card.toUpperCase())))],
  banned: e.uses.some((u) => banned.has(u.card.toUpperCase())) }));
const D = ["body", "calm", "chaos", "fury", "mind", "order"];
const fits = (ds, p) => ds.every((d) => p.includes(d));
const rows = [];
for (let i = 0; i < 6; i++) for (let j = i + 1; j < 6; j++) {
  const p = [D[i], D[j]];
  const own = fin.filter((f) => fits(f.own, p));
  const n = (c) => own.filter((f) => f.cls === c).length;
  const t4 = (cls) => fin.filter((f) => cls(f.cls) && fits(f.closure, p) && f.pays <= 4 && !f.banned && !f.unpriced);
  rows.push({ p: p.join("/"), base: p.includes("body") || p.includes("calm") ? 5 : 6,
    inf: n("INFINITE"), burst: n("BURST"), chain: n("CHAIN"), alt: n("ALT_WIN"), all: own.length,
    t4: t4((c) => c !== "ALT_WIN"), altT4: t4((c) => c === "ALT_WIN"), banned: own.filter((f) => f.banned) });
}
console.log("| pair | Hold baseline | INFINITE | BURST | CHAIN | clocked, pay by T4 | ALT_WIN | ALT_WIN, pay by T4 | all four |");
console.log("|---|---|---|---|---|---|---|---|---|");
for (const r of rows) console.log(`| ${r.p} | T${r.base} | ${r.inf} | ${r.burst} | ${r.chain} | ${r.t4.length}${r.t4.length ? ` (${r.t4.map((f) => `\`${f.id}\` T${f.pays}`).join(", ")})` : ""} | ${r.alt} | ${r.altT4.length} | ${r.all}${r.banned.length ? ` (${r.banned.map((f) => `\`${f.id}\` banned`).join(", ")})` : ""} |`);
const order = [...rows].sort((a, b) => a.t4.length - b.t4.length || a.all - b.all || a.p.localeCompare(b.p));
console.log(`\norder: ${order.map((r) => `${r.p} (${r.t4.length}, ${r.all})`).join(", ")}`);
const drift = fin.filter((f) => !fits(f.closure, f.own) || !fits(f.own, f.closure));
console.log(`own cards vs priced closure differ on ${drift.length} of ${fin.length}: ${drift.map((f) => `\`${f.id}\` ${f.own.join("/")} -> ${f.closure.join("/")} T${f.pays}`).join(", ")}`);
const unpriced = fin.filter((f) => f.unpriced);
console.log(`unpriced (fuel or payoff missing, never counted as paying) ${unpriced.length} of ${fin.length}: ${unpriced.map((f) => `\`${f.id}\` T${f.pays}`).join(", ")}`);
```
