# Resource Packs

A resource pack can change how wormholes and the Ultra Warp Ride look. Every texture used by them is in this folder:

```
assets/hyperspace_wormholes/textures/effect/warp/
```

## Changing A Texture

1. Create a copy of H&W's `.jar` file, then open it with something like 7-Zip.
2. Copy the texture you want from the folder above, and edit it.
3. Put it in the same folder in your resource pack, using the same name.
4. Turn on your resource pack. Press F3 + T to reload it after making more changes.

Your resource pack also needs a `pack.mcmeta` file next to its `assets` folder:

```json
{
  "pack": {
    "pack_format": 34,
    "description": "My H&W textures"
  }
}
```

`34` is the number for Minecraft 1.21.1, so it doesn't need to be changed.

## Every Texture

### Inside The Ride

| File | What it is |
|---|---|
| `tunnel_smoke.png` | The dark smoke at the back of the tunnel |
| `cloud.png` | The clouds and glow in front of it |
| `tunnel_arcs.png` | The streaks along the walls |
| `starfield.png` | The stars along the walls |
| `star.png` | The stars that fly past you |
| `ring.png` and `ring_glow.png` | The golden rings |
| `closing.png` | The flash as you enter a wormhole |

### Starting The Ride

| File | What it is |
|---|---|
| `wall.png` | The colourful walls |
| `rush_wall.png` | The walls once you speed up |
| `bands.png` | The bands of light |
| `curtains.png` | The curtains of light |
| `sparkles.png` | The sparkles |
| `smoke.png` | The smoke |

### Wormholes

| File | What it is |
|---|---|
| `funnel.png` | The inside of the wormhole, with 12 frames from top to bottom |
| `glow.png` | The glow around it and in its centre |
| `thin_ring.png` and `thin_ring_glow.png` | The [rings](wormholes/ultra-warp-ride.md#rings-around-wormholes) around it |

`plain.png` is a single white pixel used for solid colours.

!!! note "Note"
    Most of these are white or grey as the mod colours them in game. If you add your own colours, they'll be mixed with the mod's. To change the
    colour of a wormhole, use a [datapack](datapacks/custom-wormholes.md#changing-a-colour) instead.

Some of these are used in more than one place, such as the mode select screen and Necrozma's scenes. Your changes appear there as well.
