# Making An Addon

Datapacks can add bosses and change moves, but some things need a mod instead. An addon is a mod that adds its own real-time moves, special moves,
effects and animations to Raid Den Plus. You don't need to write any code for these.

If you only want to add a boss, use a [datapack](custom-mega-boss.md) instead.

## Setting It Up

Your mod needs to require Raid Den Plus, otherwise its files will be ignored.

=== "Fabric"

    Add this to your `fabric.mod.json`:

    ```json
    "depends": {
      "raid_den_plus": "*"
    }
    ```

=== "NeoForge"

    Add this to your `neoforge.mods.toml`, using your own mod's ID:

    ```toml
    [[dependencies.my_raid_addon]]
    modId = "raid_den_plus"
    type = "required"
    versionRange = "[0.5.0,)"
    ordering = "NONE"
    side = "BOTH"
    ```

Your files go in the same folders that Raid Den Plus uses. Open its `.jar` file with something like 7-Zip to see how each one is written.

Your entries are added to the ones from the mod. If you use a name that already exists, the mod's version is used instead of yours. If one
of your entries has a mistake in it, your log shows which one and the rest still work.

Unlike a datapack, everyone needs to have your addon installed.

## Example

This addon lets Malignant Chain be used in [Rogue Mega Raids](mega-raids.md), and adds a Mega Gengar that uses it. It only has 4 files:

```
my-raid-addon.jar
├── fabric.mod.json
└── data/
    ├── raid_den_plus/za/
    │   ├── moves.json
    │   └── boss_attacks.json
    └── myaddon/raid/boss/
        └── gengar.json
```

### The Move

`data/raid_den_plus/za/moves.json` adds a move that can be used in real time, for both bosses and players:

```json
{
  "moves": {
    "malignantchain": {
      "id": 919,
      "name": "Malignant Chain",
      "cat": "special",
      "type": 3,
      "dmg": 2,
      "pow": 100,
      "sick": [5, 50, 1],
      "rt": {
        "charge": 15, "loop": 20, "rmin": 0.5, "rmax": 99.0, "near": 25.0,
        "recast": 9.0, "mega": 5.75, "smin": 1, "smax": 1, "hit": 100,
        "mt": 3, "loc": "eff_rangeattack02", "mot": 47
      },
      "atk": [{"iv": 10.0, "b": [{"life": 0.5, "aSize": 1, "r": 2.5}]}],
      "boss": {"type": 3, "dmg": 2, "pow": 45, "sick": [5, 50, 1]}
    }
  }
}
```

It's easiest to copy a similar move from the mod's own `moves.json` and change these. This one is based on Sludge Bomb.

| Option | What it does |
|---|---|
| `id` | The move's number. For example, Malignant Chain is 919 |
| `cat` | `physical`, `special` or `status` |
| `type` | The move's type. You can find each number below |
| `dmg` | `1` for physical moves and `2` for special moves |
| `pow` | How strong it is |
| `sick` | The status condition and its chance. `1` paralyses, `2` puts to sleep, `3` freezes, `4` burns and `5` poisons |
| `charge` | How long it charges for. 30 is 1 second |
| `recast` | The cooldown in seconds |
| `near` | How close your Pokémon needs to be |
| `boss` | What's different when a boss uses it. Bosses usually have a much lower `pow` |

| Type | Number | Type | Number | Type | Number |
|---|---|---|---|---|---|
| Normal | 0 | Bug | 6 | Electric | 12 |
| Fighting | 1 | Ghost | 7 | Psychic | 13 |
| Flying | 2 | Steel | 8 | Ice | 14 |
| Poison | 3 | Fire | 9 | Dragon | 15 |
| Ground | 4 | Water | 10 | Dark | 16 |
| Rock | 5 | Grass | 11 | Fairy | 17 |

### The Special Move

`data/raid_den_plus/za/boss_attacks.json` turns it into a special move for bosses:

```json
{
  "malignantchain": {
    "goes": [{"move": 919, "charge": 20}],
    "times": 3,
    "far": true
  }
}
```

| Option | What it does |
|---|---|
| `goes` | The attacks it's made of, in order. `move` is the move's number and `charge` is how long it charges for |
| `times` | How many times it's repeated |
| `far` | `true` lets the boss use it from far away instead of walking up to you first |

### The Boss

`data/myaddon/raid/boss/gengar.json` is a regular [Mega boss](custom-mega-boss.md). Adding `_boss` to the end of a move uses the special version:

```json
{
  "pokemon": {"species": "cobblemon:gengar"},
  "boss": {"level": 75},
  "raid_tier": "TIER_FIVE",
  "raid_type": "POISON",
  "raid_feature": "MEGA",
  "mega_moves": ["malignantchain", "shadowball", "malignantchain_boss"],
  "max_players": 4,
  "weight": 1.0
}
```

To test it, use `/crd dens ~ ~ ~ boss myaddon:gengar`.

## Everything You Can Add

These all go inside your mod's `.jar` file.

### Rogue Mega Raids

| What it's for | File |
|---|---|
| Moves that can be used in real time | `data/raid_den_plus/za/moves.json` |
| The same, for moves that aren't in Legends: ZA | `data/raid_den_plus/za/more_moves.json` |
| Special moves for bosses | `data/raid_den_plus/za/boss_attacks.json` |
| The normal moves a Pokémon uses if its boss file doesn't have any | `data/raid_den_plus/za/boss_moves.json` |
| How big a boss is | `data/raid_den_plus/za/sizes.json` |
| How a boss's health and staggering work | `data/raid_den_plus/za/health.json` |
| How each attack of a special move plays out | `data/raid_den_plus/za/bosses.json` |
| What each ability does | `data/raid_den_plus/za/abilities.json` |
| What each held item does | `data/raid_den_plus/za/items.json` |
| Which moves have their own sounds | `data/raid_den_plus/za/move_sounds.json` |
| A Mega's cry, such as `gengar_mega.ogg`. It also needs to be in your `sounds.json` as `cry.<name>` | `assets/raid_den_plus/sounds/megafight/cry/<name>.ogg` |

### Move Animations

| What it's for | File |
|---|---|
| Which moves have an effect in regular battles, and their timing | `data/raid_den_plus/battle_moves/<any name>.json` |
| What the effects look like | `assets/raid_den_plus/mega_fx/moves_<any name>.json` |
| How the target moves when it's hit | `assets/raid_den_plus/mega_fx/target_moves.json` |
| The sounds for each move | `data/raid_den_plus/battle_sounds.json` |

### Mega Animations

These are regular Cobblemon animation files in `assets/<your mod>/bedrock/pokemon/animations/`. The start of the file name decides what it's for:

| File name starts with | What it's for |
|---|---|
| `raid_den_plus_acts_` | Attacking and getting hit |
| `raid_den_plus_cries_1_` | Its cry |
| `raid_den_plus_poses_` | Poses for certain moves |
| `raid_den_plus_knocked_` | Being knocked down |

Animations are named after the Pokémon and its form, such as `gengar_mega_physical`. An attack can be `physical`, `special`, `rush` or `beam`, and
`recoil` is used for getting hit.

The [signature move animations](move-animations.md#signature-moves) need more than an animation file, so you can't add those with one of these.
