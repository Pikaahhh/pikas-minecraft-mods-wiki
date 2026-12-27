# Settings

## Gamerules

These are set for each world. They can be changed with `/gamerule`, or when creating a new world.

| Gamerule | Default | What it does |
|---|---|---|
| `sixStarRaids` | `true` | Allows 6 star Raid Dens to appear |
| `sevenStarRaids` | `false` | Allows 7 star Raid Dens to appear, which have Legendary and Mythical Pokémon |
| `preserveStandardRaids` | `false` | Keeps half of the Raid Dens that appear in your world as regular Cobblemon Raid Dens. Each den changes the next time it resets, and these don't show up on your maps |

## Config File

These can be found in `config/raid_den_plus.json`.

| Setting | Default | What it does |
|---|---|---|
| `useOldMaxMoveAnimations` | `false` | Uses the older Max Move animations. This is set by each player, and doesn't require a restart. |
| `useOldMegaAnimations` | `false` | Uses the older Mega Evolution animation in every battle, including [Rogue Mega Raids](mega-raids.md). This is set by each player, and doesn't require a restart. Other players see the one you've chosen. |
| `rogueMarkGlow` | `true` | Shows a glowing outline around Pokémon with the Rogue Mark. This is set by each player, and doesn't require a restart. |
| `otherPackLegendaries` | `true` | Keeps the star level other datapacks give their Legendary bosses. This is set by the server, and requires a restart. |
| `zaBattleInMegaRaid` | `enable` | `disable` uses regular Cobblemon battles in [Rogue Mega Raids](mega-raids.md) instead of real time ones. The host's setting is used for the raid, and it doesn't require a restart. |
| `followRctLevelCap` | `true` | Pokémon above your [Radical Cobblemon Trainers](https://modrinth.com/mod/rctmod) level cap can't be used in raids. This only shows up if you have that mod installed. This is set by the server, and doesn't require a restart. |

Servers can set `zaBattleInMegaRaid` to `force_enable` or `force_disable` to choose for every player.

## Cobblemon Raid Dens' Settings

These can still be changed in `config/cobblemonraiddens/`:

- How often dens appear
- How long they take to reset, which is 2 hours by default
- How likely each star level is
- Which moves are banned, other than in real time Rogue Mega Raids

The lives setting only affects regular dens kept by `preserveStandardRaids`, as each type of raid has its own rules for getting knocked out.
