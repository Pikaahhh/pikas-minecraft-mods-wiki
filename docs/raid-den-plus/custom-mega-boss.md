# Custom Mega Raid Boss

Each boss is a single file in your [datapack](datapacks.md#making-a-datapack). This page covers bosses for [Rogue Mega Raids](mega-raids.md).

![Mega Charizard X's intro](../assets/img/raid-mega-charizard.jpg){ loading=lazy }

## Example File

This is Mega Charizard X from our 5 star Rogue Mega Raids. The comments are on the lines we've added on top of a
regular Cobblemon Raid Dens boss. The file still works with them left in.

`data/mypack/raid/boss/charizard.json`

```json
{
  "pokemon": {
    "species": "cobblemon:charizard"
  },
  "boss": {  // The Mega you'll be fighting. pokemon is the one you'll catch
    "level": 75,
    "custom_properties": [  // Which Mega it turns into, if it has more than one
      {"name": "mega_evolution", "value": "mega_x"}
    ]
  },
  "raid_tier": "TIER_FIVE",
  "raid_type": "FIRE",
  "raid_feature": "MEGA",  // Makes it a Rogue Mega Raid
  "mega_moves": [  // The moves it can use. The ones with _boss are its big attacks
    "flamethrower", "airslash", "dragonclaw",
    "heatwave", "hurricane", "dragonpulse",
    "flareblitz_boss", "dragonrush_boss", "outrage_boss"
  ],
  "max_players": 4,  // How many players can go in, up to 4
  "weight": 1.0
}
```

The Pokémon needs to be able to Mega Evolve. Any `raid_tier` from `TIER_ONE` to `TIER_SEVEN` can be used, as the star level requirements for Tera and Max
Raids don't apply here.

`level` needs to match the star level, otherwise your boss is moved to the closest one. These are 12, 20, 35, 45, 75, 90 and 100 for 1 to 7 stars, or
you can leave it out. `TIER_SIX` and `TIER_SEVEN` also require the `sixStarRaids` and `sevenStarRaids` [gamerules](settings.md#gamerules).

## Testing It

1. Put your file in `data/mypack/raid/boss/`. `mypack` can be any name.
2. Run `/reload`.
3. Run `/crd dens ~ ~ ~ boss mypack:charizard` to place a den with your boss inside.

Your boss can now appear in new dens as well, with a `weight` of `2.0` being twice as likely as `1.0`. The default is `20.0`, which is a lot more
likely than the mod's own bosses, so make sure to include it. Existing dens keep their current boss until they reset.

If you change your file later, break any dens that have your boss before running `/reload`. Otherwise, they'll keep using the old version until you
restart.

You can also make the den always stay the same type of raid with [`KEEP_RAID_TYPE`](datapacks.md#placing-a-den).

## Choosing A Mega Evolution

`custom_properties` is only required for Pokémon with multiple Mega Evolutions. These can be used for the `value`:

| Value | Example |
|---|---|
| `mega_x` | Mega Charizard X |
| `mega_y` | Mega Charizard Y |
| `mega_z` | Mega Absol Z |

## Its Moves

`mega_moves` lists the moves the boss can use. If you leave it out, it uses that Pokémon's default moves, which you can find
[here](mega-bosses.md).

- **Normal moves** use the move's name, like `flamethrower`. These are used the most often.
- **Big attacks** have `_boss` at the end, like `flareblitz_boss`. These are stronger and used less often.

The mod's bosses usually have 6 normal moves and 3 big attacks. Names are all lowercase with no spaces. If you only list
one kind, it keeps its default moves for the other.

Pokémon with a battle from Legends: ZA follow that instead of a normal list. Adding `mega_moves` replaces the whole thing, so leave it out if you want
to keep it.

These are only used in real time battles. If someone has those turned off in their [settings](settings.md#config-file), the boss uses the normal
`moves` instead.

??? note "All 340 normal moves"
    `absorb`, `acidarmor`, `acidspray`, `aerialace`, `agility`, `airslash`, `amnesia`, `ancientpower`, `aquajet`, `aquaring`, `armorcannon`, `aurasphere`, `aurawheel`, `barbbarrage`, `bite`, `bitterblade`, `blastburn`, `blazekick`, `blizzard`, `bodyslam`, `bonemerang`, `boomburst`, `bounce`, `bravebird`, `breakingswipe`, `brickbreak`, `brutalswing`, `bubblebeam`, `bugbuzz`, `bulkup`, `bulldoze`, `bulletpunch`, `bulletseed`, `calmmind`, `charge`, `chargebeam`, `charm`, `chillingwater`, `circlethrow`, `closecombat`, `cometpunch`, `confuseray`, `confusion`, `conversion`, `conversion2`, `coreenforcer`, `cottonguard`, `crunch`, `curse`, `darkpulse`, `darkvoid`, `dazzlinggleam`, `detect`, `diamondstorm`, `dig`, `disarmingvoice`, `discharge`, `doubleedge`, `doublehit`, `doubleironbash`, `doubleteam`, `dracometeor`, `dragonascent`, `dragonbreath`, `dragonclaw`, `dragonpulse`, `dragonrush`, `drainingkiss`, `drainpunch`, `dreameater`, `drillrun`, `dualchop`, `dualwingbeat`, `dynamicpunch`, `earthpower`, `earthquake`, `eerieimpulse`, `electroweb`, `ember`, `endure`, `energyball`, `explosion`, `extremespeed`, `facade`, `fairywind`, `fakeout`, `faketears`, `falseswipe`, `featherdance`, `fireblast`, `firefang`, `firepunch`, `firespin`, `firstimpression`, `fissure`, `flamecharge`, `flamethrower`, `flamewheel`, `flareblitz`, `flashcannon`, `fleurcannon`, `flipturn`, `fly`, `flyingpress`, `focusblast`, `focusenergy`, `forestscurse`, `freezedry`, `frenzyplant`, `frostbreath`, `futuresight`, `geomancy`, `gigadrain`, `gigaimpact`, `gigatonhammer`, `glaiverush`, `glare`, `growl`, `growth`, `gunkshot`, `gust`, `harden`, `haze`, `headbutt`, `headsmash`, `healblock`, `heatcrash`, `heatwave`, `heavyslam`, `hornleech`, `hurricane`, `hydrocannon`, `hydropump`, `hyperbeam`, `hyperspacefury`, `hyperspacehole`, `hypervoice`, `hypnosis`, `icebeam`, `icefang`, `icehammer`, `icepunch`, `iceshard`, `iciclecrash`, `iciclespear`, `icywind`, `infestation`, `irondefense`, `ironhead`, `irontail`, `kingsshield`, `knockoff`, `landswrath`, `lastrespects`, `lavaplume`, `leafage`, `leafblade`, `leafstorm`, `leechlife`, `leechseed`, `leer`, `lick`, `lightofruin`, `lightscreen`, `liquidation`, `lowsweep`, `lunge`, `lusterpurge`, `machpunch`, `magicalleaf`, `magmastorm`, `magnetbomb`, `makeitrain`, `megahorn`, `metalclaw`, `metalsound`, `meteorassault`, `meteorbeam`, `metronome`, `mimic`, `mist`, `mistball`, `moonblast`, `moonlight`, `morningsun`, `mortalspin`, `muddywater`, `mudshot`, `mysticalfire`, `nastyplot`, `nightslash`, `nihillight`, `noretreat`, `nuzzle`, `oblivionwing`, `octolock`, `ominouswind`, `orderup`, `originpulse`, `outrage`, `overdrive`, `overheat`, `paraboliccharge`, `partingshot`, `payday`, `peck`, `perishsong`, `petaldance`, `phantomforce`, `pinmissile`, `plasmafists`, `playrough`, `poisonfang`, `poisonjab`, `poisonpowder`, `poisonsting`, `powergem`, `poweruppunch`, `powerwhip`, `precipiceblades`, `protect`, `psybeam`, `psychic`, `psychicfangs`, `psychocut`, `psyshock`, `psystrike`, `quickattack`, `ragefist`, `razorleaf`, `razorwind`, `recover`, `reflect`, `relicsong`, `roar`, `rockblast`, `rockslide`, `rocksmash`, `rockthrow`, `rocktomb`, `rollout`, `sacredsword`, `safeguard`, `saltcure`, `sandtomb`, `scald`, `scaleshot`, `scorchingsands`, `screech`, `secretsword`, `seedbomb`, `selfdestruct`, `shadowball`, `shadowbone`, `shadowclaw`, `shadowpunch`, `shadowsneak`, `shedtail`, `sheercold`, `shoreup`, `silverwind`, `sing`, `skullbash`, `skyattack`, `slash`, `sleeppowder`, `sludgebomb`, `sludgewave`, `smokescreen`, `snarl`, `solarbeam`, `solarblade`, `spark`, `spectralthief`, `spicyextract`, `spikes`, `spikyshield`, `splash`, `spore`, `stealthrock`, `steameruption`, `steelbeam`, `steelwing`, `stickyweb`, `stoneaxe`, `stoneedge`, `stormthrow`, `stringshot`, `stunspore`, `substitute`, `superfang`, `supersonic`, `surf`, `swagger`, `swift`, `swordsdance`, `synthesis`, `tackle`, `tailwhip`, `takedown`, `taunt`, `technoblast`, `teleport`, `thousandarrows`, `thousandwaves`, `thunder`, `thunderbolt`, `thunderfang`, `thunderpunch`, `thundershock`, `thunderwave`, `topsyturvy`, `torment`, `toxic`, `toxicspikes`, `trailblaze`, `triattack`, `trickortreat`, `tripleaxel`, `twister`, `uturn`, `vacuumwave`, `vinewhip`, `voltswitch`, `volttackle`, `waterfall`, `watergun`, `waterpulse`, `watershuriken`, `whirlpool`, `whirlwind`, `wildcharge`, `willowisp`, `wingattack`, `wish`, `woodhammer`, `workup`, `xscissor`, `zapcannon`, `zenheadbutt`

??? note "All 92 big attacks"
    `lightofruin_boss` only works on Floette, and `watershuriken_boss` only works on Greninja.

    `aquajet_boss`, `aurasphere_boss`, `blizzard_boss`, `bodyslam_boss`, `boomburst_boss`, `bounce_boss`, `bravebird_boss`, `bulkup_boss`, `bulletpunch_boss`, `calmmind_boss`, `charm_boss`, `closecombat_boss`, `confuseray_boss`, `crabhammer_boss`, `crunch_boss`, `curse_boss`, `darkpulse_boss`, `dazzlinggleam_boss`, `detect_boss`, `dig_boss`, `discharge_boss`, `doubleedge_boss`, `dracometeor_boss`, `dragonpulse_boss`, `dragonrush_boss`, `drillrun_boss`, `dualwingbeat_boss`, `dynamicpunch_boss`, `earthpower_boss`, `earthquake_boss`, `electroweb_boss`, `fakeout_boss`, `fireblast_boss`, `firespin_boss`, `firstimpression_boss`, `flamethrower_boss`, `flareblitz_boss`, `flashcannon_boss`, `fly_boss`, `focusblast_boss`, `freezedry_boss`, `futuresight_boss`, `hurricane_boss`, `hydropump_boss`, `hyperbeam_boss`, `hypervoice_boss`, `hypnosis_boss`, `iciclecrash_boss`, `icywind_boss`, `ironhead_boss`, `leafblade_boss`, `leafstorm_boss`, `leechseed_boss`, `lightofruin_boss`, `lusterpurge_boss`, `meteorbeam_boss`, `meteormash_boss`, `metronome_boss`, `moonblast_boss`, `outrage_boss`, `overheat_boss`, `phantomforce_boss`, `pinmissile_boss`, `poisonjab_boss`, `poweruppunch_boss`, `protect_boss`, `psychic_boss`, `psychocut_boss`, `reflect_boss`, `roar_boss`, `rockblast_boss`, `rockslide_boss`, `rocktomb_boss`, `sandtomb_boss`, `shadowsneak_boss`, `sludgewave_boss`, `smokescreen_boss`, `solarbeam_boss`, `spikes_boss`, `stoneedge_boss`, `swordsdance_boss`, `takedown_boss`, `teleport_boss`, `thunder_boss`, `toxicspikes_boss`, `twister_boss`, `waterfall_boss`, `watershuriken_boss`, `whirlpool_boss`, `wildcharge_boss`, `willowisp_boss`, `wish_boss`

## Scripts

Scripts make your boss use a move at a certain point in the fight:

```json
"script": {
  "hp:0.5": ["hurricane_boss"],
  "after:30": ["dragonrush_boss"],
  "repeat:60": ["flareblitz_boss"]
}
```

| When | Meaning |
|---|---|
| `hp:0.5` | When the boss reaches 50% health |
| `after:30` | 30 seconds into the fight |
| `repeat:60` | Every 60 seconds |

Only use whole numbers for `after` and `repeat`, otherwise the raid won't start. Any move from the lists above can be used, even if it's not in `mega_moves`.

## Its Health

`health_multi` changes how much health the boss has. These are the defaults for each star level:

| Stars | `health_multi` |
|---|---|
| 1 and 2 | 5 |
| 3 | 8 |
| 4 | 12 |
| 5 | 20 |
| 6 | 25 |
| 7 | 30 |

For example, `"health_multi": 40` doubles the health of a 5 star boss. It has to be a whole number.

## Its Shiny Odds

`shiny_rate` changes how likely it is to be Shiny. This makes it a 1 in 512 chance:

```json
"shiny_rate": 512
```

## Requiring Another Mod

If your boss's Mega Evolution comes from another mod, add `needs_mega` so it only appears when that mod is installed. Otherwise, it'll show up in its
normal form:

```json
"needs_mega": ["zamega:heatranite"]
```

This is the name of its Mega Stone. If you list more than one, only one of them needs to exist.

## Its Arena

An arena is picked automatically based on the Pokémon, or the first type of its normal form. To choose one yourself, use `den`:

```json
"den": ["raid_den_plus:raid_den/mega_lava"]
```

This is always a list. If there's more than one in it, each raid picks one at random.

| Arena | Used by default for |
|---|---|
| `mega_roof` | Dragon, Dark, Fighting, Steel, Flying and Ice types |
| `mega_street` | Electric, Fairy, Ghost, Psychic and Normal types, and Altaria, Froslass and Mawile |
| `mega_lawn` | Grass, Bug and Poison types |
| `mega_sand` | Ground, Rock and Fire types, and Hawlucha |
| `mega_sewer` | Water types, and Barbaracle |
| `mega_hollow` | Darkrai |
| `mega_core` | Zygarde |
| `mega_sea` | Kyogre |
| `mega_lava` | Groudon |
| `mega_ruins` | Rayquaza |

### Using Your Own

You can also build your own arena. It needs 3 things:

1. `data/mypack/structure/raid_den/garden.nbt` is your build, saved with a structure block. It needs to be flat and at least 30 blocks long and wide,
   with a lot of room above. 48 is the largest a structure block can save.
2. `data/mypack/mega_arena/garden.json` is the colours of its sky and light. This is optional.
3. Your boss needs `"den": ["mypack:raid_den/garden"]` in its file.

A structure block doesn't save where everyone stands, so you'll need to add that to the `.nbt` file with an NBT editor. Otherwise, your arena won't be
used. Add a compound called `raid_pois` with these inside, which are all doubles:

| Name | What it is | Example |
|---|---|---|
| `offset_x`, `offset_y` and `offset_z` | The lowest corner of your build | -20, 0, -20 |
| `player_x`, `player_y` and `player_z` | Where players arrive | -3, 2, -9 |
| `boss_x`, `boss_y` and `boss_z` | Where the boss arrives | 4, 2, 10 |

These are all measured in blocks from the middle of your build. The fight is centred halfway between the players and the boss, so put them on opposite
sides of the middle. A block is placed at 0, 0, 0, so make sure that's under the floor.

The colours are red, green and blue from 0 to 1:

```json
{
  "sky_dark": [0.02, 0.07, 0.09],
  "sky_bright": [0.15, 0.55, 0.45],
  "glow_mid": [0.10, 0.60, 0.45],
  "fog": [0.03, 0.09, 0.09]
}
```

`sky_warm`, `sky_cool`, `glow_low`, `glow_high`, `glow_line` and `haze` work as well. Anything you leave out uses the purple from `mega_street`.

To use your arena in place of one of the mod's, add it to `data/raid_den_plus/raid/den_pool/mega_street.json`. This picks between both of them:

```json
{
  "values": ["mypack:raid_den/garden", "raid_den_plus:raid_den/mega_street"]
}
```

## Changing A Move

The damage, cooldown and range of each move can be changed as well. You can learn more about that [here](custom-mega-moves.md).

## Its Own Rewards

Bosses reward their Mega Stone, as well as the [normal rewards](rewards.md) for their star level. To add more, create a Minecraft loot table and add
its name:

```json
"loot_table": {"id": "mypack:raid/charizard", "replace": false}
```

That one would go in `data/mypack/loot_table/raid/charizard.json`. Setting `replace` to `true` gives the
rewards from your loot table instead of the normal ones, but players still receive the Mega Stone.

`gives_mega_stone` decides if this boss gives its Mega Stone. It's used instead of the `raidsGiveMegaStones` [gamerule](settings.md#gamerules):

```json
"gives_mega_stone": false
```
