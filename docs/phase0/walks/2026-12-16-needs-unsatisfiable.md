# Ten entries whose `needs` no legal producer supplies in Constructed today

Issue #927, read 2026-12-15 on `d690c75` (`origin/master`). The turn clock marks ten entries `NEEDS UNSATISFIABLE in two domains`: each needs infinite-energy, and some infinite-power too, and no producer in `data/combos/` fits a legal Constructed deck built around the entry's own cards. The form is the one #907 chose for a banned entry («Banned entries»): one notable that says so. Eight entries get it, appended last in `prerequisites.notable` and starting `NOT BUILDABLE IN CONSTRUCTED TODAY`. Two already say it with their reason and are left unchanged (`lady-luminosity-loop-comet`, `jayce-mesmerize-renata`). No status moves: every loop is legal under the rules and simply cannot be assembled from legal cards today. Legality is `data/legality.json` as committed at `d690c75`, carrying the 2026-11-23 bans of #669. Notable numbers are 0-based, as `jq` indexes them. The one rules paragraph used is Domain Identity, numbered in the edition each entry's `rulesVersion` names: 103.2.b in the 2026-10-09 Core Rules, 103.1.b in 2026-07-16.

| Entry | Status | Domains | Needs | Edition | This PR |
|---|---|---|---|---|---|
| `bottled-constellation-time-warp` | verified | mind | infinite-energy, infinite-power | 2026-10-09 | notable appended |
| `time-warp-hold-burst` | verified | mind/order | infinite-energy, infinite-power | 2026-10-09 | notable appended |
| `swain-double-conquer` | verified | mind | infinite-energy, infinite-power | 2026-10-09 | notable appended |
| `empyrean-retreat-infinite-power` | candidate | mind/order | infinite-energy | 2026-10-09 | notable appended |
| `grand-plaza-loop-time-warp` | verified | mind/order | infinite-energy, infinite-power | 2026-10-09 | notable appended |
| `lady-luminosity-loop-comet` | verified | mind/order | infinite-energy | 2026-07-16 | unchanged: notable 12 already says so |
| `jayce-mesmerize-renata` | verified | mind | infinite-energy, infinite-power | 2026-10-09 | unchanged: notable 5 already says so |
| `renata-bubble-bot-ready` | verified | mind | infinite-energy, infinite-power | 2026-10-09 | notable appended |
| `renata-mastermind-points` | verified | mind/order | infinite-energy, infinite-power | 2026-07-16 | notable appended |
| `lux-infinite-power` | candidate | mind/order | infinite-energy | 2026-07-16 | notable appended |

## The clock

```
$ npm run -s adversarial -- --turns | grep 'NEEDS UNSATISFIABLE'
  T10 vs T6 baseline  SLOWER  CHAIN    mind         bottled-constellation-time-warp  [fuel: + NEEDS UNSATISFIABLE in two domains]
  T 9 vs T6 baseline  SLOWER  CHAIN    mind/order   time-warp-hold-burst  [fuel: + NEEDS UNSATISFIABLE in two domains]
  T 7 vs T6 baseline  SLOWER  CHAIN    mind         swain-double-conquer  [fuel: + NEEDS UNSATISFIABLE in two domains]
  T 6 vs T6 baseline          INFINITE mind/order   empyrean-retreat-infinite-power  [fuel: + NEEDS UNSATISFIABLE in two domains; payoff: + no legal consumer in two domains]
  T 6 vs T6 baseline          ALT_WIN  mind/order   grand-plaza-loop-time-warp  [fuel: + NEEDS UNSATISFIABLE in two domains]
  T 6 vs T6 baseline          INFINITE mind/order   lady-luminosity-loop-comet  [BANNED in constructed; fuel: + NEEDS UNSATISFIABLE in two domains; payoff: + no legal consumer in two domains]
  T 5 vs T6 baseline          INFINITE mind         jayce-mesmerize-renata  [fuel: + NEEDS UNSATISFIABLE in two domains]
  T 4 vs T6 baseline          INFINITE mind         renata-bubble-bot-ready  [fuel: + NEEDS UNSATISFIABLE in two domains]
  T 4 vs T6 baseline          INFINITE mind/order   renata-mastermind-points  [fuel: + NEEDS UNSATISFIABLE in two domains]
  T 3 vs T6 baseline          INFINITE mind/order   lux-infinite-power  [fuel: + NEEDS UNSATISFIABLE in two domains; payoff: + no legal consumer in two domains]
```

Ten lines, the same ten ids the issue lists. One difference from the issue's paste: here the `lux-infinite-power` row also prints `payoff: + no legal consumer in two domains`, as `empyrean-retreat-infinite-power` and `lady-luminosity-loop-comet` do. All three are fuel loops with no point payoff of their own, and with no fuel in the closure no point consumer's `needs` are met; the set of ids does not change.

How the clock decides (`scripts/adversarial-check.mjs`, `closuresOf` and the loop after it): a producer is any entry whose `produces` holds the need and whose `uses` holds no card banned in Constructed today; a producer joins only if the merged card set stays inside two domains (the comment there cites Domain Identity) and its own `needs` close within three hops. When no closure survives, the row says `NEEDS UNSATISFIABLE in two domains`.

## The producers

```
$ jq -r --slurpfile c data/cards.json --slurpfile l data/legality.json --arg need infinite-energy '([$l[0].entries[] | select(.format=="constructed" and .status=="banned" and .since <= "2026-12-15") | .bases[]]) as $ban | select((.produces // []) | index($need)) | [.id, .status, ([.uses[].card as $b | first($c[0].cards[] | select(.base==$b)) | .domains[]] | unique | join("/")), "banned=" + ([.uses[].card | select(. as $x | $ban | index($x))] | join(",")), "needs=" + (.needs | join(","))] | join("  ")' data/combos/[!_]*.json
desert-call-vi-sand-soldier-plaza  verified  calm/fury  banned=SFD-048  needs=
gemdragon-henge-vi-blind-fury  verified  body/fury  banned=  needs=
jhin-fiora-facebreaker-recall  verified  fury/order  banned=  needs=
jhin-virtuoso-ekko-malzahar-vi  verified  fury/mind  banned=OGN-110  needs=
lux-infinite-energy  verified  mind/order  banned=OGN-110  needs=
reveler-svellsongur-jhin-infinite-power  verified  calm/fury  banned=  needs=
threshold-reveler-infinite-energy  verified  calm/fury  banned=  needs=
```

```
$ jq -r --slurpfile c data/cards.json --slurpfile l data/legality.json --arg need infinite-power '([$l[0].entries[] | select(.format=="constructed" and .status=="banned" and .since <= "2026-12-15") | .bases[]]) as $ban | select((.produces // []) | index($need)) | [.id, .status, ([.uses[].card as $b | first($c[0].cards[] | select(.base==$b)) | .domains[]] | unique | join("/")), "banned=" + ([.uses[].card | select(. as $x | $ban | index($x))] | join(",")), "needs=" + (.needs | join(","))] | join("  ")' data/combos/[!_]*.json
desert-call-vi-sand-soldier-plaza  verified  calm/fury  banned=SFD-048  needs=
empyrean-retreat-infinite-power  candidate  mind/order  banned=  needs=infinite-energy
gemdragon-henge-vi-blind-fury  verified  body/fury  banned=  needs=
jhin-virtuoso-ekko-malzahar-vi  verified  fury/mind  banned=OGN-110  needs=
lux-infinite-power  candidate  mind/order  banned=  needs=infinite-energy
reveler-svellsongur-jhin-infinite-power  verified  calm/fury  banned=  needs=
```

