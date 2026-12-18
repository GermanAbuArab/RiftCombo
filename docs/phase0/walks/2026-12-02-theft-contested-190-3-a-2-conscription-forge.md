# 2026-12-02 — Theft against new Core 190.3.a.2 (Contested): `conscription-forge-of-the-fluft-equipment-outlives-the-theft` (#796, from #720)

Core 190.3.a.2 is new in the 2026-10-09 rules. #796 lists seven `verified` theft entries whose steal
step has to be re-walked against it before the entry moves from `rulesVersion` 2026-07-16 to
2026-10-09. #720 re-reads Core 466.3.c, 472, 457.1, 489.8.b, 468, 468.1 and 476. For one of the
seven, `conscription-forge-of-the-fluft-equipment-outlives-the-theft`, the last 07-16 pin is 457.1,
which #720 reads to mean the same at 459.1, so it moves in this batch, and this walk comes first
(the Mac thinker's comment on #720, 2026-12-02T14:39Z).

`mystic-reversal-defy-counter-tiers` moved in #714 and `rebuttal-mel-souls-reflection-offset-empower`
in #715, each with its own walk. The other four stay on 07-16 after #720. The #720 run of
`scripts/remap-rules.mjs` records what still pins each:

| entry | still pinned by |
| --- | --- |
| `possession-action-defender-flip` | its 07-16 form of 464.2.d (`prerequisites.notable[0]`) and of 323.8 (`notes`) |
| `ava-achiever-hostile-takeover-conquer` | 811.1.d.2 reworded; a non-Riot quote carrying a number that would change |
| `conscription-signpost-empty-garrison` | its 07-16 form of 489.8.b (`prerequisites.notable[5]`, "during your Beginning Phase"), which #720's 489.8.b row keeps pinned |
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

## `conscription-forge-of-the-fluft-equipment-outlives-the-theft`: the steal step

`UNL-140 Conscription`, Chaos spell:

> You may spend 5 XP as an additional cost to play this. Choose an enemy unit at a battlefield with 3 :rb_might: or less. If you paid the additional cost, choose any enemy unit at a battlefield instead. Take control of it, exhaust it, and recall it.

The entry's steal step (`steps[2]`): "Take control of the chosen enemy unit, exhaust it, and recall
it. 718.5.c and 719.3.a carry any Equipment attached to it along, so their card arrives at your base
on your body."

Unlike the spell steals of the two earlier walks, this one meets 190.3.a.2's first two conditions
every time: Conscription chooses only "an enemy unit at a battlefield", and what changes controller
is that unit. The third holds unless the battlefield is already Contested or you control it. So in
the ordinary case the steal applies Contested status to that battlefield, with you as the player who
applied it.

The same resolution then exhausts the unit and recalls it to your base. No Cleanup runs in between:

321: *"Similarly, while Chain Items are Resolving, a Cleanup cannot occur."*

321.1: *"If an event occurs during the Resolution of a Chain Item that qualifies for a Cleanup, that Cleanup will be made an Outstanding Task."*

457: *"A Recall is when a Permanent is relocated from anywhere to its Base without it being a Move."*

So when the next Cleanup runs, the battlefield is Contested and you control no unit there. That
Cleanup's steps decide what follows:

323.7: *"6. Mark a Showdown as Staged at each Battlefield that Contested was applied to and that has no ongoing Combat."*

323.7.a: *"The Showdown remains Staged at that Battlefield as long as it is Contested and has units present controlled by the player that applied Contested."*

323.10: *"8. Remove Contested status from each Battlefield without Units controlled by the player who applied Contested to that Battlefield and without a Showdown or Combat ongoing there."*

323.11: *"9. If the current state is a Neutral Open State and one or more Showdowns are Staged at Battlefields without a Combat staged, the Turn Player chooses one of those Battlefields. A Showdown begins there."*

Step 6 stages a Showdown at the battlefield, and 323.7.a keeps it staged only while you have units
there, which you do not. Step 8 then removes Contested, as 190.3.b.1 says. Step 9 begins a Showdown
only where one is staged, and none is. 344.2 names the case where Contested stands with no units of
two players there, and it sends the reader to Cleanups (318) for how that Showdown opens. Read
through the steps above, this Cleanup leaves none staged, so none opens.

Whether or not a Showdown opened there, nothing in the entry depends on it. The entry claims what
reaches your base: the exhausted body, and the Equipment attached to it, still controlled by the
opponent (718.5.f). Contested status at the battlefield the body left changes none of that.

One 2026-10-09 change helps the line rather than hurting it. 07-16 323.7 recalled "all Permanents
and Runes in Bases other than their controller’s", with no word on attachment; 10-09 adds
"Unattached":

323.6: *"5. Recall all of the following Game Objects, unless an effect would indicate otherwise: Unattached non-Unit Gear located at Battlefields Non-Unit Runes located at Battlefields Unattached Permanents and Runes in Bases other than their controller’s"*

So at 10-09 their Equipment, attached to the body at your base, stays through the Cleanup, which is
what the entry's offensive half claims. When the body dies, 719.5 detaches the Equipment. At a
battlefield 459.1 recalls it (Riot's worked example, which the entry cites), and at your base the
third item of 323.6 does; both send it to its controller's base, as the entry says.

**Verdict: the steal step survives at 2026-10-09.** The entry moves with #720's 457.1 re-read, keeps
its `status` (`verified`) and `walkedVersion` (2026-07-16), and cites this walk as a source.
