# Datapacks

Raid Den Plus has support for datapacks that allow you to add your own raid bosses, as well as customise moves and rewards.

## What Do You Want To Do?

| I want to... | Go here |
|---|---|
| Add my own boss to Tera Raids | [Custom Tera Raid Boss](custom-tera-boss.md) |
| Add my own boss to Max Raids | [Custom Max Raid Boss](custom-max-boss.md) |
| Add a Gigantamax boss | [Custom Max Raid Boss](custom-max-boss.md#gigantamax-bosses) |
| Add my own boss to Rogue Mega Raids | [Custom Mega Raid Boss](custom-mega-boss.md) |
| Use my own arena in Rogue Mega Raids | [Custom Mega Raid Boss](custom-mega-boss.md#using-your-own) |
| Change a move's damage, cooldown or range in Rogue Mega Raids | [Custom Mega Moves](custom-mega-moves.md) |
| Change one of the bosses that's already there | [Below](#changing-one-of-ours) |
| Change the rewards for each star | [Raid Rewards](raid-rewards.md) |
| Add my own moves, special moves and animations | [Making An Addon](addons.md) |

How often Raid Dens appear and the chance of each star level are changed in the settings instead. You can find those
[here](settings.md#cobblemon-raid-dens-settings).

## Making A Datapack

A datapack is a folder with some files in it. To make one:

1. Create a new folder and give it a name, such as `my-raids`.
2. Create a file inside it called `pack.mcmeta`, and paste this in:

    ```json
    {
      "pack": {
        "pack_format": 48,
        "description": "My raids"
      }
    }
    ```

3. Create a folder next to it called `data`. Everything else goes in here.

A finished datapack looks something like this:

```
my-raids/
├── pack.mcmeta
└── data/
    ├── mypack/
    │   └── raid/boss/garchomp.json
    └── raid_den_plus/
        └── sv_raid/
            ├── rewards.json
            └── mega_rewards.json
```

Use your own name, like `mypack`, for new bosses. Only use `raid_den_plus` to replace one of the mod's files.

## Changing One Of Ours

To change a boss from the mod, copy its file into your datapack and edit it. It needs to have the same name and be in the same folder, which is
`data/raid_den_plus/raid/boss/`.

You can find these files by opening Raid Den Plus's `.jar` file with something like 7-Zip. `t1` to `t7` are the star levels, and `mega` is for
Rogue Mega Raids. If you want a different Pokémon, add it as a new boss instead of changing the `species` in one of these.

## Placing A Den

Operators can place a den with a chosen boss inside, which is useful for testing:

```
/crd dens ~ ~ ~ boss mypack:garchomp tera
```

`tera` or `max` decides which type of raid it's for. Leave this out for Rogue Mega Raids.

Add `KEEP_RAID_TYPE` to the end if you'd like the den to always stay the same type of raid. It still gets a new boss and star level each time it resets:

```
/crd dens ~ ~ ~ boss mypack:garchomp tera KEEP_RAID_TYPE
```

## Installing It

1. Put your folder in your world's `datapacks` folder. On a server it's `world/datapacks`.
2. Run `/reload`. If you've changed a boss that's already in a den, break that den first.
3. Run `/datapack list` and make sure yours is there.

Datapacks only need to be installed on the server. Players don't need to download anything to join.

## If It Isn't Working

- `pack.mcmeta` has to be right inside your folder, not one folder further in.
- Folder and file names need to be lowercase.
- Check your log after using `/reload`. It'll tell you which files have a mistake in them. Mistakes with `mega_moves` and Mega move files only show up
  once you start a Rogue Mega Raid.
- If one of your options isn't doing anything, check its spelling. Ones that don't exist are ignored without a message.
- Paste your file into a JSON checker like [JSONLint](https://jsonlint.com). It's usually caused by a missing or extra comma.
