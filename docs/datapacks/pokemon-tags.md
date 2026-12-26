# Pokémon Tags

Tags are lists of Pokémon. The ones used by H&W are all found in `data/hyperspace_wormholes/tags/pokemon/`:

| File | What it's for |
|---|---|
| `hyperspace.json` | [Wild Pokémon in Hyperspace](#hyperspace-spawns) |
| `legendaries.json` | [Legendary Pokémon in Hyperspace](#hyperspace-legendaries) |
| `can_feed_donut.json` | [Pokémon you can feed a donut to](#who-takes-donuts) |
| `wormhole_lv1.json`, `wormhole_lv2.json` and `wormhole_lv3.json` | [Wormholes with the older colours](#older-wormhole-pokemon) |

## The File

Each tag file uses the same format:

```json
{
  "replace": false,
  "values": [
    "snorlax",
    "dragonite"
  ]
}
```

| Key | What it does | Default |
|---|---|---|
| `values` | The list of Pokémon. Each one can have its own [options](#options-for-each-pokemon). | - |
| `replace` | `false` adds your Pokémon to the mod's list. `true` replaces the mod's list with yours. | `false` |

### Writing Names

Pokémon are written as Cobblemon's names for them, all lowercase with no spaces or dashes, like `tapukoko`, `mrmime` or
`farfetchd`. You can also write the full id, like `cobblemon:snorlax`. Pokémon that aren't in your version of
Cobblemon are skipped.

You can also put a form after the name, the same way as `/pokespawn`, like `vulpix alolan` or `articuno galarian`. That Pokémon spawns in
that form and uses the form's types, so Alolan Vulpix shows up on Ice trips instead of Fire ones. You can list a Pokémon with and without a
form, like `vulpix` and `vulpix alolan`, and they count as two different Pokémon. If a name can't be found, that
entry is skipped. If a form can't be found, the normal form spawns instead. The server log says which entry it was for both.

Some forms don't work with only their name, and need the full option from `/pokespawn` instead, like `hoopa djinn_state=unbound`.

### Options For Each Pokémon

These work in every list on this page, as well as in [wormhole pools](wormhole-pools.md).

Anything else that works with `/pokespawn` can go after the name:

```json
"articuno galarian min_perfect_ivs=3 alpha=no scale_modifier=1"
```

| Option | What it does | If you leave it out |
|---|---|---|
| `min_perfect_ivs=3` | It has at least this many perfect IVs. | Random IVs |
| `alpha=no` | `no` means it's never an Alpha, and `yes` means it always is. | The normal chance |
| `shiny=no` | The same, but for Shiny Pokémon. | The normal chance |
| `scale_modifier=1` | Its size. `1` is normal size. Hyperspace Legendary Pokémon keep this size once caught. | Random, or `2` for Hyperspace Legendary Pokémon until they're caught |
| `level=70` | Its level. Pokémon caught in Hyperspace get a new level based on the trip's stars. | Depends on the trip or wormhole |

For more options, use this format instead:

```json
{"pokemon": "rayquaza min_perfect_ivs=3", "weight": 3, "level": "60-70", "party": ["kyogre", "groudon"]}
```

| Key | What it does | Default |
|---|---|---|
| `pokemon` | Its name, plus anything you want after it. Required. | - |
| `weight` | How likely it is compared to the others in the list. `3` is 3 times as likely as `1`, and `0` removes it. | `1` |
| `level` | A level like `"65"`, or a range like `"55-65"`. | Depends on the trip or wormhole |
| `party` | Only appears for players who have all of these in their party. You can put a form after the name here too. Hyperspace Legendary Pokémon only check the party of one player on the trip. | Appears for everyone |

Both formats can be used in the same list.

### Removing A Pokémon

Set its weight to `0` to remove it without replacing the entire list:

```json
{
  "replace": false,
  "values": [
    {"pokemon": "snorlax", "weight": 0}
  ]
}
```

This can be used to change a Pokémon as well. If it's already in the list, your version replaces it. The form and options after the name need
to be the same for it to count as the same Pokémon, so to change `snorlax` into `snorlax alpha=no`, remove `snorlax` and add the new one.

### Using More Than One Datapack

Datapacks that change the same tag are combined. One with `"replace": true` removes everything from the mod and any datapacks loaded
before it.

!!! warning "Warning"
    These work a bit differently from normal Minecraft tags. You can't put other tags (`#...`) in the list, or use
    `{"id": ..., "required": false}`.

## Hyperspace Spawns

`hyperspace.json` contains every wild Pokémon that can spawn in Hyperspace (866 species by default). Each trip picks 8 of them based on the
distortion's types and stars. You can learn more about how they're picked [here](../hyperspace/trips.md#which-pokemon-spawn).

Only Pokémon that can walk are used, and baby Pokémon are left out. 1 star trips use Pokémon that haven't evolved, 2 star trips use Pokémon
that have evolved once, and 3 to 5 star trips use fully evolved ones. Pokémon that don't evolve can be on any of them. Add the entire
evolution line if you want them available at every star level.

A Pokémon's `weight` changes how likely it is to be one of those 8. If your list only has enough for a single trip, it changes how often it
spawns instead. Stronger Pokémon are still rarer than weaker ones with the same weight.

If your list has less than 8 Pokémon for a trip, it's filled with other evolution stages of the same types first, then other types.

This adds the Frigibax line to Hyperspace:

```json
{
  "replace": false,
  "values": [
    "frigibax",
    "arctibax",
    "baxcalibur"
  ]
}
```

This adds Alolan Vulpix and Alolan Ninetales, which appear on Ice and Fairy trips. An Alolan Ninetales herd brings
Alolan Vulpix with it:

```json
{
  "replace": false,
  "values": [
    "vulpix alolan",
    "ninetales alolan"
  ]
}
```

## Hyperspace Legendaries

`legendaries.json` contains the Legendary Pokémon that can appear on 5 star trips. One that matches the distortion's types is picked if there
is one. You can learn more about them [here](../hyperspace/trips.md#legendary-and-mega-bosses).

Only Legendary Pokémon that can walk or fly are used. Cosmog, Cosmoem, Solgaleo and Lunala are never used. If Legendary
Monuments is installed and its setting is on *Monuments*, Legendary Pokémon with a shrine are excluded too.

`/hyperspace createDistortion legendary=...` can be used to test them, but only with the species name. It uses the options from your list
other than `weight` and `party`. You'll need to find other forms on a normal 5 star trip.

Some of these appear in their strongest form, then return to normal once caught:

| Pokémon | Form | Add this to stop it |
|---|---|---|
| Mewtwo, Rayquaza, Latias and Latios | Mega Evolved | `mega_evolution=none` |
| Kyogre and Groudon | Primal | `reversion_state=standard` |
| Zacian and Zamazenta | Crowned | `behemoth_warrior=hero` |
| Dialga, Palkia and Giratina | Origin | `orb_forme=altered` |

For example, `"mewtwo mega_evolution=none"` is a normal Mewtwo.

This adds Mewtwo and Rayquaza:

```json
{
  "replace": false,
  "values": [
    "mewtwo",
    "rayquaza"
  ]
}
```

This adds the Galarian birds, which appear on Psychic, Fighting, Dark and Flying trips:

```json
{
  "replace": false,
  "values": [
    "articuno galarian",
    "zapdos galarian",
    "moltres galarian"
  ]
}
```

This makes Tapu Koko, Tapu Lele and Tapu Bulu normal sized, never Alphas, and always have at least 3 perfect IVs. The first three remove the mod's
versions:

```json
{
  "replace": false,
  "values": [
    {"pokemon": "tapukoko", "weight": 0},
    {"pokemon": "tapulele", "weight": 0},
    {"pokemon": "tapubulu", "weight": 0},
    "tapukoko min_perfect_ivs=3 alpha=no scale_modifier=1",
    "tapulele min_perfect_ivs=3 alpha=no scale_modifier=1",
    "tapubulu min_perfect_ivs=3 alpha=no scale_modifier=1"
  ]
}
```

!!! note "Note"
    With the older wormhole colours (`gameWormholeColours` set to `false` in `config/hyperspace_wormholes.json`), gold
    wormholes use this tag too.

## Who Takes Donuts

`can_feed_donut.json` contains the Pokémon that can be fed donuts to open Spatial Distortions. By default this is only Hoopa, and Hoopa Unbound can't be fed. You can learn more about feeding donuts [here](../hyperspace/distortions.md#with-hoopa).

Adding a form means only that form can be fed, like `raichu alolan`. `weight` can only be used to remove one here, and `level` and `party`
don't do anything. Hoopa Unbound can't be added.

Hoopa's ring throwing animation is only for Hoopa. Anything else eats the donut and the distortion opens straight away.

This allows Snorlax and Munchlax to open distortions as well:

```json
{
  "replace": false,
  "values": [
    "snorlax",
    "munchlax"
  ]
}
```

## Older Wormhole Pokémon

`wormhole_lv1.json`, `wormhole_lv2.json` and `wormhole_lv3.json` are only used if you've turned on the older wormhole colours, by setting
`gameWormholeColours` to `false` in `config/hyperspace_wormholes.json`. A higher number is for harder wormholes.

They're also used if a colour's [pool](wormhole-pools.md) doesn't have any Pokémon that can appear.

## Testing It

Run `/reload`, then create a distortion that matches what you've added:

- `/hyperspace createDistortion type=ice star=3` for a trip with fully evolved Ice types. Each trip only has 8 Pokémon, so it
  might take a few tries.
- `/hyperspace createDistortion legendary=mewtwo` for a certain Legendary Pokémon.

If a Pokémon is missing, check your log for `no Pokemon called`. This shows which names couldn't be found. Pokémon that Cobblemon hasn't added yet
are skipped without a message.