Domains are the union of `data/cards.json` domains over each entry's `uses`; `banned=` lists the entry's cards that carry a Constructed `banned` row in force on 2026-12-15. Two cards account for every ban:

```
$ jq -c '.entries[]|select(.bases|index("OGN-110"))' data/legality.json
{"format":"constructed","entity":"unit","name":"Ekko, Recurrent","codes":["OGN-110"],"bases":["OGN-110"],"status":"banned","since":"2026-09-18","source":"https://playriftbound.com/en-us/rules-hub/"}
{"format":"2v2","entity":"unit","name":"Ekko, Recurrent","codes":["OGN-110"],"bases":["OGN-110"],"status":"banned","since":"2026-09-18","source":"https://playriftbound.com/en-us/rules-hub/"}
```

```
$ jq -c '.entries[]|select(.bases|index("SFD-048"))' data/legality.json
{"format":"constructed","entity":"unit","name":"Stellacorn Herder","codes":["SFD-048"],"bases":["SFD-048"],"status":"banned","since":"2026-11-23","source":"https://playriftbound.com/en-us/news/announcements/radiance-ban-list-updates-effective-november-23-2026"}
{"format":"2v2","entity":"unit","name":"Stellacorn Herder","codes":["SFD-048"],"bases":["SFD-048"],"status":"banned","since":"2026-11-23","source":"https://playriftbound.com/en-us/news/announcements/radiance-ban-list-updates-effective-november-23-2026"}
```

The cards, from `data/corpus_flat.txt`:

```
$ grep -n '^OGN-110 \|^SFD-048 ' data/corpus_flat.txt
123:OGN-110 | Ekko, Recurrent | Unit | Mind | E5 P1 M5 | [BANNED constructed:banned, 2v2:banned] [Accelerate] (You may pay :rb_energy_1::rb_rune_mind: as an additional cost to have me enter ready.) [Deathknell] — Recycle me to ready your runes. (When I die, get the effect.) [Tags: Ekko, Zaun]
552:SFD-048 | Stellacorn Herder | Unit | Calm | E4 M3 | [BANNED constructed:banned from 2026-11-23, 2v2:banned from 2026-11-23] When I move, draw 1. [Tags: Mount Targon]
```

So, sorted by why each fails:

- **Banned**, built on OGN-110 Ekko, Recurrent: `lux-infinite-energy` (Mind/Order) and `jhin-virtuoso-ekko-malzahar-vi` (Fury/Mind). Built on SFD-048 Stellacorn Herder: `desert-call-vi-sand-soldier-plaza` (Calm/Fury), which is also outside every one of the ten's domains.
- **Built on a banned card**: `empyrean-retreat-infinite-power` and `lux-infinite-power` (both Mind/Order) produce infinite-power but need infinite-energy themselves, and the only infinite-energy producer inside Mind/Order is `lux-infinite-energy`, built on Ekko.
- **Outside the domains**: `gemdragon-henge-vi-blind-fury` (Body/Fury), `jhin-fiora-facebreaker-recall` (Fury/Order), `reveler-svellsongur-jhin-infinite-power` (Calm/Fury) and `threshold-reveler-infinite-energy` (Calm/Fury). Each adds Fury, at least, to Mind/Order, and two domains to a Mind-only line: three domains either way.

## Domain Identity

2026-10-09 Core Rules (`data/Riftbound-Core-Rules-2026-10-09.txt`):

103.2.b *"This will dictate the Domain Identity of the deck."*
103.2.b.1 *"Cards included in your deck must abide by your Domain Identity."*
103.2.b.2 *"Your deck’s Domain Identity is dictated by the domains of your Champion Legend. In the default card frame, these domains appear as symbols in the legend’s upper left corner."*

2026-07-16 Core Rules (`data/Riftbound-Core-Rules-2026-07-16.txt`), the same text under the old number:

103.1.b *"This will dictate the Domain Identity of the deck."*
103.1.b.1 *"Cards included in your deck must abide by your Domain Identity."*
103.1.b.2 *"Your deck’s Domain Identity is dictated by the domains of your Champion Legend. In the default card frame, these domains appear as symbols in the legend’s upper left corner."*

The issue names this paragraph 103.1.b. Six of the eight edited entries are numbered on 2026-10-09, where 103.1 has no sub-paragraph and Domain Identity is 103.2.b, so their notables cite 103.2.b; `renata-mastermind-points` and `lux-infinite-power` are on 2026-07-16 and cite 103.1.b. That a Champion Legend carries two domains is read from the cards, not from these paragraphs: every legend base in `data/cards.json` has exactly two, which is also why the clock caps the union at two.

```
$ jq -r '.cards | map(select(.type|index("legend"))) | group_by(.base) | map(.[0]) | group_by(.domains|length) | map("\(.[0].domains|length) domains: \(length) legends") | .[]' data/cards.json
2 domains: 112 legends
```


Five of the six 10-09 entries carry a ledger in `data/rules-remap-2026-10-09/` (all but `empyrean-retreat-infinite-power`, which was written on 10-09), and `test/rule-refs.test.ts` fails on a cited number that has no row there. Each of the five gains `"103.2.b": ["core", 1, "6c8a57ba770e61ed"]` in `refs` and `103.1.b` in `moved`, as the 98 ledgers that already cite 103.2.b have both. The hash is that of the paragraph's text, the same in both editions, and `catalogueText` in `scripts/rules-editions.mjs` reads it back to the one 07-16 paragraph listed in `moved` that holds it, 103.1.b; without the `moved` item it throws `103.2.b has 0 2026-07-16 paragraphs with its text`. Every ledger row for 103.2.b holds that one hash: 98 before this change, 103 with these five.

```
$ grep -h -A4 '"103.2.b"' data/rules-remap-2026-10-09/*.json | grep -o '"[0-9a-f]\{16\}"' | sort | uniq -c
    103 "6c8a57ba770e61ed"
```

## Second instrument: the clock before the Ekko ban

The same clock with legality read as of 2026-09-17, the day before Ekko's ban (and before the Stellacorn Herder ban), against today's catalogue:

```
$ npm run -s adversarial -- --turns --as-of 2026-09-17 | grep -c 'NEEDS UNSATISFIABLE'
0
```

