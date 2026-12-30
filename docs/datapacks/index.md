# Datapacks

H&W has support for datapacks that allow you to customise which Pokémon appear, what loot you receive, as well as add your own bosses and
worlds. They work in your own worlds and on servers.

## What Do You Want To Do?

| I want to... | Go here |
|---|---|
| Change which Pokémon spawn in Hyperspace | [Pokémon Tags](pokemon-tags.md#hyperspace-spawns) |
| Change which Legendary Pokémon are in Hyperspace | [Pokémon Tags](pokemon-tags.md#hyperspace-legendaries) |
| Let other Pokémon eat donuts | [Pokémon Tags](pokemon-tags.md#who-takes-donuts) |
| Change which Pokémon are through red, green, yellow and blue wormholes | [Wormhole Pokémon Pools](wormhole-pools.md) |
| Change what you can summon with the Wormhole Machine | [Wormhole Pokémon Pools](wormhole-pools.md#the-wormhole-machine) |
| Change what Floating Poké Balls drop | [Floating Poké Ball Loot](floating-poke-ball-loot.md) |
| Change Hoopa Unbound or Necrozma | [Boss Fights](boss-fights.md) |
| Make my own boss | [Boss Fights](boss-fights.md#making-your-first-boss) |
| Add, change or remove an Ultra Beast | [Ultra Beasts](ultra-beasts.md) |
| Make my own world for an Ultra Beast | [Ultra Beast Worlds](ultra-beast-worlds.md) |
| Change the colour of a wormhole | [Custom Wormholes](custom-wormholes.md#changing-a-colour) |
| Add a wormhole and choose where it leads | [Custom Wormholes](custom-wormholes.md#adding-a-wormhole) |
| Choose which blocks aren't copied into Hyperspace | [Blocks In Hyperspace](#blocks-in-hyperspace) |

Odds can be changed in the [settings](../settings.md) without needing a datapack. To change how the Ultra Warp Ride looks, use a
[resource pack](../resource-packs.md) instead.

## Making A Datapack

A datapack is a folder with some files in it. To make one:

1. Create a new folder and give it a name, such as `my-hw-pack`.
2. Create a file inside it called `pack.mcmeta`, and paste this in:

    ```json
    {
      "pack": {
        "pack_format": 48,
        "description": "My H&W changes"
      }
    }
    ```

    `48` is the number for Minecraft 1.21.1, so it doesn't need to be changed.

3. Create a folder next to it called `data`. Everything else goes in here.

A finished datapack looks something like this:

```
my-hw-pack/
├── pack.mcmeta
└── data/
    ├── hyperspace_wormholes/
    │   ├── tags/pokemon/hyperspace.json
    │   ├── wormhole_pools/red.json
    │   ├── loot_table/gameplay/floating_poke_ball.json
    │   └── bosses/hoopa_unbound.json
    └── mypack/
        └── bosses/mewtwo.json
```

### Which Folder To Use

The first folder inside `data` is called a namespace.

- Use `hyperspace_wormholes` to **change something that's already in H&W**. Your file needs the same name as the mod's.
- Use your own, like `mypack`, to **add something new**. This prevents it from conflicting with anything else.

!!! warning "Warning"
    Folder and file names can only have lowercase letters, numbers and `_`, `-` or `.` in them. Files with capital letters or spaces won't
    load.

## Every File

| What it's for | Where it goes | If you use the same name as the mod's |
|---|---|---|
| [Hyperspace spawns](pokemon-tags.md#hyperspace-spawns) | `data/hyperspace_wormholes/tags/pokemon/hyperspace.json` | Adds to it |
| [Hyperspace Legendary Pokémon](pokemon-tags.md#hyperspace-legendaries) | `data/hyperspace_wormholes/tags/pokemon/legendaries.json` | Adds to it |
| [Who takes donuts](pokemon-tags.md#who-takes-donuts) | `data/hyperspace_wormholes/tags/pokemon/can_feed_donut.json` | Adds to it |
| [Older wormhole Pokémon](pokemon-tags.md#older-wormhole-pokemon) | `data/hyperspace_wormholes/tags/pokemon/wormhole_lv1.json` to `wormhole_lv3.json` | Adds to it |
| [Wormhole pools](wormhole-pools.md) | `data/hyperspace_wormholes/wormhole_pools/<colour>.json` | Adds to it |
| [Floating Poké Ball loot](floating-poke-ball-loot.md) | `data/hyperspace_wormholes/loot_table/gameplay/` | Replaces it |
| [Bosses](boss-fights.md) | `data/<namespace>/bosses/<name>.json` | Replaces it |
| [Ultra Beasts](ultra-beasts.md) | `data/<namespace>/hyperspace_wormholes/ultra_beasts/<name>.json` | Replaces it |
| [Ultra Beast worlds](ultra-beast-worlds.md) | `data/<namespace>/hyperspace_wormholes/ultra_worlds/<name>.json` | Replaces it |
| [Wormholes](custom-wormholes.md) | `data/<namespace>/hyperspace_wormholes/wormholes/<name>.json` | Changes its colour |
| [Blocks not copied into Hyperspace](#blocks-in-hyperspace) | `data/hyperspace_wormholes/tags/block/not_copied.json` | Adds to it |
| [Miniboss battle spots](ultra-beast-worlds.md#progression-battles) | `data/<namespace>/miniboss_stages/<name>.json` | Replaces it |

### Starting From The Mod's Files

It's easier to start with one of the mod's files than to write your own from scratch. To find them:

1. Create a copy of H&W's `.jar` file.
2. Open it with something like 7-Zip, or change `.jar` to `.zip` at the end of its name.
3. Look in `data/hyperspace_wormholes/`, then copy the file you want into the same place in your datapack.

## Installing It

1. Put your folder in your world's `datapacks` folder. You can zip it first, but `pack.mcmeta` can't be inside of another
   folder in the zip.
    - **Singleplayer:** click *Edit* on your world, then *Open World Folder*.
    - **Servers:** it's `world/datapacks`.
2. Run `/reload`.
3. Run `/datapack list` and make sure yours is there.

New Ultra Beast worlds and other dimensions require a restart instead of `/reload`.

!!! note "Note"
    Datapacks only need to be installed on the server. Players don't need to download anything to join.

## Blocks In Hyperspace

Hyperspace is a copy of the land surrounding the distortion. You can choose which blocks are left out of it, such as valuable blocks or ones
from other mods:

`data/hyperspace_wormholes/tags/block/not_copied.json`

```json
{
  "replace": false,
  "values": [
    "minecraft:diamond_block",
    "minecraft:netherite_block",
    "#minecraft:candles",
    {"id": "othermod:machine", "required": false}
  ]
}
```

- `replace` set to `false` adds your blocks to the mod's list, while `true` replaces it.
- Block tags can be used by putting `#` in front of them.
- Set `required` to `false` for blocks from other mods. Otherwise, the whole list won't load if that mod isn't installed.

By default, this has portals, fire, Respawn Anchors, Healing Machines and PCs. Chests and any other blocks that store something or open a menu are
never copied, so they don't need to be added.

Run `/reload` to apply your changes. This only affects new trips.

## If It Isn't Working

### It's not in `/datapack list`

- `pack.mcmeta` has to be right inside your folder, not one folder further in.
- Windows hides file extensions by default, so your file could actually be called `pack.mcmeta.txt`.

### It's there, but nothing changed

- Make sure your files are in the right folders. `loot_table` and `bosses` are easy to get wrong.
- Check your log after using `/reload`. H&W will tell you which files it couldn't read and why.
- Paste your file into a JSON checker like [JSONLint](https://jsonlint.com). It's usually caused by a missing or extra comma.

### It works, but some Pokémon are missing

Names are all lowercase without any spaces or punctuation, such as `hooh`, `mrmime` and `tapukoko`. Pokémon that aren't in your version of Cobblemon are skipped.
