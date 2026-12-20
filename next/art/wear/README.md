# Outfits your wisp wears while it works

One hat and one coat for each trade, painted for #904. 160 x 160, see-through, seen from the front. Shown only in activity scenes, for the skill being done. Looks only.

Picture of the result: `design/trade-outfits/worn.png`. How they sit on the wisp (`src/ui/spirits.css` units, from the wisp's 0,0):

| Layer, back to front | Left | Top | Width | Notes |
| --- | --- | --- | --- | --- |
| glow, robe, tail | | | | as today |
| coat | -21 | -13 | 42 | fades out from 55% down: `mask: linear-gradient(#000 55%, transparent)` |
| woodwright_hat, trapper_hat | -17 | -34 + hy | 34 | **behind** the head, so the light shines out of the hood |
| head | | | | as today; the heart is hidden under a coat |
| herbalist_hat, provisioner_hat | -18 | -46 + hy | 36 | **in front of** the head, sitting above it |

`hy` moves the hat with the head: -3 for elves, 5 for dwarves and Kindlefolk, 0 for the rest. Ears and horns hide under a hat. Children scale with the wisp.

## First-win looks (#972)

One piece each, worn in place of the outfit's own hat or coat. Looks only. Picture: `design/skilling-bosses/first-win-looks.png`, checked on all six peoples.

| File | Replaces | Place |
| --- | --- | --- |
| `moonlit_hat` | herbalist_hat | the same, **in front of** the head |
| `scaled_cloak` | provisioner_coat | the same |
| `antlered_cap` | trapper_hat | **behind** the head, but left -20, top -38 + hy, width 40, because of its antlers |
