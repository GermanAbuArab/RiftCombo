# 2026-12-02 — Patched Porobot is a unit gear: re-walk of `plundering-poro-patched-porobot-gold-gear-count` (#773)

#692 (PR #774) corrected `VEN-058 Patched Porobot` to the type Riot prints on the card, UNIT GEAR:
`jq -c '.cards[]|select(.code=="VEN-058")|.type' data/cards.json` prints `["unit","gear"]` on master
edc8581. The verified ENGINE `plundering-poro-patched-porobot-gold-gear-count` was walked on
2026-09-07 with the Porobot typed as a unit only, and its `prerequisites.easy[2]` said "the word
'other' excludes nothing here, since the Porobot is a unit". This walk re-reads that line with the
Porobot as a gear.

Card text is from `data/cards.json` (Riot's gallery API through `scripts/build-cards.mjs`). The rules
are `data/Riftbound-Core-Rules-2026-10-09.txt`, and each paragraph below is quoted whole as
`paragraphs()` in `scripts/rules-editions.mjs` prints it. The entry stays numbered on 2026-07-16
(`rulesVersion`). It is pinned there because 359.3.f.2 was reworded
(`docs/rules-diff/remap-2026-10-09.md`), and moving its thirty-odd citations to 10-09 is not this
issue's scope. Every paragraph this walk adds is the same text in both editions: `hash()` of the
07-16 and 10-09 text is equal for 133.3, 178.1, 178.3, 337.2 and 355.9.a.1. So each number means the same
thing on either edition.

Walked 2026-12-02.

## The cards

`VEN-058 Patched Porobot`, Mind, type `["unit","gear"]`:

> (I enter exhausted.)
> When you play me, if you control 3 or more other gear, draw 1.

`SFD-069 Plundering Poro`, Mind, type `["unit"]`: "When I conquer, play a Gold gear token exhausted."

## Is the Porobot a gear for a gear count?

178.1: *"A Game Object that is more than one type has the properties of all of their types, except where they are mutually exclusive."*

178.3: *"A Game Object that is more than one type can be affected by Game Effects that modify or interact with any of its types. Example: A unit that is also a gear can be affected by spells and abilities like the Ruination or Thermo Beam that say “Kill all units,” or “Kill all gear.” A unit that is also a gear can be targeted by spells and abilities like Vengeance or Rocket Barrage that say “Kill a unit,” or “Kill a gear.”"*

133.3: *"Spells and other effects can refer to categories, sub-categories, supertypes, card types, tags, and other characteristics inclusively or exclusively. Example: A "non-unit card" is any card that is not a unit. Example: A "unit" is any game object that is a unit, regardless of any other categories it belongs to."*

355.9.a.1: *"“Unit,” “gear,” and “rune” refer to objects on the Board unless specified otherwise."*

So "gear you control" counts every gear on the board you control, whatever other types it also
has. A Porobot on the board is one of them.

## What "other" excludes

No Core Rules paragraph defines "other", in either edition. Two checks:

- the word quoted as a defined term, `grep -c -i -E '(“|")(an)?others?(”|")'`: 0 in
  `data/Riftbound-Core-Rules-2026-07-16.txt`, 0 in `data/Riftbound-Core-Rules-2026-10-09.txt`;
- a paragraph whose heading text starts with the word,
  `grep -c -i -E '^\s*[0-9]{3}(\.[0-9a-z]+)*\.\s+(an)?others?\b'`: 8 in each edition, and none of the
  eight defines it (133.6 "Other Cards are not part of either the Main or Rune Decks...", 338.1.a.3,
  359.3.c, 407.4, 425.1.a.1, 801.3.a, 801.3.b, 822.3.a, read in 10-09).

The closest paragraph is 133.3 (quoted above): an effect can refer to a characteristic "inclusively or
exclusively". "3 or more other gear" is that kind of exclusive reference. It names the gear and leaves
out one object, the card printing the word. This is the plain English reading. No ordering of the same
cards gives a different one, so this walk files no rules reading. Under it:

- the Porobot whose trigger it is does not count itself, though it is a gear;
- every other gear you control counts: Golds (187.5 with 185.2.d, as the entry already says) and any
  earlier Porobot still on the board.

The old line, "the word 'other' excludes nothing here, since the Porobot is a unit", is false. 'Other'
excludes the Porobot's own copy, which is a gear. The line is rewritten.

## The count, one Porobot and then more

When the first Porobot resolves, it is on the board. 337.2: *"If, after finalizing the Chain Item, that item is a Unit, Gear, or an ability that Adds resources, it resolves immediately—Move to Step 4: Resolve. See rule 349. Playing Cards for more information."*
Its "When you play me" trigger then executes, and 359.3.f.2 reads the count at that moment. 10-09:
*"Information referenced in an instruction in this way will be checked on execution of the instruction, unless specified otherwise by the effect. Examples: A player moves Yasuo, Remorseful to an occupied enemy battlefield and initiates combat there. In reaction to the Yasuo, Remorseful attack trigger, their opponent plays Fight or Flight from facedown targeting Yasuo, moving him back to base. When the attack trigger resolves, “here” is no longer the battlefield where combat is ongoing and the attack trigger mistargets. In reaction to a Yasuo, Remorseful attack trigger, an opponent plays Stupefy targeting Yasuo. When Yasuo’s attack trigger resolves, it will deal damage equal to his current Might of 5."*
The 10-09 wording adds "unless specified otherwise by the effect", and the Porobot specifies nothing
otherwise. So the entry's 07-16 reading of 359.3.f.2 holds on 10-09.

Let g be the number of gear you control that are not Porobots (Golds, Seals, any other gear), and let
Porobot k be the k-th one played while the earlier ones are still on the board. Its "other gear" are
the g plus the k - 1 earlier Porobots, so Porobot k draws when **g + (k - 1) >= 3**.

- **First Porobot:** draws when g >= 3. This is the same as the unit-only reading, so its threshold is
  unchanged.
- **Two Porobots:** the second one counts the first, so it draws when g + 1 >= 3, i.e. g >= 2.
  With g = 2 the first sees 2 other gear (no draw) and the second sees 2 + 1 = 3 (draw 1). That is
  1 card, where the unit-only reading gave 0.
- **Three Porobots** (three copies, 103.2.b on 07-16): the third draws at g >= 1. Totals by g:

| g (non-Porobot gear) | Porobot 1 sees | Porobot 2 sees | Porobot 3 sees | draws, unit gear | draws, unit-only reading |
|---|---|---|---|---|---|
| 3 | 3 | 4 | 5 | 1 + 1 + 1 = 3 | 3 |
| 2 | 2 | 3 | 4 | 0 + 1 + 1 = 2 | 0 |
| 1 | 1 | 2 | 3 | 0 + 0 + 1 = 1 | 0 |
| 0 | 0 | 1 | 2 | 0 | 0 |

So the old `netPerIteration` understated the line at g = 1 and g = 2. The Gold engine reaches g = 2 with
two Conquers in one turn, the cap the entry already states (470 with 485.4). With two Golds out, the
second and third Porobots each draw 1. `netPerIteration` is rewritten to state the inequality and the
three cases.

## The other gear readers a Porobot feeds

Each Porobot on the board is one more gear for every gear reader (178.3, 355.9.a.1):

- `SFD-072 Dropboarder` (Mind unit): "When you play me, if you control two or more gear, ready me."
- `VEN-064 Plaza Guardian` (Mind unit): "I cost :rb_energy_1: less for each gear you control."
- `VEN-076 Repair Specialist` (Body unit): "I have [Assault] equal to the number of gear you control."
- `OGN-091 Pit Crew` (Mind unit): "When you play a gear, ready me." Playing a Porobot is playing a
  gear (178.3), so it triggers Pit Crew.

The first three were in the entry's notable already as readers of the Gold count. Pit Crew is new.
They go into one new notable together with the count.

## The loop still holds

Nothing in the line depends on the Porobot being a unit only. Its threshold for the first copy is
unchanged and later copies need fewer gear. The Gold is still a gear by 187.5 with 185.2.d, and the
count is still read on execution. The entry stays `verified`, numbered on 2026-07-16, with this walk
added to its sources.

## The other five entries that name VEN-058

Each uses the Porobot only as a gear-count reader or a Mech body. Each still holds as written:

- `iterative-design-production-surge-mech`: it uses the Porobot's Mech tag for Production Surge's
  discount ("if you control a Mech"). A unit gear is still a unit with the Mech tag, so it holds. Its
  label "Mind unit" is incomplete but not false.
- `sumpworks-map-opponent-scores`: it lists the Porobot as "3 or more OTHER gear" among the readers its
  gear feeds. That is true, and stays true with the Porobot as a gear.
- `energy-conduit-honeyfruit-off-turn-energy`: it names the Porobot among the "control N or more gear"
  clauses the Conduit and Honeyfruit count toward. That still holds.
- `card-sharp-dropboarder-gold-ready`: it says "the same two gear also feed VEN-058 Patched Porobot's
  draw at three". That is true. A second Porobot would need only two non-Porobot gear, which the entry
  does not claim either way.
- `wages-of-pain-jeweled-colossus-hidden-defence`: it says its Gold counts for the Porobot. That still holds.

None of the five says the Porobot is not a gear, so none needs a change.
