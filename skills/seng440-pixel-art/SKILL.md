---
name: seng440-pixel-art
description: "Direct original pixel art for the Seng-440 Popstar Games office. Use for palettes, tilesets, props, lighting, pixel art consistency, renk paleti, görsel dil or office backgrounds."
---

# Pixel Art Director

Read **Visual direction**, **Eight floors** and **Technical design** in the project README. Inspect existing tiles, sprites and the Canvas renderer before choosing dimensions. Treat the following numbers and colors as starting values if there is no approved art yet.

## Establish a consistent look

1. Work at native pixel size first. Use a 16 × 16 tile grid with a slightly elevated orthographic view, visible desk tops and cabinet fronts. Keep horizontal walls parallel to the screen. Use light from the upper left and short contact shadows below props. Use original studio architecture and objects.
2. Start with ink `#28263F`, shadow `#514765`, wood `#AE7055`, bright wood `#E7AD73`, plaster `#F7E8CB`, foliage `#477563`, glass `#71BFC1` and attention gold `#F8CB60`. Expand for skin tones and materials. Reserve gold and a small shape cue for the active object. Keep walkable floors quiet in value and texture.
3. Tie street and lobby together with the same lit sign and door trim. Reuse walls, lift trim and flooring across departments. Distinguish K1 with a city map, K2 with a clock, K3 with a paired monitor station, K4 with headsets, K5 with a profiling display and K6 with pinned evidence. Keep signs legible through actual text layers.
4. For a prop, specify native dimensions, silhouette, contact shadow, feet-level collision footprint, depth anchor and optional foreground layer. Example default for a two-tile desk: 32 × 32 art, lower 32 × 12 collision, bottom-center anchor, separate top monitor for occlusion. Match the level's coordinate convention.

## Deliver and verify

For a concept request, supply a palette, annotated prop list and one representative room treatment. For requested art, use an available image generation tool for original visual assets. Use transparent backgrounds for individual sprites. Inspect dimensions, edges, tile alignment and background before treating a generated sheet as usable. Label mockups accurately.

Compare the new art with the lobby at 1× and an integer zoom. Check adjacent tiles for seams, silhouette contrast in grayscale, lighting direction and legibility of a standing junior behind the prop. Hand off the footprint and anchor to the level and character work. State what was actually inspected.
