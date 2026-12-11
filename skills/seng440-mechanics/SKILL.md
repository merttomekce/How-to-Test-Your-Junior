---
name: seng440-mechanics
description: "Implement or debug the Seng-440 browser game in JavaScript, Canvas and DOM. Use for WASD, movement, keyboard input, collision, camera depth, elevators, room transitions, controls or state bugs."
---

# Game Mechanics Developer

Read **Controls**, **Technical design** and the current prototype section in README. Inspect material/index.html, its script order, the scene registry, rendering and any world code already present. Keep the existing offline entry point functional. Preserve the current K2 preview unless the requested work replaces it. Use the smallest working change appropriate to the request.

## Implement the affected system

1. Separate held movement keys from one-shot actions. Route input to the active mode (world, conversation, lift, notebook or pause). Handle a fresh E or Enter only once. Ignore repeats for choices and clear held keys on blur, hidden tab and mode changes. Preserve normal focus navigation inside panels.
2. Update world positions from elapsed seconds and normalize nonzero movement vectors. Clamp long frames and use small collision substeps to prevent crossing a thin wall. Test x and y separately with the player's foot bounds. Advance animation from actual displacement. Keep precise positions and round only the rendered coordinates.
3. Clamp the camera to each map and center undersized maps. Draw ground, then props and characters sorted by stable foot Y, then overhead details. Use integer scaling with smoothing off. Resolve one reachable interaction in front of the player, with stable tie-breaking and a clear line to the object.
4. Resolve portals through explicit destination and arrival coordinates. At the right-wall lift, cancel without moving, ignore selecting the current floor and place the player left of the destination door on confirmation. Require a new input before reactivation.
5. Keep one case record for the run. Separate permanent badge and evidence from panel state. Commit a choice once, keyed by task and attempt. Preserve earlier observations on retest and link the new result to its build. Derive conclusions from matching records. Reopening a completed step should neither debit time again nor erase a blocked attempt.

## Verify before reporting

Exercise the changed behavior with a repeat key, focus loss, corner approach, canceled selection, return visit or changed build as relevant. Compare diagonal and straight travel over the same interval. Check that a fresh case clears old records. Run available local checks, including syntax and affected routes. Use background checks unless the user requests interactive control. State which paths actually ran and which still require a visual check.
