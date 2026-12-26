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
| `/ultraworld setWormhole` | Where the wormhole home opens. |

![Looking down a path at Stakataka](../assets/img/ultra-world-arrival.jpg)

*The view from the arrival spot. The wormhole home is behind the player.*

### 4. Add Walls

Walls prevent players from leaving the area. You can learn more about them [here](#walls).

### 5. Save Your Build

Run `/ultraworld saveBuild <from> <to>`, using 2 opposite corners that surround your entire build. Look at a block and press Tab to fill
in its coordinates.

Builds can have up to a million blocks, not including air. Item frames, armour stands and most other entities are saved as well, but Pokémon aren't.

### 6. Test It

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

## Walls

![The example world with its walls showing as rows of white dots](../assets/img/ultra-world-walls.jpg)

*The walls around the example world, shown with `/ultraworld showWalls`.*

Walls are flat and invisible, and are placed using coordinates. `/ultraworld addWall <from> <to>` creates one between two opposite
corners:

| Type | Example |
|---|---|
| A wall | `/ultraworld addWall 20 60 -20 20 90 20` |
| A diagonal wall | `/ultraworld addWall 20 60 20 10 90 30` |
| A ceiling or floor (both corners at the same height) | `/ultraworld addWall -20 90 -20 20 90 20` |

You can use as many walls as you need. Walls that share a corner won't leave a gap.

- `/ultraworld showWalls` shows every wall within 32 blocks for 10 seconds, up to 10 blocks above and below you. It works in the mod's own worlds too.
- `/ultraworld removeWall` removes the closest one.
- They stop players and the Pokémon they're riding. Players in Creative can pass through them, so you can keep building.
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

- Blocks can't be broken or placed unless you're in Creative, and waystones can't be used.
- Every player gets their own Ultra Beast. Players on Progression won't get one if they're riding with someone on Standard.
- The wormhole home stays open until every player has left, and doesn't require a Solgaleo or Lunala to enter.
- Players who log out there are sent to the world spawn when they rejoin. If they used `/ultraworld visit`, they'll return to where they were
  instead.
- `/wormhole create` can be used with the world's name.

H&W's own worlds reset each time your world loads. Custom worlds don't.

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
  "wormhole": [0.5, 65, -11.5],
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
| `wormhole` | The ground under the wormhole home. If you leave it out, it's 12 blocks behind where you land. |
| `wormhole_facing` | The way it faces. If you leave it out, it faces where you land. |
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
only moves the spots and walls, not the blocks. They don't use `build` or `bosses`.

!!! warning "Warning"
    Your file replaces the whole thing, so copy the mod's file and edit that. If you leave out `walls`, players will be able to walk out of the
    world.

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
| The build isn't there for someone else | Run `saveBuild` again, and make sure they restarted their world after adding it. |
| `Skipping Ultra Beast world file` in your log | There's a mistake in the file. It'll tell you what's wrong at the end of the line. |
