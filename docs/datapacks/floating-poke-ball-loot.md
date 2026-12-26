# Floating Poké Ball Loot

Floating Poké Balls use normal Minecraft loot tables. You can learn how those work on the
[Minecraft Wiki](https://minecraft.wiki/w/Loot_table).

| Ball | File |
|---|---|
| Floating Poké Ball | `data/hyperspace_wormholes/loot_table/gameplay/floating_poke_ball.json` |
| Golden Poké Ball | `data/hyperspace_wormholes/loot_table/gameplay/golden_floating_poke_ball.json` |

!!! warning "Warning"
    Your file replaces the mod's, so anything you leave out won't drop anymore. To only add a few items, start with a
    [copy of the mod's file](index.md#starting-from-the-mods-files).

## Your First Loot Table

This makes Floating Poké Balls drop Rare Candies or Diamonds, with a small chance of a Master Ball on 5 star trips.

[:material-download: hw-poke-ball-loot.zip](../downloads/hw-poke-ball-loot.zip){ .md-button .md-button--primary }

`data/hyperspace_wormholes/loot_table/gameplay/floating_poke_ball.json`

```json
{
  "type": "minecraft:chest",
  "functions": [{"function": "hyperspace_wormholes:hoopa_stars_count"}],
  "pools": [
    {
      "rolls": {"type": "minecraft:uniform", "min": 1, "max": 3},
      "entries": [
        {"type": "minecraft:item", "name": "cobblemon:rare_candy", "weight": 10},
        {
          "type": "minecraft:item",
          "name": "minecraft:diamond",
          "weight": 5,
          "functions": [{"function": "minecraft:set_count", "count": {"type": "minecraft:uniform", "min": 4, "max": 12}}]
        },
        {
          "type": "minecraft:item",
          "name": "cobblemon:master_ball",
          "weight": 1,
          "conditions": [{"condition": "hyperspace_wormholes:hoopa_stars", "min": 5}]
        }
      ]
    }
  ]
}
```

Each part does the following:

- `type` should always be `minecraft:chest`.
- `functions` at the top applies to the entire table. This one gives you [less loot at lower stars](#hoopa_stars_count).
- `rolls` is how many times an item is picked, which is between 1 and 3 here.
- `entries` is the list of items. Rare Candies have a weight of 10 and Diamonds have a weight of 5, so Rare Candies are twice as likely.
- `set_count` gives you 4 to 12 Diamonds instead of just 1.
- `conditions` limits the Master Ball to [5 star trips](#hoopa_stars).

## Using The Trip's Stars

H&W adds a condition and a function that can be used anywhere in your loot table.

### `hoopa_stars`

This condition makes something only drop at certain star levels.

```json
{"condition": "hyperspace_wormholes:hoopa_stars", "min": 3, "max": 4}
```

| Key | What it does | Default |
|---|---|---|
| `min` | The lowest star level. | `1` |
| `max` | The highest star level. | `5` |

### `hoopa_stars_count`

This function reduces the amount of an item at lower star levels.

```json
{"function": "hyperspace_wormholes:hoopa_stars_count"}
```

| Stars | Amount | Example with 10 Diamonds |
|---|---|---|
| 1 | 20% | 2 |
| 2 | 40% | 4 |
| 3 | 60% | 6 |
| 4 | 80% | 8 |
| 5 | 100% | 10 |

The minimum is 1. Amounts that aren't a whole number have a chance to round up.

!!! note "Note"
    Both of these use the star level of the trip the player is on. It counts as 5 stars if they aren't on one.

## The Mod's Loot

These are the default weights, which can help with balancing your own items. Each ball picks from this list 1 to 3 times. Amounts are for 5 star
trips, and get [reduced](#hoopa_stars_count) at lower ones:

| Entry | Amount | Normal ball weight | Golden ball weight |
|---|---|---|---|
| Each of the 18 Hyper Berries | 1-3 | 70 each | 280 each |
| Rare Candy | 1 | 252 | 1008 |
| EXP Candy (size by stars, see below) | 1-4 | 378 | 1512 |
| Each of 21 Cobblemon Poké Balls (Beast, Cherish, Dive, Dream, Dusk, Fast, Friend, Heal, Heavy, Level, Love, Lure, Luxury, Moon, Nest, Net, Premier, Quick, Repeat, Sport, Timer) | 1 | 12 each | 48 each |
| Gem by stars: Coal (★), Emerald (★★), Diamond (★★★ to ★★★★★) | 4-12 | 189 | 756 |
| Ingot by stars: Copper (★), Iron (★★), Gold (★★★ to ★★★★★) | 4-12 | 189 | 756 |
| Golden Apple | 1-5 | - | 126 (★) to 630 (★★★★★) |
| Each of Enchanted Golden Apple, Master Ball, Mega Stone, Blank-Z, Max Mushroom (the last three from Mega Showdown) | 1 | - | 126 (★) to 630 (★★★★★) each |

EXP Candies are XS at 1 and 2 stars, S at 2 and 3, M at 3 and 4, L at 4 and 5, and XL at 5.

## How Flavor Powers Change It

- **Item Power** gives normal balls a chance to use the golden loot table.
- **Big Haul** rolls the table again for each extra item, and keeps the first item from it.

You can learn more about them [here](../hyperspace/donuts.md#flavor-powers).

Money from CobbleDollars isn't part of the loot table, so it can't be changed here.

## Testing It

Loot can be tested without popping any balls. Run `/reload`, then use:

```
/loot give @s loot hyperspace_wormholes:gameplay/floating_poke_ball
```

This counts as 5 stars unless you're on a trip.
