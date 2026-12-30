# Custom Wormholes

You can change the colour of the wormholes found during the [Ultra Warp Ride](../wormholes/ultra-warp-ride.md), or add your own and choose
where they lead.

```
data/<namespace>/hyperspace_wormholes/wormholes/<name>.json
```

You can learn how to make a datapack [here](index.md#making-a-datapack). Run `/reload` to apply your changes.

## Changing A Colour

Create a file in the `hyperspace_wormholes` namespace, named after the wormhole you want to change. This makes red wormholes pink:

`data/hyperspace_wormholes/hyperspace_wormholes/wormholes/red.json`

```json
{
  "colour": "#FF69B4"
}
```

The name can be `red`, `green`, `yellow`, `blue`, `purple` or `white`, as well as `orange` and `gold` for the older colours. This only changes how
it looks. It still leads to the same place.

`colour` can be a hex colour like `#FF69B4`, or one of Minecraft's colour names like `dark_purple`. `color` works as well.

## Adding A Wormhole

Use your own namespace to add a new wormhole. This adds a pink one that leads to the Nether:

`data/mypack/hyperspace_wormholes/wormholes/nether.json`

```json
{
  "colour": "#FF69B4",
  "dimension": "minecraft:the_nether",
  "chance": 0.1,
  "from_light_years": 2000,
  "pokemon": [
    "houndoom",
    {"pokemon": "magmortar", "weight": 0.5, "level": "65-70"}
  ]
}
```

| Key | What it does | Default |
|---|---|---|
| `colour` | Its colour. Required. | - |
| `dimension` | The dimension it leads to. Required. | - |
| `chance` | How often it appears, from 0 to 1. `0.1` makes it 1 in 10 wormholes. | `0.1` |
| `from_light_years` | How far you need to travel before it can appear. | `0` |
| `pokemon` | The Pokémon that can be waiting there. See [Pokémon](#pokemon). | See [Pokémon](#pokemon) |

The rest of the wormholes keep their normal odds compared to each other. If the `chance` of every added wormhole adds up to 1 or more,
including ones from other datapacks, the mod's own wormholes stop appearing. Anything above 1 is scaled down to fit.

## Where It Leads

Any dimension can be used, including ones from other mods and datapacks:

| `dimension` | Where players arrive |
|---|---|
| One of your own [Ultra Beast worlds](ultra-beast-worlds.md), like `bugworld:bugworld` | The world's arrival spot |
| One of [H&W's worlds](ultra-beasts.md#homes), like `hyperspace_wormholes:ultra_jungle` | The world's arrival spot |
| Anything else, like `minecraft:the_nether` | On the ground, further away from where they started the longer they travelled |

A wormhole home opens near where they arrive, and doesn't require a Solgaleo or Lunala to enter. If someone logs out there, another one opens
next to them when they rejoin.

The Overworld, Nether and End are different, as players can get back from those by themselves. They'll need to be riding their Solgaleo, Lunala or
fused Necrozma to use the wormhole home, and another one doesn't open when they rejoin.

New dimensions require a restart instead of `/reload`.

## Pokémon

`pokemon` is a list written the same way as [wormhole pools](wormhole-pools.md#options-for-each-pokemon), with the same options. They're Level 60
unless you set a `level`.

- To have nothing waiting there, use an empty list: `"pokemon": []`.
- If you leave it out, it depends on the dimension:
    - **Ultra Beast worlds** have the Ultra Beast that lives there. Your own worlds are empty if they don't have one.
    - **Ultra Space Wilds** use that world's [pool](wormhole-pools.md).
    - **Any other dimension** has a regular Pokémon.

## Testing It

Run `/wormhole create <dimension>`, using the dimension's name without its namespace. For example, `/wormhole create the_nether`.

To see it during the Ultra Warp Ride, set its `chance` to `1` and leave out `from_light_years`, then change them back afterwards.

## If It Isn't Working

Check your log after using `/reload`. `Loaded Wormholes from datapacks` lists every file that worked, and `Skipping Wormhole file` tells you what's
wrong with one that didn't:

| Message | What it means |
|---|---|
| `there's no dimension called ...` | There's a typo in `dimension`, or it's new and you need to restart. |
| `there's no Wormhole called ... to change` | Files in the `hyperspace_wormholes` namespace can only be named after one of the mod's colours. To add a new wormhole, use your own namespace. |
| `chance needs to be from 0 to 1` | `chance` is a decimal, so 10% is `0.1`. |
| `Invalid color name` or `Invalid color value` | `colour` needs to be a hex colour like `#FF69B4`, including the `#`, or one of Minecraft's colour names. |
| `Missing colour` or `Missing dimension` | Both of these are required for new wormholes. |
