# Boss Fights

Every boss in H&W uses a file that can be customised, and you can add your own bosses the same way. No coding is required.

You can learn how to make a datapack [here](index.md#making-a-datapack), and how the fights work [here](../bosses/index.md).

## Making Your First Boss

This example is a Mewtwo that powers up at half HP. You can follow the steps below or download the finished version.

[:material-download: hw-mewtwo-boss.zip](../downloads/hw-mewtwo-boss.zip){ .md-button .md-button--primary }

### 1. Choose The Pokémon

Create a file at `data/mypack/bosses/mewtwo.json` with this inside:

```json
{
  "name": "Mewtwo",
  "properties": "mewtwo level=80",
  "moves": ["psystrike", "aurasphere", "icebeam", "flamethrower", "calmmind", "recover"]
}
```

`properties` is written the same way as Cobblemon's `/pokespawn`, so options like `shiny=true` and forms work as well. Bosses
can have up to 6 moves.

This is enough for a working boss. Run `/reload`, then `/boss spawn mypack:mewtwo` to spawn it.

![The Mewtwo boss, waiting for a battle](../assets/img/boss-mewtwo.jpg){ loading=lazy }

### 2. Increase The Difficulty

The next few steps go under `moves`. Every line needs a comma after it other than the last one, so add one after `moves` first.

```json
  "scaling": [8, 16, 24, 32],
  "scale": 1.5,
  "boosts": {"highest": 1},
```

- `scaling` multiplies its HP for 1, 2, 3 and 4 players. If your Mewtwo normally has 300 HP, it'll have 2,400 against 1 player
  and 9,600 against 4.
- `scale` is its size, with `1.5` being 50% bigger than normal. This is the default, so change it if you want a different size.
- `boosts` gives it a +1 to its highest stat at the start of the fight.

### 3. Add A Second Phase

```json
  "forms": [
    {
      "hp_below": 0.5,
      "name": "Enraged Mewtwo",
      "moves": ["psystrike", "aurasphere", "thunderbolt", "shadowball", "nastyplot", "recover"],
      "boosts": {"spe": 1, "spa": 1}
    }
  ],
```

Below 50% HP, it gets a new name, new moves and a +1 to its Speed and Sp. Atk. You can add as many phases as you want.

### 4. Add An Ultimate

```json
  "ultimate": {"move": "psystrike", "hp_below": 0.25},
  "defeated_properties": "level=70"
```

At 25% HP, it uses a Psystrike that hits every player at the same time. `defeated_properties` changes the Pokémon you catch, so it'll be Level 70
instead of 80.

??? example "The whole file"
    ```json
    {
      "name": "Mewtwo",
      "properties": "mewtwo level=80",
      "moves": ["psystrike", "aurasphere", "icebeam", "flamethrower", "calmmind", "recover"],
      "scaling": [8, 16, 24, 32],
      "scale": 1.5,
      "boosts": {"highest": 1},
      "ultimate": {"move": "psystrike", "hp_below": 0.25},
      "forms": [
        {
          "hp_below": 0.5,
          "name": "Enraged Mewtwo",
          "moves": ["psystrike", "aurasphere", "thunderbolt", "shadowball", "nastyplot", "recover"],
          "boosts": {"spe": 1, "spa": 1}
        }
      ],
      "defeated_properties": "level=70"
    }
    ```

### 5. Spawn It

- `/boss spawn mypack:mewtwo` spawns it 4 blocks in front of you. It stays there until it's beaten.
- It can also be added to your own [Ultra Beast world](ultra-beast-worlds.md#bosses), where it returns for each visit.

Players can battle it the same way as any other wild Pokémon. After beating it, every player has 3 minutes to
catch their own. It can still break out of Poké Balls, unlike Hoopa and Necrozma.

## Every Key

All of these are optional.

| Key | What it does | Default |
|---|---|---|
| `name` | The name on the boss's HP bar. Plain text or a translation key. | The species name |
| `spawn_species` | The species `/boss spawn` makes it from. It goes in front of `properties`. | None |
| `properties` | The boss Pokémon, written like Cobblemon's `/pokespawn` (species, level, form and so on). | None |
| `moves` | Up to 6 moves it uses in the fight, instead of its own. | Its own moves |
| `hp_per_trainer` | Its HP is its normal max HP times this, times the number of players. | `5` |
| `scaling` | A list of HP multipliers for 1, 2, 3 and 4 players, used instead of `hp_per_trainer`. With more players than entries, the last one is used. | None |
| `max_trainers` | How many players can fight it at once. Necrozma's fight never goes above 4. | `4` |
| `scale` | Its size. `1` is normal size. A `scale_modifier` in `properties` works too if you leave this out. | `1.5` with `/boss spawn` and in custom worlds, `1` for Hoopa and Necrozma |
| `ai_skill` | How smart it battles, up to `5` (smartest). | `5` |
| `boosts` | Stat stages it gets at the start of the fight. See [Boosts](#boosts). | None |
| `music` | Its battle music, as a sound event id. | Cobblemon's normal battle music |
| `camera` | Where the battle camera goes, measured from the boss. Players can turn this off in their [settings](../settings.md#confighorizons_movefx_camerajson). See [Camera](#camera). | A wide shot that fits the arena |
| `ultimate` | A big move it uses once at low HP. See [Ultimate](#ultimate). | None |
| `forms` | Form changes at HP marks. See [Forms](#forms). | None |
| `variants` | Named versions of the boss, each with its own `name`, `properties`, `moves`, `music` and `camera`. See [Variants](#variants). | None |
| `defeated_properties` | Cobblemon properties put on it once it's beaten, so the one you catch can be different. | None |
| `banned_moves` | Moves players' Pokémon can't use against it. Your list replaces the default one. One-hit KO moves like Fissure are always banned, even with `[]`. | The 13 moves [here](../bosses/index.md#banned-moves) |
| `opening_transition_seconds` | Hoopa and Necrozma only. How long the screen transition before the fight lasts. The music starts with it. | `0` (the normal transition) |

Moves, abilities and items are written in lowercase with no spaces, like `darkpulse` or `megaloneuroforce`.

The defaults for `hp_per_trainer`, `max_trainers`, `scale` and `ai_skill` can be changed in
[`config/hyperspace_wormholes_boss.json`](../settings.md#confighyperspace_wormholes_bossjson). They're used by every boss that doesn't set its own.

### Boosts

`boosts` is a list of stats and how many stages each one goes up (or down, with a minus number):

```json
"boosts": {"highest": 1, "spe": 1}
```

The stats are `atk`, `def`, `spa`, `spd`, `spe`, `accuracy` and `evasion`. `highest` is whichever of its base stats is
highest, not including HP. In [hard mode](../bosses/index.md#hard-mode), `highest` goes to every stat instead. Only Hoopa Unbound and Necrozma have a hard mode.

### Camera

`camera` sets where the battle camera sits. It's measured in blocks from the boss's feet, so it works wherever the
boss is spawned.

```json
"camera": {"position": [6, 4, 9], "look": [0, 2, 0], "fov": 60}
```

This one is 6 blocks to the right of the boss, 4 blocks up and 9 blocks in front of it, looking 2 blocks above its
feet.

![A battle with Mewtwo, using the camera from above](../assets/img/boss-camera.jpg){ loading=lazy }

| Key | What it does | Default |
|---|---|---|
| `position` | Where the camera is: right, up, forward. Use minus numbers for left, down and behind. You need this one. | None |
| `look` | The spot it looks at, measured the same way. | The middle of the boss |
| `fov` | How wide the view is, from `5` to `110`. Smaller zooms in. | `55` |
| `facing` | Which way forward is. See below. | `trainers` |

| `facing` | Forward is |
|---|---|
| `trainers` | Towards the players, wherever they're standing. |
| `straight` | The same, but turned to the closest of north, south, east or west. Good for square arenas. |
| `world` | Always south, with east on the right. Good for an arena that never moves. |

Right and left are how you'd see them standing in front of the boss and looking at it.

The easiest way to set this is with `/boss camera`. Spawn the boss, stand where you want the camera and look in the direction it should face,
then run the command. This copies the whole `camera` line for you to paste into your boss file. It's made for `trainers`, so don't add a different
`facing` to it.
The battle camera is zoomed in a bit more than your normal view, so raise `fov` if you want to see more.

The camera doesn't check for blocks in the way, so make sure the spot is clear. It moves back during Light That Burns the Sky, then returns to
your position.

### Ultimate

The ultimate is a move it uses once when its HP drops below a mark. It hits every player's Pokémon at once.

```json
"ultimate": {"move": "photongeyser", "zmove": true, "hp_below": 0.33, "hard_again_below": 0.11}
```

| Key | What it does | Default |
|---|---|---|
| `move` | The move. You need this one. | None |
| `zmove` | `true` uses it as that move's Z-Move. The boss needs to be holding the right Z-Crystal, which you can add to `properties` with `held_item=`. Forms can use `z_item` instead. | `false` |
| `hp_below` | It's used when its HP drops below this much of its max. `0.33` is 33%. | `0.33` |
| `hard_again_below` | Hoopa and Necrozma only. In hard mode, it's used a second time below this mark. `0` turns that off. | `0` |

### Forms

`forms` is a list of form changes. Each one happens once its HP drops below its `hp_below` mark. Its HP stays at the
same percent when it changes. A form only needs the keys it changes.

The boss stays in its new form if everyone leaves the fight, even after it heals. If it's already used its ultimate, it won't use it again.

| Key | What it does | Default |
|---|---|---|
| `hp_below` | It changes when its HP drops below this much of its max. `0.5` is 50%. | `0.5` |
| `name` | A new name for the HP bar. | The boss's main name |
| `properties` | Cobblemon properties put on it, which changes how it looks. | None |
| `species` | The species it battles as, written the way Pokémon Showdown does, like `Necrozma-Ultra`. | No change |
| `level` | The level it battles at. | No change |
| `ability` | The ability it battles with. | No change |
| `item` | The item it battles with. | No change |
| `held_item` | An item id it really holds, like `mega_showdown:ultranecrozium_z`. | No change |
| `z_item` | A Z-Crystal it counts as holding for Z-Moves only, so its real held item stays. | None |
| `moves` | New moves, up to 6. | No change |
| `boosts` | Stat stages it gets when it changes. | None |
| `music` | New battle music. Add it to every form after this one as well, otherwise players who join later hear the main music. | No change |
| `camera` | A new [camera](#camera). It moves over to it smoothly. | No change |
| `ultimate` | Its own ultimate, used instead of the main one. Bosses only use one ultimate each fight, so this does nothing if the main one was already used. | The main one |
| `scale` | A new size. It grows or shrinks to it smoothly over the change. | No change |
| `effect` | An effect played when it changes. See [Form Effects](#form-effects). | None |
| `power_up_ticks` | How long the battles wait while it changes, so the new size and effect can play out. | `0` (no wait) |

!!! note "Note"
    `species`, `level`, `ability` and `item` only change battles that are already going. If you're changing any of these, put them in
    `properties` as well (such as `level=100`), so they also show on the HP bar and apply to anyone who joins later.

#### Form Effects

`effect` can be a Mega Showdown effect or any normal particle.

```json
"effect": {"id": "minecraft:dragon_breath", "at": 0, "count": 40, "ticks": 60}
```

| Key | What it does | Default |
|---|---|---|
| `id` | A Mega Showdown effect id, or a particle id like `minecraft:dragon_breath`. You need this one. | None |
| `at` | How many ticks into the change it starts. | `0` |
| `aspects` | Mega Showdown effects only. What the effect changes on it, like `["prism_fusion=ultra"]`. | None |
| `count` | Particles only. How many come out each tick. | `30` |
| `ticks` | Particles only. How many ticks they keep coming out for. | `1` |

Ticks are 1/20 of a second. The size change takes `power_up_ticks` if the form has it, and 2 seconds if it doesn't.

!!! note "Note"
    In Necrozma's fight, its form's `scale` and `effect` start at the Ultra Burst, and a form's `power_up_ticks` is
    used instead of the main one below. In Hoopa's fight, these don't do anything on the first 2 forms.

### Variants

`variants` is how Necrozma comes as Dusk Mane or Dawn Wings. Its fight randomly picks between the `dusk` and `dawn`
variants, so keep those two names in Necrozma's file.

```json
"variants": {
  "dusk": {
    "name": "Dusk Mane Necrozma",
    "properties": "prism_fusion=dusk moves=sunsteelstrike,photongeyser,earthquake,dragondance",
    "moves": ["sunsteelstrike", "photongeyser", "earthquake", "dragondance", "stoneedge", "knockoff"]
  },
  "dawn": {
    "name": "Dawn Wings Necrozma",
    "properties": "prism_fusion=dawn moves=moongeistbeam,photongeyser,powergem,calmmind",
    "moves": ["moongeistbeam", "photongeyser", "powergem", "calmmind", "earthpower", "heatwave"]
  }
}
```

!!! note "Note"
    `/boss spawn` also picks a random variant, but it only uses the `properties` from it. The boss keeps its main name, moves and
    music.

## Example: A Bigger Second Phase

This example is an Eternatus that turns into Eternamax at half HP. Battles pause for 4 seconds while it changes, with dragon's breath particles
surrounding it. The Eternamax form is from Mega Showdown and is already massive, so a `scale` of `0.5` keeps it in view.

`data/mypack/bosses/eternatus.json`

```json
{
  "name": "Eternatus",
  "properties": "eternatus level=80",
  "moves": ["dynamaxcannon", "sludgebomb", "flamethrower", "cosmicpower", "recover", "dragonpulse"],
  "scaling": [8, 16, 24, 32],
  "scale": 1.0,
  "boosts": {"highest": 1},
  "forms": [
    {
      "hp_below": 0.5,
      "name": "Eternamax Eternatus",
      "properties": "eternamax",
      "species": "Eternatus-Eternamax",
      "moves": ["eternabeam", "dynamaxcannon", "sludgebomb", "flamethrower", "cosmicpower", "recover"],
      "boosts": {"spa": 1, "def": 1},
      "scale": 0.5,
      "power_up_ticks": 80,
      "effect": {"id": "minecraft:dragon_breath", "count": 40, "ticks": 60}
    }
  ],
  "defeated_properties": "eternamax=false"
}
```

`defeated_properties` turns it back into a normal Eternatus for players to catch.

## Changing Hoopa Or Necrozma

| Boss | File |
|---|---|
| Hoopa Unbound | `data/hyperspace_wormholes/bosses/hoopa_unbound.json` |
| Necrozma | `data/hyperspace_wormholes/bosses/necrozma_megalopolis.json` |

Your file replaces the original, so [copy the mod's file](index.md#starting-from-the-mods-files) and make your changes to that. For smaller
changes, it's easier to use a [config file](#config-files).

Some parts of these fights can't be changed:

- **Hoopa** always summons the same Legendary Pokémon. You can change when this happens with `hp_below` on its first 2 `forms`. The only
  other key that works on those is `ultimate`. Any forms you add after them work like normal.
- **Necrozma** always picks between its `dusk` and `dawn` variants, so don't rename those.

### Necrozma Only

These only do something in the Necrozma fight. Ticks are 1/20 of a second.

| Key | What it does | Default |
|---|---|---|
| `power_up_ticks` | How long the Ultra Burst scene lasts. A form's own `power_up_ticks` wins over this. | `80` |
| `defeat_ticks` | How long the defeat scene lasts. | `240` |
| `defeat_form_ticks` | When in the defeat scene `defeated_properties` go on. | Same as `defeat_ticks` |
| `defeat_effect` | A Mega Showdown effect played in the defeat scene: `id` (the effect), `at` (the tick it starts on) and `aspects` (what it changes). | None |

!!! warning "Warning"
    The scene timings are made to match Necrozma's animations and music. If you change them, the scenes can cut off
    early or hang.

## Ultra Beast Minibosses

In [Progression](../modes.md), the Ultra Beasts from wormholes are minibosses. They use
`data/hyperspace_wormholes/bosses/ultra_beast.json`, or `ultra_beast_<species>.json` if there's one for that Ultra
Beast (like `ultra_beast_guzzlord.json`). That file is used instead of `ultra_beast.json`, so include everything you want to keep. Naganadel uses
Poipole's.

They use the same keys as above, other than `scale`, `spawn_species` and `variants`. `camera` is only used if their world doesn't have its own
[battle spots](ultra-beast-worlds.md#progression-battles), or they can't be used.

Each player gets their own Ultra Beast in the Ultra worlds. The fights are 1v1, and other players can't see yours.

If its home is a normal dimension, you can raise `max_trainers` to let more players join in. Everyone can see the fight if it's above 1.

The mod's file is:

```json
{
  "spawn_species": "nihilego",
  "properties": "level=70",
  "hp_per_trainer": 4,
  "max_trainers": 1,
  "scale": 1.0,
  "ai_skill": 5,
  "boosts": {"highest": 1},
  "music": "hyperspace_wormholes:music.ultra_beast_battle"
}
```

`properties` goes on the Ultra Beast from the wormhole, so leave the species out. A level in it only ever raises the
Ultra Beast's level, never lowers it.

## Config Files

You can also change individual keys without a datapack. Create a file in
`config/hyperspace_wormholes/bosses/` with the same name as the boss, like `hoopa_unbound.json`. For bosses from other
datapacks, add the namespace and 2 underscores first, like `mypack__mewtwo.json`.

This limits the fight to 2 players, without changing anything else:

```json
{"max_trainers": 2}
```

Each key you add replaces the whole thing. For example, changing a single form means you'll need to include the full `forms` list.

These always take priority over datapacks. Run `/reload` after changing one.

## Testing Your Boss

These commands let you test a boss without playing through the entire fight:

| Command | What it's for |
|---|---|
| `/boss spawn mypack:mewtwo` | Testing your changes. Bosses that are already spawned keep their old file until you leave the area or restart, so it's easier to spawn a new one. |
| `/boss setHP <boss> 51` | Skipping to its next form. Look at the boss and press Tab to fill in `<boss>`. |
| `/boss camera` | Setting up its [battle camera](#camera). |
| `/boss despawn <boss>` | Removing it. |

## If It Isn't Working

Your log shows a line starting with `[boss] loaded` after each `/reload`, followed by every boss that was found.

| Problem | What to check |
|---|---|
| Your boss isn't in that list | Look for `couldn't read boss data`, which means there's a mistake in the JSON. If it isn't there, your file is in the wrong folder. |
| `boss data ... is invalid` | One of the keys has the wrong kind of value. The next line in your log says what it is. A `camera` without a `position` does this too. |
| It has its normal moves | None of the names in `moves` could be found, so check the spelling. If only some are wrong, those ones are left out. |
| `can't use its ultimate` | It couldn't use that move. If you set `zmove` to `true`, it also needs to hold the right Z-Crystal. |
| `is neither a Mega Showdown effect nor a simple particle` | There's a typo in the `id` of your form's `effect`. |
| You can only see a wall when the battle starts | The camera is inside of something. Set your own [`camera`](#camera). |
