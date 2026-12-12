---
name: seng440-testing
description: "Test the Seng-440 JavaScript game and its branching content. Use for oyun testi, route coverage, dead ends, collisions, regression checks, soft locks, keyboard bugs, repeated actions and issue reproduction."
---

# Game Tester

Read README sections **Current prototype**, **Implementation order and acceptance checks** and the affected design section. Inspect the actual entry point and changed files. Keep planned features separate from defects in the running prototype. Start with a reproducible path and avoid changing code during review-only requests.

## Check the current scene graph

For the studio tour, run `node skills/seng440-testing/scripts/check-studio.cjs` from the project root. This checks walking routes from street and elevator arrivals, interaction access, movement speed and collisions. The older ticketing preview now runs from `material/preview.html`.

With Playwright and Chrome available, run `node skills/seng440-testing/scripts/check-browser.cjs` for an offline playthrough. Pass a path to an extracted `index.html` as the first argument to test a packaged copy.

Run `node skills/seng440-testing/scripts/check-routes.cjs` from the project root. Pass a custom project root as the first argument if necessary. The script reads the literal data in k1.js through k6.js and scenario.js in entry-point order without executing those files. It checks references, reachability and exits, and checks that all K2 endings require both decisions in order. If the project moves beyond simple object literals or changes the registry, adapt the checker. Keep browser execution tests separate.

## Exercise implemented behavior

On the K3 branch, run `node skills/seng440-testing/scripts/check-k3.cjs` for the decision tree. Run `node skills/seng440-testing/scripts/check-browser.cjs material/index.html --k3` for the engineer and append `--visitor` for Support. The legacy preview checker covers a separate entry point.

1. Record the badge, floor, input sequence, build, mission, save and preconditions. Start with a clean run. Recheck with existing records to detect duplicate charges and stale state.
2. Walk from street to G and back to the elevator on every implemented floor. Check walls, diagonal speed, doors, blocked workstation prompts, NPC overlap, Esc, held E, focus loss and return from panels. Try an early visit to 7.
3. Cover the seven badges including both K5 perspectives. For K3 compare older-build pass, uninterrupted pass, missing save, matching RC pass, missing marker with successful progression and actual progression failure. Carry each through K2 and the meeting. A new build requires its own record.
4. Check missing information at K4, frame time and logic separately at K5 and cross-mission coverage at K6. Verify an unresolved issue still permits a reasoned ending. Replay under a second badge and check reset behavior.

Report checks run, observed result, expected result and gaps. For a failure include minimal steps, impact, relevant file or task and the smallest regression check. Use local background tests for this project. Provide a manual checklist for any browser interaction you could not verify. Never count an unimplemented floor or a static graph check as a successful playthrough.
