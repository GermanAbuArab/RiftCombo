# 2026-12-02 — Theft against new Core 190.3.a.2 (Contested): `rebuttal-mel-souls-reflection-offset-empower` (#796, from #715)

Core 190.3.a.2 is new in the 2026-10-09 rules. #796 lists seven `verified` theft entries whose steal
step has to be re-walked against it before the entry moves from `rulesVersion` 2026-07-16 to
2026-10-09. #715 re-reads Core 378, 381, 383.2.c, 383.4.d.2.b and 395. It holds back 383.4.b.2,
whose reading is R37 (#803). For one of the seven,
`rebuttal-mel-souls-reflection-offset-empower`, the last 07-16 pin is 381, so it moves in this batch,
and this walk comes first (the Mac thinker's comment on #715, 2026-12-02T14:39Z).

`mystic-reversal-defy-counter-tiers` moved in #714, walked in
`docs/phase0/walks/2026-12-02-theft-contested-190-3-a-2.md`. The other five stay on 07-16 in #715.
Each is still pinned by a paragraph this batch does not re-read, as the #715 run of
`scripts/remap-rules.mjs` records them:

| entry | still pinned by |
| --- | --- |
| `possession-action-defender-flip` | its 07-16 form of 464.2.d (`prerequisites.notable[0]`) and of 323.8 (`notes`) |
| `ava-achiever-hostile-takeover-conquer` | 811.1.d.2 reworded; a non-Riot quote carrying a number that would change |
| `conscription-signpost-empty-garrison` | 489.8.b reworded |
| `conscription-forge-of-the-fluft-equipment-outlives-the-theft` | 457.1 reworded |
| `mystic-reversal-charm-free-reaim` | 753.1, 754, 755 and 755.1 reworded, 751.1 deleted |

So no walk is owed for them yet. #796 stays open for them.

Card text is from `data/cards.json` (Riot's gallery API through `scripts/build-cards.mjs`). The rules
are `data/Riftbound-Core-Rules-2026-10-09.txt`, each paragraph quoted whole as `paragraphs()` in
`scripts/rules-editions.mjs` prints it. Walked 2026-12-02.

## The new paragraph and the two it leads to

190.3.a: *"Contested is a temporary status applied to a Battlefield when a Unit controlled by a Player who does not currently Control that Battlefield Moves or otherwise becomes present there."*

190.3.a.2: *"A Unit changing controller while located at a Battlefield will also apply Contested status to that Battlefield if it isn’t Contested and if the new controller doesn’t control that Battlefield."*

190.3.b.1: *"If a player who applied Contested status to a Battlefield controls no Units there and there is no ongoing Showdown or Combat at that Battlefield, then Contested status is removed in the following Cleanup."*

344.2: *"If Control of a Battlefield is Contested, there aren’t units controlled by different players there, and the turn is in a Neutral Open State, a Showdown is opened during the next Cleanup. See rule 318. Cleanups for more information."*

190.3.a.2 acts only when all three of its conditions hold:
1. what changes controller is a Unit;
2. that Unit is located at a Battlefield;
3. the battlefield is not Contested, and the new controller does not control it.

190.3.b.1 and 344.2 act only on a battlefield whose Contested status a player applied, so a steal
that does not meet 190.3.a.2 reaches neither.

## `rebuttal-mel-souls-reflection-offset-empower`: the steal step

`VEN-152 Rebuttal`, Mind/Chaos spell:

> [Reaction] (Play any time, even before spells and abilities resolve.)
> Choose a spell with Energy cost no more than :rb_energy_4:.  You may pay :rb_rune_rainbow:. If you do, gain control of it and you may make new choices for it. Otherwise, counter it.

The entry's steal step (`steps[1]`): "If they play a spell whose PRINTED Energy cost is 4 or less
(206), either counter it or pay one rainbow to take it and re-choose its targets." Its fifth notable
names the controller rules, which the remap rewrites from 07-16 191.1 / 191.2 to 191.2 / 191.3, the
same text in 10-09:

191.3: *"For Spells, they are the Spell's Controller."*

359.3: *"A Spell lingers on the Chain."*

What changes controller is a spell, and a spell is on the Chain. It is not a Unit, and it is not
located at a Battlefield. 190.3.a.2's first two conditions fail, so the steal applies no Contested
status. 190.3.b.1 and 344.2 then have nothing to act on, and no Showdown is opened.

A stolen spell may itself take control of a unit at a battlefield. 190.3.a.2 then applies when that
spell resolves for its new controller, as the stolen spell's own effect. The entry claims only that
the stolen spell resolves for you and goes to its owner's trash:

056.2: *"If a card would enter such a zone, it goes to its owner’s corresponding zone instead."*

It says nothing about what a particular stolen spell does.

The rest of the line does not steal anything. Mel's banish removes a unit, and the legend's -2 Might
changes no controller.

**Verdict: the steal step survives at 2026-10-09.** The entry moves with #715's 381 re-read, keeps
its `status` (`verified`) and `walkedVersion` (2026-07-16), and cites this walk as a source.

The 381 step was read on #715, not here. The entry uses 381 for the Open State half: Mel's banish on
the Chain makes a Closed State (310.2), so the legend's activated ability, which has neither [Action]
nor [Reaction], cannot answer inside it. 10-09 keeps "during an Open State" word for word. Its
"appropriate Player's Turn" is, for a source a player controls, the controller's Main Phase:

381.1: *"If the source of the Activated Ability is controlled by a player, that is the controller’s Main Phase during an Open State."*

The legend is controlled by its player, and the entry's step 4 already uses it "In your own Main
Phase, in a Neutral Open State (381, 310.1)".
