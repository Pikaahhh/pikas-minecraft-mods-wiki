# How Boss Fights Work

H&W has 2 boss fights, one in Hyperspace and one in Ultra Space. You'll probably want to bring a few friends, as up to 4 players can
join in.

<div class="hw-features" markdown>

<div class="hw-feature mon" markdown>

![Hoopa Unbound](../assets/mons/hoopa_unbound.png){ loading=lazy }

[Hoopa Unbound](hoopa-unbound.md) can appear when using a Distortion Splicer.

</div>

<div class="hw-feature mon" markdown>

![Ultra Necrozma](../assets/mons/necrozma_ultra.png){ loading=lazy }

[Necrozma](necrozma.md) can be found at the top of the Megalo Tower, accessed through white wormholes.

</div>

</div>

## Starting A Fight

Right-click the boss to ready up. Once every player there is ready, you'll be moved in front of the boss and the battle begins at the same time for
everyone.

You'll need at least one Pokémon that hasn't fainted, and can't be in another battle. Players without one don't hold up the fight.

Up to 4 players can battle, so if there are more of you it'll be the first 4 to ready up. Nobody can join after the fight starts.

## Fighting Together

![Hoopa Unbound in the middle of a battle](../assets/img/hoopa-fight.jpg){ loading=lazy }

- **HP** is shared between every player's battle. Bosses have 10x their normal HP for each player, so a group of 4 is up against 40x.
- **Turns** play out once every player has selected a move.
- **Attacks** from the boss happen once each turn, targeting the Pokémon they'd deal the most damage to. Moves like Earthquake hit
  every player.
- **Stats** start with a +1 to the boss's highest stat.
- **Allies** and their HP are shown during the fight, so you can see how everyone's doing.

Bosses also have different phases based on their HP.

## Banned Moves

These moves are banned to keep the fights challenging:

Fissure, Sheer Cold, Guillotine, Horn Drill, Endeavor, Pain Split, Final Gambit, Super Fang, Nature's Madness, Ruination,
Guardian of Alola, Destiny Bond and Perish Song.

One-hit KO moves from other mods are banned as well.

## Catching It

The boss is beaten once it reaches 1 HP. Every player who fought then gets their own copy to catch, which can't break out of any Poké Ball. You'll
still get one if all of your Pokémon fainted, as long as you stayed until the end. Players who only watched don't.

This can be turned off with *Catch Beaten Bosses* in the [settings](../settings.md#legendaries).

## Hard Mode

Hard mode is used when the first player to ready up has already beaten that boss. The boss is Level 100, holds an item that strengthens its Psychic moves, and starts with a +1 to **all** of its stats.

To have it on for every Hoopa Unbound and Necrozma fight, use the `enableHardBossMode` [gamerule](../commands.md#gamerules).

## Bad Luck Protection

If you go 12 tries without finding a boss, your next one is guaranteed. This no longer applies after beating it for the first time.

- **Hoopa Unbound** counts each distortion opened with a Distortion Splicer. It can't replace one with a Legendary or Mega Evolved Pokémon,
  so it'll be the next one instead.
- **Necrozma** counts each white wormhole you fly into. Passengers aren't counted.

This doesn't apply to [Progression](../modes.md). You can change the number of tries in the
[settings](../settings.md#bosses).

## Making Your Own

You can add your own bosses or customise these ones using a [datapack](../datapacks/boss-fights.md).
