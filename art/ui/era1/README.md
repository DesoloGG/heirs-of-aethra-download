# Era 1 interface skin: "Wood and Stone"

LoreMaster's painted kit, matching `design/ui-skins/era1-wood-and-stone.jpg`. All pieces are transparent PNGs.

| File | What it is | Size | 9-slice insets (top right bottom left, px) | Notes |
| --- | --- | --- | --- | --- |
| `frame.png` | Panel frame: lashed timber beams, rope corners | 384 × 384 | 56 56 56 56 | The middle is transparent. Beams are about 28 px thick. Draw it with `border-width` around 28–36 px. |
| `tab.png`, `tab-on.png` | A tab, and the selected tab (ember glow) | 184 × 72 | 30 88 18 40 | The right inset keeps the rawhide flap from stretching. |
| `button.png`, `button-hover.png`, `button-down.png` | Button states | 196 × 64 | 18 44 18 44 | The left and right insets cover the rope ends. |
| `plate.png` | Header plate behind section names | 448 × 96 | 26 120 34 42 | The right inset keeps the rawhide flap and the two tusks from stretching. Text sits inside about 30 px from the left and 50 px from the right. |
| `grain.png` | The Minimal skin's faint panel texture | 128 × 128 | — | A seamless tile, used with `background-repeat`. |

Point `src/ui/skins.css` at these (one line per piece). Anything missing falls back to the Minimal skin's look.

**Darker pass (owners, December 2026):** the frame, tab, button and plate pieces are about 30% darker and a little less saturated than the painted originals, which are kept in `art-src/ui/era1-original/`. `grain.png` is unchanged.
