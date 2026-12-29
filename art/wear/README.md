# Outfits your wisp wears while it works

One hat and one coat for each trade, painted for #904 (the Smith's and Peddler's for Era 2 on 20 December 2026), and three first-win looks for #972. 160 x 160, see-through, seen from the front. Shown only in activity scenes, for the skill being done. Looks only.

**The wisp's head sits inside the hat (owners, 20 December 2026).** Every hat is two pictures of the same size in the same place: `<hat>.webp` behind the head, with its lining showing, and `<hat>_front.webp` over the head, with the opening cut out. Lists and cards use `<hat>.webp` on its own.

Picture of the result: `design/trade-outfits/hats-worn.jpg`. Places are in `src/ui/spirits.css` units, from the wisp's 0,0.

**Back to front:** glow, robe, tail, coat, hat, head, hat front. The heart is hidden under a coat.

| Layer | Left | Top | Width |
| --- | --- | --- | --- |
| every coat, and `scaled_cloak` (replaces provisioner_coat) | -21 | -13 (elves -16) | 42 |
| `woodwright_hat` | -17 | -34 + hy | 34 |
| `trapper_hat` | -19 | -38.5 + hy | 38 |
| `antlered_cap` (replaces trapper_hat) | -20 | -35 + hy | 40 |
| `herbalist_hat` | -18 | -39.5 + hy | 36 |
| `provisioner_hat` | -18 | -41 + hy | 36 |
| `moonlit_hat` (replaces herbalist_hat) | -18 | -42 + hy | 36 |
| `smith_hat` (Era 2) | -18 | -37 + hy | 36 |
| `peddler_hat` (Era 2) | -19 | -40 + hy | 38 |
| `<trade>_hat_bronze` (Era 2 skins of the four Era 1 trades) | as that trade's hat | | |

- Coats fade out from 55% down: `mask: linear-gradient(#000 55%, transparent)`.
- `hy` moves the hat with the head: -3.5 for elves, 5.5 for dwarves, 5 for Kindlefolk, 0 for the rest.
- The front has a small shadow on the head: `filter: drop-shadow(0 .8px .7px rgba(20,10,0,.5))`.
- Ears and horns hide under a hat. Children scale with the wisp.

**Guild cloaks in fights (21 December 2026):** `side/`, seen from the side and fitted to the wisp: `cloak_1` to `cloak_3` (Novice, Initiate, Adept) and `shawl`, each `_up` and `_down`, with `_body` (where the wisp shows) and `_wool` (what takes the dye). How to draw them: `design/cloaks/README.md`. The two front views below are now only pictures for lists and cards.

**The Era 1 story's two looks (21 December 2026):** `her_shawl` (Chapter 3) and `guild_cloak` (Adept). Placed like every other coat. The cloak's patch is blank: lay the Guild rank's animal on it (design doc, Guild ranks).

A new hat needs its inside painted, seen a little from below, so it can be cut the same way.

**Era 2 skins (owners, 20 December 2026):** `woodwright_hat_bronze`, `woodwright_coat_bronze`, `herbalist_…`, `provisioner_…`, `trapper_…`, each hat with its `_front`. They're looks for the outfit (design doc → Choosing your outfit's look), placed like the Era 1 piece of the same trade. Each later era adds one hat and coat per trade.

**The Choir-Greys (22 December 2026):** `<trade>_hat_choir`, `<trade>_hat_choir_front` and `<trade>_coat_choir` for all six trades, the Choirloft's looks for the Artisan. Placed like that trade's other pieces, but the coat keeps its hem, where the bells are: `mask: linear-gradient(#000 90%, transparent)`. Rules: `design/era2/finishing.md`.
