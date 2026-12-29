# Activity scene backgrounds

Paintings from ChatGPT, one per place. The game draws wisps, effects and loot on top (design doc, "Activity scenes").

Size: 1536 × 1024 (3:2) for older scenes, 2048 × 1024 (2:1) for wide ones; see "Wide scenes" below.

| File | Used for |
| --- | --- |
| river_shallows, pine_forest, wildflower_meadow, hunting_grounds | Gathering memories (ids match `data/memories.json`). `oak_grove` is kept for the Old Forest's oak row in the Info window (#299, #297). |
| greenhollow_fields, thornwood | Combat memories |
| flooded_grove, overgrown_barrow | Dungeon rifts (ids match `data/rifts.json`) |
| ember_hearth | Cooking |
| workshops_fletching, workshops_tailoring, workshops_alchemy | The Workshops place, one scene per skill |
| barter_ring | Bartering |
| first_three | The Hall of Remembrance's corner (#770, #772, #774): the First Loremaster's lectern, Moon's Field Lantern and the First Artificer's workbench. 1774 x 887 (2:1), never cropped or tinted; it never changes with the era |
| guild_yard | The training dummy's yard behind the hall (`design/training-yard/README.md`), 2:1 |
| guild_lodge | The Guild hall: the lodge with the fire pit; wisps sit around the fire in the open lower half (design doc, "The Guild hall: the lodge") |

Wisp spots: gatherers stand in the open lower third; fights put the two wisps facing each other in the middle of the open ground. The top right corner is kept calm for the pack counter.

## Era 2

| File | Used for |
| --- | --- |
| copper_mine, willow_bend | Era 2 gathering memories (ids match `data/memories.json`) |
| tin_seam, clay_bank | Copper Hollow while you seek tin or clay (`scene` in `data/nodes.json`, #2140) |
| forge, fields, kiln | Smithing, Farming and Pottery (the action's `place`) |
| lumberyard | Oak Furniture and Timber Frames (the action's `place`), 2:1. Where people stand: `spots` in `data/places.json` (#2143) |
| your_home, tavern | Construction at your home, and the tavern stall and Bartering (the action's `place`) |
| deep_vein, counting_house, deepgrave_caves | Era 2 memories for milestone 2.2 |
| the_choirloft | The Choirloft raid (`raids.json` → `scene`) |
| story_stoneheart, story_grandmothers_garden, story_two_lights | Era 2's story, 14.3 and 14.4: shown whole at the top of the quest's card, 3:2 (`design/era2/finishing.md`) |


## Wide scenes (owners, December 2026)

Scenes are being widened to 2048×1024 (2:1). The original 1536×1024 painting sits untouched in the middle (x 256 to 1792): that's the **safe area** every wisp, target and zone is placed in. The 256 px on each side is new scenery, shown on wide panels and trimmed on narrow ones. Widened so far (pilot): pine_forest, river_shallows, flooded_grove. The four mines (copper_mine, tin_seam, clay_bank, deep_vein) were repainted wide on 20 December 2026, each with one big rock face and three long veins for Follow the Seam; the veins are traced in `design/active-play/mining.json`. All new scenes are painted wide from the start.

How the game uses them (#666): the picture covers the whole scene panel, anchored low (`object-position: 50% 70%`), so on very wide or very short panels the sky trims first. Everything the game places on a scene is positioned relative to the safe area and goes through the same cover fit as the picture, so a widened scene needs no code change: replace the old file with the wide one under the same name. The game reads each picture's shape when it loads; a scene that is still 1536 × 1024 is its own safe area.
