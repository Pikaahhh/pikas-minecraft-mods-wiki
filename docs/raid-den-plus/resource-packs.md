# Resource Packs

A resource pack can change how your health bar and the revive bar look in [Rogue Mega Raids](mega-raids.md). Both of them are in this folder:

```
assets/raid_den_plus/textures/gui/megafight/
```

| File | What it is | Size |
|---|---|---|
| `trainer_bar.png` | Your health bar, which appears once you've been hit | 55 by 20 |
| `revive_bar.png` | The bar that fills up while reviving a player | 84 by 10 |

## Changing A Texture

1. Create a copy of Raid Den Plus's `.jar` file, then open it with something like 7-Zip.
2. Copy the texture you want from the folder above, and edit it.
3. Put it in the same folder in your resource pack, using the same name.
4. Turn on your resource pack. Press F3 + T to reload it after making more changes.

Your resource pack also needs a `pack.mcmeta` file next to its `assets` folder:

```json
{
  "pack": {
    "pack_format": 34,
    "description": "My raid textures"
  }
}
```

`34` is the number for Minecraft 1.21.1, so it doesn't need to be changed.

## How They're Laid Out

Each texture has a few bars on top of each other. Every bar in `trainer_bar.png` is 4 pixels tall:

| Bar | What it is |
|---|---|
| 1 | The empty bar |
| 2 | The health you've just lost |
| 3 | Your health |
| 4 | Your health when it's at 30% or less |
| 5 | The part you can't recover |

Every bar in `revive_bar.png` is 5 pixels tall:

| Bar | What it is |
|---|---|
| 1 | The empty bar |
| 2 | The part that fills up |

The bars are slanted, with each row starting 1 pixel further to the right than the one below it.

## Trainer Skins

NPC Trainers in Tera and Max Raids use skins from
[Radical Cobblemon Trainer Textures Plus](https://modrinth.com/resourcepack/rct-trainer-textures-plus) if you have it installed. You don't need to
change anything for this to work.