```
$ npm run -s adversarial -- --turns --as-of 2026-09-17 | grep -E ' (bottled-constellation-time-warp|time-warp-hold-burst|swain-double-conquer|empyrean-retreat-infinite-power|grand-plaza-loop-time-warp|lady-luminosity-loop-comet|jayce-mesmerize-renata|renata-bubble-bot-ready|renata-mastermind-points|lux-infinite-power) '
  T 6 vs T6 baseline          INFINITE mind/order   empyrean-retreat-infinite-power  [fuel: + lux-infinite-energy; payoff: + ready-recruits-grand-plaza]
  T 6 vs T6 baseline          CHAIN    mind/order   swain-double-conquer  [fuel: + lux-infinite-energy + empyrean-retreat-infinite-power]
  T 5 vs T6 baseline          CHAIN    mind/order   bottled-constellation-time-warp  [fuel: + lux-infinite-energy + empyrean-retreat-infinite-power]
  T 5 vs T6 baseline          ALT_WIN  mind/order   grand-plaza-loop-time-warp  [fuel: + lux-infinite-energy + empyrean-retreat-infinite-power]
  T 5 vs T6 baseline          INFINITE mind/order   jayce-mesmerize-renata  [fuel: + lux-infinite-energy + lux-infinite-power]
  T 5 vs T6 baseline          INFINITE mind/order   lady-luminosity-loop-comet  [fuel: + lux-infinite-energy; payoff: + ready-recruits-grand-plaza]
  T 5 vs T6 baseline          INFINITE mind/order   lux-infinite-power  [fuel: + lux-infinite-energy; payoff: + jayce-mesmerize-renata]
  T 5 vs T6 baseline          INFINITE mind/order   renata-bubble-bot-ready  [fuel: + lux-infinite-energy + lux-infinite-power]
  T 5 vs T6 baseline          INFINITE mind/order   renata-mastermind-points  [fuel: + lux-infinite-energy + lux-infinite-power]
  T 5 vs T6 baseline          CHAIN    mind/order   time-warp-hold-burst  [fuel: + lux-infinite-energy + empyrean-retreat-infinite-power]
```

Every one of the ten is funded, and every closure runs through `lux-infinite-energy`. So the ban on Ekko is what empties the closure; the Herder ban alone would change none of these rows, since `desert-call-vi-sand-soldier-plaza` is outside their domains anyway.

## bottled-constellation-time-warp

