# 2026-12-02 — Re-walk of two Promising Future ENGINEs: the Time Warp queue order and the missing Forge (#791)

Found by the Origins FAQ walk (#746, PR #790, `2026-12-02-origins-faq.md`, Q35/Q36). Two `verified`
ENGINE entries built on `OGN-115 Promising Future` stated something the rules or the card pool
contradict:

- `promising-future-time-warp-queue` said that in a Duel your Time Warp is queued AHEAD of the
  opponent's. Core 738 and the Origins FAQ say the reverse.
- `promising-future-force-deck` recycled Promising Future "with Forge of the Future", a card its
  `uses` does not list, and never showed how Promising Future comes back to hand.

Card text is from `data/cards.json` (Riot's gallery API through `scripts/build-cards.mjs`). The rules
are `data/Riftbound-Core-Rules-2026-10-09.txt`; each paragraph is quoted whole as `paragraphs()` in
`scripts/rules-editions.mjs` prints it, with its 2026-07-16 number where it moved
(`docs/rules-diff/2026-07-16-to-2026-10-09.md`). The FAQ is `data/Riftbound-FAQ-Origins-2025-10-16.txt`.

Walked 2026-12-02.

## The cards

`OGN-115 Promising Future`, Mind spell, 5 Energy, 1 Power (errata 2025-10-28):

> Each player looks at the top 5 cards of their Main Deck, banishes one of them, then recycles the rest. Starting with the next player, each player plays those cards, ignoring Energy costs. (They must still pay Power costs.)

`OGN-122 Time Warp`, Mind spell, 10 Energy, 4 Power:

> Take a turn after this one. Banish this.

`OGN-212 Forge of the Future`, Order gear, 2 Energy:

> When you play this, play a 1 :rb_might: Recruit unit token at your base.
> Kill this: Recycle up to 4 cards from trashes.

`OGN-104 Retreat`, Mind spell, 1 Energy:

> [Reaction] (Play any time, even before spells and abilities resolve.)
> Return a friendly unit to its owner's hand. Its owner channels 1 rune exhausted.

## The rules

735 (same number and text in 2026-07-16):

> Certain Game Effects will instruct a player to “take a turn after this.” These effects create a temporary Additional Turn owned by that player that is inserted into the turn queue after the current turn.

737 (same):

> When an Additional Turn is inserted into this queue, it does not change the Turn Order of the game. The owner of the Additional Turn just has the next queued turn. After that turn is completed, it will be removed and the queue will proceed with its previously queued turns.

738 (same), whole, both examples:

> If multiple Additional Turns are queued, they are added to the queue in the order the Game Effects that generated them occurred.
> Example: The First Player plays, through some means, two Time Warps during their turn. The Time Warps create two Additional Turns for their controller and insert them into the turn queue after the current turn. If the turn queue is represented as [> A > B > C > D >], then these Additional Turns will appear as [> A > A* > A* > B > C > D >]. After the last Additional Turn is played, the queue returns to its previously queued turns. The “*” denotes that a turn is an Additional Turn.
> Example: The First Player plays Promising Future during their turn, during the resolution of which the Second and Fourth Player choose, banish, and play one Time Warp each. The Fourth Player’s Time Warp resolves first, inserting an Additional Turn for them in the queue as such: [> A > D* > B > C > D >]. The Second Player’s Time Warp resolves afterwards, inserting that turn: [> A > B* > D* > B > C > D >]. When the First Player passes the turn, the Second Player will take their turn, followed by the Fourth Player, after which the queue returns to its previously queued turns.

Origins FAQ, "So what exactly happens when someone plays Promising Future?" (lines 357-372):

> Start with the player whose turn it is—probably Promising Future’s controller.
> That player looks at their top 5 cards, banishes one of them, and recycles the other 4.
> Then each other player in turn order repeats this process.
> Each player can see which cards the players before them have chosen.
> Then, starting with the next player in turn order this time, those players put the cards they chose onto the chain as pending items, with the player whose turn it is putting their item on the chain last.
>
> Then Promising Future finishes resolving, and the players finish adding their pending items to the chain in the same order they were put there, ignoring Energy costs but still paying Power costs.
> They must pay mandatory additional costs (like the cost of Cruel Patron), and may choose to pay optional additional costs (like Accelerate).
>
> Each card that’s a unit or gear resolves immediately, which may cause other things (such as play effects) to be added to the top of the chain as pending items.
> Any cards that can’t be played for any reason remain banished.
>
> Once this process is done, any units or gear that were successfully played this way will be on the board, while spells chosen this way will all be on the chain in the same order they were put onto it.
> (This may result in spells that don’t have Action or Reaction being on the chain above other items, which is usually not possible.
> That’s fine.)
> Then, resolve the chain as normal.

354, step 1 of the Process of Play (same):

> 1. Move the card from its current zone to the Chain.

391.3.a (was 390.3.a, same text):

> Some Delayed Replacements take the form “then recycle it,” or “then banish it,” in reference to chain items being played by linked abilities or instructions. These are short for “if it would leave the chain after becoming a finalized chain item, and leaving the chain wasn’t instructed by its own execution, perform the specified game action instead.”

108.6.c (same):

> Represents cards that have been removed from play in a more difficult-to-recover way, or a temporary space to hold cards while effects are being processed.

420.3 (was 419.3; "played" became "Played"):

> Game effects may result in cards being Played as part of their resolution.

420.3.a (was 419.3.a, same text):

> This treats Play as a Limited Action.

420.3.b (was 419.3.b; "creating" became "instructing", meaning held):

> Treat all steps of Play as normal, except as noted by the game effect instructing this Limited Play Effect.

432.1.c (was 431.1.c, same text):

> If an instruction directs a player to look at or reveal cards in excess to the number of cards in a player’s Main Deck, that player looks at or Reveals as many as possible, but does not Burn Out, then proceeds with the rest of the instruction.

432.1.c.1 (was 431.1.c.1; "ignored" became "negated", meaning held):

> If there are insufficient cards among the looked at or revealed cards to perform subsequent actions to the revealed or looked at cards, any further instructions are negated. This does not cause a Burn Out, even if those instructions would cause those cards to change zones. Reminder: Cards are considered in the zone of origin while being looked at or revealed, in this case the Main Deck.

432.1.a and 432.1.b (were 431.1.a and 431.1.b, same text):

> If a player must Draw cards in excess to the number of cards in their Main Deck, they will Draw as many as possible, perform this action, then Draw the remaining amount instructed.

> If a player must put one or more cards from their Main Deck in any other zone, such as the Trash, in excess of the number of cards in their deck they will do so as much as possible, perform this action, and then complete the remaining number required by the instruction.

The deck-construction paragraphs the entry's prerequisites cite moved without a word changed:
103.1.b.3 -> 103.2.b.3, 103.2.a.1 -> 103.3.a.1, 103.2.b -> 103.3.b, 103.2.d.2 -> 103.3.d.2.

417.1 (Recycle, 10-09 number):

> Recycling cards is the action in which a player takes one or more cards from a specific zone and then puts it on the bottom of the corresponding deck.

## `promising-future-time-warp-queue`: the queue is `[> you > them* > you* > them >]`

The walk, in a Duel, you the turn player (A) and the opponent (B), queue `[> you > them >]`:

1. You play Promising Future (5 Energy + 1 Power). You look first, as the player whose turn it is
   (FAQ line 357), then the opponent. You banish Time Warp, they banish their pick, each recycles
   four; looking never Burns Out (432.1.c, 432.1.c.1).
2. "Starting with the next player": the opponent puts their pick on the chain first, you put Time
   Warp on it last (FAQ line 361, "with the player whose turn it is putting their item on the chain
   last"). Time Warp's 10 Energy is ignored and its 4 Mind Power paid; 420.3.b keeps every other step
   of Play normal, and 354 step 1 moves it from Banishment to the Chain.
3. Promising Future finishes. A unit or gear the opponent chose resolves at once; a spell waits on the
   chain under your Time Warp (FAQ lines 366-369).
4. The chain resolves top first (FAQ line 372, "resolve the chain as normal"; Q34 line 295, "The most
   recent items to be placed on the chain will resolve first as usual"). Your Time Warp resolves
   first: 735 inserts your Additional Turn after the current turn, `[> you > you* > them >]`.
5. If their pick was also a Time Warp, it resolves next and 735 inserts theirs after the current turn
   too, which is ahead of yours: `[> you > them* > you* > them >]`. That is 738's second example with
   two players: the Second Player's pick went on the chain first, the Fourth's last; the Fourth's
   resolved first, and the Second Player's, resolving afterwards, took the turn after A's.
6. "Banish this" on your Time Warp (a Delayed Replacement, 391.3.a) sends it from the Chain back to
   Banishment (108.6.c) as it resolves. The 2026-09-07 step said it had "nothing to do, since the card
   is already in Banishment"; 354 step 1 has moved it to the Chain, so it does have a card to move
   (the Origins FAQ walk's "loose" note on Q35). The end state, banished, is unchanged.
7. 737: no player loses a turn. When A passes, B takes B*, then A takes A*, then B's own turn.

**Does the entry's outcome hold once the opponent's comes first?** Yes. The entry is an ENGINE whose
outcome is "you get an Additional Turn for 5 Energy and 5 Power instead of 10 Energy and 4 Power".
That holds whatever the opponent banished: your Time Warp resolves and 735 gives you the turn. What
was wrong is the clause about the ORDER: when both banish a Time Warp, theirs is taken first, so the
entry's "the card that looks like it hands the opponent a free extra turn hands you the tempo inside
it" was false. The opponent takes the first extra turn, and your Additional Turn comes after it.

Changes to the entry: steps 3-8 rewritten as above (the old steps 4-5 also had the opponent's Time
Warp resolve and insert its turn before yours was even played, which the FAQ's pending-items order
rules out); `prerequisites.notable[1]` and `netPerIteration` now say theirs is queued ahead of yours;
the 2026-09-07 note's "REPORT" sentence carries a dated correction; every citation is renumbered to
2026-10-09 (list above), `rulesVersion` and `walkedVersion` are `2026-10-09`, the Riot sources name
the 10-09 file, and the Origins FAQ is added as a source. `status` stays **verified**.

## `promising-future-force-deck`: the loop does not close as written

The entry's steps:

1. "Cast Promising Future (5 Energy + 1 Power): both players pick one of their top 5 and play it, ignoring Energy."
2. "Recycle it with Forge of the Future; redraw it through the loop."
3. "Repeat until the opponent's deck is on the board, then clear the board."

Its `uses` holds `OGN-115` and `OGN-104`. `OGN-104` is Retreat, a [Reaction] that returns a friendly
unit to hand; no step plays it. `OGN-212` Forge of the Future, the card step 2 uses, is not listed.

Step 2 walked: Promising Future resolves and goes to the trash. Forge's "Kill this: Recycle up to 4
cards from trashes" moves it to the BOTTOM of the Main Deck (417.1), and killing Forge puts Forge in
the trash too. Neither is in hand. "Redraw it through the loop" names no draw that reaches the bottom
card, and each cast of Promising Future recycles four more cards under it. The entry relies on the
`lux-infinite-energy` engine, whose budget ledger (`2026-09-04-loop-budget-ledger.md`) leaves ZERO
spare draws per pass; the draw can be bought, but the entry never says which draw, which recycle
returns Forge, or how many passes it takes to bring a bottom card back.

So the loop is not complete with the cards it declares, and no step after the first is walked.
`status` goes to **candidate**, with this finding appended to `notes` and this walk added as a source.
Promotion needs every card it plays in `uses` (OGN-212 at least) and the recycle-and-draw path that
returns both Promising Future and Forge to hand, walked step by step. The entry's own `terminatesIn`
("engine at best ... it cannot deck them") is unaffected.

## Out of scope, sized

The issue asked whether the queue error recurs. `grep -l 'OGN-122' data/combos/*.json | wc -l` prints
17 entries naming Time Warp. `grep -l 'OGN-115' data/combos/*.json` prints three: these two and
`applied-researchers-time-warp-discount`; `grep -l -i 'promising future'` adds
`lux-illuminated-singularity-printed-cost`. `grep -n -i -E 'ahead|queue|\[> '` over those two other
files prints nothing, so neither states a queue order and the error is not repeated there. No census
issue is filed.
