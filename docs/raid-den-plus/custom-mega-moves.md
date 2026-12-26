# Custom Mega Moves

The moves bosses use in [Rogue Mega Raids](mega-raids.md) can be customised, including their damage, cooldown and range. Each move is a single file
in your [datapack](datapacks.md#making-a-datapack).

## Example File

This makes the normal version of Aura Sphere stronger, but with a longer cooldown:

`data/mypack/mega_move/aurasphere.json`

```json
{
  "damage": 1.5,  // How much damage it does. 1.5 is 50% more, and 0.5 is half
  "range": 20,  // How many blocks away the boss can use it from
  "charge": 1.5,  // How many seconds it takes to get ready
  "cooldown": 12  // How many seconds until it can use this again
}
```

Anything you leave out keeps its default value, so you only need to include the lines you want to change. Setting anything other than `damage` to 0
keeps the default as well.

If all of its moves are on cooldown, the boss uses one early.

## Big Attacks

Big attacks have their own files, with `_boss` at the end of the name. This makes Hurricane get used sooner and more often:

`data/mypack/mega_move/hurricane_boss.json`

```json
{
  "damage": 1.2,
  "first": 15,  // How many seconds into the fight it's first used
  "cooldown": 30  // How many seconds until its next big attack
}
```

By default, the first big attack is used 30 seconds into the fight, with another every 60 seconds after that. Bosses with multiple big attacks take
turns using them in the order they're listed, so `first` only works on the first one. They'll also use one when they reach 50% health.

You can see what each big attack does [here](mega-bosses.md#special-moves).

??? note "Big attacks with their own timing"
    These don't take turns with the others, and use their own times instead:

    | Move | First used (seconds) | Used again after (seconds) |
    |---|---|---|
    | `leechseed_boss` | 10 | 13 |
    | `spikes_boss` | 12 | 20 |
    | `icywind_boss`, `toxicspikes_boss`, `thunder_boss` | 12 | 22 |
    | `bulkup_boss`, `calmmind_boss`, `detect_boss` | 15 | 25 |
    | `confuseray_boss` | 15 | 28 |
    | `teleport_boss` | 15 | 30 |
    | `charm_boss`, `smokescreen_boss` | 15 | 35 |
    | `twister_boss` | 25 | 35 |
    | `wish_boss` | 20 | Only used once |

    If a boss has 2 of these, the second one is first used 10 seconds later. `first` works on all of them. `cooldown` works on all of them other than `wish_boss`.

??? note "Bosses with their own timing"
    These use their first big attack at a different time:

    | Boss | Move | First used (seconds) | Next one after (seconds) |
    |---|---|---|---|
    | Golisopod | `firstimpression_boss` | At the start | Only used once |
    | Steelix | `dig_boss` | 20 | 40 |
    | Skarmory | `bravebird_boss` | 20 | 40 |
    | Golurk | `bodyslam_boss` | 20 | 40 |
    | Sceptile | `leafblade_boss` | 20 | 40 |
    | Pinsir | `closecombat_boss` | 20 | 40 |
    | Diancie | `rocktomb_boss` | 30 | 30 |
    | Gengar | `curse_boss` | 45 | Only used once |

## What You Can Change

| Key | What it does | Normal moves | Big attacks |
|---|---|---|---|
| `damage` | Multiplies its damage, to both you and your Pokémon | Yes | Yes |
| `cooldown` | Seconds until it can be used again. For big attacks, it's how long until the next one | Yes | Yes |
| `first` | Seconds into the fight before it's used. Only works on the boss's first big attack, and ones with their own timing | No | Yes |
| `range` | How close the boss has to be, in blocks. This is limited to around 20. For moves that make contact, it's limited to 8, or 12 once the boss is below 50% health | Yes | No |
| `charge` | Seconds it takes to get ready. For normal moves, anything under 1 still takes 1 second | Yes | Only some of them |

`charge` only works on these big attacks: `bounce_boss`, `crunch_boss`, `darkpulse_boss`, `doubleedge_boss`, `dracometeor_boss`, `dragonpulse_boss`, `dragonrush_boss`, `dualwingbeat_boss`, `dynamicpunch_boss`, `earthpower_boss`, `electroweb_boss`, `flashcannon_boss`, `fly_boss`, `focusblast_boss`, `futuresight_boss`, `hurricane_boss`, `hypervoice_boss`, `ironhead_boss`, `meteorbeam_boss`, `moonblast_boss`, `outrage_boss`, `phantomforce_boss`, `poisonjab_boss`, `poweruppunch_boss`, `reflect_boss`, `rockslide_boss`, `sandtomb_boss`, `shadowsneak_boss`, `sludgewave_boss`, `solarbeam_boss`, `stoneedge_boss`, `swordsdance_boss`, `waterfall_boss`, `whirlpool_boss`, `wildcharge_boss`.

## Testing It

1. Put your file in `data/mypack/mega_move/`. `mypack` can be any name.
2. Run `/reload`.
3. Start a new Rogue Mega Raid. Fights already in progress keep the old values.

Your changes apply to **every** boss that uses the move, but not your own Pokémon. Those can't be changed. To only change one boss, give it
[different moves](custom-mega-boss.md#its-moves) instead.

!!! note "Bosses from Legends: ZA"
    24 of the mod's bosses follow their attack patterns from Legends: ZA, so only `damage` changes their moves. These have **(Z-A)** next to their name
    on [Rogue Mega Bosses](mega-bosses.md#every-boss).

    For the ones under **Special moves** there, use the file with `_boss` at the end, even if it isn't in the list of big attacks below. For example,
    Absol's Air Slash is `airslash_boss.json`. To change anything else, give them their own `mega_moves`.

None of this applies if real time battles are turned off in the [settings](settings.md#config-file).

If nothing has changed, check your log after starting a raid. It'll tell you if there isn't a move with that name, but not if you've added `_boss` to a
move that doesn't have a big attack.

## Normal Values

??? note "All 340 normal moves"
    | Move | Range | Charge | Cooldown |
    |---|---|---|---|
    | `absorb` | 3 | 0.3 | 3.5 |
    | `acidarmor` | Anywhere | 0 | 4.5 |
    | `acidspray` | Anywhere | 0.7 | 3.5 |
    | `aerialace` | 2 | 0 | 4.5 |
    | `agility` | Anywhere | 1 | 6 |
    | `airslash` | Anywhere | 0.7 | 3.5 |
    | `amnesia` | Anywhere | 0 | 4.5 |
    | `ancientpower` | 2 | 0.5 | 3 |
    | `aquajet` | 6.5 | 0 | 1.5 |
    | `aquaring` | Anywhere | 1.7 | 5 |
    | `armorcannon` | Anywhere | 0.7 | 6 |
    | `aurasphere` | Anywhere | 0.7 | 4 |
    | `aurawheel` | 6 | 0.3 | 7.5 |
    | `barbbarrage` | 2 | 0.3 | 4 |
    | `bite` | 2 | 0.3 | 3 |
    | `bitterblade` | 2 | 0.5 | 4.5 |
    | `blastburn` | Anywhere | 1.2 | 10 |
    | `blazekick` | 2 | 0.3 | 3.5 |
    | `blizzard` | Anywhere | 1.2 | 6 |
    | `bodyslam` | 2 | 0.5 | 4 |
    | `bonemerang` | Anywhere | 0.7 | 3.5 |
    | `boomburst` | 2 | 0.7 | 6 |
    | `bounce` | 6 | 1.3 | 6 |
    | `bravebird` | 6 | 0.5 | 5 |
    | `breakingswipe` | 1.5 | 0.3 | 4.5 |
    | `brickbreak` | 2 | 0.3 | 3.5 |
    | `brutalswing` | 2 | 0.3 | 3 |
    | `bubblebeam` | Anywhere | 0.5 | 3 |
    | `bugbuzz` | Anywhere | 0.7 | 4 |
    | `bulkup` | Anywhere | 1.3 | 9 |
    | `bulldoze` | 2 | 0.5 | 3 |
    | `bulletpunch` | 6.5 | 0 | 1.5 |
    | `bulletseed` | Anywhere | 0.7 | 3 |
    | `calmmind` | Anywhere | 1.3 | 9 |
    | `charge` | Anywhere | 1 | 5 |
    | `chargebeam` | Anywhere | 1 | 3 |
    | `charm` | 4 | 0 | 5 |
    | `chillingwater` | Anywhere | 0.7 | 3.5 |
    | `circlethrow` | 2 | 0.3 | 3 |
    | `closecombat` | 2 | 1 | 6 |
    | `cometpunch` | 2 | 0.3 | 3 |
    | `confuseray` | Anywhere | 0.7 | 3 |
    | `confusion` | Anywhere | 0.7 | 3 |
    | `conversion` | Anywhere | 0.8 | 7.5 |
    | `conversion2` | 3 | 0.5 | 7.5 |
    | `coreenforcer` | Anywhere | 1.2 | 7.5 |
    | `cottonguard` | Anywhere | 0 | 5 |
    | `crunch` | 2 | 0.3 | 4 |
    | `curse` | Anywhere | 0 | 7.5 |
    | `darkpulse` | Anywhere | 0.7 | 4 |
    | `darkvoid` | Anywhere | 1.2 | 6 |
    | `dazzlinggleam` | 2 | 0.3 | 4 |
    | `detect` | Anywhere | 0 | 6.5 |
    | `diamondstorm` | Anywhere | 0.7 | 5 |
    | `dig` | 8 | 1.3 | 6 |
    | `disarmingvoice` | 3 | 0.3 | 3 |
    | `discharge` | 2 | 0.4 | 4 |
    | `doubleedge` | 6 | 0.5 | 5 |
    | `doublehit` | 2 | 0.3 | 3 |
    | `doubleironbash` | 2 | 0.3 | 5 |
    | `doubleteam` | Anywhere | 1.3 | 7.5 |
    | `dracometeor` | Anywhere | 1.3 | 5 |
    | `dragonascent` | 8 | 0.7 | 10 |
    | `dragonbreath` | Anywhere | 0.7 | 3 |
    | `dragonclaw` | 2 | 0.3 | 4 |
    | `dragonpulse` | Anywhere | 0.7 | 4 |
    | `dragonrush` | 3 | 0.8 | 6 |
    | `drainingkiss` | 2 | 0.3 | 3.5 |
    | `drainpunch` | 2 | 0.3 | 3.5 |
    | `dreameater` | 3 | 0.5 | 3.5 |
    | `drillrun` | 6 | 0.5 | 4 |
    | `dualchop` | 2 | 0.3 | 3 |
    | `dualwingbeat` | 2 | 0.3 | 3 |
    | `dynamicpunch` | 2 | 1.2 | 6 |
    | `earthpower` | Anywhere | 1.2 | 4 |
    | `earthquake` | 2 | 0.6 | 5 |
    | `eerieimpulse` | 4 | 0 | 5 |
    | `electroweb` | 3 | 0.3 | 3.5 |
    | `ember` | Anywhere | 0.7 | 3 |
    | `endure` | Anywhere | 0 | 6 |
    | `energyball` | Anywhere | 0.7 | 4 |
    | `explosion` | 2 | 1.7 | 7.5 |
    | `extremespeed` | 8.5 | 0 | 1.5 |
    | `facade` | 1.5 | 0.3 | 3.5 |
    | `fairywind` | Anywhere | 0.4 | 3 |
    | `fakeout` | 6.5 | 0 | 1.5 |
    | `faketears` | 3 | 0 | 5 |
    | `falseswipe` | 2 | 0.3 | 3 |
    | `featherdance` | 2 | 0 | 5 |
    | `fireblast` | Anywhere | 1.2 | 5 |
    | `firefang` | 2 | 0.3 | 3 |
    | `firepunch` | 2 | 0.3 | 3.5 |
    | `firespin` | Anywhere | 0.3 | 3.5 |
    | `firstimpression` | 6.5 | 0 | 3 |
    | `fissure` | Anywhere | 3.3 | 10 |
    | `flamecharge` | 6 | 0.7 | 3 |
    | `flamethrower` | Anywhere | 0.7 | 4 |
    | `flamewheel` | 6 | 0.5 | 3 |
    | `flareblitz` | 6 | 0.5 | 4 |
    | `flashcannon` | Anywhere | 0.7 | 4 |
    | `fleurcannon` | Anywhere | 1.2 | 5 |
    | `flipturn` | 2 | 0.3 | 6 |
    | `fly` | 8 | 1.3 | 6 |
    | `flyingpress` | 6 | 1 | 4.5 |
    | `focusblast` | Anywhere | 0.8 | 6 |
    | `focusenergy` | Anywhere | 1 | 5 |
    | `forestscurse` | 5 | 0.3 | 5 |
    | `freezedry` | 2 | 0.3 | 4.5 |
    | `frenzyplant` | Anywhere | 1.2 | 10 |
    | `frostbreath` | Anywhere | 0.7 | 3.5 |
    | `futuresight` | Anywhere | 0.3 | 5 |
    | `geomancy` | Anywhere | 2.7 | 15 |
    | `gigadrain` | 3 | 0.3 | 4.5 |
    | `gigaimpact` | 3 | 0.7 | 10 |
    | `gigatonhammer` | 2 | 0.5 | 15 |
    | `glaiverush` | 6 | 0.5 | 6 |
    | `glare` | 3.5 | 0.3 | 4 |
    | `growl` | 2.5 | 1 | 3 |
    | `growth` | Anywhere | 1.3 | 7.5 |
    | `gunkshot` | Anywhere | 1 | 5 |
    | `gust` | Anywhere | 0.4 | 3 |
    | `harden` | Anywhere | 1 | 3 |
    | `haze` | Anywhere | 0.7 | 7.5 |
    | `headbutt` | 2 | 0.5 | 3.5 |
    | `headsmash` | 6 | 0.5 | 5 |
    | `healblock` | 5 | 0.5 | 6 |
    | `heatcrash` | 3 | 0.8 | 5 |
    | `heatwave` | Anywhere | 1 | 4.5 |
    | `heavyslam` | 3 | 0.8 | 5 |
    | `hornleech` | 2 | 0.3 | 4.5 |
    | `hurricane` | Anywhere | 1 | 5 |
    | `hydrocannon` | Anywhere | 1.2 | 10 |
    | `hydropump` | Anywhere | 1.7 | 6 |
    | `hyperbeam` | Anywhere | 1.2 | 10 |
    | `hyperspacefury` | Anywhere | 1.2 | 5 |
    | `hyperspacehole` | 8 | 0.7 | 4 |
    | `hypervoice` | 4 | 0.5 | 4 |
    | `hypnosis` | 3 | 0.7 | 5 |
    | `icebeam` | Anywhere | 1 | 4 |
    | `icefang` | 2 | 0.3 | 3 |
    | `icehammer` | 2 | 0.5 | 5 |
    | `icepunch` | 2 | 0.3 | 3.5 |
    | `iceshard` | Anywhere | 0 | 1.5 |
    | `iciclecrash` | Anywhere | 0.7 | 4 |
    | `iciclespear` | Anywhere | 0.7 | 3 |
    | `icywind` | Anywhere | 0.7 | 3.5 |
    | `infestation` | 2 | 0.3 | 3 |
    | `irondefense` | Anywhere | 0 | 4.5 |
    | `ironhead` | 2 | 0.5 | 4 |
    | `irontail` | 1.5 | 0.5 | 5 |
    | `kingsshield` | Anywhere | 0 | 7.5 |
    | `knockoff` | 2 | 0.3 | 5 |
    | `landswrath` | Anywhere | 0.8 | 4 |
    | `lastrespects` | 1.5 | 0 | 4 |
    | `lavaplume` | 2 | 0.4 | 4 |
    | `leafage` | Anywhere | 0.7 | 3 |
    | `leafblade` | 2 | 0.3 | 4 |
    | `leafstorm` | Anywhere | 0.7 | 5 |
    | `leechlife` | 2 | 0.3 | 4.5 |
    | `leechseed` | Anywhere | 0.7 | 6 |
    | `leer` | 4.5 | 1 | 3 |
    | `lick` | 2 | 0.3 | 3 |
    | `lightofruin` | Anywhere | 1.3 | 7.5 |
    | `lightscreen` | Anywhere | 1.3 | 6 |
    | `liquidation` | 2 | 0.3 | 4 |
    | `lowsweep` | 2 | 0.3 | 3 |
    | `lunge` | 3 | 0.7 | 4.5 |
    | `lusterpurge` | 2 | 0.5 | 4 |
    | `machpunch` | 6.5 | 0 | 1.5 |
    | `magicalleaf` | Anywhere | 0.7 | 3 |
    | `magmastorm` | Anywhere | 1.2 | 6 |
    | `magnetbomb` | Anywhere | 0.7 | 4 |
    | `makeitrain` | 2 | 0.5 | 5 |
    | `megahorn` | 6 | 0.6 | 5 |
    | `metalclaw` | 2 | 0.3 | 3 |
    | `metalsound` | 4.5 | 0 | 5 |
    | `meteorassault` | 6 | 1.2 | 10 |
    | `meteorbeam` | Anywhere | 2.3 | 6 |
    | `metronome` | Anywhere | 0 | 2 |
    | `mimic` | Anywhere | 0.3 | 3 |
    | `mist` | Anywhere | 0.7 | 5 |
    | `mistball` | Anywhere | 0.5 | 4 |
    | `moonblast` | Anywhere | 0.7 | 4 |
    | `moonlight` | Anywhere | 1.5 | 7.5 |
    | `morningsun` | Anywhere | 1.5 | 7.5 |
    | `mortalspin` | 1 | 0.3 | 3 |
    | `muddywater` | 3 | 0.7 | 4 |
    | `mudshot` | Anywhere | 0.7 | 3 |
    | `mysticalfire` | Anywhere | 0.7 | 4 |
    | `nastyplot` | Anywhere | 0.8 | 7.5 |
    | `nightslash` | 2 | 0.3 | 3.5 |
    | `nihillight` | Anywhere | 0 | 7.5 |
    | `noretreat` | Anywhere | 1.7 | 30 |
    | `nuzzle` | 2 | 0.3 | 3 |
    | `oblivionwing` | Anywhere | 1 | 6 |
    | `octolock` | 2 | 0.3 | 6 |
    | `ominouswind` | 2 | 0.5 | 3 |
    | `orderup` | Anywhere | 0.7 | 4 |
    | `originpulse` | Anywhere | 1.7 | 8 |
    | `outrage` | 2 | 1 | 7.5 |
    | `overdrive` | 2 | 0.4 | 4 |
    | `overheat` | 2 | 0.5 | 5 |
    | `paraboliccharge` | 3 | 0.3 | 4.5 |
    | `partingshot` | 3 | 0.5 | 6 |
    | `payday` | Anywhere | 0.7 | 3 |
    | `peck` | 2 | 0.3 | 3 |
    | `perishsong` | 2 | 1 | 10 |
    | `petaldance` | 2 | 0.6 | 5 |
    | `phantomforce` | 8 | 1.3 | 6 |
    | `pinmissile` | Anywhere | 0.7 | 3 |
    | `plasmafists` | 3 | 0.3 | 5 |
    | `playrough` | 3 | 0.7 | 4 |
    | `poisonfang` | 2 | 0.3 | 3 |
    | `poisonjab` | 2 | 0.3 | 4 |
    | `poisonpowder` | 2 | 0.5 | 5 |
    | `poisonsting` | Anywhere | 0.3 | 3 |
    | `powergem` | Anywhere | 1 | 4 |
    | `poweruppunch` | 2 | 0.5 | 5 |
    | `powerwhip` | 2 | 0.7 | 6 |
    | `precipiceblades` | Anywhere | 1.7 | 8 |
    | `protect` | Anywhere | 0 | 7.5 |
    | `psybeam` | Anywhere | 1 | 3 |
    | `psychic` | Anywhere | 0.7 | 4 |
    | `psychicfangs` | 2 | 0.3 | 4 |
    | `psychocut` | 2 | 0.3 | 3.5 |
    | `psyshock` | Anywhere | 0.7 | 4 |
    | `psystrike` | Anywhere | 0.7 | 4.5 |
    | `quickattack` | 6.5 | 0 | 1.5 |
    | `ragefist` | 2 | 0 | 4 |
    | `razorleaf` | Anywhere | 0.5 | 3 |
    | `razorwind` | Anywhere | 2.3 | 6 |
    | `recover` | Anywhere | 0.8 | 7.5 |
    | `reflect` | Anywhere | 1.3 | 6 |
    | `relicsong` | 2 | 0 | 15 |
    | `roar` | 5 | 1 | 3 |
    | `rockblast` | Anywhere | 0.7 | 3 |
    | `rockslide` | Anywhere | 0.7 | 3.5 |
    | `rocksmash` | 2 | 0.3 | 3 |
    | `rockthrow` | Anywhere | 0.7 | 3 |
    | `rocktomb` | 8 | 0.8 | 5 |
    | `rollout` | 6 | 0.5 | 3 |
    | `sacredsword` | 2 | 0.3 | 4 |
    | `safeguard` | Anywhere | 0.7 | 6 |
    | `saltcure` | Anywhere | 0.7 | 4 |
    | `sandtomb` | Anywhere | 0.3 | 3.5 |
    | `scald` | Anywhere | 1 | 3.5 |
    | `scaleshot` | Anywhere | 0.7 | 3 |
    | `scorchingsands` | Anywhere | 0.7 | 3.5 |
    | `screech` | 4.5 | 0 | 5 |
    | `secretsword` | 2 | 0.3 | 4 |
    | `seedbomb` | 3 | 0.5 | 3.5 |
    | `selfdestruct` | 2 | 2 | 7.5 |
    | `shadowball` | Anywhere | 0.3 | 4 |
    | `shadowbone` | 2 | 0.7 | 3.5 |
    | `shadowclaw` | 2 | 0.3 | 3.5 |
    | `shadowpunch` | 2 | 0 | 3 |
    | `shadowsneak` | 7.5 | 0 | 1.5 |
    | `shedtail` | 3 | 0.3 | 6 |
    | `sheercold` | 2 | 3.3 | 10 |
    | `shoreup` | Anywhere | 0.8 | 7.5 |
    | `silverwind` | 2 | 0.5 | 3 |
    | `sing` | 2 | 1 | 3 |
    | `skullbash` | Anywhere | 2.3 | 6 |
    | `skyattack` | Anywhere | 2.3 | 5 |
    | `slash` | 2 | 0.3 | 3.5 |
    | `sleeppowder` | 2 | 0.5 | 5 |
    | `sludgebomb` | Anywhere | 0.5 | 3.5 |
    | `sludgewave` | 2 | 0.5 | 4 |
    | `smokescreen` | Anywhere | 0 | 5 |
    | `snarl` | 3 | 0.3 | 4.5 |
    | `solarbeam` | Anywhere | 2.3 | 6 |
    | `solarblade` | Anywhere | 2.3 | 6 |
    | `spark` | 6 | 0.5 | 3 |
    | `spectralthief` | 8 | 0.7 | 7.5 |
    | `spicyextract` | Anywhere | 0.7 | 6 |
    | `spikes` | Anywhere | 0 | 3.5 |
    | `spikyshield` | Anywhere | 0 | 7.5 |
    | `splash` | Anywhere | 1 | 2 |
    | `spore` | Anywhere | 0.7 | 5 |
    | `stealthrock` | Anywhere | 1 | 5 |
    | `steameruption` | Anywhere | 1 | 5 |
    | `steelbeam` | Anywhere | 1.2 | 10 |
    | `steelwing` | 2 | 0.3 | 3.5 |
    | `stickyweb` | 4 | 0 | 3.5 |
    | `stoneaxe` | 1.5 | 0.3 | 5 |
    | `stoneedge` | 3 | 0.5 | 5 |
    | `stormthrow` | 2 | 0.3 | 3.5 |
    | `stringshot` | Anywhere | 0.7 | 4.5 |
    | `stunspore` | 2 | 0.5 | 5 |
    | `substitute` | Anywhere | 0 | 5 |
    | `superfang` | 2 | 0.7 | 4.5 |
    | `supersonic` | 3 | 0.3 | 3 |
    | `surf` | 6 | 0.7 | 4 |
    | `swagger` | 5 | 1 | 5 |
    | `swift` | Anywhere | 0.3 | 2.5 |
    | `swordsdance` | Anywhere | 0.8 | 7.5 |
    | `synthesis` | Anywhere | 1.5 | 7.5 |
    | `tackle` | 1.5 | 0 | 2 |
    | `tailwhip` | 4 | 1 | 3.5 |
    | `takedown` | 6 | 0.5 | 4 |
    | `taunt` | 5 | 0.3 | 6 |
    | `technoblast` | Anywhere | 0.7 | 6 |
    | `teleport` | Anywhere | 1.3 | 3.5 |
    | `thousandarrows` | Anywhere | 1.2 | 5 |
    | `thousandwaves` | 2 | 0.7 | 5 |
    | `thunder` | Anywhere | 1 | 5 |
    | `thunderbolt` | Anywhere | 0.8 | 4 |
    | `thunderfang` | 2 | 0.3 | 3 |
    | `thunderpunch` | 2 | 0.3 | 3.5 |
    | `thundershock` | Anywhere | 0.8 | 3 |
    | `thunderwave` | Anywhere | 0.5 | 5 |
    | `topsyturvy` | 3 | 0.3 | 5 |
    | `torment` | 5 | 1 | 6 |
    | `toxic` | 3 | 0.7 | 5 |
    | `toxicspikes` | Anywhere | 0 | 3.5 |
    | `trailblaze` | 6 | 0.7 | 3 |
    | `triattack` | Anywhere | 0.7 | 3.5 |
    | `trickortreat` | 5 | 0.3 | 5 |
    | `tripleaxel` | 1.5 | 0.3 | 5 |
    | `twister` | Anywhere | 0.4 | 3 |
    | `uturn` | 2 | 0.3 | 6 |
    | `vacuumwave` | Anywhere | 0 | 1.5 |
    | `vinewhip` | 2 | 0.3 | 3 |
    | `voltswitch` | 2 | 0.3 | 6 |
    | `volttackle` | 6 | 0.3 | 4.5 |
    | `waterfall` | 6 | 0.5 | 4 |
    | `watergun` | Anywhere | 0.7 | 3 |
    | `waterpulse` | Anywhere | 0.5 | 3 |
    | `watershuriken` | Anywhere | 0 | 1.5 |
    | `whirlpool` | Anywhere | 0.3 | 3.5 |
    | `whirlwind` | Anywhere | 0.8 | 3.5 |
    | `wildcharge` | 6 | 0.5 | 4 |
    | `willowisp` | Anywhere | 0.7 | 5 |
    | `wingattack` | 2 | 0.3 | 3 |
    | `wish` | Anywhere | 2 | 6 |
    | `woodhammer` | 2 | 0.5 | 5 |
    | `workup` | Anywhere | 1.3 | 7.5 |
    | `xscissor` | 2 | 0.3 | 4 |
    | `zapcannon` | Anywhere | 1.7 | 7.5 |
    | `zenheadbutt` | 2 | 0.5 | 4 |

    Range is in blocks, while charge and cooldown are in seconds. These are for bosses, and you can find the ones for your own Pokémon
    [here](mega-moves.md).

??? note "All 92 big attacks"
    `lightofruin_boss` only works on Floette, and `watershuriken_boss` only works on Greninja.

    `aquajet_boss`, `aurasphere_boss`, `blizzard_boss`, `bodyslam_boss`, `boomburst_boss`, `bounce_boss`, `bravebird_boss`, `bulkup_boss`, `bulletpunch_boss`, `calmmind_boss`, `charm_boss`, `closecombat_boss`, `confuseray_boss`, `crabhammer_boss`, `crunch_boss`, `curse_boss`, `darkpulse_boss`, `dazzlinggleam_boss`, `detect_boss`, `dig_boss`, `discharge_boss`, `doubleedge_boss`, `dracometeor_boss`, `dragonpulse_boss`, `dragonrush_boss`, `drillrun_boss`, `dualwingbeat_boss`, `dynamicpunch_boss`, `earthpower_boss`, `earthquake_boss`, `electroweb_boss`, `fakeout_boss`, `fireblast_boss`, `firespin_boss`, `firstimpression_boss`, `flamethrower_boss`, `flareblitz_boss`, `flashcannon_boss`, `fly_boss`, `focusblast_boss`, `freezedry_boss`, `futuresight_boss`, `hurricane_boss`, `hydropump_boss`, `hyperbeam_boss`, `hypervoice_boss`, `hypnosis_boss`, `iciclecrash_boss`, `icywind_boss`, `ironhead_boss`, `leafblade_boss`, `leafstorm_boss`, `leechseed_boss`, `lightofruin_boss`, `lusterpurge_boss`, `meteorbeam_boss`, `meteormash_boss`, `metronome_boss`, `moonblast_boss`, `outrage_boss`, `overheat_boss`, `phantomforce_boss`, `pinmissile_boss`, `poisonjab_boss`, `poweruppunch_boss`, `protect_boss`, `psychic_boss`, `psychocut_boss`, `reflect_boss`, `roar_boss`, `rockblast_boss`, `rockslide_boss`, `rocktomb_boss`, `sandtomb_boss`, `shadowsneak_boss`, `sludgewave_boss`, `smokescreen_boss`, `solarbeam_boss`, `spikes_boss`, `stoneedge_boss`, `swordsdance_boss`, `takedown_boss`, `teleport_boss`, `thunder_boss`, `toxicspikes_boss`, `twister_boss`, `waterfall_boss`, `watershuriken_boss`, `whirlpool_boss`, `wildcharge_boss`, `willowisp_boss`, `wish_boss`
