# Settings

Most of H&W can be customised using its settings, both for your own worlds and for servers.

## Opening The Settings

- **Fabric:** install [Mod Menu](https://modrinth.com/mod/modmenu), then open H&W's config from your mod list.
- **NeoForge:** open Mods from the title screen or pause menu, then select H&W and press Config.

Hovering over a setting's name shows what it does. Use **Reset to Defaults** to undo all of your changes.

!!! note "Note"
    Servers use their own settings instead of yours. These can be changed in `config/hyperspace_wormholes_gameplay.json` on the server, then
    restart it.

Some options are gamerules instead, which are set for each world. You can find those [here](commands.md#gamerules).

## What Do You Want To Change?

| I want to... | What to change |
|---|---|
| Find more shinies | Lower **Shiny Odds**. Changing it from 100 to 50 makes them twice as likely. |
| Find Hoopa Unbound or Necrozma sooner | Lower **Total Distortions for Hoopa Boss** or **Total White Wormholes for Necrozma Boss**. |
| Find more 5 star distortions | Raise the 5 star **Standard Distortion Star Weight**, or **Distortion Star Weight** for players on Progression. |
| Find more white wormholes | Raise **White Wormholes**. |
| Only have Legendary Pokémon from Legendary Monuments | Turn off the `enableLegendaryHyperspace` and `enableLegendaryWormhole` [gamerules](commands.md#gamerules). |
| Skip the mode select screen | Turn off **Show Mode Screen**. Anyone who hasn't picked a mode yet is put on Standard. |
| Put everyone on Progression | Turn on the `forceProgressionMode` [gamerule](commands.md#gamerules). |
| Change which Pokémon can appear | This requires a [datapack](datapacks/index.md). |

## Every Setting

### H&W Modes

| Setting | Default | What it does |
|---|---|---|
| Show Mode Screen | On | Shows the [mode](modes.md) select screen to players joining for the first time. Players who haven't selected a mode are on Standard if this is off. |

### Bosses

| Setting | Default | What it does |
|---|---|---|
| Total Distortions for Hoopa Boss | 12 | Sets how many Distortion Splicer trips you can go without finding Hoopa Unbound before it's guaranteed. 0 turns this off. |
| Total White Wormholes for Necrozma Boss | 12 | Sets how many white wormholes you can go without finding Necrozma before it's guaranteed. 0 turns this off. |

These don't apply to players on Progression, or players who've already beaten that boss. To enable hard mode for every Hoopa Unbound and
Necrozma fight, use the `enableHardBossMode`
[gamerule](commands.md#gamerules).

### Wormholes

| Setting | Default | What it does |
|---|---|---|
| Shiny Odds: No Rings | 1 in 100 | The shiny chance for regular Pokémon from wormholes with no rings, as well as the Wormhole Machine. |
| Shiny Odds: 1 Ring | 1 in 10 | The shiny chance for wormholes with 1 ring, after travelling at least 5,000 light-years. |
| Shiny Odds: 2 Rings | 1 in 5 | The same with 2 rings (20%). |
| Shiny Odds: 3 Rings | 1 in 3 | The same with 3 rings (33%). |
| Legendary Shiny Odds | 0 | The shiny chance for Legendary, Mythical and Paradox Pokémon. 0 uses Cobblemon's own shiny rate. |
| Ultra Beast Shiny Odds | 0 | The same for Ultra Beasts. |

Shiny odds are 1 in the number you set. 100 is a 1% chance, 10 is a 10% chance, 1 is guaranteed and 0 is never. The highest you can go is 1,000,000.

Before 5,000 light-years, your odds are somewhere between the odds for no rings and the odds for that ring count. You can learn more about
this [here](wormholes/ultra-space.md#shiny-chance-regular-pokemon).

### Wormhole Rarity

These multiply how common each wormhole is during the Ultra Warp Ride. 1 is normal, 2 doubles its weight and 0 means it never appears.

| Setting | Default | What it does |
|---|---|---|
| Legendary Chance | 1 | Multiplies the chance of a Legendary Pokémon through red, green, yellow and blue wormholes. For example, 0.5 gives wormholes with 3 rings a 50% chance. |
| Red, Green, Yellow and Blue Wormholes | 1 each | How common each Ultra Space Wilds colour is. |
| White Wormholes (Ultra Beasts) | 1 | How common white wormholes are. |
| Purple Wormholes (Structures) | 1 | How common purple wormholes are. |
| Orange and Gold Wormholes (Old Colours) | 1 each | Only used if you've turned `gameWormholeColours` off in the [config file](#other-config-files). |
| No Rings, 1 Ring, 2 Rings, 3 Rings | 1 each | How common wormholes with that many rings are. |

You can learn more about the default odds [here](wormholes/ultra-warp-ride.md#wormhole-colours).

### Ultra Beast Worlds

| Setting | Default | What it does |
|---|---|---|
| Nihilego ... Poipole (one each) | 1 | Multiplies how likely a white wormhole is to take you to that Ultra Beast. 2 doubles its weight and 0 is never, although Necrozma can still appear through bad luck protection. |
| Beaten Ultra Beasts (Progression) | 0.25 | Multiplies how likely you are to find an Ultra Beast you've already beaten before reaching Necrozma. 1 is the same as any other and 0 is never. |

Ultra Beasts set to 0 aren't required in Progression.

### Legendaries

| Setting | Default | What it does |
|---|---|---|
| Catch Beaten Bosses | On | Allows Hoopa and Necrozma to be caught after beating them. The Prison Bottle still drops if this is off. |
| Cosmog Summon | On | Allows Cosmog to be summoned with a full Jar of Cosmic Energy. If this is off, you'll need another way to obtain Solgaleo or Lunala for the Ultra Warp Ride. |
| Legendary Monuments | Monuments | Only matters if you have Legendary Monuments, and a [datapack](datapacks/pokemon-tags.md#hyperspace-legendaries) that adds Legendary Pokémon to Hyperspace. *Monuments* removes ones with a shrine from Hyperspace, while *Both* lets them appear in both places. |

H&W also stops Legendary Pokémon from naturally spawning in your world. To allow them again, turn off the
`disableNaturalLegendaries` [gamerule](commands.md#gamerules).

### Hyperspace

| Setting | Default | What it does |
|---|---|---|
| Legendary Shiny Odds | 0 | The shiny chance for Legendary Pokémon in Hyperspace. 0 uses Cobblemon's own shiny rate. Sparkling Power improves this as well. |
| Standard Distortion Star Weight: 1 Star ... 5 Star | 28, 26, 22, 16, 8 | How common each star level is compared to the others, for players on Standard. |
| Distortion Star Weight: 1 Star ... 5 Star | 35, 28, 20, 12, 5 | The same, but for players on Progression. |

### Donut Power

These multiply the strength of each [Flavor Power](hyperspace/donuts.md#flavor-powers). 1 is normal, 2 is twice as strong and 0 turns it off.

| Setting | Default |
|---|---|
| Sparkling Power (Shiny Odds) | 1 |
| Alpha Power (Alpha Odds) | 1 |
| Humungo Power (Bigger Pokémon) | 1 |
| Teensy Power (Smaller Pokémon) | 1 |
| Item Power (Better Loot) | 1 |
| Big Haul (More Loot) | 1 |
| Encounter Power (More Pokémon) | 1 |
| Catching Power (Second Catch) | 1 |

## Editing The File

Everything above is saved in `config/hyperspace_wormholes_gameplay.json`, which is useful for servers and modpacks. Config files are only read
when your game or server starts, so you'll need to restart it after making changes.

| Key | Default | On the screen |
|---|---|---|
| `showModeScreen` | `true` | Show Mode Screen |
| `hoopaPity` | `12` | Total Distortions for Hoopa Boss |
| `necrozmaPity` | `12` | Total White Wormholes for Necrozma Boss |
| `wormholeShinyOneIn` | `noRings` 100, `oneRing` 10, `twoRings` 5, `threeRings` 3 | Shiny Odds for each ring count |
| `wormholeLegendaryShinyOneIn` | `0` | Legendary Shiny Odds (Wormholes) |
| `wormholeUltraBeastShinyOneIn` | `0` | Ultra Beast Shiny Odds |
| `wormholeLegendaryChanceMultiplier` | `1` | Legendary Chance |
| `wormholeColourWeights` | `1` for each colour | The wormhole colours under Wormhole Rarity |
| `wormholeRingWeights` | `[1, 1, 1, 1]` | No Rings, 1 Ring, 2 Rings and 3 Rings |
| `ultraBeastWorldWeights` | `1` for each Ultra Beast | Ultra Beast Worlds |
| `progressionBeatenUltraBeastWeight` | `0.25` | Beaten Ultra Beasts (Progression) |
| `bossCatches` | `true` | Catch Beaten Bosses |
| `cosmogSummon` | `true` | Cosmog Summon |
| `legendaryMonuments` | `"monuments"` | Legendary Monuments. Can be `"monuments"` or `"both"`. |
| `hyperspaceLegendaryShinyOneIn` | `0` | Legendary Shiny Odds (Hyperspace) |
| `standardDistortionStarWeights` | `[28, 26, 22, 16, 8]` | Standard Distortion Star Weight |
| `distortionStarWeights` | `[35, 28, 20, 12, 5]` | Distortion Star Weight |
| `sparklingPowerMultiplier`, `alphaPowerMultiplier`, `humungoPowerMultiplier`, `teensyPowerMultiplier`, `itemPowerMultiplier`, `bigHaulPowerMultiplier`, `encounterPowerMultiplier`, `catchingPowerMultiplier` | `1` | Each power under Donut Power |

Multipliers and weights can be anything from 0 to 1,000. Star weights have to be whole numbers.

!!! warning "Warning"
    If there's a mistake in this file, every setting uses its default until it's fixed. Your file isn't changed unless you save from the
    settings screen, so fix the mistake and restart.

## Other Config Files

These files have a few more options that aren't in the settings screen.

### `config/hyperspace_wormholes.json`

| Key | Default | What it does |
|---|---|---|
| `requireMount` | `true` | Requires you to be riding one of the allowed Pokémon to enter a wormhole. You'll always need one to open them. |
| `allowedMounts` | `["cobblemon:solgaleo", "cobblemon:lunala", "cobblemon:necrozma"]` | Which Pokémon can open wormholes. Necrozma has to be fused. |
| `gameWormholeColours` | `true` | Uses the wormhole colours from Ultra Sun & Ultra Moon. `false` uses the older H&W colours instead. |

### `config/hyperspace_wormholes_boss.json`


| Key | Default | What it does |
|---|---|---|
| `catchSeconds` | `180` | How long players have to catch a boss after beating it. Doesn't apply to Hoopa Unbound and Necrozma. |
| `catchBelow` | `0.0` | How low a boss's HP needs to be for it to count as beaten. `0.1` is 10%, and `0.0` is 1 HP. |
| `emptyHealSeconds` | `120` | How long it takes for a boss to heal back to full if nobody is battling it. Doesn't apply to Hoopa Unbound and Necrozma. |
| `hpPerTrainer` | `5` | How much HP a boss has for each player, compared to its normal HP. |
| `scale` | `1.5` | How big a boss is. |
| `maxTrainers` | `4` | How many players can join a fight. |
| `aiSkill` | `5` | How smart a boss battles, up to 5. |

`hpPerTrainer`, `scale`, `maxTrainers` and `aiSkill` only apply to bosses that don't set their own in their [file](datapacks/boss-fights.md).

### `config/horizons_movefx.json`

| Key | Default | What it does |
|---|---|---|
| `cameraShake` | `true` | Shakes the camera during Solgaleo, Lunala and Necrozma's signature moves. This is set by each player. |

### `config/horizons_movefx_camera.json`

| Key | Default | What it does |
|---|---|---|
| `battleCamera` | `true` | Uses the battle camera during boss fights. This is set by each player. |
