# Custom Tera Raid Boss

Each boss is a single file in your [datapack](datapacks.md#making-a-datapack). This page covers bosses for [Tera Raids](tera-raids.md).

![Chien-Pao in a 7 star Tera Raid](../assets/img/raid-chienpao.jpg){ loading=lazy }

## Example File

This is Chien-Pao from our 7 star Tera Raids. The comments are on the lines we've added on top of a
regular Cobblemon Raid Dens boss. The file still works with them left in.

`data/mypack/raid/boss/chienpao.json`

```json
{
  "pokemon": {
    "species": "cobblemon:chienpao",
    "level": 100,  // Leave this out for its normal level
    "tera_type": "ice",  // Its Tera Type. Leave this out for a random one
    "moves": ["iciclecrash", "ruination", "sacredsword", "swordsdance"]
  },
  "raid_tier": "TIER_SEVEN",
  "raid_type": "DARK",
  "raid_feature": "TERA",  // Keeps it in Tera Raids
  "loot_table": {"id": "raid_den_plus:raid/legendary/tera", "replace": true},  // Rewards
  "weight": 1.0,
  "script": {  // Things it does during the raid. See Scripts below
    "join:1": ["SET_SNOW"],
    "after:45": ["SHIELD_UP"],
    "hp:0.5": ["BOSS_ATK_1", "RESET_PLAYER"],
    "hp:0.25": ["USE_MOVE_swordsdance_1"]
  }
}
```

7 star raids are off by default, so this one requires `/gamerule sevenStarRaids true`.

## Simple Example

Only `species`, `raid_tier` and `raid_type` are required. This adds Garchomp to 5 star Tera Raids. Its moves are picked automatically if you leave out `moves`.

`data/mypack/raid/boss/garchomp.json`

```json
{
  "pokemon": {
    "species": "cobblemon:garchomp",
    "moves": ["earthquake", "dragonclaw", "stoneedge", "swordsdance"]
  },
  "raid_tier": "TIER_FIVE",
  "raid_type": "DRAGON",
  "raid_feature": "TERA",
  "weight": 1.0
}
```

## Testing It

1. Put your file in `data/mypack/raid/boss/`. `mypack` can be any name.
2. Run `/reload`.
3. Run `/crd dens ~ ~ ~ boss mypack:garchomp tera` to place a den with your boss inside.

Your boss can now appear in new dens as well, with a `weight` of `2.0` being twice as likely as `1.0`. The default is `20.0`, which is a lot more
likely than the mod's own bosses, so make sure to include it. Existing dens keep their current boss until they reset.

If you change your file later, break any dens that have your boss before running `/reload`. Otherwise, they'll keep using the old version until you
restart.

You can also make the den always stay the same type of raid with [`KEEP_RAID_TYPE`](datapacks.md#placing-a-den).

!!! tip "If a different boss appears"
    Make sure you have `tera` at the end of the command. The location of a den decides which type of raid it's for if you leave that out, so your
    boss is replaced if it's in the wrong spot.

## Picking The Stars

`raid_tier` goes from `TIER_ONE` to `TIER_SEVEN`. Your Pokémon needs to match the requirements for that star level, otherwise it won't appear in dens. You can find these on
[Star Levels](star-levels.md#which-pokemon-go-where).

Legendary Pokémon can use any star level. This can be changed with `otherPackLegendaries` in the
[settings](settings.md#config-file).

`TIER_SIX` and `TIER_SEVEN` require the `sixStarRaids` and `sevenStarRaids` [gamerules](settings.md#gamerules).

If your file has a `level`, it needs to match the star level, otherwise your boss is moved to the closest one. These are 12, 20, 35, 45, 75, 90 and 100
for 1 to 7 stars. Leave it out if you're not sure.

## Its Tera Type

`tera_type` sets the boss's Tera Type at any star level. The one you catch has it as well. The den's colour and the type shown in the lobby only match
it in 7 star raids. If you leave it out:

| Stars | Tera Type |
|---|---|
| 1 to 5 | Random |
| 6 | Always Stellar |
| 7 | The same as `raid_type` |

## Scripts

Scripts make your boss do something at a certain point in the raid. The first part is **when** it happens, followed by a list of **what**
happens.

| When | Meaning |
|---|---|
| `join:1` | When the first player joins |
| `hp:0.5` | When the boss reaches 50% HP. `0.25` is 25% |
| `after:45` | 45 seconds into the raid. Only use whole numbers |
| `repeat:30` | Every 30 seconds. Only use whole numbers |

| What | What it does |
|---|---|
| `SHIELD_UP` | Puts up its [Tera Shield](tera-raids.md#tera-shield) |
| `SHIELD_DOWN` | Breaks its Tera Shield |
| `RESET_BOSS` | Removes its lowered stats and status conditions |
| `RESET_PLAYER` | Resets everyone's stats, turns off their Abilities and removes Attack and Defence Cheers |
| `swordsdance` | Uses an extra move. Attacks can't knock anyone out. Moves that need to charge, switch Pokémon or knock out the user can't be used. `USE_MOVE_swordsdance_1` works as well |
| `BOSS_ATK_1` | Raises its Attack by 1 stage. `DEF`, `SPA`, `SPD` and `SPE` work as well |
| `SET_SNOW` | Changes the weather. There's also `SET_SUN`, `SET_RAIN` and `SET_SANDSTORM` |
| `SET_GRASSY_TERRAIN` | Changes the terrain. There's also `ELECTRIC`, `PSYCHIC` and `MISTY` |

!!! warning "Warning"
    Bosses with their own script won't put up a Tera Shield automatically. Add `SHIELD_UP` to the script if you still want one.

    Names that don't exist are skipped without a message in your log, so check your spelling if something doesn't happen.

## Its Own Rewards

Bosses use the [normal rewards](rewards.md) for their star level if you leave out `loot_table`. To use your own, create a Minecraft loot table and
add its name:

```json
"loot_table": {"id": "mypack:raid/garchomp", "replace": true}
```

That one would go in `data/mypack/loot_table/raid/garchomp.json`. You can also use the mod's 7 star rewards, which is
`raid_den_plus:raid/legendary/tera`.

`replace` decides if your loot table is used instead of the normal rewards. If you set it to `false` or leave it out, players receive both.

## Everything Else

Bosses have more options, such as how many players can join. You can find all of them on the
[Cobblemon Raid Dens wiki](https://github.com/necro50n3/cobblemon-raiddens/wiki). Bosses you've already made for that mod work here as well, other than
adventures with multiple bosses.

`catch_rate`, `battle_format`, `attacks_per_turn`, `max_clears`, `max_catches`, `required_damage`, `lives` and `players_share_lives` don't do
anything here, as Raid Den Plus has its own rules for those. `max_players` can only go lower than 4, and NPC Trainers still fill any empty spots.
