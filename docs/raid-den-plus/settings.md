# Settings

## Gamerules

These are set for each world. They can be changed with `/gamerule`, or when creating a new world.

| Gamerule | Default | What it does |
|---|---|---|
| `sixStarRaids` | `true` | Allows 6 star Raid Dens to appear |
| `sevenStarRaids` | `false` | Allows 7 star Raid Dens to appear, which have Legendary and Mythical Pokémon |
| `originalRaidSplitPercentage` | `0` | The percentage of Raid Dens appearing in your world that are regular Cobblemon Raid Dens, from 0 to 100. At 100, this mod's raids can only be placed with commands. Each den changes the next time it resets, and regular dens don't show up on your maps |
| `raidsGiveMegaStones` | `true` | Allows [Rogue Mega Raids](mega-raids.md) to give a Mega Stone. A boss can have its [own setting](custom-mega-boss.md#its-own-rewards) for this |
| `useUnsetMegas` | `false` | Allows Mega Evolutions without their own boss file to appear in [Rogue Mega Raids](mega-raids.md), such as ones added by other mods. Their [star level](#stars-for-other-megas) depends on their base stat total |

`originalRaidSplitPercentage` replaces `preserveStandardRaids`. Worlds that had it turned on are set to 50.

### Stars For Other Megas

These are the star levels `useUnsetMegas` gives each Mega Evolution:

| Base stat total | Stars |
|---|---|
| Under 530 | 1 to 3 |
| 530 to 567 | 3 and 4 |
| 568 to 580 | 3 to 5 |
| 581 to 599 | 4 and 5 |
| 600 to 630 | 4 to 6 |
| Over 630 | 5 and 6 |
| Legendary and Mythical Pokémon, and Ultra Beasts | 7 |

6 and 7 star raids still require the `sixStarRaids` and `sevenStarRaids` gamerules.

## Config File

These can be found in `config/raid_den_plus.json`.

| Setting | Default | What it does |
|---|---|---|
| `useOldMaxMoveAnimations` | `false` | Uses the older Max Move animations. This is set by each player, and doesn't require a restart. |
| `useOldMegaAnimations` | `false` | Uses the older Mega Evolution animation in every battle, including [Rogue Mega Raids](mega-raids.md). This is set by each player, and doesn't require a restart. Other players see the one you've chosen. |
| `rogueMarkGlow` | `true` | Shows a glowing outline around Pokémon with the Rogue Mark. This is set by each player, and doesn't require a restart. |
| `otherPackLegendaries` | `true` | Keeps the star level other datapacks give their Legendary bosses. This is set by the server, and requires a restart. |
| `zaBattleInMegaRaid` | `enable` | `disable` uses regular Cobblemon battles in [Rogue Mega Raids](mega-raids.md) instead of real time ones. The host's setting is used for the raid, and it doesn't require a restart. |
| `useRedDistortions` | `false` | Shows Rogue Mega Raid Dens as [red distortions](#red-distortions) on nearby walls instead of crystals. This is set by the server, and doesn't require a restart. |
| `zaBattleLogInMaxAndTeraRaids` | `false` | Uses the small battle log from Rogue Mega Raids in Max and Tera Raids. This is set by each player, and doesn't require a restart. |
| `followRctLevelCap` | `true` | Pokémon above your [Radical Cobblemon Trainers](https://modrinth.com/mod/rctmod) level cap can't be used in raids. This only shows up if you have that mod installed. This is set by the server, and doesn't require a restart. |

Servers can set `zaBattleInMegaRaid` to `force_enable` or `force_disable` to choose for every player.

### Red Distortions

With `useRedDistortions` turned on, Rogue Mega Raid Dens move onto the nearest wall and appear as a red distortion. Right-clicking one opens the same
lobby as usual, and there are still the same amount of these dens.

The wall needs to be solid, at least 3 by 3 blocks and within 24 blocks of the den. Walls built by players work too. If there isn't one nearby, the den
stays as a crystal.

Breaking any of the 9 blocks behind a distortion closes it. If a raid has already started, it closes once the raid is over.

Dens return to where they were as a crystal if they reset into a different type of raid, or if you turn this setting off. Ones that a player has already
beaten don't move until they reset.

## Cobblemon Raid Dens' Settings

These can still be changed in `config/cobblemonraiddens/`:

- How often dens appear
- How long they take to reset, which is 2 hours by default
- How likely each star level is
- Which moves are banned, other than in real time Rogue Mega Raids

The lives setting only affects regular dens, as each type of raid has its own rules for getting knocked out.
