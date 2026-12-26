# Ultra Beasts

Each Ultra Beast found through white wormholes has its own file. You can change them, remove them or add your own, including fakemon from
other mods.

```
data/<namespace>/hyperspace_wormholes/ultra_beasts/<name>.json
```

The mod's files are in `data/hyperspace_wormholes/hyperspace_wormholes/ultra_beasts/`. Necrozma doesn't have one, as it's a
[boss](boss-fights.md).

## Adding Your Own

This example adds an Ultra Beast to the Cave World, which is required in [Progression](../modes.md):

`data/mypack/hyperspace_wormholes/ultra_beasts/my_ultra_beast.json`

```json
{
  "species": "mymod:my_ultra_beast",
  "white_wormhole_odds": [5, 5, 5, 5],
  "home": "hyperspace_wormholes:ultra_wilds_cave",
  "progression": "required"
}
```

Run `/reload`, then use `/wormhole create cave[pokemon=mymod:my_ultra_beast]` to test it.

Any Pokémon other than Necrozma can be used, even if Cobblemon doesn't count it as an Ultra Beast.

## Every Key

| Key | What it does | Default |
|---|---|---|
| `species` | The Pokémon. A form or any [options](pokemon-tags.md#options-for-each-pokemon) can go after its name, like `"nihilego min_perfect_ivs=3 alpha=no"`. | The file's name |
| `level` | A level like `"65"`, or a range like `"55-65"`. On Progression, minibosses are always at least Level 70. | `60`, or `75` when using `/wormhole create` without `pokemon=` |
| `white_wormhole_odds` | How likely it is with 0, 1, 2 and 3 rings. See [Odds](#odds). You need this unless `from_wormholes` is `false`. | - |
| `home` | The world its wormhole leads to. See [Homes](#homes). | The End |
| `progression` | If you need to beat it in Progression. See [Progression](#progression). | `post_game` |
| `progress_as` | Makes it count as another Ultra Beast in Progression, and use that one's `progression` instead of its own. Naganadel uses this to count as Poipole. | Itself |
| `from_wormholes` | `false` stops wormholes from leading to it, but it still counts as an Ultra Beast. Naganadel uses this too, as it's obtained by evolving Poipole. | `true` |
| `disabled` | `true` removes it completely. | `false` |

## Odds

`white_wormhole_odds` is always 4 numbers, for 0, 1, 2 and 3 rings. They're compared to every other Ultra Beast, so they don't
need to add up to 100. They aren't used on Standard with the older wormhole colours (`gameWormholeColours` set to `false`).

For example, this is Nihilego's:

```json
"white_wormhole_odds": [60, 2, 1, 1]
```

It's very common in wormholes with no rings, and rarely appears with more. To make an Ultra Beast harder to find, do the opposite, such as
`[1, 1, 13, 50]`.

The mod's odds add up to around 100 for each ring count, so adding one with `5` gives it slightly less than a 5% chance.

These can also be multiplied in the [settings](../settings.md#ultra-beast-worlds), including ones you've added.

## Homes

| World | `home` |
|---|---|
| Ultra Deep Sea | `hyperspace_wormholes:ultra_deep_sea` |
| Ultra Jungle | `hyperspace_wormholes:ultra_jungle` |
| Ultra Desert | `hyperspace_wormholes:ultra_desert` |
| Ultra Plant | `hyperspace_wormholes:ultra_plant` |
| Ultra Crater | `hyperspace_wormholes:ultra_crater` |
| Ultra Forest | `hyperspace_wormholes:ultra_forest` |
| Ultra Ruin | `hyperspace_wormholes:ultra_ruin` |
| Cliff World | `hyperspace_wormholes:ultra_wilds_cliff` |
| Crag World | `hyperspace_wormholes:ultra_wilds_crag` |
| Cave World | `hyperspace_wormholes:ultra_wilds_cave` |
| Water World | `hyperspace_wormholes:ultra_wilds_water` |

You can also [make your own](ultra-beast-worlds.md), or use any other dimension like `minecraft:the_nether`. Multiple Ultra Beasts can share the
same world.

If the dimension doesn't exist, its wormhole leads to the Overworld instead.

## Progression

This only applies to players on [Progression](../modes.md). All of them are available from the start on Standard.

| Value | What it means |
|---|---|
| `required` | Needs to be beaten before you can find Necrozma. |
| `post_game` | Only appears after beating Necrozma. |
| `none` | Can be found and caught at any time, and doesn't count towards Progression. Once every `required` one is beaten, white wormholes only lead to Necrozma until you beat it. |

`required` and `post_game` Ultra Beasts are [minibosses](boss-fights.md#ultra-beast-minibosses), while `none` ones are normal battles.

`required` is ignored if the Ultra Beast can't be found through wormholes, such as when all of its odds are 0.

Players keep their progress if you add or remove any later.

## Changing One Of The Mod's

Use the same name as the mod's file, and put it in `hyperspace_wormholes`. Your file replaces the original, so make sure to include
everything you want to keep.

This gives Nihilego about a 15% chance for every ring count:

`data/hyperspace_wormholes/hyperspace_wormholes/ultra_beasts/nihilego.json`

```json
{
  "species": "cobblemon:nihilego",
  "white_wormhole_odds": [8, 20, 20, 20],
  "home": "hyperspace_wormholes:ultra_deep_sea",
  "progression": "required"
}
```

## Removing One

To remove an Ultra Beast, use the same file with only this in it:

```json
{
  "disabled": true
}
```

This removes it from both white wormholes and Progression.

## If It Isn't Working

Check your log for these messages after using `/reload`:

| Message | What it means |
|---|---|
| `Loaded 12 Ultra Beasts: ...` | Check that yours is in the list. The mod has 11 of its own, so it'll be 12 if you've added one. |
| `no white_wormhole_odds` | You need to add `white_wormhole_odds`. |
| `white_wormhole_odds needs 4 numbers` | There has to be one for each amount of rings, from 0 to 3. |
| `progression must be required, post_game or none` | There's a typo in `progression`. |
| `white_wormhole_odds can't be below 0` | Use 0 if you don't want it to appear for that ring count. |
| `bad species` or `bad home` | It isn't written as an id. Check for spaces in `home`, and characters like `'` or `!` in either one. |
| `bad level` | `level` is below 1, or the higher number of its range is first. |
| `For input string` | `level` isn't a number like `"65"`, or a range like `"55-65"`. |
| `counts as ... in Progression, which has no Ultra Beast file` | There's a typo in `progress_as`. |
| `Ultra Beast files ... are both ...` | 2 files are for the same Pokémon, even if they have different forms. It'll say which one is being used. |
| `can't find these Ultra Beasts in Cobblemon` | The Pokémon isn't in your game. Check the spelling of `species`, and that you have the mod that adds it. This is sent to operators when they join as well. |
