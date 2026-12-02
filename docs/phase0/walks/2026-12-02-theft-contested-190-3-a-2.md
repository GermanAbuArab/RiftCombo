# 2026-12-02 — Theft against new Core 190.3.a.2 (Contested): `mystic-reversal-defy-counter-tiers` (#796, from #714)

Core 190.3.a.2 is new in the 2026-10-09 rules. #796 lists seven `verified` theft entries whose steal
step has to be re-walked against it before the entry moves from `rulesVersion` 2026-07-16 to
2026-10-09. #714 re-reads Core 204.1, 204.2, 204.2.a, 204.3.a and 206. For one of the seven,
`mystic-reversal-defy-counter-tiers`, the last 07-16 pin is 206, so it moves in this batch, and this
walk comes first (the tower thinker's comment on #714, 2026-12-02T14:39Z).

The other six stay on 07-16 in #714. Each is still pinned by a paragraph this batch does not re-read.
The pins are printed by the #714 dry run of `scripts/remap-rules.mjs` with the 204/206 rows in:

| entry | still pinned by |
| --- | --- |
| `possession-action-defender-flip` | its 07-16 form of 464.2.d (`prerequisites.notable[0]`) and of 323.8 (`notes`) |
| `ava-achiever-hostile-takeover-conquer` | 811.1.d.2 reworded; a non-Riot quote carrying a number that would change |
| `conscription-signpost-empty-garrison` | 489.8.b reworded |
| `conscription-forge-of-the-fluft-equipment-outlives-the-theft` | 457.1 reworded |
| `mystic-reversal-charm-free-reaim` | 753.1, 755 and 755.1 reworded (5 pins) |
| `rebuttal-mel-souls-reflection-offset-empower` | 381 reworded |

So no walk is owed for them yet. #796 stays open for them.

Card text is from `data/cards.json` (Riot's gallery API through `scripts/build-cards.mjs`). The rules
are `data/Riftbound-Core-Rules-2026-10-09.txt`, each paragraph quoted whole as `paragraphs()` in
`scripts/rules-editions.mjs` prints it. Walked 2026-12-02.

## The new paragraph and the two it leads to

190.3.a: *"Contested is a temporary status applied to a Battlefield when a Unit controlled by a Player who does not currently Control that Battlefield Moves or otherwise becomes present there."*

190.3.a.2: *"A Unit changing controller while located at a Battlefield will also apply Contested status to that Battlefield if it isn’t Contested and if the new controller doesn’t control that Battlefield."*

190.3.b.1: *"If a player who applied Contested status to a Battlefield controls no Units there and there is no ongoing Showdown or Combat at that Battlefield, then Contested status is removed in the following Cleanup."*

344.2: *"If Control of a Battlefield is Contested, there aren’t units controlled by different players there, and the turn is in a Neutral Open State, a Showdown is opened during the next Cleanup. See rule 318. Cleanups for more information."*

190.3.a.2 has three conditions, and all three must hold before it does anything:
1. what changes controller is a Unit;
2. that Unit is located at a Battlefield;
3. the battlefield is not Contested, and the new controller does not control it.

190.3.b.1 and 344.2 only act on a battlefield whose Contested status a player applied. So for a
steal that does not meet 190.3.a.2, neither of them is reached.

## `mystic-reversal-defy-counter-tiers`: the steal step

`OGN-080 Mystic Reversal`, Calm spell:

> [Reaction] (Play any time, even before spells and abilities resolve.)
> Gain control of a spell. You may make new choices for it.

The entry's steal step (`steps[2]`): "Against anything larger, play Mystic Reversal (4 Energy + 3
Power) instead: 191.2 makes you the Spell's Controller and 191.2.a lets you re-choose its targets."
The remap rewrites those numbers to 191.3 and 191.3.a. They are the same text in 10-09:

191.3: *"For Spells, they are the Spell's Controller."*

359.3: *"A Spell lingers on the Chain."*

What changes controller is a spell, and a spell is on the Chain. It is not a Unit, and it is not
located at a Battlefield. 190.3.a.2's first two conditions fail, so the steal applies no Contested
status. 190.3.b.1 and 344.2 then have nothing to act on, and no Showdown is opened.

The stolen spell may itself take control of a unit at a battlefield, as `SFD-202 Hostile Takeover`
does ("Take control of an enemy unit at a battlefield."). In that case 190.3.a.2 applies when that spell resolves for its new controller. That is the stolen
spell's own effect, not this entry's line. The entry claims only that the opponent keeps nothing:
the spell resolves for you and goes to its owner's trash (056.2, the same text in both editions). It
says nothing about what a particular stolen spell does.

**Verdict: the steal step survives at 2026-10-09.** The entry moves with #714's 206 re-read, keeps
its `status` (`verified`) and `walkedVersion` (2026-07-16), and cites this walk as a source.
