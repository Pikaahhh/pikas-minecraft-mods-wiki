# Inside Hyperspace

![A Hyperspace island](../assets/img/hyperspace.jpg)

Each trip takes you to an island floating in Hyperspace. It's a copy of the land surrounding the distortion you entered, so opening
one next to your house could mean your house is there too.

Chests and other blocks that store items aren't copied. You can choose which other blocks are left out using a
[datapack](../datapacks/index.md#blocks-in-hyperspace).

Blocks can't be broken or placed inside Hyperspace, even in Creative.

## Returning Home

When you're finished with that Hyperspace, you simply need to return to the distortion and walk through it. If you've only just
arrived, you'll need to step away from it first.

You'll also return home if you run out of time, use `/stuck` or log out. Your remaining time is shown above your hotbar.

### Dying In Hyperspace

If you die in Hyperspace, you'll respawn at your spawn point like normal and the distortion you entered will stay open with your
items inside. Its coordinates are sent to you in chat. Once you get close to it, it'll spit out all of your items and close.

There's no time limit, and it'll only open up for the player who died. You can't use it to go back into the same Hyperspace, and any
XP you dropped is lost.

## Levels

Hyperspace has some quirks to it, such as Pokémon levels increasing above Level 100.

| Stars | Wild Pokémon | Pokémon you catch |
|---|---|---|
| ★ | 101 - 120 | 13 - 19 |
| ★★ | 121 - 135 | 15 - 25 |
| ★★★ | 136 - 150 | 20 - 35 |
| ★★★★ | 151 - 165 | 35 - 43 |
| ★★★★★ | 166 - 185 | 50 - 56 |

- **Your own Pokémon** have their levels increased to match. This is temporary and reverts to normal upon exiting. They don't gain
  any EXP while inside.
- **Pokémon you catch** are lowered to the level shown on the right. Legendary Pokémon are always at least Level 80, other than Deoxys,
  Volcanion, Zeraora and Zarude as they're Mythical Pokémon.

## Which Pokémon Spawn

Each trip has 8 different Pokémon based on the distortion's types. The stars change which evolution stages can appear:

- **1 star** has Pokémon that haven't evolved yet, as well as Pokémon that don't evolve.
- **2 stars** has Pokémon that have evolved once, as well as Pokémon that don't evolve.
- **3 stars and up** has fully evolved Pokémon.

| Rarity | How many of the 8 | Chance |
|---|---|---|
| Common | 3 | 60% |
| Uncommon | 2 | 28% |
| Rare | 2 | 10% |
| Ultra-rare | 1 | 2% |

Rarity is based on a Pokémon's base stats, so stronger Pokémon are harder to find.

**Herds** can appear in place of a rare or ultra-rare Pokémon. These have a large alpha leader holding a gem, with 3 to 5 of its
pre-evolutions following it. If it doesn't have any, they'll be the same Pokémon as the leader.

**Alphas** have a 5% chance to spawn. This chance, as well as your shiny chance, can be increased with
[Flavor Powers](donuts.md#flavor-powers).

You can customise which Pokémon are able to spawn using a [datapack](../datapacks/pokemon-tags.md).

## Legendary And Mega Bosses

You'll hear a Pokémon's cry when you enter if there's a special encounter waiting for you.

### Legendary Pokémon

5 star distortions have a 5% chance of having a Legendary Pokémon in the middle of the island. Every player on the trip can catch
their own.

- It's twice its normal size and has double the HP.
- Its ability is Hyperspace Guard, which leaves it on 1 HP instead of being knocked out. Another attack after that will knock it out,
  so make sure to catch it first.
- Other players can't see or battle yours.
- Other Pokémon won't spawn for you until you've dealt with it.

If you're on [Progression](../modes.md), these won't appear until you've beaten Hoopa Unbound. You can turn them off with the
`enableLegendaryHyperspace` [gamerule](../commands.md#gamerules).

??? note "Which Legendary Pokémon can I find?"
    Kyogre, Groudon, Deoxys, Tornadus, Thundurus, Landorus, Zygarde, Volcanion, Tapu Koko, Tapu Lele, Tapu Bulu, Tapu Fini,
    Zeraora, Kubfu, Zarude, Okidogi, Munkidori, Fezandipiti, Ogerpon and Terapagos.

    One that matches your distortion's types is picked if there is one. Kyogre and Groudon appear in their Primal forms, and go back
    to normal after being caught.

### Mega Evolved Pokémon

4 star distortions have a 10% chance of a Mega Evolved Pokémon appearing near you. It's Level 200, twice its normal size, and has
the Hyperspace Mega ability, which doubles its HP.

These can't be caught, but every player in the battle receives its Mega Stone after beating it.

## Tasks

![The task list](../assets/img/tasks.jpg){ loading=lazy width="560" }

Each trip has 3 tasks to complete, which can be found on the top left of your screen. Every player on the trip works towards the same
tasks. These are picked from:

- Defeat 3 Pokémon.
- Catch 3 Pokémon.
- Destroy 3 Hyperspace Poké Balls.
- Quick battle and defeat 5 Pokémon.

Each task rewards every player with an EXP Candy, with bigger ones at higher stars. Completing all 3 spawns a Golden Poké Ball for
each player to pop.

Trips with a Legendary Pokémon only have 1 task instead, which is to catch or defeat it. This rewards every player with an Enchanted
Golden Apple and 3 EXP Candy.

## Floating Poké Balls

![A Floating Poké Ball](../assets/img/ball.jpg){ loading=lazy }

There are 6 Floating Poké Balls scattered across each island. You'll need to send out a Pokémon and use a
[Quick Battle](quick-battles.md) move on them to pop them.

Popping them can reward you with many different [items](../rewards.md), with larger amounts at higher stars. Golden Poké Balls have
even better loot.

They also grant money when popped if you have CobbleDollars installed:

| Stars | Normal | Golden |
|---|---|---|
| ★ | 500 | 2,000 |
| ★★ | 1,000 | 4,000 |
| ★★★ | 1,500 | 6,000 |
| ★★★★ | 2,000 | 8,000 |
| ★★★★★ | 2,500 | 10,000 |

## Music

Hyperspace has its own music, which continues to play during battles. If you have a resource pack that adds battle music, that plays
during battles instead. If you have Reactive Music installed, it's turned down until you leave.
