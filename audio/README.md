# Audio (Era 1)

Made with Suno on a paid (Pro) plan on 2026-12-15, so it can be used commercially. Disclose it as AI-generated on store pages.

## Music (`music/`)

One version of each: Kawika picked them by ear on 30 December 2026 (#2623). **Era 1's town plays three pieces in turn** (#2621): town_a, town_b, then Round the Fire.

| Files | Where it plays | Length |
| --- | --- | --- |
| town_a, town_b | Town view (main theme, "Emberreach") | 2:00, 2:08 |
| era1_town_round_the_fire_music | Town view in Era 1, after the other two ("Round the Fire"). Written note by note by an AI and played with FluidR3 GM, not made with Suno | 1:58 |
| gathering_a | Gathering and crafting scenes ("Golden Memories") | 3:03 |
| combat_a | Combat memories ("Thornwood") | 1:30 |
| rift_a | Dungeon rifts ("Echoes Before the Ashfall") | 2:38 |
| boss_a | Every boss fight that has no theme of its own: Vesk, the Mire Mother, the Barrow King ("Boss of the Old World") | 3:04 |
| raid_grubnash_a | Warchief Grubnash's own theme, for the Warchief's Vault raid ("The Warchief's Vault"). Each era's big villain gets a unique theme like this. | 1:44 |

## Stingers (`sfx/`)

level_up (4.5 s), rare_drop (6.4 s), boss_kill (6.4 s), celebration (2.8 s, weddings and births). Dip the music while they play.

## Ambience loops (`ambience/`), about 21 s each

hearth_fire (town and cooking), river (fishing), forest_wind (woodcutting, foraging, hunting), village (town). Loop with a short crossfade in case the seam isn't perfect.

## A fight's own sounds (`sfx/`), for 0.20.0 (#1919)

Made by AI: in the owner's ChatGPT with its sound generation, on 24 December 2026, then mixed and timed by LoreMaster. Store pages must say so, like the art and music. Masters: `art-src/sound/`; who hears what, and when: `design/fight-sounds/README.md`.

| Files | What |
| --- | --- |
| dodge, interrupt, pin, ward, cleanse, block | Your answers |
| perfect | The golden note, on top of a perfect answer |
| taunt, taunt_short | Taunt: with the horn, or fists only |
| ring_red | The red ring opens |
| burst_*, bloom_* | Your Burst, by weapon; burst_full goes under a full 10 |
| call_tank, _healer, _artisan, _ranged, _melee | Your ancestors: new mixes, over the FluidR3 ones |

## Story sounds (`sfx/`), Chapter 5 (#2625)

Written note by note by an AI and played with FluidR3 GM. The song's tune is in all of them. Each is named by its quest's moment in `data/quests.json` (`hears`): a loop is an .ogg, the rest are .mp3.

| File | When | Length |
| --- | --- | --- |
| era1_story_drums_far_loop | 5.1, out in the fields | loops, 0:15 |
| era1_story_goblin_sings | 5.2, the one singing | 0:20 |
| era1_story_horn_answered | 5.3, the horn | 0:22 |
| era1_story_stone_sings_loop | 5.3, holding the stone | loops, 0:12 |
| era1_story_drums_stop | 5.3, getting home | 0:14 |

## Voices (`sfx/`), for 0.20.3 (#1971, #1984, #1989)

Made by AI: with Kokoro (hexgrad, Apache License 2.0), mixed by LoreMaster. Masters: `design/ancestors/ae-mor-ae/`.

| Files | What |
| --- | --- |
| call_rise, call_quick | Your ancestors strike as one. Quick: "uh-MO-reh" on the beam. Full: the organ, "We are with you" and the beams, then the hit, 4.40 s in (#2137, over the war cry of #1989) |
| quiet_goodbye | The goodbye, with the ancestors' voices in it |
| hello_woman_*, hello_man_* | A hello when you click somebody in the hall or the town: friend (people you're close to), bright (by day), calm (in the evening) |

# Audio (Era 2)

Made with Suno on the same paid (Pro) plan on 2026-12-16. One version of each, so there's no `_b` file yet. The other version of each is still in the owners' Suno library if they'd rather swap it.

| File | Where it plays | Length |
| --- | --- | --- |
| music/town_era2_a | Town view once the world is in Era 2 ("Bronze Bell Village") | 1:40 |
| music/era2_town_round_the_fire_music | Era 2's town, in turn with the one above (#2627). The song on its bells. Written note by note by an AI and played with FluidR3 GM, not made with Suno | 1:47 |
| music/gathering_era2_a | Gathering and crafting scenes in Era 2 places: mines, forge, fields, kiln ("Forge and Field") | 1:49 |
| music/combat_deepgrave_a | Combat in the Deepgrave Caves, milestone 2.2 ("Deepgrave") | 2:13 |
| music/raid_cantor_vane_a | Cantor Ilsabet Vane's raid theme, the Choirloft, milestone 2.3 ("The Cantor's Song") | 2:31 |
| ambience/forge | Smithing at the forge, about 21 s loop | 0:21 |
| ambience/mine | Copper Hollow, the Tin Seam and the Deep Vein, about 20 s loop | 0:20 |
| sfx/bronze_bell | The Bronze Bell arrival event (plays once, dip the music) | 0:05 |

## Era 2's own sounds (`sfx/`), for 0.21.0 (#2057)

Made by AI: in the owner's ChatGPT with its sound generation, on 24 December 2026, then mixed and timed by LoreMaster. Store pages must say so. Masters: `art-src/sound/era2/`; when each plays, and how loud: `design/era2/art-and-sound.md`.

| Files | What |
| --- | --- |
| burst_sword | A sword's Burst |
| bench_a, bench_b, bench_c | The Artisan's strike at the bench: never the same one twice in a row |
| patch_up, serve, like_new, everybody_eats | The Artisan's two buttons, plain and big |
| crate_open, crate_surprise | A crate opens, and there's something extra in the bottom |
| joining, kindling | The two family moments at the Hearth |

## The last fourteen (#2057)

Made by AI: in the owner's ChatGPT with its sound generation, on 26 December 2026, then mixed and timed by LoreMaster. Store pages must say so. Masters: `art-src/sound/era2/`; when each plays, and how loud: `design/era2/art-and-sound.md`, "The last fourteen, and the last pictures".

| Files | What |
| --- | --- |
| sfx/chase_hymnbreaker, chase_ashen_vigil, chase_bone_cleaver, chase_thornbow, chase_drowned_lily, chase_barrow_door, chase_bellwarden, chase_last_verse | A legend's power, over your own sound, when it really happens |
| sfx/bell_ringing, bell_down | The Bell-Ringers: a bell starts to swing, and one falls |
| ambience/cave (`.ogg`, like the next three, so they loop without a gap) | Deepgrave Caves and the Overgrown Barrow |
| ambience/fields | The fields below the village |
| ambience/tavern | The tavern |
| ambience/rain | Wherever it rains, on top of the place's own loop |

## A lockbox picked by hand (`sfx/`), from #2284

Made with ChatGPT like the other effects. They came with the design (`design/lockpicking/sfx/`), masters in `art-src/sound/era2/`.

| File | When |
| --- | --- |
| pin_lift | While a pin rises; stops when you let go |
| pin_set | A pin sets, a step higher each time |
| pin_slip | A slip |
| lock_turn, lock_turn_lumenari | The last pin is in: the lock turns |

The lid is `chest_creak`, and a special look plays `rare_drop`.

## Places you search (`sfx/`), from Her Chest (#2243)

| Files | What |
| --- | --- |
| chest_creak | The lid opens |
| cloth_lift, pot_lift | Something is lifted out |
| cloth_press | You press where nothing is |
| stone_hum_loop (`.ogg`, so it loops without a gap) | The hidden stone hums, louder the nearer your light is |

Which place plays what is in `data/searches.json`. They came with the design (`design/story/her-chest/sound/`).

A test (`src/ui/everySound2057.test.ts`) fails when a file here is never played, or a sound is asked for that isn't here.

## Five moments, louder (`sfx/`), for 0.30.0 (#2463)

Made by AI in the owner's ChatGPT on 28 December 2026. Rules: `design/satisfying/README.md`. A later era's own are with that era.

| Files | What |
| --- | --- |
| era1_work_upgrade, era2_work_upgrade | One step at Hearthwork, in the metal of its era (each climb file names its own) |
| era1_work_upgrade_tier, era2_work_upgrade_tier | A new tier |
| all_dungeon_chest_best | A chest's best thing turns over; a relic wakes |
| all_fight_last_tenth_loop (.ogg) | The low drum under a boss's last tenth |
| all_work_golden_hit | A golden target; a bright memory climbs with each hit |
