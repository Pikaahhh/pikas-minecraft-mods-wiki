# Commands

Anything inside <> is required, and anything inside [] is optional.

## For Every Player

| Command | What it does |
|---|---|
| `/stuck` | Returns you home if you get stuck in Hyperspace. |
| `/wormhole unstuck` | Returns you to where you started if you get stuck on an Ultra Warp Ride. |

## For Operators

These require cheats in singleplayer, or operator permissions on a server.

### `/hyperspace`

| Command | What it does |
|---|---|
| `/hyperspace createDistortion [options]` | Creates a Spatial Distortion on the wall in front of you, which needs to be at least 3x3. Any options you leave out are random. Only works in the Overworld. |
| `/hyperspace clearDistortions [radius]` | Removes distortions within the radius (default 128). |
| `/hyperspace locateDistortion` | Shows the location of the nearest distortion within 500 blocks. |
| `/hyperspace pity` | Shows how many times you've used a Distortion Splicer without finding Hoopa Unbound. |
| `/hyperspace pity set <amount>` | Sets that number, up to the amount in your [settings](settings.md#bosses) (12 by default). |
| `/hyperspace pity clear` | Resets it to 0. |
| <code>/hyperspace bossCleared &lt;true&#124;false&gt; [players]</code> | Sets whether a player has beaten Hoopa Unbound. Affects hard mode and bad luck protection. |

The `createDistortion` options can go in any order:

| Option | Example | Notes |
|---|---|---|
| `type=` / `types=` | `type=fire,water` | Up to 3 types. |
| `star=` / `stars=` | `star=5` | 1 to 5. |
| `legendary=` | `legendary=kyogre` | The Legendary Pokémon that appears inside. Can also be `random`. On Progression, this doesn't work until you've beaten Hoopa Unbound. |
| `megaPokemon=` | `megaPokemon=charizard` | The Mega Evolved Pokémon that appears inside. Can also be `random`, or a specific one like `charizard_x`. |
| `boss=hoopa_unbound` | | Takes you to Hoopa Unbound. Can't be used with other options. |

Only one of `type`, `legendary` and `megaPokemon` can be used at a time.

### `/wormhole`

| Command | What it does |
|---|---|
| `/wormhole create [destination]` | Opens a wormhole 12 blocks in front of you that anyone can enter. It closes once someone does, unless you're in Ultra Space, and disappears if the world or server restarts. Starts an Ultra Warp Ride if you leave out the destination, and gives you a Pokémon to ride if you don't have one. |
| `/wormhole clearCooldown` | Resets your wormhole cooldown. |
| `/wormhole pity` | Shows how many white wormholes you've travelled through without finding Necrozma. |
| `/wormhole pity set <amount>` | Sets that number, up to the amount in your [settings](settings.md#bosses) (12 by default). |
| `/wormhole pity clear` | Resets it to 0. |
| <code>/wormhole bossCleared &lt;true&#124;false&gt; [players]</code> | Sets whether a player has beaten Necrozma. Affects hard mode and bad luck protection. |

These can be used as the destination:

- **Ultra Beast worlds:** `ultra_jungle`, `ultra_deep_sea`, `ultra_desert`, `ultra_plant`, `ultra_crater`, `ultra_megalopolis`,
  `ultra_ruin` and `ultra_forest`.
- **Ultra Space Wilds:** `cliff`, `crag`, `cave` and `water`.
- **Your own worlds**, using their name.
- **Worlds that [custom wormholes](datapacks/custom-wormholes.md) lead to**, using the dimension's name without its namespace.

Options can be added to the end of a destination in square brackets:

| Option | Example | What it does |
|---|---|---|
| `rings=` | `rings=3` | The number of rings, from 0 to 3. |
| `pokemon=` | `pokemon=buzzwole` | The Pokémon you'll find there. Ones from other mods need their namespace, like `pokemon=mymod:my_pokemon`. |
| `category=` | `category=legendary` | The kind of Pokémon you'll find there. Can be `regular`, `legendary`, `mythical`, `ultra_beast` or `paradox`. `cliff`, `crag`, `cave` and `water` pick any from that world's list. Only for the Ultra Space Wilds, and can't be used with `pokemon`. |
| `ride=` | `ride=true` | Starts an Ultra Warp Ride where every wormhole goes to that place. |

For example, `/wormhole create cliff[rings=3,category=legendary]` or `/wormhole create ultra_jungle[pokemon=buzzwole]`.

### `/progression`

These are for [Progression](modes.md). They'll apply to you if you leave out the player.

| Command | What it does |
|---|---|
| `/progression [players]` | Shows a player's mode and everything they've beaten so far. |
| <code>/progression &lt;players&gt; beat &lt;ultra beast&#124;all&gt;</code> | Marks one or all of the [required](modes.md#the-ultra-beasts-youll-need-to-beat) Ultra Beasts as beaten. |
| <code>/progression &lt;players&gt; unbeat &lt;ultra beast&#124;all&gt;</code> | The same, but marks them as not beaten. |
| <code>/progression &lt;players&gt; necrozma &lt;true&#124;false&gt;</code> | Sets whether Necrozma has been beaten. |
| <code>/progression &lt;players&gt; hoopa &lt;true&#124;false&gt;</code> | Sets whether Hoopa has been beaten. |
| `/progression <players> reset` | Resets a player's Progression progress. |
| `/progression mode [players]` | Shows which mode a player is on. |
| <code>/progression mode &lt;players&gt; &lt;standard&#124;progression&gt;</code> | Switches a player's mode. |
| `/progression mode <players> reset` | Lets a player select their mode again. |

Progress is kept when switching modes. If the `forceProgressionMode` [gamerule](#gamerules) is on, everyone plays on Progression until
it's turned off.

### `/boss`

| Command | What it does |
|---|---|
| `/boss spawn <bossName>` | Spawns a boss in front of you. This can be `hoopa_unbound`, `necrozma_megalopolis` or [one of your own](datapacks/boss-fights.md). |
| `/boss setHP <boss> <percentage>` | Sets a boss's HP, from 0 to 100. Look at the boss and press Tab to fill in `<boss>`. |
| `/boss despawn <boss>` | Removes a boss. |
| `/boss camera` | Copies your current position and view relative to the closest boss, for use as its [battle camera](datapacks/boss-fights.md#camera). |

### `/ultraworld`

These are used to create your own [Ultra Beast worlds](datapacks/ultra-beast-worlds.md). Everything except `create` and `visit` applies to
the world you're in.

| Command | What it does |
|---|---|
| `/ultraworld create <name> [pokemon]` | Creates a datapack with an empty world, and sets it as that Pokémon's home. Requires a restart. |
| `/ultraworld visit <world>` | Takes you to that world. |
| `/ultraworld setArrival` | Sets where players arrive to your current position and direction. |
| `/ultraworld setUltraBeast` | Sets where the Ultra Beast appears to your current position. |
| `/ultraworld setUltraBeastFacing` | Sets the direction the Ultra Beast faces to the direction you're facing. |
| `/ultraworld setUltraBeastFacing normal` | Makes the Ultra Beast face whoever arrives again. |
| `/ultraworld setWormhole` | Sets where the wormhole home appears to your current position. |
| <code>/ultraworld setSpawning &lt;true&#124;false&gt;</code> | Sets whether Pokémon and mobs naturally spawn. Off by default. |
| <code>/ultraworld setWeather &lt;true&#124;false&gt;</code> | Sets whether it can rain or thunder. Off by default. |
| <code>/ultraworld setBuilding &lt;true&#124;false&gt;</code> | Sets whether players can place and break blocks outside of Creative. Off by default. |
| <code>/ultraworld setReset &lt;true&#124;false&gt;</code> | Sets whether the world goes back to its saved build each time your world or server starts. Off by default. |
| `/ultraworld setTime <time>` | Sets a fixed time. This can be `day`, `noon`, `night`, `midnight` or a number from 0 to 23999. |
| `/ultraworld setTime normal` | Lets time pass normally again. |
| `/ultraworld addBoss <boss>` | Adds a boss at your current position and direction. |
| `/ultraworld removeBoss` | Removes the closest boss from the world. |
| `/ultraworld addWall <from> <to>` | Adds a flat, invisible wall between two corners. [Ultra Barriers](datapacks/ultra-beast-worlds.md#ultra-barriers) can be used instead. |
| `/ultraworld removeWall` | Removes the closest wall. |
| `/ultraworld showWalls` | Shows the walls near you for 10 seconds. |
| `/ultraworld saveBuild <from> <to>` | Saves everything between two corners to the datapack. |

## Gamerules

These are set for each world. They can be changed with `/gamerule <rule> <value>`, or when creating a new world.

| Gamerule | Default | What it does |
|---|---|---|
| `wormholeCooldown` | 150 | Sets the cooldown for opening wormholes, in seconds. 0 turns it off. |
| `maxDistortionsPerPlayer` | 2 | Sets the total amount of distortions that can appear per player, from 0 to 16. Some areas only have half as many. |
| `distortionLifeTime` | 60 | Sets how long unopened distortions remain in your world, from 1 to 10,080 minutes. |
| `distortionAvoidBases` | false | Prevents distortions from appearing near the beds and respawn anchors of online players, or in chunks players have spent over an hour in. |
| `distortionBaseDistance` | 128 | Sets the distance distortions can appear from those beds and respawn anchors when `distortionAvoidBases` is on, from 0 to 1,000 blocks. |
| `enableHardBossMode` | false | Enables [hard mode](bosses/index.md#hard-mode) for every Hoopa Unbound and Necrozma fight. |
| `enableLegendaryHyperspace` | true | Allows Legendary Pokémon to appear inside Hyperspace. |
| `enableLegendaryWormhole` | true | Allows Legendary Pokémon to appear through red, green, yellow and blue wormholes. |
| `enableLegendaryAlpha` | true | Allows Legendary and Mythical Pokémon from H&W to be alphas. |
| `moveBreaksMonitor` | true | Sets whether moves can break Data Monitors. Electric type moves still charge them when this is off. |
| `forceProgressionMode` | false | Forces everyone to play on [Progression](modes.md#progression). |
| `disableNaturalLegendaries` | true | Stops Legendary and Mythical Pokémon from naturally spawning in your world. |

For example, `/gamerule distortionLifeTime 30` makes new distortions disappear after 30 minutes.
