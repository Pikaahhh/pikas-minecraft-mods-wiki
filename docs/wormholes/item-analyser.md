# Wormhole Machine

The Wormhole Machine lets you create wormholes on demand. These differ from the ones found in Ultra Space, as they only summon
Pokémon. This is also how you'll obtain Cosmog.

![Altaria flying out of a wormhole behind the machine](../assets/img/machine-summon.jpg)

## Building It

The machine is made by putting a Data Monitor on top of an Item Analyser. These are Cobblemon's own Data Monitor and Fossil Analyzer, so
you might already have both if you've been reviving fossils.

1. Place down an Item Analyser.
2. Put a Data Monitor on top of it.
3. Make sure there's open space behind it. The wormhole appears above that spot, about 5 blocks from the back of the monitor.

<!-- recipe-start: item_analyser -->
<div class="mc-recipe" markdown>

![Item Analyser recipe](../assets/recipes/item_analyser.png){ .mc-recipe__img width="399" }
<span class="mc-slot" style="left:6.77%;top:12.68%;width:12.03%;height:22.54%" data-tip="tips/cobbled_deepslate.png" aria-label="Cobbled Deepslate"></span><span class="mc-slot" style="left:20.30%;top:12.68%;width:12.03%;height:22.54%" data-tip="tips/amethyst_shard.png" aria-label="Amethyst Shard"></span><span class="mc-slot" style="left:33.83%;top:12.68%;width:12.03%;height:22.54%" data-tip="tips/cobbled_deepslate.png" aria-label="Cobbled Deepslate"></span><span class="mc-slot" style="left:6.77%;top:38.03%;width:12.03%;height:22.54%" data-tip="tips/iron_ingot.png" aria-label="Iron Ingot"></span><span class="mc-slot" style="left:20.30%;top:38.03%;width:12.03%;height:22.54%" data-tip="tips/glass.png" aria-label="Glass"></span><span class="mc-slot" style="left:33.83%;top:38.03%;width:12.03%;height:22.54%" data-tip="tips/iron_ingot.png" aria-label="Iron Ingot"></span><span class="mc-slot" style="left:6.77%;top:63.38%;width:12.03%;height:22.54%" data-tip="tips/cobbled_deepslate.png" aria-label="Cobbled Deepslate"></span><span class="mc-slot" style="left:20.30%;top:63.38%;width:12.03%;height:22.54%" data-tip="tips/redstone_dust.png" aria-label="Redstone Dust"></span><span class="mc-slot" style="left:33.83%;top:63.38%;width:12.03%;height:22.54%" data-tip="tips/cobbled_deepslate.png" aria-label="Cobbled Deepslate"></span><span class="mc-slot" style="left:74.44%;top:32.39%;width:18.05%;height:33.80%" data-tip="tips/item_analyser.png" aria-label="Item Analyser"></span>

</div>
<!-- recipe-end: item_analyser -->

<!-- recipe-start: data_monitor -->
<div class="mc-recipe" markdown>

![Data Monitor recipe](../assets/recipes/data_monitor.png){ .mc-recipe__img width="399" }
<span class="mc-slot" style="left:6.77%;top:12.68%;width:12.03%;height:22.54%" data-tip="tips/iron_ingot.png" aria-label="Iron Ingot"></span><span class="mc-slot" style="left:20.30%;top:12.68%;width:12.03%;height:22.54%" data-tip="tips/iron_ingot.png" aria-label="Iron Ingot"></span><span class="mc-slot" style="left:33.83%;top:12.68%;width:12.03%;height:22.54%" data-tip="tips/iron_ingot.png" aria-label="Iron Ingot"></span><span class="mc-slot" style="left:6.77%;top:38.03%;width:12.03%;height:22.54%" data-tip="tips/copper_ingot.png" aria-label="Copper Ingot"></span><span class="mc-slot" style="left:20.30%;top:38.03%;width:12.03%;height:22.54%" data-tip="tips/glass.png" aria-label="Glass"></span><span class="mc-slot" style="left:33.83%;top:38.03%;width:12.03%;height:22.54%" data-tip="tips/copper_ingot.png" aria-label="Copper Ingot"></span><span class="mc-slot" style="left:6.77%;top:63.38%;width:12.03%;height:22.54%" data-tip="tips/iron_ingot.png" aria-label="Iron Ingot"></span><span class="mc-slot" style="left:20.30%;top:63.38%;width:12.03%;height:22.54%" data-tip="tips/redstone_torch.png" aria-label="Redstone Torch"></span><span class="mc-slot" style="left:33.83%;top:63.38%;width:12.03%;height:22.54%" data-tip="tips/iron_ingot.png" aria-label="Iron Ingot"></span><span class="mc-slot" style="left:74.44%;top:32.39%;width:18.05%;height:33.80%" data-tip="tips/data_monitor.png" aria-label="Data Monitor"></span>

