---
name: seng440-levels
description: "Plan and check Seng-440 top-down 2.5D maps. Use for kat planı, oda düzeni, asansör konumu, floor layout, indoor and outdoor transitions, navigation, spawn points or reachability."
---

# 2.5D Level Designer

Read **Building and controls** and the requested department in **Roles and routes**. Match existing map data and interactions. Treat the street as a separate exterior. Keep exactly G, 1–6 and 7 indoors. Show one roofless floor at a time.

## Lay out a department

1. Identify the main task, the prop that starts it, a colleague, a landmark and a clear return route. Connect rooms with visible doorways and a central corridor. Put the elevator at the midpoint of the right wall on every indoor map. Keep the same control and arrival side.
2. Use tile coordinates with origin at top left, x increasing right and y increasing down. If starting from scratch, try 40 × 23 tiles of 16 pixels. Place the lift portal at (39,11), arrival at (37,11) facing left, and keep rows 10–12 clear toward the lift. Leave the arrival outside the trigger. Adapt to the real grid and actor bounds.
3. Keep ground, solid footprints, visual props, interaction positions, portals and overhead art distinct. Give each workstation an adjacent walkable approach tile. Keep a two-tile opening where space permits. Avoid a prompt reachable through a wall.
4. On the street, lead the player from the bus stop to the sign and front doors. On G, route entry to the badge desk, directory and lift. On 7, provide directions for an early visit and a separate meeting interaction. On K3, make the build terminal, save archive and test bench visibly distinct stops.

## Prove the route

Report or implement map dimensions, landmarks, rectangles as (x, y, width, height), approaches and portal pairs using the project's existing format. For static design, include a concrete route from spawn to each required object and back. For implementation, expand solids by the player foot collider and flood-fill walkable positions from every arrival point using four directions. Verify each approach, exit and return path, including the worst NPC position. Test diagonal corners separately. Check that closing the lift menu leaves the player in place and arriving never triggers another ride. Distinguish geometric checks from observed playtests.
