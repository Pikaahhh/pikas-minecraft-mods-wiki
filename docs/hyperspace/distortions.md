# Spatial Distortions

Hyperspace can be accessed through Spatial Distortions across the Overworld. They look like a glowing hole in the side of a wall.

![A Spatial Distortion, with its stars and types above it](../assets/img/distortion.jpg)

## Finding One

Distortions appear on cliffs, hillsides and buildings in the Overworld, at sea level or higher. They won't appear in caves, ravines
or other dimensions.

They'll be around 64 to 160 blocks away from you, with new ones appearing as you explore. Each one lasts for an hour before disappearing,
and can only be opened once.

!!! tip "Tip"
    These are a lot easier to find with Xaero's Minimap & World Map, JourneyMap or Diorama installed, as distortions show up on
    your [maps](#maps).

??? note "What counts as a wall?"
    A distortion needs a solid wall that's at least 3x3 blocks (leaves don't count), with a clear 3x3 space in front of it on
    solid, dry ground. They also can't be within 32 blocks of a player when they appear, or within 48 blocks of another
    distortion.

    Depending on the area, each player has 1 or 2 of them within 192 blocks. You can change this with the
    `maxDistortionsPerPlayer` [gamerule](../commands.md#gamerules), and how long they last with `distortionLifeTime`.

To prevent distortions from appearing near your base, turn on the `distortionAvoidBases` [gamerule](../commands.md#gamerules).

## Stars And Types

Look at a distortion from within 7 blocks to see its star rating and types.

**Stars** change how strong the Pokémon are. Higher star distortions allow for better encounters and loot, but use up your donut's
time quicker. The odds of finding each one depend on your [mode](../modes.md):

| Stars | Standard | Progression |
|---|---|---|
| ★ | 28% | 35% |
| ★★ | 26% | 28% |
| ★★★ | 22% | 20% |
| ★★★★ | 16% | 12% |
| ★★★★★ | 8% | 5% |

**Types** change which Pokémon you'll encounter inside. A distortion can have up to 3 types based on the biome it's in. If the biome
doesn't have enough types, the rest are random.

| Biome | Types |
|---|---|
| Plains | Normal, Electric |
| Forests, Taigas | Grass, Bug |
| Jungles | Bug, Grass |
| Cherry Groves, Meadows, Flower Forests, Sunflower Plains | Fairy, Grass |
| Dark Forests and other spooky biomes | Ghost, Dark |
| Savannas | Normal, Fire |
| Deserts | Ground, Fire |
| Badlands | Ground, Rock |
| Jagged Peaks and other mountain peaks | Dragon, Flying |
| Windswept biomes | Flying, Fighting |
| Stony biomes (including Stony Peaks) | Rock, Steel |
| Snowy biomes (including Frozen Peaks and Ice Spikes, but not Groves) | Ice |
| Beaches (including Snowy Beaches) | Water, Ground |
| Rivers (including Frozen Rivers) | Water, Normal |
| Oceans (including Frozen Oceans) | Water |
| Swamps | Poison, Water |
| Mushroom Fields | Psychic, Fairy |
| Anything else | Normal, Grass |

## Opening One

Distortions can be opened with Distortion Splicers or Hoopa. You'll need to be within 8 blocks of the distortion for both.

### With Distortion Splicers

Early on, you'll use these to access Hyperspace, as Hoopa won't be available right away.

1. Craft Distortion Splicers. The two gems used are Cobblemon's Psychic Gem and Dark Gem.
2. Use them near a distortion to cut it open.
3. Walk into the portal.

<!-- recipe-start: distortion_splicer -->
<div class="mc-recipe" markdown>

![Distortion Splicer recipe](../assets/recipes/distortion_splicer.png){ .mc-recipe__img width="399" }
<span class="mc-slot" style="left:33.83%;top:12.68%;width:12.03%;height:22.54%" data-tip="tips/end_rod.png" aria-label="End Rod"></span><span class="mc-slot" style="left:6.77%;top:38.03%;width:12.03%;height:22.54%" data-tip="tips/psychic_gem.png" aria-label="Psychic Gem"></span><span class="mc-slot" style="left:20.30%;top:38.03%;width:12.03%;height:22.54%" data-tip="tips/end_stone.png" aria-label="End Stone"></span><span class="mc-slot" style="left:6.77%;top:63.38%;width:12.03%;height:22.54%" data-tip="tips/diamond.png" aria-label="Diamond"></span><span class="mc-slot" style="left:20.30%;top:63.38%;width:12.03%;height:22.54%" data-tip="tips/dark_gem.png" aria-label="Dark Gem"></span><span class="mc-slot" style="left:74.44%;top:32.39%;width:18.05%;height:33.80%" data-tip="tips/distortion_splicer.png" aria-label="Distortion Splicer"></span>

</div>
<!-- recipe-end: distortion_splicer -->

Distortion Splicers can be used 4 times before breaking. Each use has a 5% chance of taking you to
[Hoopa Unbound](../bosses/hoopa-unbound.md) instead of a normal trip. On Standard, it's guaranteed if you go 12 uses without finding it, until you've beaten it once.

!!! warning "Warning"
    Distortion Splicers set a random amount of time inside Hyperspace between 90 seconds and 5 minutes, with the timer only showing
    "???". If you don't leave quick enough, you'll lose half of your max health and each piece of armour you're wearing loses 35%
    of its durability. This can break your armour.

### With Hoopa

![Hoopa about to eat a donut](../assets/img/hoopa-donut.jpg){ loading=lazy }

Donuts can be fed to Hoopa to open distortions with different effects and an increased duration. Hoopa is obtained by beating
[Hoopa Unbound](../bosses/hoopa-unbound.md). It needs to be in its regular form, as Hoopa Unbound can't be fed.

1. Cook a [donut](donuts.md).
2. Send out your Hoopa near a distortion and right-click it with the donut. If Hoopa is still in your party or PC, you can
   right-click while holding the donut and it'll be sent out for you. It returns to your party or PC afterwards.
3. Hoopa eats the donut, then opens the distortion by throwing its ring at it.
4. Walk into the portal.

![Hoopa throwing its ring at the distortion](../assets/img/hoopa-ring.jpg){ loading=lazy }

<!-- recipe-start: plain_donut -->
<div class="mc-recipe" markdown>

![Plain Donut recipe](../assets/recipes/plain_donut.png){ .mc-recipe__img width="480" }
<span class="mc-slot" style="left:14.37%;top:10.96%;width:10.00%;height:21.92%" data-tip="tips/wheat.png" aria-label="Wheat"></span><span class="mc-slot" style="left:25.62%;top:10.96%;width:10.00%;height:21.92%" data-tip="tips/wheat.png" aria-label="Wheat"></span><span class="mc-slot" style="left:36.88%;top:10.96%;width:10.00%;height:21.92%" data-tip="tips/egg.png" aria-label="Egg"></span><span class="mc-slot" style="left:14.37%;top:35.62%;width:10.00%;height:21.92%" data-tip="tips/sugar.png" aria-label="Sugar"></span><span class="mc-slot" style="left:71.25%;top:56.16%;width:15.00%;height:32.88%" data-tip="tips/plain_donut.png" aria-label="Plain Donut"></span>

</div>
<!-- recipe-end: plain_donut -->

<!-- recipe-start: berry_donut -->
<div class="mc-recipe mc-anim" markdown>

<div class="mc-frame" markdown>

![Berry donut recipe](../assets/recipes/berry_donut_1.png){ .mc-recipe__img width="480" }
<span class="mc-slot" style="left:14.37%;top:10.96%;width:10.00%;height:21.92%" data-tip="tips/pecha_berry.png" aria-label="Pecha Berry"></span><span class="mc-slot" style="left:25.62%;top:10.96%;width:10.00%;height:21.92%" data-tip="tips/pecha_berry.png" aria-label="Pecha Berry"></span><span class="mc-slot" style="left:36.88%;top:10.96%;width:10.00%;height:21.92%" data-tip="tips/pecha_berry.png" aria-label="Pecha Berry"></span><span class="mc-slot" style="left:14.37%;top:35.62%;width:10.00%;height:21.92%" data-tip="tips/pecha_berry.png" aria-label="Pecha Berry"></span><span class="mc-slot" style="left:25.62%;top:35.62%;width:10.00%;height:21.92%" data-tip="tips/plain_donut.png" aria-label="Plain Donut"></span><span class="mc-slot" style="left:36.88%;top:35.62%;width:10.00%;height:21.92%" data-tip="tips/pecha_berry.png" aria-label="Pecha Berry"></span><span class="mc-slot" style="left:14.37%;top:60.27%;width:10.00%;height:21.92%" data-tip="tips/pecha_berry.png" aria-label="Pecha Berry"></span><span class="mc-slot" style="left:25.62%;top:60.27%;width:10.00%;height:21.92%" data-tip="tips/pecha_berry.png" aria-label="Pecha Berry"></span><span class="mc-slot" style="left:36.88%;top:60.27%;width:10.00%;height:21.92%" data-tip="tips/pecha_berry.png" aria-label="Pecha Berry"></span><span class="mc-slot" style="left:71.25%;top:56.16%;width:15.00%;height:32.88%" data-tip="tips/pecha_berry_meringue_donut.png" aria-label="Pecha Berry Meringue Donut"></span>

</div>

<div class="mc-frame" markdown>

![Berry donut recipe](../assets/recipes/berry_donut_2.png){ .mc-recipe__img width="480" }
<span class="mc-slot" style="left:14.37%;top:10.96%;width:10.00%;height:21.92%" data-tip="tips/cheri_berry.png" aria-label="Cheri Berry"></span><span class="mc-slot" style="left:25.62%;top:10.96%;width:10.00%;height:21.92%" data-tip="tips/cheri_berry.png" aria-label="Cheri Berry"></span><span class="mc-slot" style="left:36.88%;top:10.96%;width:10.00%;height:21.92%" data-tip="tips/cheri_berry.png" aria-label="Cheri Berry"></span><span class="mc-slot" style="left:14.37%;top:35.62%;width:10.00%;height:21.92%" data-tip="tips/cheri_berry.png" aria-label="Cheri Berry"></span><span class="mc-slot" style="left:25.62%;top:35.62%;width:10.00%;height:21.92%" data-tip="tips/plain_donut.png" aria-label="Plain Donut"></span><span class="mc-slot" style="left:36.88%;top:35.62%;width:10.00%;height:21.92%" data-tip="tips/cheri_berry.png" aria-label="Cheri Berry"></span><span class="mc-slot" style="left:14.37%;top:60.27%;width:10.00%;height:21.92%" data-tip="tips/tamato_berry.png" aria-label="Tamato Berry"></span><span class="mc-slot" style="left:25.62%;top:60.27%;width:10.00%;height:21.92%" data-tip="tips/tamato_berry.png" aria-label="Tamato Berry"></span><span class="mc-slot" style="left:36.88%;top:60.27%;width:10.00%;height:21.92%" data-tip="tips/tamato_berry.png" aria-label="Tamato Berry"></span><span class="mc-slot" style="left:71.25%;top:56.16%;width:15.00%;height:32.88%" data-tip="tips/cheri_berry_curry_donut_star.png" aria-label="Cheri Berry Curry Donut ★"></span>

</div>

<div class="mc-frame" markdown>

![Berry donut recipe](../assets/recipes/berry_donut_3.png){ .mc-recipe__img width="480" }
<span class="mc-slot" style="left:14.37%;top:10.96%;width:10.00%;height:21.92%" data-tip="tips/roseli_berry.png" aria-label="Roseli Berry"></span><span class="mc-slot" style="left:25.62%;top:10.96%;width:10.00%;height:21.92%" data-tip="tips/roseli_berry.png" aria-label="Roseli Berry"></span><span class="mc-slot" style="left:36.88%;top:10.96%;width:10.00%;height:21.92%" data-tip="tips/roseli_berry.png" aria-label="Roseli Berry"></span><span class="mc-slot" style="left:14.37%;top:35.62%;width:10.00%;height:21.92%" data-tip="tips/roseli_berry.png" aria-label="Roseli Berry"></span><span class="mc-slot" style="left:25.62%;top:35.62%;width:10.00%;height:21.92%" data-tip="tips/plain_donut.png" aria-label="Plain Donut"></span><span class="mc-slot" style="left:36.88%;top:35.62%;width:10.00%;height:21.92%" data-tip="tips/roseli_berry.png" aria-label="Roseli Berry"></span><span class="mc-slot" style="left:14.37%;top:60.27%;width:10.00%;height:21.92%" data-tip="tips/roseli_berry.png" aria-label="Roseli Berry"></span><span class="mc-slot" style="left:25.62%;top:60.27%;width:10.00%;height:21.92%" data-tip="tips/roseli_berry.png" aria-label="Roseli Berry"></span><span class="mc-slot" style="left:36.88%;top:60.27%;width:10.00%;height:21.92%" data-tip="tips/roseli_berry.png" aria-label="Roseli Berry"></span><span class="mc-slot" style="left:71.25%;top:56.16%;width:15.00%;height:32.88%" data-tip="tips/roseli_berry_meringue_donut_starstar.png" aria-label="Roseli Berry Meringue Donut ★★"></span>

</div>

<div class="mc-frame" markdown>

![Berry donut recipe](../assets/recipes/berry_donut_4.png){ .mc-recipe__img width="480" }
<span class="mc-slot" style="left:14.37%;top:10.96%;width:10.00%;height:21.92%" data-tip="tips/aspear_berry.png" aria-label="Aspear Berry"></span><span class="mc-slot" style="left:25.62%;top:10.96%;width:10.00%;height:21.92%" data-tip="tips/aspear_berry.png" aria-label="Aspear Berry"></span><span class="mc-slot" style="left:36.88%;top:10.96%;width:10.00%;height:21.92%" data-tip="tips/aspear_berry.png" aria-label="Aspear Berry"></span><span class="mc-slot" style="left:14.37%;top:35.62%;width:10.00%;height:21.92%" data-tip="tips/aspear_berry.png" aria-label="Aspear Berry"></span><span class="mc-slot" style="left:25.62%;top:35.62%;width:10.00%;height:21.92%" data-tip="tips/plain_donut.png" aria-label="Plain Donut"></span><span class="mc-slot" style="left:36.88%;top:35.62%;width:10.00%;height:21.92%" data-tip="tips/rawst_berry.png" aria-label="Rawst Berry"></span><span class="mc-slot" style="left:14.37%;top:60.27%;width:10.00%;height:21.92%" data-tip="tips/rawst_berry.png" aria-label="Rawst Berry"></span><span class="mc-slot" style="left:25.62%;top:60.27%;width:10.00%;height:21.92%" data-tip="tips/rawst_berry.png" aria-label="Rawst Berry"></span><span class="mc-slot" style="left:36.88%;top:60.27%;width:10.00%;height:21.92%" data-tip="tips/rawst_berry.png" aria-label="Rawst Berry"></span><span class="mc-slot" style="left:71.25%;top:56.16%;width:15.00%;height:32.88%" data-tip="tips/aspear_berry_rainbow_donut.png" aria-label="Aspear Berry Rainbow Donut"></span>

</div>

<div class="mc-frame" markdown>

![Berry donut recipe](../assets/recipes/berry_donut_5.png){ .mc-recipe__img width="480" }
<span class="mc-slot" style="left:14.37%;top:10.96%;width:10.00%;height:21.92%" data-tip="tips/chesto_berry.png" aria-label="Chesto Berry"></span><span class="mc-slot" style="left:25.62%;top:10.96%;width:10.00%;height:21.92%" data-tip="tips/chesto_berry.png" aria-label="Chesto Berry"></span><span class="mc-slot" style="left:36.88%;top:10.96%;width:10.00%;height:21.92%" data-tip="tips/chesto_berry.png" aria-label="Chesto Berry"></span><span class="mc-slot" style="left:14.37%;top:35.62%;width:10.00%;height:21.92%" data-tip="tips/chesto_berry.png" aria-label="Chesto Berry"></span><span class="mc-slot" style="left:25.62%;top:35.62%;width:10.00%;height:21.92%" data-tip="tips/plain_donut.png" aria-label="Plain Donut"></span><span class="mc-slot" style="left:36.88%;top:35.62%;width:10.00%;height:21.92%" data-tip="tips/chesto_berry.png" aria-label="Chesto Berry"></span><span class="mc-slot" style="left:14.37%;top:60.27%;width:10.00%;height:21.92%" data-tip="tips/chesto_berry.png" aria-label="Chesto Berry"></span><span class="mc-slot" style="left:25.62%;top:60.27%;width:10.00%;height:21.92%" data-tip="tips/oran_berry.png" aria-label="Oran Berry"></span><span class="mc-slot" style="left:36.88%;top:60.27%;width:10.00%;height:21.92%" data-tip="tips/oran_berry.png" aria-label="Oran Berry"></span><span class="mc-slot" style="left:71.25%;top:56.16%;width:15.00%;height:32.88%" data-tip="tips/chesto_berry_cream_donut_star.png" aria-label="Chesto Berry Cream Donut ★"></span>

</div>

<div class="mc-frame" markdown>

![Berry donut recipe](../assets/recipes/berry_donut_6.png){ .mc-recipe__img width="480" }
<span class="mc-slot" style="left:14.37%;top:10.96%;width:10.00%;height:21.92%" data-tip="tips/hyper_roseli_berry.png" aria-label="Hyper Roseli Berry"></span><span class="mc-slot" style="left:25.62%;top:10.96%;width:10.00%;height:21.92%" data-tip="tips/hyper_roseli_berry.png" aria-label="Hyper Roseli Berry"></span><span class="mc-slot" style="left:36.88%;top:10.96%;width:10.00%;height:21.92%" data-tip="tips/hyper_roseli_berry.png" aria-label="Hyper Roseli Berry"></span><span class="mc-slot" style="left:14.37%;top:35.62%;width:10.00%;height:21.92%" data-tip="tips/pecha_berry.png" aria-label="Pecha Berry"></span><span class="mc-slot" style="left:25.62%;top:35.62%;width:10.00%;height:21.92%" data-tip="tips/plain_donut.png" aria-label="Plain Donut"></span><span class="mc-slot" style="left:36.88%;top:35.62%;width:10.00%;height:21.92%" data-tip="tips/pecha_berry.png" aria-label="Pecha Berry"></span><span class="mc-slot" style="left:71.25%;top:56.16%;width:15.00%;height:32.88%" data-tip="tips/hyper_roseli_berry_meringue_donut_starstarstar.png" aria-label="Hyper Roseli Berry Meringue Donut ★★★"></span>

</div>

<div class="mc-frame" markdown>

![Berry donut recipe](../assets/recipes/berry_donut_7.png){ .mc-recipe__img width="480" }
<span class="mc-slot" style="left:14.37%;top:10.96%;width:10.00%;height:21.92%" data-tip="tips/hyper_occa_berry.png" aria-label="Hyper Occa Berry"></span><span class="mc-slot" style="left:25.62%;top:10.96%;width:10.00%;height:21.92%" data-tip="tips/hyper_occa_berry.png" aria-label="Hyper Occa Berry"></span><span class="mc-slot" style="left:36.88%;top:10.96%;width:10.00%;height:21.92%" data-tip="tips/hyper_occa_berry.png" aria-label="Hyper Occa Berry"></span><span class="mc-slot" style="left:14.37%;top:35.62%;width:10.00%;height:21.92%" data-tip="tips/hyper_occa_berry.png" aria-label="Hyper Occa Berry"></span><span class="mc-slot" style="left:25.62%;top:35.62%;width:10.00%;height:21.92%" data-tip="tips/plain_donut.png" aria-label="Plain Donut"></span><span class="mc-slot" style="left:36.88%;top:35.62%;width:10.00%;height:21.92%" data-tip="tips/cheri_berry.png" aria-label="Cheri Berry"></span><span class="mc-slot" style="left:14.37%;top:60.27%;width:10.00%;height:21.92%" data-tip="tips/cheri_berry.png" aria-label="Cheri Berry"></span><span class="mc-slot" style="left:25.62%;top:60.27%;width:10.00%;height:21.92%" data-tip="tips/cheri_berry.png" aria-label="Cheri Berry"></span><span class="mc-slot" style="left:36.88%;top:60.27%;width:10.00%;height:21.92%" data-tip="tips/cheri_berry.png" aria-label="Cheri Berry"></span><span class="mc-slot" style="left:71.25%;top:56.16%;width:15.00%;height:32.88%" data-tip="tips/hyper_occa_berry_curry_donut_starstarstar.png" aria-label="Hyper Occa Berry Curry Donut ★★★"></span>

</div>

</div>
<!-- recipe-end: berry_donut -->

Unlike Distortion Splicers, donuts show you how much time you have left and there's no penalty for running out of it. Better donuts
also give you Flavor Powers. You can learn more about donuts [here](donuts.md).

## The Portal

![An open portal with a timer above it](../assets/img/portal.jpg){ loading=lazy }

Opened distortions remain open for 15 seconds. Any friends who enter in time will join you in the same
Hyperspace. The timer starts once the first player enters.

### If It Won't Open

| Message | What's wrong |
|---|---|
| There isn't a Spatial Distortion nearby... | You're too far away. You need to be within 8 blocks of it, and within 6 blocks up or down. |
| You need a Hoopa in your party or PC to feed it a donut here. | You don't have a Hoopa in its regular form. One that's in a pasture can't be used either. |
| The distortion needs solid ground to open on! | There's nothing solid underneath the portal. |
| Something is in the way of the distortion! | There are blocks where the portal needs to open. |
| Hyperspace is full right now, try again soon! | All 64 islands on the server are being used. |

Your donut isn't used up if any of these messages appear.

## Maps

Distortions show up on your maps if you have Xaero's Minimap, Xaero's World Map, JourneyMap or Diorama installed. Hovering over one on the
world map shows its stars, types and the Pokémon inside. Pokémon you haven't seen yet appear as a silhouette.
