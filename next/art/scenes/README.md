# Activity scene backgrounds

1536 × 1024 paintings from ChatGPT, one per place. The game draws wisps, effects and loot on top (design doc, "Activity scenes").

| File | Used for |
| --- | --- |
| river_shallows, pine_forest, wildflower_meadow, hunting_grounds | Gathering memories (ids match `data/memories.json`). `oak_grove` is kept for the Old Forest's oak row in the Info window (#299, #297). |
| greenhollow_fields, thornwood | Combat memories |
| flooded_grove, overgrown_barrow | Dungeon rifts (ids match `data/rifts.json`) |
| ember_hearth | Cooking |
| workshops_fletching, workshops_tailoring, workshops_alchemy | The Workshops place, one scene per skill |
| barter_ring | Bartering |
| guild_lodge | The Guild hall: the lodge with the fire pit; wisps sit around the fire in the open lower half (design doc, "The Guild hall: the lodge") |

Wisp spots: gatherers stand in the open lower third; fights put the two wisps facing each other in the middle of the open ground. The top right corner is kept calm for the pack counter.

## Era 2

| File | Used for |
| --- | --- |
| copper_mine, tin_seam, clay_bank, willow_bend | Era 2 gathering memories (ids match `data/memories.json`) |
| forge, fields, kiln | Smithing, Farming and Pottery (the action's `place`) |
| your_home, tavern | Construction at your home, and the tavern stall and Bartering (the action's `place`) |
| deep_vein, counting_house, deepgrave_caves | Era 2 memories for milestone 2.2 |
| the_choirloft | The Choirloft raid (`raids.json` → `scene`) |


## Wide scenes (owners, December 2026)

Scenes are being widened to 2048×1024 (2:1). The original 1536×1024 painting sits untouched in the middle (x 256 to 1792): that's the **safe area** every wisp, target and zone is placed in. The 256 px on each side is new scenery, shown on wide panels and trimmed on narrow ones. Widened so far (pilot): pine_forest, river_shallows, flooded_grove. All new scenes are painted wide from the start.
