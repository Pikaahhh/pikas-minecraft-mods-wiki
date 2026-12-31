# Custom Max Raid Boss

Each boss is a single file in your [datapack](datapacks.md#making-a-datapack). This page covers bosses for [Max Raids](max-raids.md).

## Example File

This is Articuno from our 7 star Max Raids. The comments are on the lines we've added on top of a
regular Cobblemon Raid Dens boss. The file still works with them left in.

`data/mypack/raid/boss/articuno.json`

```json
{
  "pokemon": {
    "species": "cobblemon:articuno",
    "level": 100  // Leave this out for its normal level
  },
  "raid_tier": "TIER_SEVEN",
  "raid_type": "ICE",
  "raid_feature": "DYNAMAX",  // Makes it Dynamax, and keeps it in Max Raids
  "force_dynamax": true,  // Same as the line above, so it's optional
  "loot_table": {"id": "raid_den_plus:raid/legendary/max", "replace": true},  // Rewards
  "weight": 1.0
}
```

7 star raids are off by default, so this one requires `/gamerule sevenStarRaids true`.

## Gigantamax Bosses

![Gigantamax Charizard in a Max Raid](../assets/img/raid-gmax-charizard.jpg){ loading=lazy }

This is a Gigantamax Charizard, like the one in our 6 star Max Raids:

`data/mypack/raid/boss/gmax_charizard.json`

```json
{
  "pokemon": {
    "species": "cobblemon:charizard",
    "moves": ["flamethrower", "scaryface", "firespin", "inferno"],
    "gmax": true  // Makes it Gigantamax
  },
  "raid_tier": "TIER_SIX",
  "raid_type": "FIRE",
  "raid_feature": "DYNAMAX",  // Don't forget this one, or it won't show up in Max Raids
  "weight": 1.0
}
```

Gigantamax bosses should have 6 stars, with at least one move that matches the type of their G-Max Move. For example, G-Max Wildfire is a Fire type
move, so it's used in place of Flamethrower, Fire Spin and Inferno.

The mod has Gigantamax bosses for these Pokémon:

Alcremie, Appletun, Butterfree, Centiskorch, Charizard, Copperajah, Corviknight, Drednaw, Duraludon, Flapple, Garbodor, Gengar,
Grimmsnarl, Hatterene, Kingler, Lapras, Machamp, Orbeetle and Sandaconda.

!!! note "Note"
    Your own Gigantamax bosses need to be fully evolved with a base stat total of at least 500 to appear in the world. This leaves out Alcremie,
    Appletun, Butterfree, Corviknight, Drednaw, Duraludon, Flapple, Garbodor and Kingler, so [change the mod's file](datapacks.md#changing-one-of-ours) for
    those instead.

## Testing It

1. Put your file in `data/mypack/raid/boss/`. `mypack` can be any name.
2. Run `/reload`.
3. Run `/crd dens ~ ~ ~ boss mypack:articuno max` to place a den with your boss inside.

Your boss can now appear in new dens as well, with a `weight` of `2.0` being twice as likely as `1.0`. The default is `20.0`, which is a lot more
likely than the mod's own bosses, so make sure to include it. Existing dens keep their current boss until they reset.

If you change your file later, break any dens that have your boss before running `/reload`. Otherwise, they'll keep using the old version until you
restart.

You can also make the den always stay the same type of raid with [`KEEP_RAID_TYPE`](datapacks.md#placing-a-den).

!!! tip "If a different boss appears"
    Make sure you have `max` at the end of the command. Without it, Max Raid Dens need solid ground underneath and the blocks around them to be empty.

## Picking The Stars

`raid_tier` goes from `TIER_ONE` to `TIER_SEVEN`. Your Pokémon needs to match the requirements for that star level, otherwise it won't appear in dens. You can find these on
[Star Levels](star-levels.md#which-pokemon-go-where).

Legendary Pokémon can use any star level. This can be changed with `otherPackLegendaries` in the
[settings](settings.md#config-file).

`TIER_SIX` and `TIER_SEVEN` require the `sixStarRaids` and `sevenStarRaids` [gamerules](settings.md#gamerules).

If your file has a `level`, it needs to match the star level, otherwise your boss is moved to the closest one. These are 12, 20, 35, 45, 75, 90 and 100
for 1 to 7 stars. Leave it out if you're not sure.

## Its Moves

Bosses are given normal moves, which are converted during the raid:

- **Attacks** become the Max Move for their type. For example, Ice Beam becomes Max Hailstorm.
- **Status moves** stay the same, so moves like Nasty Plot can still be used.

Its moves are picked automatically if you leave out `moves`.

## Scripts

Scripts make your boss do something at a certain point in the raid. This one uses Nasty Plot and resets everyone's stats at 50% HP:

```json
"script": {
  "hp:0.5": ["USE_MOVE_nastyplot_1", "RESET_PLAYER"]
}
```

You can use anything from the [Tera Raid list](custom-tera-boss.md#scripts), except for `SHIELD_UP` and `SHIELD_DOWN`. Those have no
effect, as Max Raids don't have shields.

## Its Own Rewards

Bosses use the [normal rewards](rewards.md) for their star level if you leave out `loot_table`. To use your own, create a Minecraft loot table and
add its name:

```json
"loot_table": {"id": "mypack:raid/articuno", "replace": true}
```

That one would go in `data/mypack/loot_table/raid/articuno.json`. You can also use the mod's 7 star rewards, which is
`raid_den_plus:raid/legendary/max`.

`replace` decides if your loot table is used instead of the normal rewards. If you set it to `false` or leave it out, players receive both.

## Everything Else

Bosses have more options, such as how many players can join. You can find all of them on the
[Cobblemon Raid Dens wiki](https://github.com/necro50n3/cobblemon-raiddens/wiki). Bosses you've already made for that mod work here as well, other than
adventures with multiple bosses.

`catch_rate`, `battle_format`, `attacks_per_turn`, `max_clears`, `max_catches`, `required_damage`, `lives` and `players_share_lives` don't do
anything here, as Raid Den Plus has its own rules for those. `max_players` can only go lower than 4, and NPC Trainers still fill any empty spots.
