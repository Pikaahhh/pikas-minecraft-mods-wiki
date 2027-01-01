# Ultra Beast Worlds

You can create your own world for an Ultra Beast, just like the ones in H&W. This includes where players arrive, where the Ultra Beast
appears, where the way home is and how far players can explore.

Most of this is done in game using `/ultraworld`, which creates the files for you. You'll need to be an operator to use it.

![A small ruined arena floating in the sky, with a Stakataka at one end and the wormhole home at the other](../assets/img/ultra-world-example.jpg)

*An example world for Stakataka.*

## Creating A World

### 1. Create It

Run `/ultraworld create <name> <pokemon>`, such as `/ultraworld create bugworld stakataka`. This creates a new
datapack in your world's `datapacks` folder, and sets it as that Ultra Beast's home.

The Pokémon can be left out if you only want a world for a [boss](#bosses), or want to set its home later. Ones from other mods need their
namespace, like `mymod:my_pokemon`. Necrozma can't be used, as it already has its own world.

Restart your world or server afterwards, as Minecraft can't add new dimensions with `/reload`. You won't need to do this again for
that world.

### 2. Build It

Run `/ultraworld visit <name>` to go there. The world is empty other than a stone floor to start you off. Switch to Creative and build
whatever you want.

### 3. Set The Spots

Stand in each spot and run its command:

| Command | What it sets |
|---|---|
| `/ultraworld setArrival` | Where players land, facing the way you're facing. |
| `/ultraworld setUltraBeast` | Where the Ultra Beast stands. |
| `/ultraworld setUltraBeastFacing` | The way the Ultra Beast faces, using the way you're facing. It faces whoever arrives if you don't set this. |
| `/ultraworld setWormhole` | Where the wormhole home opens. |

![Looking down a path at Stakataka](../assets/img/ultra-world-arrival.jpg)

*The view from the arrival spot. The wormhole home is behind the player.*

### 4. Add Walls

Walls prevent players from leaving the area. You can place them as blocks using [Ultra Barriers](#ultra-barriers), or with
[commands](#walls).

### 5. Change The Rules

You can also set the time, let players build, and turn on weather and natural spawns. You can learn more about these [here](#world-settings).

### 6. Save Your Build

Run `/ultraworld saveBuild <from> <to>`, using 2 opposite corners that surround your entire build. Look at a block and press Tab to fill
in its coordinates.

Builds can have up to a million blocks, not including air. Item frames, armour stands and most other entities are saved as well, but Pokémon aren't.

### 7. Test It

Run `/wormhole create <name>` and enter the wormhole. It can now also be found through white wormholes if an Ultra Beast lives there.

If you used a Pokémon that doesn't have an [Ultra Beast file](ultra-beasts.md) yet, one is created for it with equal odds for each ring count.
On Progression, it'll only appear after beating Necrozma. You can change both of these in its file, which is
`data/<name>/hyperspace_wormholes/ultra_beasts/<pokemon>.json`.

!!! warning "Warning"
    Run `saveBuild` again whenever you change your build, otherwise other people using your datapack won't have your changes.

## Sharing It

Your datapack is the folder with your world's name in `datapacks`. To share it, select everything inside the folder and zip it. Your build is
placed the next time someone starts their world with the datapack installed.

If you update your build later, the blocks are placed again for people who already have it. Item frames, armour stands and other entities
aren't, so they'll keep the ones from the first version.

The datapack contains:

```
bugworld/
├── pack.mcmeta
└── data/
    ├── bugworld/
    │   ├── dimension/bugworld.json                               The empty dimension
    │   ├── hyperspace_wormholes/ultra_worlds/bugworld.json       Your spots, walls and bosses
    │   └── structure/bugworld_build.nbt                          Your build
    └── hyperspace_wormholes/
        └── hyperspace_wormholes/ultra_beasts/stakataka.json      Moves Stakataka in
```

## World Settings

Run these inside your world to change them:

| Command | What it does | Default |
|---|---|---|
| <code>/ultraworld setSpawning &lt;true&#124;false&gt;</code> | Sets whether Pokémon and mobs naturally spawn. The Ultra Beast and any bosses still appear when this is off. | Off |
| <code>/ultraworld setWeather &lt;true&#124;false&gt;</code> | Sets whether it can rain or thunder. | Off |
| <code>/ultraworld setBuilding &lt;true&#124;false&gt;</code> | Sets whether players can place and break blocks outside of Creative. | Off |
| <code>/ultraworld setReset &lt;true&#124;false&gt;</code> | Sets whether the world goes back to its saved build each time your world or server starts. | Off |
| `/ultraworld setTime <time>` | Sets a fixed time. This can be `day`, `noon`, `night`, `midnight` or a number from 0 to 23999. | Time passes normally |

Use `/ultraworld setTime normal` to let time pass again.

!!! warning "Warning"
    While `setReset` is on, everything changed since your last `saveBuild` is lost on the next restart. This includes anything players have built,
    blocks outside of the area you saved, and items in chests. It won't reset if there isn't a saved build.

!!! note "Note"
    These also apply to worlds made before H&W 2.6.0. If you want natural spawns or weather in one of those, turn them on using the commands
    above.

## Ultra Barriers

Ultra Barriers are invisible blocks that stop players, anything they're riding and mobs. They work the same as Minecraft's Barriers, other
than:

- Players in Creative Mode can walk through them.
- Placing one on grass, flowers or anything else you can walk through puts it above the plant instead of replacing it. The plant's space is
  blocked as well.

They're found in H&W's tab in the Creative inventory, and can only be seen while you're holding one in Creative Mode. Run `saveBuild` after
placing them, as they're part of your build.

## Walls

!!! warning "Warning"
    Players in Creative Mode aren't affected by the invisible walls inside your custom Ultra Worlds, so you can keep building.

![The example world with its walls showing as rows of white dots](../assets/img/ultra-world-walls.jpg)

*The walls around the example world, shown with `/ultraworld showWalls`.*

Walls can also be added without placing any blocks. They're flat and invisible, and are placed using coordinates.
`/ultraworld addWall <from> <to>` creates one between two opposite corners:

| Type | Example |
|---|---|
| A wall | `/ultraworld addWall 20 60 -20 20 90 20` |
| A diagonal wall | `/ultraworld addWall 20 60 20 10 90 30` |
| A ceiling or floor (both corners at the same height) | `/ultraworld addWall -20 90 -20 20 90 20` |

You can use as many walls as you need. Walls that share a corner won't leave a gap.

- `/ultraworld showWalls` shows every wall within 32 blocks for 10 seconds, up to 10 blocks above and below you. It works in the mod's own worlds too.
- `/ultraworld removeWall` removes the closest one.
- They stop players and the Pokémon they're riding, but not mobs.
- If your walls fully surround an area, players who get past them are returned to it. If they don't, Ender Pearls and Chorus Fruit can't
  be used there.
- Players who fall out of the world are returned to where they arrived, with or without walls.

## Bosses

You can add as many [bosses](boss-fights.md) to your world as you want, with or without an Ultra Beast.

1. Create a boss file, or use one of the mod's.
2. Stand where you want it, facing the way it should face, and run `/ultraworld addBoss <boss>`, for example
   `/ultraworld addBoss mypack:mewtwo`.

`/ultraworld removeBoss` removes the closest one.

- Every player in the world shares the same boss. Up to 4 can join the fight, unless you've changed its `max_trainers`.
- Once beaten, it won't return until every player has left the world.
- The fight resets if every player leaves during it.

![A player and their Gardevoir battling a Mewtwo boss](../assets/img/ultra-world-boss.jpg)

!!! tip "Check the battle camera"
    The battle camera can end up behind something you've built. If it does, set the boss's [`camera`](boss-fights.md#camera).
    `/boss camera` copies the line you need.

## World Rules

- Blocks can't be broken or placed unless you're in Creative or `building` is on. Waystones can't be used.
- Every player gets their own Ultra Beast. Players on Progression won't get one if they're riding with someone on Standard.
- The wormhole home stays open until every player has left, and doesn't require a Solgaleo or Lunala to enter.
- Players who log out there are sent to the world spawn when they rejoin. If they used `/ultraworld visit`, they'll return to where they were
  instead.
- `/wormhole create` can be used with the world's name.

H&W's own worlds reset each time your world loads and custom worlds don't, unless you change `reset`.

![The wormhole home under a stone gate](../assets/img/ultra-world-wormhole.jpg)

*The wormhole home.*

## The File

```
data/<namespace>/hyperspace_wormholes/ultra_worlds/<name>.json
```

!!! warning "Warning"
    Run `/reload` after editing this yourself. Otherwise, the next `/ultraworld` command you use overwrites your changes.

It needs the same namespace and name as its dimension, so `data/bugworld/dimension/bugworld.json` goes with
`data/bugworld/hyperspace_wormholes/ultra_worlds/bugworld.json`.

```json
{
  "arrival": [0.5, 65, 0.5],
  "facing": 0,
  "ultra_beast": [0.5, 65, 30.5],
  "ultra_beast_facing": 180,
  "wormhole": [0.5, 65, -11.5],
  "spawning": false,
  "weather": false,
  "building": false,
  "reset": false,
  "time": 6000,
  "bosses": [{"boss": "mypack:mewtwo", "position": [12.5, 65, 20.5], "facing": 180}],
  "walls": [
    {"from": [-20, 60, -20], "to": [20, 90, -20]},
    {"from": [20, 60, -20], "to": [20, 90, 40]},
    {"from": [20, 60, 40], "to": [-20, 90, 40]},
    {"from": [-20, 60, 40], "to": [-20, 90, -20]}
  ],
  "build": {"structure": "bugworld:bugworld_build", "position": [-24, 60, -24]}
}
```

| Field | What it does |
|---|---|
| `arrival` | Where players arrive. This is the only required field. |
| `facing` | The way they face, like the first number of Facing on the F3 screen. If you leave it out, it's 0 (south). |
| `ultra_beast` | Where the Ultra Beast stands. If you leave it out, it's a few blocks in front of where you land. |
| `ultra_beast_facing` | The way it faces, written the same as `facing`. If you leave it out, it faces whoever arrives. |
| `wormhole` | The ground under the wormhole home. If you leave it out, it's 12 blocks behind where you land. |
| `wormhole_facing` | The way it faces. If you leave it out, it faces where you land. |
| `spawning` | `true` lets Pokémon and mobs naturally spawn. If you leave it out, it's `false`. |
| `weather` | `true` lets it rain and thunder. If you leave it out, it's `false`. |
| `building` | `true` lets players place and break blocks outside of Creative. If you leave it out, it's `false`. |
| `reset` | Whether the world is reset each time your world or server starts. If you leave it out, H&W's own worlds reset and custom ones don't. |
| `time` | A fixed time from 0 to 23999. 6000 is noon and 18000 is midnight. If you leave it out, time passes normally. |
| `bosses` | The bosses, each with `boss` (its id), `position` and `facing`. Only `facing` can be left out. If you leave out `bosses`, there are none. |
| `walls` | The flat walls, each between two corners. If you leave it out, there are none. |
| `build` | A structure file to put in the world, and its lowest corner. It's placed once, and its blocks are placed again if the file changes. |

## Using Your Own Dimension

Any dimension from a datapack can be used instead of an empty world, including its own terrain, biomes and sky. Create a world file with the
same name as the dimension, with only an `arrival` required:

```json
{
  "arrival": [0.5, 80, 0.5]
}
```

`/reload` is enough if you've already been playing with that dimension, otherwise you'll need to restart. `/ultraworld` can then be used in
that world to set up everything else, as long as the datapack is a folder and not a zip.

Minecraft's own dimensions can't be used.

To change the sky of an empty world, create your own
[dimension type](https://minecraft.wiki/w/Dimension_type) and use it as the `type` in `dimension/<name>.json`.

## The Mod's Own Worlds

The mod's own worlds use the same files, so you can use them as a reference. They're in the mod's jar
under `data/hyperspace_wormholes/hyperspace_wormholes/ultra_worlds/`. `ultra_wilds_crag.json` is one of the smaller ones.

You can change one by putting a file with the same name in your datapack under the `hyperspace_wormholes` namespace. This
only changes the spots, walls, `building` and `reset`, not the blocks. They don't use `build`, `bosses`, `spawning`, `weather`, `time` or `ultra_beast_facing`.

!!! warning "Warning"
    Your file replaces the whole thing, so copy the mod's file and edit that. If you leave out `walls`, players will be able to walk out of the
    world.

To let players keep a base in one of the mod's worlds, set `building` to `true` and `reset` to `false`. If you remove the datapack or take `reset` out
later on, that world is cleared on the next restart along with everything built there, so make a backup first.

Parts of the world you've already been to won't get any changes from later H&W updates while `reset` is `false`.

## The Ultra Beast

The Ultra Beast's file decides which world it lives in. `/ultraworld create` creates this for you, or you can set its
[`home`](ultra-beasts.md#every-key) yourself:

```json
{
  "species": "cobblemon:stakataka",
  "white_wormhole_odds": [1, 4, 10, 8],
  "home": "bugworld:bugworld",
  "progression": "post_game"
}
```

## Progression Battles

You can also set where the miniboss battle takes place for [Progression](../modes.md). If you don't, a spot is picked automatically. Put a file in `data/<namespace>/miniboss_stages/<name>.json`, with the same name as the world:

```json
{
  "ultra_beast": null,
  "pokemon": [0.5, 0, -11.5],
  "player": [0.5, 0, -16.5],
  "camera": {"position": [-9, 3, -22], "look": [-1, 0, 0], "fov": 60, "facing": "world"}
}
```

| Field | What it does |
|---|---|
| `pokemon` | Where the player's Pokémon stands, in blocks from the corner of the Ultra Beast's block. |
| `player` | Where the player stands, measured the same way. |
| `ultra_beast` | Moves the Ultra Beast for the battle, measured the same way. `null` leaves it where it is. |
| `camera` | The battle camera, written like a boss file's [`camera`](boss-fights.md#camera). It needs a `look` here, and `facing` should be `world`. |

`pokemon`, `player` and `camera` are all required. The world's own file needs to have an `ultra_beast` as well.

Larger Pokémon are moved further apart so they don't overlap. If someone can't stand on the spot you picked, another is picked automatically.
If the camera is inside a block or can't see both Pokémon, the `camera` in its boss file is used instead, or the normal battle camera if it
doesn't have one.

## If It Isn't Working

| What you'll see | What to do |
|---|---|
| Could not find that world.<br>That world needs a restart first. | Close and reopen your world, or restart your server. |
| There's already a datapack or dimension called... | Pick another name, or delete the old folder first. |
| You're not in a custom Ultra Beast world. | Go there first with `/ultraworld visit`. You can't use these in H&W's own worlds. |
| That world's datapack isn't a folder... | It's still a zip. Unzip it into your `datapacks` folder. |
| That's more than a million blocks... | Your build is too big. Save a smaller part of it. |
| That's too big to save. | Your corners are too far apart. Bring them in closer to your build. |
| The Ultra Beast isn't there | Check that its file has the right [`home`](ultra-beasts.md#homes), and use `/wormhole create` to get there. `/ultraworld visit` doesn't bring one with you. |
| Players can walk through a wall | Check that they aren't in Creative Mode. If both corners are at the same height, it's a floor and not a wall. |
| Pokémon or mobs aren't spawning | Run `/ultraworld setSpawning true` in that world. |
| The build isn't there for someone else | Run `saveBuild` again, and make sure they restarted their world after adding it. |
| Save your build with /ultraworld saveBuild first... | `setReset` needs a saved build. Run `saveBuild`, then try again. |
| `Not resetting ..., as there's no saved build to put back` in your log | Run `saveBuild` again. If you've already done that, the build's file is missing from the datapack. |
| `Skipping Ultra Beast world file` in your log | There's a mistake in the file. It'll tell you what's wrong at the end of the line. |
