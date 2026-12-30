# Ultra Space

Ultra Space is accessed by flying into a wormhole during the [Ultra Warp Ride](ultra-warp-ride.md). There are 12 worlds to visit, all
based on their appearance in Pokémon Ultra Sun & Ultra Moon.

## How It Works

- **Pokémon** are separate for each player, so nobody else can battle or catch yours.
- **The way home** is a wormhole near where you arrived. It stays open until every player who came with you has left.
- **Blocks** can't be broken or placed, and waystones can't be used.
- **Invisible walls** surround each world to stop you from leaving the area.
- **Music** continues to play during battles, unless you have a resource pack that adds battle music. Necrozma and Ultra Beast minibosses have their own.
- **Logging out** sends you back to your world's spawn, as these worlds reset each time your world loads.

## Ultra Space Wilds

Red, green, yellow and blue wormholes take you to the Ultra Space Wilds. The Pokémon here is Level 60 and appears as a shadow until you
get close to it.

<div class="worlds two">
<figure><img src="../../assets/img/worlds/cliff.jpg" alt="Cliff World" loading="lazy"><figcaption><span class="dot" style="--c:#e8413c"></span>Cliff World</figcaption></figure>
<figure><img src="../../assets/img/worlds/crag.jpg" alt="Crag World" loading="lazy"><figcaption><span class="dot" style="--c:#4cc84a"></span>Crag World</figcaption></figure>
<figure><img src="../../assets/img/worlds/cave.jpg" alt="Cave World" loading="lazy"><figcaption><span class="dot" style="--c:#f2cf3a"></span>Cave World</figcaption></figure>
<figure><img src="../../assets/img/worlds/water.jpg" alt="Water World" loading="lazy"><figcaption><span class="dot" style="--c:#4aa3f0"></span>Water World</figcaption></figure>
</div>

| World | Pokémon | Legendary Pokémon |
|---|---|---|
| Cliff World | Swellow, Altaria, Yanmega, Sigilyph, Swanna, Drifblim, Skarmory, Togekiss | Articuno, Zapdos, Moltres, Ho-Oh, Rayquaza, Cresselia, Tornadus, Thundurus, Landorus, Yveltal |
| Crag World | Nuzleaf, Grumpig, Drapion, Audino, Heliolisk, Golurk, Ferrothorn, Bronzong, Granbull | Mewtwo, Raikou, Entei, Dialga, Cobalion, Terrakion, Virizion, Reshiram, Zekrom, Xerneas |
| Cave World | Magcargo, Medicham, Hippowdon, Abomasnow, Crustle, Sableye, Steelix, Clefable | Regirock, Regice, Registeel, Groudon, Palkia, Heatran, Regigigas, Giratina |
| Water World | Quagsire, Lombre, Floatzel, Stunfisk, Barbaracle, Jellicent, Azumarill | Suicune, Lugia, Latias, Latios, Kyogre, Uxie, Mesprit, Azelf, Kyurem |

You can customise which Pokémon are available using a [datapack](../datapacks/wormhole-pools.md).

### Legendary Chance

The chance of encountering a Legendary Pokémon is based on how many rings the wormhole had and how far you travelled:

| Rings | 1,000 light-years | 2,500 | 5,000 and up |
|---|---|---|---|
| None | 3% | 3% | 3% |
| 1 | 4% | 7% | 12% |
| 2 | 10% | 19% | 34% |
| 3 | - | 100% | 100% |

Legendary Pokémon you don't own yet are 4 times more likely to appear. Some only appear if you have certain Pokémon in your party:

| Legendary | Required Pokémon |
|---|---|
| Rayquaza | Kyogre and Groudon |
| Landorus | Tornadus and Thundurus |
| Suicune | Entei and Raikou |
| Kyurem | Reshiram and Zekrom |
| Giratina | Dialga and Palkia |

If you're on [Progression](../modes.md), Legendary Pokémon don't appear here until you've beaten Necrozma.

