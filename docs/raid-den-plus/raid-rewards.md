# Raid Rewards

The rewards for 1 to 6 star raids are in these files:

| Raid | File |
|---|---|
| Tera and Max Raids | `data/raid_den_plus/sv_raid/rewards.json` |
| Rogue Mega Raids | `data/raid_den_plus/sv_raid/mega_rewards.json` |

Your file replaces the mod's, so start with a copy of it. You can find both by opening Raid Den Plus's `.jar` file with something like 7-Zip, in
the same folder as above.

!!! note "Note"
    Rogue Mega Raids used to share `rewards.json` before 0.5.0. If you have a datapack that changes it, you'll need to add `mega_rewards.json` to change
    their rewards as well.

To change the rewards of a single boss, give it [its own rewards](custom-tera-boss.md#its-own-rewards) instead.

The mod's 7 star bosses use Minecraft loot tables. To change those, replace `tera.json`, `max.json` or `mega.json` in
`data/raid_den_plus/loot_table/raid/legendary/`.

## File Layout

- `stars` has the rewards for each star level, from `"1"` to `"7"`. In `rewards.json`, these are only for Tera Raids. `"7"` is only used by custom
  bosses that don't have their own rewards.
- `max` is only in `rewards.json`. It has its own `stars` and `more_draws` in it, which are for Max Raids. It goes from `"1"` to `"6"`, with anything higher using `"6"`.
- `stats` is what the [special items](#items-that-depend-on-the-boss) use. This doesn't need to be changed.

The boss's Mega Stone isn't in `mega_rewards.json`, as it's given in addition to these. It can be turned off with a [gamerule](settings.md#gamerules).

Here's an example for 2 stars:

```json
"2": {
  "always": [
    {"item": "cobblemon:exp_candy_s", "count": 3},
    {"item": "cobblemon:rare_candy", "count": 1, "chance": 25, "rare": true},
    {"item": "#material", "count": 1, "who": "guest"}
  ],
  "draws": 4,
  "pool": [
    {"item": "cobblemon:exp_candy_m", "count": 1, "weight": 12},
    {"item": "cobblemon:oran_berry", "count": 2, "weight": 6},
    {"item": "#none", "weight": 30}
  ]
}
```

| Key | What it does |
|---|---|
| `always` | Items every player receives. |
| `pool` | Random extra items. |
| `draws` | How many items are picked from `pool`. |
| `more_draws` | The chance for 0, 1, 2, 3 and 4 additional picks. This goes outside of `stars`, and applies to every star level. |

All of these are required, even if you're not using them. Use `[]` for an empty list and `0` for no `draws`. `max` needs its own `more_draws` as
well, otherwise none of the file loads.

## Options For Each Item

| Key | What it does |
|---|---|
| `item` | The item's id, such as `cobblemon:rare_candy`. |
| `count` | The amount you'll receive. It's 1 if you leave this out. |
| `weight` | How likely it is compared to the rest of `pool`. It's 1 if you leave this out. |
| `chance` | The chance of receiving it from `always`, as a percentage. It's guaranteed if you leave this out. |
| `who` | `host` for the player who started the raid, or `guest` for the others. It's for every player if you leave this out. Only works in `always`. |
| `rare` | `true` shows it at the top of the rewards screen. |

## Items That Depend On The Boss

These change based on the Pokémon you beat:

| Item | What you'll get |
|---|---|
| `#material` | One of the Pokémon's normal drops |
| `#tera_shard` | A Tera Shard that matches its Tera Type. Nothing in Rogue Mega Raids |
| `#feather` | A feather for the stat it gives EVs in |
| `#berry` | A berry that lowers EVs in that stat |
| `#vitamin` | A vitamin for that stat |
| `#mint` | A mint that raises that stat. Nothing if it's HP |
| `#iv_up` and `#iv_down` | A candy that raises or lowers an IV |
| `#none` | Nothing. Useful for making the rest of `pool` less common. |

## Testing It

Run `/reload`, then beat a raid with that star level. If there's a mistake in your file, your log shows `Couldn't read` with the name of the file,
and raids continue to use the last working version. Make sure to fix it before restarting, as raids that use that file won't give any rewards
otherwise.

If you're receiving an IV candy instead of your item, there's a typo in its id.
