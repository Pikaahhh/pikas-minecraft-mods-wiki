# Ultra Warp Ride

The Ultra Warp Ride from Pokémon Ultra Sun & Ultra Moon lets you travel through Ultra Space and visit the homes of different Ultra
Beasts and other Pokémon.

![Flying through the Ultra Warp Ride](../assets/img/warp-ride.jpg)

## What You'll Need

The Ultra Warp Ride can only be started while riding one of these Pokémon:

<div class="mons">
<figure><img src="../../assets/mons/solgaleo.png" alt="Solgaleo" loading="lazy"><figcaption>Solgaleo</figcaption></figure>
<figure><img src="../../assets/mons/lunala.png" alt="Lunala" loading="lazy"><figcaption>Lunala</figcaption></figure>
<figure><img src="../../assets/mons/necrozma_dusk.png" alt="Dusk Mane Necrozma" loading="lazy"><figcaption>Dusk Mane Necrozma</figcaption></figure>
<figure><img src="../../assets/mons/necrozma_dawn.png" alt="Dawn Wings Necrozma" loading="lazy"><figcaption>Dawn Wings Necrozma</figcaption></figure>
</div>

You can evolve your own from a Cosmog, which is summoned with the [Wormhole Machine](item-analyser.md).

## Opening A Wormhole

![An open wormhole](../assets/img/wormhole-open.jpg){ loading=lazy }

1. Ride your Pokémon and fly into the air. This won't work if you're touching the ground or water.
2. Press V. Your Pokémon roars and opens a wormhole in front of you.
3. Fly into the wormhole. It only stays open for 10 seconds.

Players riding with you come along too. Solgaleo has room for 4 players in total.

Pressing the comma key instead lets you travel to your activated waystones. You can learn more about that
[here](ultra-space.md#waystones-and-lodestones).

!!! note "Note"
    There's a cooldown of 2 minutes and 30 seconds from when your ride started before you can open another wormhole. This can be
    changed with the `wormholeCooldown` [gamerule](../commands.md#gamerules). Wormholes can't be opened inside Hyperspace.

## Steering

![Solgaleo leaning into a turn](../assets/img/ride-steer.jpg){ loading=lazy }

Use W, A, S and D to steer. The distance you've travelled is shown in light-years on the top right of your screen.

**Stamina** is shown at the bottom of the screen and slowly drains during the ride. Once it runs out, you'll be pulled into the next
wormhole.

**Golden rings** restore some of your stamina and give you a burst of speed. Each ring also slightly increases your speed for the rest
of the ride, though your stamina drains faster as well.

Rings become less common after 2,000 light-years, with only a few appearing past 5,000. There's no limit to how far you can travel.

Wormholes appear around every 210 light-years. When you find one you want to enter, you simply need to fly into it.

## Wormhole Colours

The colour of a wormhole changes where it takes you. You can learn more about each place [here](ultra-space.md).

| Colour | Where it goes | Appears |
|---|---|---|
| <span class="dot" style="--c:#e8413c"></span>Red | Cliff World | From the start |
| <span class="dot" style="--c:#4cc84a"></span>Green | Crag World | From the start |
| <span class="dot" style="--c:#f2cf3a"></span>Yellow | Cave World | From the start |
| <span class="dot" style="--c:#4aa3f0"></span>Blue | Water World | From the start |
| <span class="dot" style="--c:#a85ce0"></span>Purple | Above a structure in your world | After 2,000 light-years |
| <span class="dot" style="--c:#ffffff"></span>White | An Ultra Beast's world | After 4,500 light-years |

White wormholes become more common the further you travel:

| Light-years | Chance of a white wormhole |
|---|---|
| 4,500 | 12.5% |
| 10,000 | 25% |
| 20,000 | 37.5% |
| 30,000 | 50% |

Purple wormholes make up around 1 in 10 of the others once they start appearing. The rest are split evenly between red, green, yellow
and blue.

If you're on [Progression](../modes.md), white wormholes are more likely to take you to Ultra Beasts you haven't beaten yet.

## Rings Around Wormholes

Wormholes can have up to 3 rings around them. More rings increase your chances of finding rare and shiny Pokémon. They start appearing
after 1,000 light-years.

| Light-years | No rings | 1 ring | 2 rings | 3 rings |
|---|---|---|---|---|
| Under 1,000 | 100% | - | - | - |
| 1,000 | 78% | 20% | 2% | - |
| 1,500 | 66% | 30% | 4% | - |
| 2,000 | 52% | 40% | 8% | - |
| 2,500 | 33% | 50% | 16% | 1% |
| 3,000 | 32% | 50% | 16% | 2% |
| 3,500 | 31% | 50% | 16% | 3% |
| 4,000 | 30% | 50% | 16% | 4% |
| 4,500 and up | 29% | 50% | 16% | 5% |

Purple wormholes have their own odds. Half of them have no rings, a quarter have 1, and the rest have 2 or 3. They're guaranteed 1 ring
after 7,500 light-years, with another for every 7,500 after that.

You can change how common each colour and ring count is in the [settings](../settings.md#wormhole-rarity). Datapacks can also change the
colours or [add their own wormholes](../datapacks/custom-wormholes.md), while a [resource pack](../resource-packs.md) can change how the ride
looks.

## Cosmic Jar

A jar you're carrying can collect Cosmic Energy, which is used to summon Cosmog.

<!-- recipe-start: empty_jar -->
<div class="mc-recipe" markdown>

![Empty Jar recipe](../assets/recipes/empty_jar.png){ .mc-recipe__img width="399" }
<span class="mc-slot" style="left:20.30%;top:12.68%;width:12.03%;height:22.54%" data-tip="tips/amethyst_shard.png" aria-label="Amethyst Shard"></span><span class="mc-slot" style="left:6.77%;top:38.03%;width:12.03%;height:22.54%" data-tip="tips/glass.png" aria-label="Glass"></span><span class="mc-slot" style="left:33.83%;top:38.03%;width:12.03%;height:22.54%" data-tip="tips/glass.png" aria-label="Glass"></span><span class="mc-slot" style="left:6.77%;top:63.38%;width:12.03%;height:22.54%" data-tip="tips/glass.png" aria-label="Glass"></span><span class="mc-slot" style="left:20.30%;top:63.38%;width:12.03%;height:22.54%" data-tip="tips/glass.png" aria-label="Glass"></span><span class="mc-slot" style="left:33.83%;top:63.38%;width:12.03%;height:22.54%" data-tip="tips/glass.png" aria-label="Glass"></span><span class="mc-slot" style="left:74.44%;top:32.39%;width:18.05%;height:33.80%" data-tip="tips/empty_jar.png" aria-label="Empty Jar"></span>

</div>
<!-- recipe-end: empty_jar -->

Craft an Empty Jar and keep it in your inventory. It has a 10% chance of collecting Cosmic Energy each time you:

- Start a ride.
- Come out of a wormhole.
- Return home.
- Summon a Pokémon with the [Wormhole Machine](item-analyser.md).

The jar is full after collecting energy 4 times. Insert it into the machine with a Golden Apple to summon a Cosmog of your own.

## Getting Stuck

If you get stuck during a ride, use `/wormhole unstuck`. This returns you to where you started and recalls your Pokémon.
