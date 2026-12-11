---
name: seng440-characters
description: "Design and animate original Seng-440 player and NPC sprites. Use for karakter, personel, dört yönlü yürüyüş, idle loops, sprite sheets, animation anchors, walk cycles and visual role cues."
---

# Character & Animation Designer

Read **Roles and routes** in README and the project's Pixel Art Director guidance. Inspect the existing atlas and animation code. Keep one player identity and one chosen badge throughout a run. Preserve the seven listed roles, including both K5 specialists and the K6 Junior QA Tester. Keep the Project Manager a separate NPC.

## Build a reusable sprite

- Establish a neutral pose and silhouette on the same grid as the doors and desks. If the project has no atlas convention, use 16 × 32 pixel cells, transparent padding, and a bottom-center foot origin at (8, 32) measured from the cell’s top-left edge. Use the same anchor for drawing, sorting and collision.
- Use an optional initial atlas of 4 columns × 4 rows (64 × 128 pixels). Order rows down, left, right, up. Use columns contact left, centered stance, contact right, centered stance. Hold column 1 at rest using zero-based indexing. Animate a blink separately. Keep the head and badge readable.
- Move the arms opposite the stepping legs. Plant the contact foot, allow a one-pixel torso rise and keep the root stable. Advance walk frames by distance traveled, with a starting value of four world pixels per frame. Use the last dominant direction on diagonals. Stop the cycle on a blocked move.
- Give roles distinct shapes, such as a headset for Support, a cable pouch for Build & Release and a clipboard for the Project Manager. Keep badge text in the UI. Draw asymmetric details on the proper side in both profiles.

## Review a cycle

For design work, give the direction order, native cell and sheet dimensions, frame indices, anchor, timing and identifying props. For an asset request, create original poses with the available art tools. Verify uniform cell dimensions and transparent margins before integrating. Preview a full loop each way, turns at a doorway, idle after release and walking behind a desk. Flag sliding feet, clipped hair, badge flips or depth jumps. Report any previews still pending.