</div>
<!-- recipe-end: data_monitor -->

![The finished machine with a Fire Gem and Blaze Powder in it](../assets/img/machine.jpg){ loading=lazy }

## Using It

### 1. Insert Your Items

Right-click the Item Analyser with each item to insert it. Right-clicking with an empty hand takes them back out.

| Items | What you'll get |
|---|---|
| Any type gem and Blaze Powder | A Level 60 Pokémon that matches the gem's type |
| A Jar of Cosmic Energy and a Golden Apple | A Level 5 Cosmog. The Empty Jar is returned to you. |

You can learn how to fill a jar [here](ultra-warp-ride.md#cosmic-jar).

### 2. Charge It Up

![Thunderbolt charging the Data Monitor](../assets/img/machine-thunderbolt.jpg){ loading=lazy }

The machine is powered by Electric type moves. Send out a Pokémon that knows one and use it on the Data Monitor with a
[Quick Battle](../hyperspace/quick-battles.md). The screen lights up once it's charged.

!!! warning "Warning"
    Moves can break the Data Monitor, with stronger moves being more likely to break it. Thunder Shock has a 27% chance and Thunderbolt
    has a 60% chance. Moves that aren't Electric type always break it.

A Damaged Data Monitor can be repaired by surrounding it with 8 Iron Ingots in a crafting table. You can also prevent moves from
breaking them with the `moveBreaksMonitor` [gamerule](../commands.md#gamerules).

### 3. Activate It

Right-click the Data Monitor's screen to open the wormhole. The machine stays charged until you use it.

The machine overheats afterwards and can't be used again for 5 minutes, or 30 seconds if it used a [battery](#batteries). To see how long
is left, insert your next items and right-click the screen.

## Batteries

Cobblemon's Cell Batteries allow you to summon multiple Pokémon without charging the machine each time.

1. Right-click the Data Monitor with a Cell Battery to place it inside. It can hold up to 10.
2. Use an Electric type move on the Data Monitor. This charges every battery inside.
3. Use the machine as normal. Each Pokémon you summon uses up 1 battery.

Batteries reduce the machine's cooldown from 5 minutes to 30 seconds. You'll still need to insert new items each time.

You can add more batteries at any time, but they need to be charged with another Electric type move before they can be used.

!!! warning "Warning"
    Every battery used permanently adds 5% to the chance of that Data Monitor breaking when it's hit by a move, up to 90%. For example,
    Thunder Shock has a 27% chance on a new Data Monitor, and a 77% chance after 10 batteries have been used.

    Any batteries left inside are lost if the Data Monitor breaks or is mined. Placing it again resets its chance of breaking.

## What You Can Get

Pokémon are pulled from the regular Pokémon in the red, green, yellow and blue [wormholes](ultra-space.md). They're always at least average size.
Legendary Pokémon and Ultra Beasts can't be summoned with gems.

Anyone can battle or catch what you summon, unlike the Pokémon in Ultra Space.

Each one has a 1 in 100 chance of being shiny. Cosmog uses Cobblemon's normal shiny odds instead.

You can customise which Pokémon are available using a [datapack](../datapacks/wormhole-pools.md#the-wormhole-machine), or turn off
*Cosmog Summon* in the [settings](../settings.md).
