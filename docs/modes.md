# Modes

H&W has 2 modes that change how you access Legendary Pokémon and Ultra Beasts. Each player selects their own.

![The mode select screen, with Standard on the left and Progression on the right](assets/img/mode-select.jpg)

This screen appears the first time you join a world. Select the mode you want, then press **Confirm**. If you leave without
selecting one, it'll appear again next time you join.

!!! warning "Warning"
    Only operators can change your mode after this.

| | Standard | Progression |
|---|---|---|
| Legendary Pokémon in Hyperspace | From the start | After you beat Hoopa |
| Legendary Pokémon in Ultra Space | From the start | After you beat Necrozma |
| Catching Ultra Beasts | From the start | After you beat Necrozma |
| Ultra Beasts | Normal battles | Minibosses |
| Finding Necrozma | Random, guaranteed after 12 tries until you beat it | After you beat the Ultra Beasts [below](#the-ultra-beasts-youll-need-to-beat) |
| Finding Hoopa | Random, guaranteed after 12 tries until you beat it | Random |
| High star distortions | Slightly more common | Slightly rarer |

## Standard

Legendary Pokémon and Ultra Beasts are all available from the start, so you're free to catch whatever you come across.

## Progression

Legendary Pokémon and Ultra Beasts are locked behind boss fights in this mode. To unlock them in Ultra Space:

1. Go on the [Ultra Warp Ride](wormholes/ultra-warp-ride.md) and fly into white wormholes. These take
   you to Ultra Beasts, with ones you've already beaten being less common.
2. Beat each of the [Ultra Beasts below](#the-ultra-beasts-youll-need-to-beat). A message in chat tells you how many are left.
3. Once you've beaten all of them, travel through an additional white wormhole to reach [Necrozma](bosses/necrozma.md).
4. Beat Necrozma. Legendary Pokémon can now appear in Ultra Space, and Ultra Beasts are available for capture.

For Hyperspace, Legendary Pokémon are locked until you beat [Hoopa Unbound](bosses/hoopa-unbound.md).

### The Ultra Beasts You'll Need To Beat

<div class="mons photos">
<figure><img src="../assets/img/beast-nihilego.jpg" alt="Nihilego" loading="lazy"><figcaption>Nihilego</figcaption></figure>
<figure><img src="../assets/img/beast-buzzwole.jpg" alt="Buzzwole" loading="lazy"><figcaption>Buzzwole</figcaption></figure>
<figure><img src="../assets/img/beast-pheromosa.jpg" alt="Pheromosa" loading="lazy"><figcaption>Pheromosa</figcaption></figure>
<figure><img src="../assets/img/beast-xurkitree.jpg" alt="Xurkitree" loading="lazy"><figcaption>Xurkitree</figcaption></figure>
<figure><img src="../assets/img/beast-kartana.jpg" alt="Kartana" loading="lazy"><figcaption>Kartana</figcaption></figure>
<figure><img src="../assets/img/beast-guzzlord.jpg" alt="Guzzlord" loading="lazy"><figcaption>Guzzlord</figcaption></figure>
</div>

Celesteela is included as well if you have a mod that adds it. Any Ultra Beast that isn't in your game is skipped.

Poipole, Stakataka and Blacephalon only appear after you've beaten Necrozma, just like in Ultra Sun & Ultra Moon.

### Ultra Beast Minibosses

Ultra Beasts are minibosses in Progression. They're at least Level 70, have 4x their normal HP and get a boost to their highest
stat. You can battle them the same way as any other wild Pokémon.

They're still minibosses after you've beaten Necrozma, so you'll need to win the battle before you can catch one. You'll have 3 minutes to catch it
afterwards.

They'll run away after being beaten if you haven't beaten Necrozma yet. They can't be shiny until then either, so you won't miss
out on one.

### Playing With Others

Ultra Warp Rides use the mode of the player flying. If you're on Progression and ride with someone on Standard, you can still join
them, but you won't be able to catch any Legendary Pokémon or Ultra Beasts and nothing you beat counts towards your Progression.

## Changing Modes

These can only be used by operators, or by you if you have cheats turned on in your own world.

| What you want to do | How |
|---|---|
| Change someone's mode | <code>/progression mode &lt;player&gt; &lt;standard&#124;progression&gt;</code> |
| See or change someone's progress | [`/progression`](commands.md#progression) |
| Put everyone on Progression | `/gamerule forceProgressionMode true` |
| Skip the mode screen | Turn off *Show Mode Screen* in the [settings](settings.md#hw-modes) |

!!! note "Note"
    Turning off *Show Mode Screen* puts everyone who hasn't selected a mode on Standard. If you want everyone on Progression, use
    the gamerule instead. Players go back to the mode they selected if you turn it off again.

You can also change how often you run into Ultra Beasts you've already beaten in the [settings](settings.md#ultra-beast-worlds), and
the minibosses themselves using a [datapack](datapacks/boss-fights.md#ultra-beast-minibosses).