You can change these odds in the [settings](../settings.md#wormhole-rarity), or turn Legendary Pokémon off with the
`enableLegendaryWormhole` [gamerule](../commands.md#gamerules).

### Shiny Chance (Regular Pokémon)

Rings and distance also increase your shiny chance:

| Rings | 1,000 light-years | 2,000 | 3,000 | 4,000 | 5,000 and up |
|---|---|---|---|---|---|
| None | 1% | 1% | 1% | 1% | 1% |
| 1 | 2% | 4% | 6% | 8% | 10% |
| 2 | 3.1% | 7.3% | 11.6% | 15.8% | 20% |
| 3 | - | - | 18.6% | 25.9% | 33% |

These wormholes only have 3 rings after 2,500 light-years.

Legendary Pokémon and Ultra Beasts use Cobblemon's normal shiny odds instead.

### Alpha Chance

Pokémon in Ultra Space have a chance to be an alpha. This is 2% with no rings, 5% with 1 ring, 8% with 2 rings and 11% with 3 rings.

## Ultra Beast Worlds

White wormholes take you to the home of an Ultra Beast, which can be found somewhere inside. They're Level 60, or Level 70 if you're on
[Progression](../modes.md).

<div class="worlds two">
<figure><img src="../../assets/img/worlds/deep_sea.jpg" alt="Ultra Deep Sea" loading="lazy"><figcaption>Ultra Deep Sea<small>Home to Nihilego. You can walk along the sea floor without drowning.</small></figcaption></figure>
<figure><img src="../../assets/img/worlds/jungle.jpg" alt="Ultra Jungle" loading="lazy"><figcaption>Ultra Jungle<small>Home to Buzzwole. Climb to the top of the giant tree and it'll leap up from below.</small></figcaption></figure>
<figure><img src="../../assets/img/worlds/desert.jpg" alt="Ultra Desert" loading="lazy"><figcaption>Ultra Desert<small>Home to Pheromosa. Follow the white sand down to find it.</small></figcaption></figure>
<figure><img src="../../assets/img/worlds/plant.jpg" alt="Ultra Plant" loading="lazy"><figcaption>Ultra Plant<small>Home to Xurkitree. Only one of them is real, and it wakes up after being struck by lightning.</small></figcaption></figure>
<figure><img src="../../assets/img/worlds/forest.jpg" alt="Ultra Forest" loading="lazy"><figcaption>Ultra Forest<small>Home to Kartana. Follow the garden path to find it.</small></figcaption></figure>
<figure><img src="../../assets/img/worlds/crater.jpg" alt="Ultra Crater" loading="lazy"><figcaption>Ultra Crater<small>Home to Celesteela. It's giant here, and returns to its normal size once caught.</small></figcaption></figure>
<figure><img src="../../assets/img/worlds/ruin.jpg" alt="Ultra Ruin" loading="lazy"><figcaption>Ultra Ruin<small>Home to Guzzlord. It's busy eating, so you'll need to interrupt it before you can catch it.</small></figcaption></figure>
<figure><img src="../../assets/img/worlds/megalopolis.jpg" alt="Ultra Megalopolis" loading="lazy"><figcaption>Ultra Megalopolis<small>Necrozma can be found at the top of the Megalo Tower.</small></figcaption></figure>
</div>

Stakataka, Blacephalon and Poipole don't have their own worlds, and are found in the Ultra Space Wilds instead.

### Ultra Beast Odds

The number of rings around a white wormhole changes which Ultra Beast you're likely to find:

| Ultra Beast | World | No rings | 1 ring | 2 rings | 3 rings |
|---|---|---|---|---|---|
| Nihilego | Ultra Deep Sea | **57.7%** | 1.8% | 0.9% | 0.9% |
| Buzzwole | Ultra Jungle | **17.3%** | 2.7% | 0.9% | 0.9% |
| Pheromosa | Ultra Desert | **16.3%** | 2.7% | 0.9% | 0.9% |
| Xurkitree | Ultra Plant | 1.9% | **63.4%** | 17.4% | 4.6% |
| Kartana | Ultra Forest | 1.0% | 8.9% | **21.7%** | 13.8% |
| Celesteela | Ultra Crater | 1.0% | 8.9% | **21.7%** | 13.8% |
| Guzzlord | Ultra Ruin | 1.0% | 0.9% | 13.0% | **45.9%** |
| Stakataka | Crag World | 1.0% | 3.6% | 8.7% | 7.3% |
| Blacephalon | Cave World | 1.0% | 3.6% | 8.7% | 7.3% |
| Poipole | Water World | 1.0% | 2.7% | 5.2% | 3.7% |
| Necrozma | Ultra Megalopolis | 1.0% | 0.9% | 0.9% | 0.9% |

These are the odds for Standard. If you haven't beaten Necrozma yet, it's guaranteed after 12 white wormholes without finding it. You
can learn more about its boss fight [here](../bosses/necrozma.md).

These odds can be changed in the [settings](../settings.md#ultra-beast-worlds). You can also add your own worlds using a
[datapack](../datapacks/ultra-beast-worlds.md), or [wormholes](../datapacks/custom-wormholes.md) that lead to other dimensions.

!!! note "Note"
    Celesteela isn't in Cobblemon yet, so you'll need a mod that adds it, such as Complete Cobblemon Collection. Any Ultra Beast
    that isn't in your game is skipped, which makes the others slightly more common.

If you're on [Progression](../modes.md), each Ultra Beast is a [miniboss](../modes.md#ultra-beast-minibosses). Ones you've already
beaten are less common until you beat Necrozma.

## Purple Wormholes

Purple wormholes take you to the sky above a structure in your own world. There's no Pokémon waiting here, but more rings lead to rarer
structures:

| Rings | Where you'll go |
|---|---|
| None | Villages and Cobblemon's structures |
| 1 | Minecraft's structures, and taverns from Dungeons and Taverns |
| 2 | Larger Dungeons and Taverns structures, and Legendary Monuments without a Legendary Pokémon |
| 3 | Legendary Monuments shrines, and the End Castle from Dungeons and Taverns |

Dungeons and Taverns and Legendary Monuments structures require those mods to be installed. If there's nothing nearby for that many
rings, you'll be taken to a structure from a lower one.

You'll need to be riding your Solgaleo, Lunala or fused Necrozma to use the wormhole home from here.

## Waystones And Lodestones

You can travel to your activated waystones and named lodestones in style via the Ultra Warp Ride.

1. Fly into the air on Solgaleo, Lunala or a fused form of Necrozma.
2. Press the comma key, then fly into the wormhole.
3. Each destination has its own wormhole. Fly into the one you want to visit. Closer ones appear first, so you'll need to fly longer for ones that
   are far away.

Waystones require the Waystones mod. Lodestones can be named by renaming one in an anvil before placing it down, and every player on the
server is able to travel to it.

There's a green wormhole after the last destination, which takes you somewhere far away in your world.