```
$ npm run -s adversarial -- --turns | grep -F ' bottled-constellation-time-warp  ['
  T10 vs T6 baseline  SLOWER  CHAIN    mind         bottled-constellation-time-warp  [fuel: + NEEDS UNSATISFIABLE in two domains]
```
```
$ jq -c --slurpfile c data/cards.json '{status, class, rulesVersion, needs, domains: ([.uses[].card as $b | first($c[0].cards[] | select(.base==$b)) | .domains[]] | unique)}' data/combos/bottled-constellation-time-warp.json
{"status":"verified","class":"CHAIN","rulesVersion":"2026-10-09","needs":["infinite-energy","infinite-power"],"domains":["mind"]}
```
Mind alone, so a producer may add one domain. Of the infinite-energy producers, `lux-infinite-energy` (Mind/Order) and `jhin-virtuoso-ekko-malzahar-vi` (Fury/Mind) fit the two domains and are banned (Ekko); `desert-call-vi-sand-soldier-plaza` is banned (Herder) and outside the domains; the other four add two domains to Mind. Of the infinite-power producers, `empyrean-retreat-infinite-power` and `lux-infinite-power` are built on a banned card (each needs infinite-energy, which inside Mind/Order only Ekko's `lux-infinite-energy` supplies); `jhin-virtuoso-ekko-malzahar-vi` and `desert-call-vi-sand-soldier-plaza` are banned; `gemdragon-henge-vi-blind-fury` and `reveler-svellsongur-jhin-infinite-power` are outside the domains. With legality as of 2026-09-17 the row reads `T 5 vs T6 baseline          CHAIN    mind/order   bottled-constellation-time-warp  [fuel: + lux-infinite-energy + empyrean-retreat-infinite-power]`.

No notable or `notes` says the line cannot be built from legal cards today, so one is appended as notable 4, after the 4 it had, which are unchanged. It reads, by `jq -r '.prerequisites.notable[-1]' data/combos/bottled-constellation-time-warp.json`:

> NOT BUILDABLE IN CONSTRUCTED TODAY (read 2026-12-15, #927): the line needs infinite-energy and infinite-power, and no producer of either in data/combos/ fits a legal Constructed deck built around this line's Mind cards. The loop is legal under the rules and cannot be assembled from legal cards today, so its status (verified) does not move. infinite-energy, 7 producers: lux-infinite-energy (Mind/Order) is banned, built on OGN-110 Ekko, Recurrent, whose data/legality.json row is {"format":"constructed","entity":"unit","name":"Ekko, Recurrent","codes":["OGN-110"],"bases":["OGN-110"],"status":"banned","since":"2026-09-18","source":"https://playriftbound.com/en-us/rules-hub/"}; jhin-virtuoso-ekko-malzahar-vi (Fury/Mind) is banned, built on Ekko too; desert-call-vi-sand-soldier-plaza (Calm/Fury) is banned, built on SFD-048 Stellacorn Herder, row {"format":"constructed","entity":"unit","name":"Stellacorn Herder","codes":["SFD-048"],"bases":["SFD-048"],"status":"banned","since":"2026-11-23","source":"https://playriftbound.com/en-us/news/announcements/radiance-ban-list-updates-effective-november-23-2026"}, and outside the domains as well; gemdragon-henge-vi-blind-fury (Body/Fury), jhin-fiora-facebreaker-recall (Fury/Order), reveler-svellsongur-jhin-infinite-power (Calm/Fury) and threshold-reveler-infinite-energy (Calm/Fury) are outside the domains: each adds two domains to Mind, and a deck's cards must abide by its legend's Domain Identity, two domains (103.2.b). infinite-power, 6 producers: empyrean-retreat-infinite-power and lux-infinite-power (both Mind/Order) are built on a banned card, since each needs infinite-energy itself and the only producer of it inside Mind/Order is lux-infinite-energy, built on Ekko; jhin-virtuoso-ekko-malzahar-vi and desert-call-vi-sand-soldier-plaza are banned as above; gemdragon-henge-vi-blind-fury and reveler-svellsongur-jhin-infinite-power are outside the domains as above. The turn clock (npm run -s adversarial -- --turns) prints this row with "NEEDS UNSATISFIABLE in two domains", and with --as-of 2026-09-17, the day before Ekko's ban, it funds the row from lux-infinite-energy. If an unban or a new producer changes that clock line, this notable is revisited then. Walk: docs/phase0/walks/2026-12-16-needs-unsatisfiable.md.

## time-warp-hold-burst

```
$ npm run -s adversarial -- --turns | grep -F ' time-warp-hold-burst  ['
  T 9 vs T6 baseline  SLOWER  CHAIN    mind/order   time-warp-hold-burst  [fuel: + NEEDS UNSATISFIABLE in two domains]
```
```
$ jq -c --slurpfile c data/cards.json '{status, class, rulesVersion, needs, domains: ([.uses[].card as $b | first($c[0].cards[] | select(.base==$b)) | .domains[]] | unique)}' data/combos/time-warp-hold-burst.json
{"status":"verified","class":"CHAIN","rulesVersion":"2026-10-09","needs":["infinite-energy","infinite-power"],"domains":["mind","order"]}
```
Mind/Order, so a producer must sit inside Mind/Order. Of the infinite-energy producers, only `lux-infinite-energy` does, and it is banned (Ekko); `jhin-virtuoso-ekko-malzahar-vi` is banned (Ekko) and adds Fury; `desert-call-vi-sand-soldier-plaza` is banned (Herder) and adds Calm and Fury; the other four add Fury at least. Of the infinite-power producers, `empyrean-retreat-infinite-power` and `lux-infinite-power` are built on a banned card (each needs infinite-energy, which inside Mind/Order only Ekko's `lux-infinite-energy` supplies); `jhin-virtuoso-ekko-malzahar-vi` and `desert-call-vi-sand-soldier-plaza` are banned; `gemdragon-henge-vi-blind-fury` and `reveler-svellsongur-jhin-infinite-power` are outside the domains. With legality as of 2026-09-17 the row reads `T 5 vs T6 baseline          CHAIN    mind/order   time-warp-hold-burst  [fuel: + lux-infinite-energy + empyrean-retreat-infinite-power]`.

No notable or `notes` says the line cannot be built from legal cards today, so one is appended as notable 4, after the 4 it had, which are unchanged. It reads, by `jq -r '.prerequisites.notable[-1]' data/combos/time-warp-hold-burst.json`:

> NOT BUILDABLE IN CONSTRUCTED TODAY (read 2026-12-15, #927): the line needs infinite-energy and infinite-power, and no producer of either in data/combos/ fits a legal Constructed deck built around this line's Mind/Order cards. The loop is legal under the rules and cannot be assembled from legal cards today, so its status (verified) does not move. infinite-energy, 7 producers: lux-infinite-energy (Mind/Order) is banned, built on OGN-110 Ekko, Recurrent, whose data/legality.json row is {"format":"constructed","entity":"unit","name":"Ekko, Recurrent","codes":["OGN-110"],"bases":["OGN-110"],"status":"banned","since":"2026-09-18","source":"https://playriftbound.com/en-us/rules-hub/"}; jhin-virtuoso-ekko-malzahar-vi (Fury/Mind) is banned, built on Ekko too, and outside the domains as well; desert-call-vi-sand-soldier-plaza (Calm/Fury) is banned, built on SFD-048 Stellacorn Herder, row {"format":"constructed","entity":"unit","name":"Stellacorn Herder","codes":["SFD-048"],"bases":["SFD-048"],"status":"banned","since":"2026-11-23","source":"https://playriftbound.com/en-us/news/announcements/radiance-ban-list-updates-effective-november-23-2026"}, and outside the domains as well; gemdragon-henge-vi-blind-fury (Body/Fury), jhin-fiora-facebreaker-recall (Fury/Order), reveler-svellsongur-jhin-infinite-power (Calm/Fury) and threshold-reveler-infinite-energy (Calm/Fury) are outside the domains: each adds Fury, at least, to Mind/Order, and a deck's cards must abide by its legend's Domain Identity, two domains (103.2.b). infinite-power, 6 producers: empyrean-retreat-infinite-power and lux-infinite-power (both Mind/Order) are built on a banned card, since each needs infinite-energy itself and the only producer of it inside Mind/Order is lux-infinite-energy, built on Ekko; jhin-virtuoso-ekko-malzahar-vi and desert-call-vi-sand-soldier-plaza are banned as above; gemdragon-henge-vi-blind-fury and reveler-svellsongur-jhin-infinite-power are outside the domains as above. The turn clock (npm run -s adversarial -- --turns) prints this row with "NEEDS UNSATISFIABLE in two domains", and with --as-of 2026-09-17, the day before Ekko's ban, it funds the row from lux-infinite-energy. If an unban or a new producer changes that clock line, this notable is revisited then. Walk: docs/phase0/walks/2026-12-16-needs-unsatisfiable.md.

## swain-double-conquer

```
$ npm run -s adversarial -- --turns | grep -F ' swain-double-conquer  ['
  T 7 vs T6 baseline  SLOWER  CHAIN    mind         swain-double-conquer  [fuel: + NEEDS UNSATISFIABLE in two domains]
```
```
$ jq -c --slurpfile c data/cards.json '{status, class, rulesVersion, needs, domains: ([.uses[].card as $b | first($c[0].cards[] | select(.base==$b)) | .domains[]] | unique)}' data/combos/swain-double-conquer.json
{"status":"verified","class":"CHAIN","rulesVersion":"2026-10-09","needs":["infinite-energy","infinite-power"],"domains":["mind"]}
```
Mind alone, so a producer may add one domain. Of the infinite-energy producers, `lux-infinite-energy` (Mind/Order) and `jhin-virtuoso-ekko-malzahar-vi` (Fury/Mind) fit the two domains and are banned (Ekko); `desert-call-vi-sand-soldier-plaza` is banned (Herder) and outside the domains; the other four add two domains to Mind. Of the infinite-power producers, `empyrean-retreat-infinite-power` and `lux-infinite-power` are built on a banned card (each needs infinite-energy, which inside Mind/Order only Ekko's `lux-infinite-energy` supplies); `jhin-virtuoso-ekko-malzahar-vi` and `desert-call-vi-sand-soldier-plaza` are banned; `gemdragon-henge-vi-blind-fury` and `reveler-svellsongur-jhin-infinite-power` are outside the domains. With legality as of 2026-09-17 the row reads `T 6 vs T6 baseline          CHAIN    mind/order   swain-double-conquer  [fuel: + lux-infinite-energy + empyrean-retreat-infinite-power]`.

No notable or `notes` says the line cannot be built from legal cards today, so one is appended as notable 5, after the 5 it had, which are unchanged. It reads, by `jq -r '.prerequisites.notable[-1]' data/combos/swain-double-conquer.json`:

> NOT BUILDABLE IN CONSTRUCTED TODAY (read 2026-12-15, #927): the line needs infinite-energy and infinite-power, and no producer of either in data/combos/ fits a legal Constructed deck built around this line's Mind cards. The loop is legal under the rules and cannot be assembled from legal cards today, so its status (verified) does not move. infinite-energy, 7 producers: lux-infinite-energy (Mind/Order) is banned, built on OGN-110 Ekko, Recurrent, whose data/legality.json row is {"format":"constructed","entity":"unit","name":"Ekko, Recurrent","codes":["OGN-110"],"bases":["OGN-110"],"status":"banned","since":"2026-09-18","source":"https://playriftbound.com/en-us/rules-hub/"}; jhin-virtuoso-ekko-malzahar-vi (Fury/Mind) is banned, built on Ekko too; desert-call-vi-sand-soldier-plaza (Calm/Fury) is banned, built on SFD-048 Stellacorn Herder, row {"format":"constructed","entity":"unit","name":"Stellacorn Herder","codes":["SFD-048"],"bases":["SFD-048"],"status":"banned","since":"2026-11-23","source":"https://playriftbound.com/en-us/news/announcements/radiance-ban-list-updates-effective-november-23-2026"}, and outside the domains as well; gemdragon-henge-vi-blind-fury (Body/Fury), jhin-fiora-facebreaker-recall (Fury/Order), reveler-svellsongur-jhin-infinite-power (Calm/Fury) and threshold-reveler-infinite-energy (Calm/Fury) are outside the domains: each adds two domains to Mind, and a deck's cards must abide by its legend's Domain Identity, two domains (103.2.b). infinite-power, 6 producers: empyrean-retreat-infinite-power and lux-infinite-power (both Mind/Order) are built on a banned card, since each needs infinite-energy itself and the only producer of it inside Mind/Order is lux-infinite-energy, built on Ekko; jhin-virtuoso-ekko-malzahar-vi and desert-call-vi-sand-soldier-plaza are banned as above; gemdragon-henge-vi-blind-fury and reveler-svellsongur-jhin-infinite-power are outside the domains as above. The turn clock (npm run -s adversarial -- --turns) prints this row with "NEEDS UNSATISFIABLE in two domains", and with --as-of 2026-09-17, the day before Ekko's ban, it funds the row from lux-infinite-energy. If an unban or a new producer changes that clock line, this notable is revisited then. Walk: docs/phase0/walks/2026-12-16-needs-unsatisfiable.md.

## empyrean-retreat-infinite-power

```
$ npm run -s adversarial -- --turns | grep -F ' empyrean-retreat-infinite-power  ['
  T 6 vs T6 baseline          INFINITE mind/order   empyrean-retreat-infinite-power  [fuel: + NEEDS UNSATISFIABLE in two domains; payoff: + no legal consumer in two domains]
```
```
$ jq -c --slurpfile c data/cards.json '{status, class, rulesVersion, needs, domains: ([.uses[].card as $b | first($c[0].cards[] | select(.base==$b)) | .domains[]] | unique)}' data/combos/empyrean-retreat-infinite-power.json
{"status":"candidate","class":"INFINITE","rulesVersion":"2026-10-09","needs":["infinite-energy"],"domains":["mind","order"]}
```
Mind/Order, so a producer must sit inside Mind/Order. Of the infinite-energy producers, only `lux-infinite-energy` does, and it is banned (Ekko); `jhin-virtuoso-ekko-malzahar-vi` is banned (Ekko) and adds Fury; `desert-call-vi-sand-soldier-plaza` is banned (Herder) and adds Calm and Fury; the other four add Fury at least. With legality as of 2026-09-17 the row reads `T 6 vs T6 baseline          INFINITE mind/order   empyrean-retreat-infinite-power  [fuel: + lux-infinite-energy; payoff: + ready-recruits-grand-plaza]`.

No notable or `notes` says the line cannot be built from legal cards today, so one is appended as notable 6, after the 6 it had, which are unchanged. It reads, by `jq -r '.prerequisites.notable[-1]' data/combos/empyrean-retreat-infinite-power.json`:

> NOT BUILDABLE IN CONSTRUCTED TODAY (read 2026-12-15, #927): the line needs infinite-energy, and no producer of it in data/combos/ fits a legal Constructed deck built around this line's Mind/Order cards. The loop is legal under the rules and cannot be assembled from legal cards today, so its status (candidate) does not move. infinite-energy, 7 producers: lux-infinite-energy (Mind/Order) is banned, built on OGN-110 Ekko, Recurrent, whose data/legality.json row is {"format":"constructed","entity":"unit","name":"Ekko, Recurrent","codes":["OGN-110"],"bases":["OGN-110"],"status":"banned","since":"2026-09-18","source":"https://playriftbound.com/en-us/rules-hub/"}; jhin-virtuoso-ekko-malzahar-vi (Fury/Mind) is banned, built on Ekko too, and outside the domains as well; desert-call-vi-sand-soldier-plaza (Calm/Fury) is banned, built on SFD-048 Stellacorn Herder, row {"format":"constructed","entity":"unit","name":"Stellacorn Herder","codes":["SFD-048"],"bases":["SFD-048"],"status":"banned","since":"2026-11-23","source":"https://playriftbound.com/en-us/news/announcements/radiance-ban-list-updates-effective-november-23-2026"}, and outside the domains as well; gemdragon-henge-vi-blind-fury (Body/Fury), jhin-fiora-facebreaker-recall (Fury/Order), reveler-svellsongur-jhin-infinite-power (Calm/Fury) and threshold-reveler-infinite-energy (Calm/Fury) are outside the domains: each adds Fury, at least, to Mind/Order, and a deck's cards must abide by its legend's Domain Identity, two domains (103.2.b). The turn clock (npm run -s adversarial -- --turns) prints this row with "NEEDS UNSATISFIABLE in two domains", and with --as-of 2026-09-17, the day before Ekko's ban, it funds the row from lux-infinite-energy. If an unban or a new producer changes that clock line, this notable is revisited then. Walk: docs/phase0/walks/2026-12-16-needs-unsatisfiable.md.

## grand-plaza-loop-time-warp

```
$ npm run -s adversarial -- --turns | grep -F ' grand-plaza-loop-time-warp  ['
  T 6 vs T6 baseline          ALT_WIN  mind/order   grand-plaza-loop-time-warp  [fuel: + NEEDS UNSATISFIABLE in two domains]
```
```
$ jq -c --slurpfile c data/cards.json '{status, class, rulesVersion, needs, domains: ([.uses[].card as $b | first($c[0].cards[] | select(.base==$b)) | .domains[]] | unique)}' data/combos/grand-plaza-loop-time-warp.json
{"status":"verified","class":"ALT_WIN","rulesVersion":"2026-10-09","needs":["infinite-energy","infinite-power"],"domains":["mind","order"]}
```
Mind/Order, so a producer must sit inside Mind/Order. Of the infinite-energy producers, only `lux-infinite-energy` does, and it is banned (Ekko); `jhin-virtuoso-ekko-malzahar-vi` is banned (Ekko) and adds Fury; `desert-call-vi-sand-soldier-plaza` is banned (Herder) and adds Calm and Fury; the other four add Fury at least. Of the infinite-power producers, `empyrean-retreat-infinite-power` and `lux-infinite-power` are built on a banned card (each needs infinite-energy, which inside Mind/Order only Ekko's `lux-infinite-energy` supplies); `jhin-virtuoso-ekko-malzahar-vi` and `desert-call-vi-sand-soldier-plaza` are banned; `gemdragon-henge-vi-blind-fury` and `reveler-svellsongur-jhin-infinite-power` are outside the domains. With legality as of 2026-09-17 the row reads `T 5 vs T6 baseline          ALT_WIN  mind/order   grand-plaza-loop-time-warp  [fuel: + lux-infinite-energy + empyrean-retreat-infinite-power]`.

No notable or `notes` says the line cannot be built from legal cards today, so one is appended as notable 6, after the 6 it had, which are unchanged. It reads, by `jq -r '.prerequisites.notable[-1]' data/combos/grand-plaza-loop-time-warp.json`:

> NOT BUILDABLE IN CONSTRUCTED TODAY (read 2026-12-15, #927): the line needs infinite-energy and infinite-power, and no producer of either in data/combos/ fits a legal Constructed deck built around this line's Mind/Order cards. The loop is legal under the rules and cannot be assembled from legal cards today, so its status (verified) does not move. infinite-energy, 7 producers: lux-infinite-energy (Mind/Order) is banned, built on OGN-110 Ekko, Recurrent, whose data/legality.json row is {"format":"constructed","entity":"unit","name":"Ekko, Recurrent","codes":["OGN-110"],"bases":["OGN-110"],"status":"banned","since":"2026-09-18","source":"https://playriftbound.com/en-us/rules-hub/"}; jhin-virtuoso-ekko-malzahar-vi (Fury/Mind) is banned, built on Ekko too, and outside the domains as well; desert-call-vi-sand-soldier-plaza (Calm/Fury) is banned, built on SFD-048 Stellacorn Herder, row {"format":"constructed","entity":"unit","name":"Stellacorn Herder","codes":["SFD-048"],"bases":["SFD-048"],"status":"banned","since":"2026-11-23","source":"https://playriftbound.com/en-us/news/announcements/radiance-ban-list-updates-effective-november-23-2026"}, and outside the domains as well; gemdragon-henge-vi-blind-fury (Body/Fury), jhin-fiora-facebreaker-recall (Fury/Order), reveler-svellsongur-jhin-infinite-power (Calm/Fury) and threshold-reveler-infinite-energy (Calm/Fury) are outside the domains: each adds Fury, at least, to Mind/Order, and a deck's cards must abide by its legend's Domain Identity, two domains (103.2.b). infinite-power, 6 producers: empyrean-retreat-infinite-power and lux-infinite-power (both Mind/Order) are built on a banned card, since each needs infinite-energy itself and the only producer of it inside Mind/Order is lux-infinite-energy, built on Ekko; jhin-virtuoso-ekko-malzahar-vi and desert-call-vi-sand-soldier-plaza are banned as above; gemdragon-henge-vi-blind-fury and reveler-svellsongur-jhin-infinite-power are outside the domains as above. The turn clock (npm run -s adversarial -- --turns) prints this row with "NEEDS UNSATISFIABLE in two domains", and with --as-of 2026-09-17, the day before Ekko's ban, it funds the row from lux-infinite-energy. If an unban or a new producer changes that clock line, this notable is revisited then. Walk: docs/phase0/walks/2026-12-16-needs-unsatisfiable.md.

## lady-luminosity-loop-comet

```
$ npm run -s adversarial -- --turns | grep -F ' lady-luminosity-loop-comet  ['
  T 6 vs T6 baseline          INFINITE mind/order   lady-luminosity-loop-comet  [BANNED in constructed; fuel: + NEEDS UNSATISFIABLE in two domains; payoff: + no legal consumer in two domains]
```
```
$ jq -c --slurpfile c data/cards.json '{status, class, rulesVersion, needs, domains: ([.uses[].card as $b | first($c[0].cards[] | select(.base==$b)) | .domains[]] | unique)}' data/combos/lady-luminosity-loop-comet.json
{"status":"verified","class":"INFINITE","rulesVersion":"2026-07-16","needs":["infinite-energy"],"domains":["mind","order"]}
```
Mind/Order, so a producer must sit inside Mind/Order. Of the infinite-energy producers, only `lux-infinite-energy` does, and it is banned (Ekko); `jhin-virtuoso-ekko-malzahar-vi` is banned (Ekko) and adds Fury; `desert-call-vi-sand-soldier-plaza` is banned (Herder) and adds Calm and Fury; the other four add Fury at least. With legality as of 2026-09-17 the row reads `T 5 vs T6 baseline          INFINITE mind/order   lady-luminosity-loop-comet  [fuel: + lux-infinite-energy; payoff: + ready-recruits-grand-plaza]`.

Already says so, so the file is unchanged: its own card OGN-110 Ekko, Recurrent is banned (the clock row carries `BANNED in constructed`), and the notable quotes the Constructed row and says *"A Constructed deck cannot carry him"*. The ban on its own card is reason enough, before its fuel. Its notable 12 whole, by `jq -r '.prerequisites.notable[12]' data/combos/lady-luminosity-loop-comet.json`:

> BREAKS TO: not priced, because the line is banned in Constructed. OGN-110 Ekko, Recurrent is a piece of every pass (his [Deathknell] readies the runes; quantity 1, zone HAND), and data/legality.json, read 2026-12-15 with the 2026-11-23 bans of #669 in it, holds {"format":"constructed","entity":"unit","name":"Ekko, Recurrent","codes":["OGN-110"],"bases":["OGN-110"],"status":"banned","since":"2026-09-18","source":"https://playriftbound.com/en-us/rules-hub/"} (and the same row for 2v2). A Constructed deck cannot carry him, so no opponent's answer is priced against this line (#907). Walk: docs/phase0/walks/2026-12-15-shape3-infinite-1.md.

## jayce-mesmerize-renata

```
$ npm run -s adversarial -- --turns | grep -F ' jayce-mesmerize-renata  ['
  T 5 vs T6 baseline          INFINITE mind         jayce-mesmerize-renata  [fuel: + NEEDS UNSATISFIABLE in two domains]
```
```
$ jq -c --slurpfile c data/cards.json '{status, class, rulesVersion, needs, domains: ([.uses[].card as $b | first($c[0].cards[] | select(.base==$b)) | .domains[]] | unique)}' data/combos/jayce-mesmerize-renata.json
{"status":"verified","class":"INFINITE","rulesVersion":"2026-10-09","needs":["infinite-energy","infinite-power"],"domains":["mind"]}
```
Mind alone, so a producer may add one domain. Of the infinite-energy producers, `lux-infinite-energy` (Mind/Order) and `jhin-virtuoso-ekko-malzahar-vi` (Fury/Mind) fit the two domains and are banned (Ekko); `desert-call-vi-sand-soldier-plaza` is banned (Herder) and outside the domains; the other four add two domains to Mind. Of the infinite-power producers, `empyrean-retreat-infinite-power` and `lux-infinite-power` are built on a banned card (each needs infinite-energy, which inside Mind/Order only Ekko's `lux-infinite-energy` supplies); `jhin-virtuoso-ekko-malzahar-vi` and `desert-call-vi-sand-soldier-plaza` are banned; `gemdragon-henge-vi-blind-fury` and `reveler-svellsongur-jhin-infinite-power` are outside the domains. With legality as of 2026-09-17 the row reads `T 5 vs T6 baseline          INFINITE mind/order   jayce-mesmerize-renata  [fuel: + lux-infinite-energy + lux-infinite-power]`.

Already says so, so the file is unchanged: the notable says *"The fuel is banned: Ekko, Recurrent (OGN-110) is banned in Constructed and the clock marks the needs unsatisfiable, so the line is not playable today."*, which is the claim this issue asks for, with its reason. It names Ekko only, not the producers outside Mind; the sections above cover those. Its notable 5 whole, by `jq -r '.prerequisites.notable[5]' data/combos/jayce-mesmerize-renata.json`:

> BREAKS TO, priced against the target (Mesmerize, Retreat and Renata have no [Deflect], so no surcharge, 809.1.c): UNL-190 Lilting Lullaby (Calm/Mind, E2 P2, legal, no legality row; needs a Calm/Mind legend, 103.2.b.4) counters the first spell the line casts on its own T5 in the Closed State it opens (309.1.a, 813.1.c.1, 359.3.c, 426.1.a) and bars every later spell that turn, and Mesmerize, Retreat, Shadow's Call and Sacrifice are all spells, so no pass completes; 4 runes held from their T2, so with the line going first the opponent has 9 runes by T5 (8 plus its going-second rune, 487.7; with the line going second, 10). Not breaks: one-shot counters Defy, Crumbling Sands (E1 P1), Rebuttal, Riposte, Wind Wall only tax a pass, since the countered card goes to the trash (426.1.a.1) where Forge recycles it and a draw brings it back (inference, UNVERIFIED); Abandon returns the spell; Hush needs Power cost 2, Not So Fast and Repulse need the caster's own unit; Gust cannot reach Renata (Might 4); Fox-Fire kills her only at a battlefield the hider controls (190.2.b and the hidden-spell targeting rule the walk quotes); Fallen Feline names one card and the entry says Retreat does Mesmerize's job; Brynhir is banned. Mel, Newly Awakened Empowered ("can't be countered") shuts every counter off. The fuel is banned: Ekko, Recurrent (OGN-110) is banned in Constructed and the clock marks the needs unsatisfiable, so the line is not playable today. Walk: docs/phase0/walks/2026-12-15-shape3-infinite-2.md.

## renata-bubble-bot-ready

```
$ npm run -s adversarial -- --turns | grep -F ' renata-bubble-bot-ready  ['
  T 4 vs T6 baseline          INFINITE mind         renata-bubble-bot-ready  [fuel: + NEEDS UNSATISFIABLE in two domains]
```
```
$ jq -c --slurpfile c data/cards.json '{status, class, rulesVersion, needs, domains: ([.uses[].card as $b | first($c[0].cards[] | select(.base==$b)) | .domains[]] | unique)}' data/combos/renata-bubble-bot-ready.json
{"status":"verified","class":"INFINITE","rulesVersion":"2026-10-09","needs":["infinite-energy","infinite-power"],"domains":["mind"]}
```
Mind alone, so a producer may add one domain. Of the infinite-energy producers, `lux-infinite-energy` (Mind/Order) and `jhin-virtuoso-ekko-malzahar-vi` (Fury/Mind) fit the two domains and are banned (Ekko); `desert-call-vi-sand-soldier-plaza` is banned (Herder) and outside the domains; the other four add two domains to Mind. Of the infinite-power producers, `empyrean-retreat-infinite-power` and `lux-infinite-power` are built on a banned card (each needs infinite-energy, which inside Mind/Order only Ekko's `lux-infinite-energy` supplies); `jhin-virtuoso-ekko-malzahar-vi` and `desert-call-vi-sand-soldier-plaza` are banned; `gemdragon-henge-vi-blind-fury` and `reveler-svellsongur-jhin-infinite-power` are outside the domains. With legality as of 2026-09-17 the row reads `T 5 vs T6 baseline          INFINITE mind/order   renata-bubble-bot-ready  [fuel: + lux-infinite-energy + lux-infinite-power]`.

No notable or `notes` says the line cannot be built from legal cards today, so one is appended as notable 7, after the 7 it had, which are unchanged. It reads, by `jq -r '.prerequisites.notable[-1]' data/combos/renata-bubble-bot-ready.json`:

> NOT BUILDABLE IN CONSTRUCTED TODAY (read 2026-12-15, #927): the line needs infinite-energy and infinite-power, and no producer of either in data/combos/ fits a legal Constructed deck built around this line's Mind cards. The loop is legal under the rules and cannot be assembled from legal cards today, so its status (verified) does not move. infinite-energy, 7 producers: lux-infinite-energy (Mind/Order) is banned, built on OGN-110 Ekko, Recurrent, whose data/legality.json row is {"format":"constructed","entity":"unit","name":"Ekko, Recurrent","codes":["OGN-110"],"bases":["OGN-110"],"status":"banned","since":"2026-09-18","source":"https://playriftbound.com/en-us/rules-hub/"}; jhin-virtuoso-ekko-malzahar-vi (Fury/Mind) is banned, built on Ekko too; desert-call-vi-sand-soldier-plaza (Calm/Fury) is banned, built on SFD-048 Stellacorn Herder, row {"format":"constructed","entity":"unit","name":"Stellacorn Herder","codes":["SFD-048"],"bases":["SFD-048"],"status":"banned","since":"2026-11-23","source":"https://playriftbound.com/en-us/news/announcements/radiance-ban-list-updates-effective-november-23-2026"}, and outside the domains as well; gemdragon-henge-vi-blind-fury (Body/Fury), jhin-fiora-facebreaker-recall (Fury/Order), reveler-svellsongur-jhin-infinite-power (Calm/Fury) and threshold-reveler-infinite-energy (Calm/Fury) are outside the domains: each adds two domains to Mind, and a deck's cards must abide by its legend's Domain Identity, two domains (103.2.b). infinite-power, 6 producers: empyrean-retreat-infinite-power and lux-infinite-power (both Mind/Order) are built on a banned card, since each needs infinite-energy itself and the only producer of it inside Mind/Order is lux-infinite-energy, built on Ekko; jhin-virtuoso-ekko-malzahar-vi and desert-call-vi-sand-soldier-plaza are banned as above; gemdragon-henge-vi-blind-fury and reveler-svellsongur-jhin-infinite-power are outside the domains as above. The turn clock (npm run -s adversarial -- --turns) prints this row with "NEEDS UNSATISFIABLE in two domains", and with --as-of 2026-09-17, the day before Ekko's ban, it funds the row from lux-infinite-energy. If an unban or a new producer changes that clock line, this notable is revisited then. Walk: docs/phase0/walks/2026-12-16-needs-unsatisfiable.md.

## renata-mastermind-points

```
$ npm run -s adversarial -- --turns | grep -F ' renata-mastermind-points  ['
  T 4 vs T6 baseline          INFINITE mind/order   renata-mastermind-points  [fuel: + NEEDS UNSATISFIABLE in two domains]
```
```
$ jq -c --slurpfile c data/cards.json '{status, class, rulesVersion, needs, domains: ([.uses[].card as $b | first($c[0].cards[] | select(.base==$b)) | .domains[]] | unique)}' data/combos/renata-mastermind-points.json
{"status":"verified","class":"INFINITE","rulesVersion":"2026-07-16","needs":["infinite-energy","infinite-power"],"domains":["mind","order"]}
```
Mind/Order, so a producer must sit inside Mind/Order. Of the infinite-energy producers, only `lux-infinite-energy` does, and it is banned (Ekko); `jhin-virtuoso-ekko-malzahar-vi` is banned (Ekko) and adds Fury; `desert-call-vi-sand-soldier-plaza` is banned (Herder) and adds Calm and Fury; the other four add Fury at least. Of the infinite-power producers, `empyrean-retreat-infinite-power` and `lux-infinite-power` are built on a banned card (each needs infinite-energy, which inside Mind/Order only Ekko's `lux-infinite-energy` supplies); `jhin-virtuoso-ekko-malzahar-vi` and `desert-call-vi-sand-soldier-plaza` are banned; `gemdragon-henge-vi-blind-fury` and `reveler-svellsongur-jhin-infinite-power` are outside the domains. With legality as of 2026-09-17 the row reads `T 5 vs T6 baseline          INFINITE mind/order   renata-mastermind-points  [fuel: + lux-infinite-energy + lux-infinite-power]`.

No notable or `notes` says the line cannot be built from legal cards today, so one is appended as notable 10, after the 10 it had, which are unchanged. It reads, by `jq -r '.prerequisites.notable[-1]' data/combos/renata-mastermind-points.json`:

> NOT BUILDABLE IN CONSTRUCTED TODAY (read 2026-12-15, #927): the line needs infinite-energy and infinite-power, and no producer of either in data/combos/ fits a legal Constructed deck built around this line's Mind/Order cards. The loop is legal under the rules and cannot be assembled from legal cards today, so its status (verified) does not move. infinite-energy, 7 producers: lux-infinite-energy (Mind/Order) is banned, built on OGN-110 Ekko, Recurrent, whose data/legality.json row is {"format":"constructed","entity":"unit","name":"Ekko, Recurrent","codes":["OGN-110"],"bases":["OGN-110"],"status":"banned","since":"2026-09-18","source":"https://playriftbound.com/en-us/rules-hub/"}; jhin-virtuoso-ekko-malzahar-vi (Fury/Mind) is banned, built on Ekko too, and outside the domains as well; desert-call-vi-sand-soldier-plaza (Calm/Fury) is banned, built on SFD-048 Stellacorn Herder, row {"format":"constructed","entity":"unit","name":"Stellacorn Herder","codes":["SFD-048"],"bases":["SFD-048"],"status":"banned","since":"2026-11-23","source":"https://playriftbound.com/en-us/news/announcements/radiance-ban-list-updates-effective-november-23-2026"}, and outside the domains as well; gemdragon-henge-vi-blind-fury (Body/Fury), jhin-fiora-facebreaker-recall (Fury/Order), reveler-svellsongur-jhin-infinite-power (Calm/Fury) and threshold-reveler-infinite-energy (Calm/Fury) are outside the domains: each adds Fury, at least, to Mind/Order, and a deck's cards must abide by its legend's Domain Identity, two domains (103.1.b). infinite-power, 6 producers: empyrean-retreat-infinite-power and lux-infinite-power (both Mind/Order) are built on a banned card, since each needs infinite-energy itself and the only producer of it inside Mind/Order is lux-infinite-energy, built on Ekko; jhin-virtuoso-ekko-malzahar-vi and desert-call-vi-sand-soldier-plaza are banned as above; gemdragon-henge-vi-blind-fury and reveler-svellsongur-jhin-infinite-power are outside the domains as above. The turn clock (npm run -s adversarial -- --turns) prints this row with "NEEDS UNSATISFIABLE in two domains", and with --as-of 2026-09-17, the day before Ekko's ban, it funds the row from lux-infinite-energy. If an unban or a new producer changes that clock line, this notable is revisited then. Walk: docs/phase0/walks/2026-12-16-needs-unsatisfiable.md.

## lux-infinite-power

```
$ npm run -s adversarial -- --turns | grep -F ' lux-infinite-power  ['
  T 3 vs T6 baseline          INFINITE mind/order   lux-infinite-power  [fuel: + NEEDS UNSATISFIABLE in two domains; payoff: + no legal consumer in two domains]
```
```
$ jq -c --slurpfile c data/cards.json '{status, class, rulesVersion, needs, domains: ([.uses[].card as $b | first($c[0].cards[] | select(.base==$b)) | .domains[]] | unique)}' data/combos/lux-infinite-power.json
{"status":"candidate","class":"INFINITE","rulesVersion":"2026-07-16","needs":["infinite-energy"],"domains":["mind","order"]}
```
Mind/Order, so a producer must sit inside Mind/Order. Of the infinite-energy producers, only `lux-infinite-energy` does, and it is banned (Ekko); `jhin-virtuoso-ekko-malzahar-vi` is banned (Ekko) and adds Fury; `desert-call-vi-sand-soldier-plaza` is banned (Herder) and adds Calm and Fury; the other four add Fury at least. With legality as of 2026-09-17 the row reads `T 5 vs T6 baseline          INFINITE mind/order   lux-infinite-power  [fuel: + lux-infinite-energy; payoff: + jayce-mesmerize-renata]`.

No notable or `notes` says the line cannot be built from legal cards today, so one is appended as notable 7, after the 7 it had, which are unchanged. It reads, by `jq -r '.prerequisites.notable[-1]' data/combos/lux-infinite-power.json`:

> NOT BUILDABLE IN CONSTRUCTED TODAY (read 2026-12-15, #927): the line needs infinite-energy, and no producer of it in data/combos/ fits a legal Constructed deck built around this line's Mind/Order cards. The loop is legal under the rules and cannot be assembled from legal cards today, so its status (candidate) does not move. infinite-energy, 7 producers: lux-infinite-energy (Mind/Order) is banned, built on OGN-110 Ekko, Recurrent, whose data/legality.json row is {"format":"constructed","entity":"unit","name":"Ekko, Recurrent","codes":["OGN-110"],"bases":["OGN-110"],"status":"banned","since":"2026-09-18","source":"https://playriftbound.com/en-us/rules-hub/"}; jhin-virtuoso-ekko-malzahar-vi (Fury/Mind) is banned, built on Ekko too, and outside the domains as well; desert-call-vi-sand-soldier-plaza (Calm/Fury) is banned, built on SFD-048 Stellacorn Herder, row {"format":"constructed","entity":"unit","name":"Stellacorn Herder","codes":["SFD-048"],"bases":["SFD-048"],"status":"banned","since":"2026-11-23","source":"https://playriftbound.com/en-us/news/announcements/radiance-ban-list-updates-effective-november-23-2026"}, and outside the domains as well; gemdragon-henge-vi-blind-fury (Body/Fury), jhin-fiora-facebreaker-recall (Fury/Order), reveler-svellsongur-jhin-infinite-power (Calm/Fury) and threshold-reveler-infinite-energy (Calm/Fury) are outside the domains: each adds Fury, at least, to Mind/Order, and a deck's cards must abide by its legend's Domain Identity, two domains (103.1.b). The turn clock (npm run -s adversarial -- --turns) prints this row with "NEEDS UNSATISFIABLE in two domains", and with --as-of 2026-09-17, the day before Ekko's ban, it funds the row from lux-infinite-energy. If an unban or a new producer changes that clock line, this notable is revisited then. Walk: docs/phase0/walks/2026-12-16-needs-unsatisfiable.md.

## Leads

- `empyrean-retreat-infinite-power`'s notable 5 and `grand-plaza-loop-time-warp`'s `notes` already name half of this (the first says `lux-infinite-energy` needs the banned Ekko, the second that no verified infinite-power producer sits inside Mind/Order); neither says the line cannot be assembled, which is why both get the notable.
- An Ekko unban, or a new infinite-energy producer inside Mind or Mind/Order, changes the clock line of all ten at once; the notables are revisited then, as the issue says.
