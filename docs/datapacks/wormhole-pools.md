# Wormhole Pokémon Pools

Pools are the lists of Pokémon available through red, green, yellow and blue wormholes. Each colour has its own file in
`data/hyperspace_wormholes/wormhole_pools/`:

| Wormhole | World | File |
|---|---|---|
| Red | Cliff World | `red.json` |
| Green | Crag World | `green.json` |
| Yellow | Cave World | `yellow.json` |
| Blue | Water World | `blue.json` |

You can find the default Pokémon [here](../wormholes/ultra-space.md#ultra-space-wilds). White wormholes use
[Ultra Beast files](ultra-beasts.md) instead.

## Adding A Pokémon

This adds Galarian Zapdos and Noivern to red wormholes, while keeping the existing Pokémon:

`data/hyperspace_wormholes/wormhole_pools/red.json`

```json
{
  "replace": false,
  "pokemon": [
    "noivern"
  ],
  "legendaries": [
    "zapdos galarian"
  ]
}
```

Run `/reload` to apply your changes.

| Key | What it does | Default |
|---|---|---|
| `replace` | `false` adds your Pokémon to the existing ones. `true` replaces them with yours. This removes both the regular and Legendary Pokémon, so include both lists. | `false` |
| `pokemon` | The regular Pokémon. | Empty |
| `legendaries` | The [Legendary Pokémon](../wormholes/ultra-space.md#legendary-chance). | Empty |

If there aren't any Pokémon that can appear, the [older lists](pokemon-tags.md#older-wormhole-pokemon) are used instead.

!!! warning "Warning"
    Before H&W 2.5.0, leaving out `replace` removed all of the mod's Pokémon for that colour. If your datapack relied on that, add
    `"replace": true` to it.

## Options For Each Pokémon

Each Pokémon can also have its own options:

```json
{"pokemon": "dragonite", "weight": 3, "level": "60-70"}
```

| Key | What it does | Default |
|---|---|---|
| `pokemon` | Its name. Required. | - |
| `weight` | How likely it is compared to the others in the list. `3` is 3 times as likely as `1`, and `0.5` is half. | `1` |
| `level` | A level like `"65"`, or a range like `"55-65"`. | `60` |
| `party` | Only appears for players who have all of these in their party. | Appears for everyone |

Both formats can be used in the same list. Forms go after the name with a space, like `"ninetales alolan"`, along with anything else from
`/pokespawn`, like `"ninetales alolan min_perfect_ivs=3 alpha=no"`. These are the same options as the lists for
[Hyperspace](pokemon-tags.md#options-for-each-pokemon).

### Party Requirements

This makes Venusaur only appear for players who have both Charizard and Blastoise with them:

```json
{"pokemon": "venusaur", "party": ["charizard", "blastoise"]}
```

`party` works in both lists, and applies to the [Wormhole Machine](#the-wormhole-machine) as well. You can put a form after the name, like
`"ninetales alolan"`, to only count that form.

### Calculating Odds

A Pokémon's chance is its weight divided by the total weight of the list. For example:

```json
"pokemon": [
  "altaria",
  "flygon",
  {"pokemon": "dragonite", "weight": 3}
]
```

The total weight is 5, so Dragonite has a 60% chance (3 in 5) while the other two have a 20% chance each (1 in 5).

Legendary Pokémon a player doesn't own yet are 4 times more likely for them, in addition to any weight you set.

## Removing A Pokémon

Set a Pokémon's weight to `0` to remove it without replacing the entire list:

```json
{
  "replace": false,
  "pokemon": [
    {"pokemon": "skarmory", "weight": 0}
  ]
}
```

This can be used to change a Pokémon as well. If it's already in the list, your version replaces it. The form and options after the name need to be
the same, so `skarmory alpha=no` won't replace `skarmory`.

## The Wormhole Machine

The [Wormhole Machine](../wormholes/item-analyser.md) uses these files too. It combines the `pokemon` lists from all 4 colours and
picks one that matches your gem's type. If there isn't a match, any Pokémon can be picked.

It doesn't use `legendaries`.

## Using More Than One Datapack

Datapacks are loaded in the order shown by `/datapack list`. They all add to the list, unless one has `"replace": true`,
which starts it over.

!!! note "Note"
    Ultra Beasts, Cosmog, Cosmoem, Solgaleo, Lunala and Necrozma can't be used here.

## Example: Dragon Wormholes

This makes red wormholes only have Dragon type Pokémon.

[:material-download: hw-dragon-wormholes.zip](../downloads/hw-dragon-wormholes.zip){ .md-button .md-button--primary }

`data/hyperspace_wormholes/wormhole_pools/red.json`

```json
{
  "replace": true,
  "pokemon": [
    "altaria",
    "flygon",
    "noivern",
    {"pokemon": "salamence", "level": "55-65"},
    {"pokemon": "dragonite", "weight": 0.5, "level": "60-70"}
  ],
  "legendaries": [
    "latias",
    "latios",
    {"pokemon": "rayquaza", "party": ["kyogre", "groudon"]}
  ]
}
```

## Testing It

`/wormhole create cliff` opens a wormhole to the Cliff World, which is where red wormholes take you. The others are `crag`, `cave` and
`water`. 

To test your Legendary Pokémon, use `/wormhole create cliff[rings=3]`. This guarantees one from your list, including its `weight`, `level` and
`party`. `/wormhole create cliff[category=legendary]` ignores those.

If you're getting regular Pokémon instead, check these:

- On Progression, Legendary Pokémon only appear after you've beaten Necrozma.
- The `enableLegendaryWormhole` [gamerule](../commands.md#gamerules) needs to be on.
- If every Legendary Pokémon in your list has a `party`, you'll need the right Pokémon with you.
