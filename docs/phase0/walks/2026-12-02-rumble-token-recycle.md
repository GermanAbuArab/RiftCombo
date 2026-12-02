# 2026-12-02 — Rumble, Hotheaded can recycle a Mech token: re-walk of two verified ENGINEs (#799)

Found by the Spiritforged FAQ walk (#747, `2026-12-02-spiritforged-faq.md`, Q16 and "The token aside beyond #799").
Two `verified` ENGINE entries, one aside in a third entry and the `rumble-hotheaded-mech` synergy rule said a Mech
token can never be the unit `SFD-026 Rumble, Hotheaded` recycles. Core 185.2.e and the Spiritforged FAQ say it can.
Five more verified entries carried the general form of the claim in an aside that no step uses.

Card text is from `data/cards.json` (Riot's gallery API through `scripts/build-cards.mjs`). The rules are
`data/Riftbound-Core-Rules-2026-10-09.txt`, checked against `data/Riftbound-Core-Rules-2026-07-16.txt` where it
matters. The FAQ is `data/Riftbound-FAQ-Spiritforged-2026-01-14.txt`.

Walked 2026-12-02.

## The cards

`SFD-026 Rumble, Hotheaded`, Fury unit, 4 Energy, 4 Might:

> Your Mechs each have [Assault]. (+1 :rb_might: while we're attackers.)
> When I conquer, you may recycle another friendly unit to play a Mech from your trash. Reduce its Energy cost by the Might of the unit you recycled.

`SFD-021 Ferrous Forerunner`, Fury unit, 6 Energy, 1 Power, 6 Might:

> [Deathknell] — Play two 3 :rb_might: Mech unit tokens to your base. (When I die, get the effect.)

`SFD-089 Rumble, Scrapper`, Mind unit, 5 Energy, 1 Power, 4 Might:

> Your Mechs have +1 :rb_might: (including me).
> When I hold, play a 3 :rb_might: Mech unit token to your base.

## The rules

Core 185, 2026-10-09 (line 1680), the sentence the old reading stood on:

> Tokens are not cards.

Core 185.2.e, 2026-10-09 (line 1712), the paragraph it missed. The 2026-07-16 edition has the same paragraph at the
same number (line 1334); `paragraphs()` in `scripts/rules-editions.mjs` hashes both to `7be3d88f075172a2`:

> Tokens inherit the recycle destination of their type. Example: Token runes will be recycled to the Rune Deck. Token units, gear, and spells will be recycled to the Main Deck. Token battlefields and legends can’t be recycled.

Core 417.1, 2026-10-09 (416.1 in 2026-07-16):

> Recycling cards is the action in which a player takes one or more cards from a specific zone and then puts it on the bottom of the corresponding deck.

Core 186.1, 2026-10-09:

> If a token is put into any Non-Board Zone besides the chain, it ceases to exist immediately after moving to its new zone.

The Spiritforged FAQ, lines 486-492:

> Q: Can Rumble, Hotheaded choose a Mech token to recycle?
> If he does, where does it go?
>
> Yes, he can.
> This is a minor gap in the rules.
> Main Deck cards are recycled to the Main Deck and runes are recycled to the Rune deck, but tokens aren’t actually either of those things.
> We’ll be clarifying in a future rules updates that tokens “inherit” the recycle destination of their type(s), so a token that’s a unit or gear is recycled to your Main Deck just like any other gear.
> It then vanishes, as tokens do any time they leave the board, but it still counts as “the unit you recycled” and Rumble can check its Might.

The FAQ's promised clarification is 185.2.e, already printed in both editions. So the reading is: 417.1 words
Recycling over cards, 185.2.e gives a token unit the Main Deck as its destination, the token goes there and ceases to
exist (186.1), and Rumble reads the Might of "the unit you recycled". A recycle cost paid with a token is completable
(417.3). What 186.1 keeps true is the other half of the old claim: a token never sits in the trash, so nothing
reanimates or trash-recycles one, and "play a Mech from your trash" always finds a card.

## `rumble-forerunner-mech-recursion`

The line, walked with the tokens as legal fuel:

1. The Forerunner has died once. It is in the trash, and its Deathknell has put two 3 Might Mech tokens in your base.
2. Rumble conquers a battlefield (468.5.d, or 348.2.a.1 out of a Showdown).
3. His trigger: recycle another friendly unit. One of the two tokens is legal (185.2.e, FAQ "Yes, he can."). It goes
   toward the Main Deck (417.1) and ceases to exist (186.1), and Rumble reads its Might, 3. The Forerunner is played
   from the trash at 6 - 3 = 3 Energy + 1 Power.
4. It enters exhausted (143.4), 6 Might, 7 on defence under the legend `SFD-181 Mechanized Menace`'s [Shield].
5. When it dies again, the Deathknell pays two more tokens.
6. Next conquer: repeat.

Each full cycle spends one token and makes two, so the fuel never runs out, and the old bound "spare unit cards on
the board" is gone. What still bounds it: every cycle needs a conquer (a battlefield Rumble does not already control,
471.1) and a fresh death of the Forerunner, and nothing in the line supplies either. The source's "basically
infinitely" stays false for that reason; its "you can just recycle a token and then like you reduce its cost by three"
is right.

**Class ENGINE, status verified, both unchanged.** The class is ENGINE because the loop cannot close on its own (a
conquer and a death per pass), and verified because every step stands on card text and the rules quoted above. The
`name`, `uses[1].note`, the first two notables, steps 3 and 6, `netPerIteration` and `terminatesIn` are corrected in
place; `notes` carries the dated line, and `sources` adds 185.2.e, the FAQ and this walk.

## `rumble-scrapper-hotheaded-mech-stack`

Steps 1-4 do not touch recycling and hold as written. Step 5 is the recursion. Under 185.2.e and the FAQ, a Scrapper
Mech token is legal fuel. At your base it is 3 printed + 1 from the Scrapper = 4 Might (the [Assault] +1 counts only
while it is an attacker), so it takes 4 Energy off the Mech Rumble plays from the trash. Step 6 said the recycled card
"goes to the bottom of the Main Deck (417.1), so the fuel is card selection as well as a discount". That stays true of a
card; a token is sent there too and ceases to exist on arrival (186.1), so token fuel is a discount paid with a body.

The third notable's 186.1 half stands: no dead token is ever in the trash for "play a Mech from your trash" to find, so
the Mech that comes back is a card.

**Class ENGINE, status verified, both unchanged.** Nothing here scores. The recursion is capped by Conquers (two a
turn, 472 and 487.4) and by Mech cards in the trash, so `terminatesIn` does not move. Cheaper fuel makes the recursion
easier to pay for but loops nothing. The `name`, the third notable and steps 5 and 6 are corrected in place;
`notes` carries the dated line, and `sources` adds 185.2.e, the FAQ and this walk.

## The asides

Each of these carried the recycle half of the claim in a note no step uses. The recycle half is corrected with a dated
bracket, and the trash half (186.1) is kept:

- `soul-shepherd-sprite-queen-temporary-wall`, fourth notable: "no 'recycle another friendly unit' cost can be paid
  with one" is replaced; a Sprite token can pay such a cost from the board.
- `mirror-image-reflection-atakhan-printed-cost`, third notable: the parenthetical now cites 185.2.e and 186.1.
- `trifarian-war-camp-illaoi-tentacles`, seventh notable: a recycle from the board sends a Tentacle toward the Main
  Deck (185.2.e, 417.1) and it ends there.
- `sprite-queen-targon-peak-conquer-cycle`, sixth notable: the same, for the Sprite; and its `notes` trap check, which cited 416.1
  as if no token could be recycled, now says only that nothing in the line recycles the Sprite.
- `zed-shadow-clone-renewable-banish-loot`, sixth notable: the clone never sits banished or in the trash; the one
  recycle 185.2.e allows ends it the same way.
- `mechanized-menace-breakneck-mech-token-keywords`, third notable: its claim that 417.1 can take no token becomes a recycle from the board
  that ends the token (185.2.e, 417.1). The issue listed only this entry's `notes`; the acceptance grep found this one too.
- `mechanized-menace-breakneck-mech-token-keywords`, `notes`: the citations keep the tokens out of card counts and out
  of the trash; "or recycled" is gone.

- `trevor-shadow-watcher-scheduled-death-ready`, fourth notable: "can never be recycled or reanimated" loses "recycled"; the
  Sprite still never reaches the trash (186.1). Added to #799 by the Mac thinker after this re-walk's sweep found it.

None of these changes a step, a class or a status. The entries whose token claim is about the trash only
(`magma-wurm-assembly-rig-walk-in`, `heedless-resurrection-removal-blank`, `undercover-agent-heedless-chompers`,
`trevor-altar-of-memories-beginning-draw`, `retreat-sprite-mother-rebuy`) are right under 186.1 and are not touched.

## The synergy rule

`rumble-hotheaded-mech` in `data/synergies.json` called the Scrapper-token feed "a trap ... and it cannot be done".
Its `why` now says the token is fuel worth 4 Might and that 186.1 keeps the replayed Mech a card. Its predicate and
instances do not change.

## Numbers

Six of the touched entries sit on 2026-10-09 through the remap, so each new `185.2.e` citation got a row in its
`data/rules-remap-2026-10-09/<id>.json` ledger (hash `7be3d88f075172a2`, the same text in both editions), and
`rumble-forerunner-mech-recursion` also a `186.1` row (it cites 186.1 for the first time). The entries keep
`walkedVersion` 2026-07-16: this re-walk reads the token steps, and the remap ledger still vouches for every other
number.
