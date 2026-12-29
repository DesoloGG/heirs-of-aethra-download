# Combat bars (Era 1 skin)

- `bar_frame.webp`: boss health, cast bar, spirit gauge. `bar_frame_small.webp`: party and add health bars.
- `bar_fill_health`, `bar_fill_cast`, `bar_fill_spirit`: the fills. Draw the frame, then the fill inside its channel, clipped to the current value.
- Channel insets (as % of the frame's width and height) are in `channels.json`. Use them so the fill sits exactly in the dark channel at any size.
- Originals are in `art-src/ui/combat/`.
