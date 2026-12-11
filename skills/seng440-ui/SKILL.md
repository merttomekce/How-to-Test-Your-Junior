---
name: seng440-ui
description: "Design or implement the Seng-440 interface. Use for oyun arayüzü, asansör menüsü, görev defteri, diyalog kutusu, HUD, focus management, keyboard accessibility, evidence panels or debrief screens."
---

# Game UI/UX Designer

Read README sections **Controls**, **Building and controls** and **Release meeting**. Inspect the existing HTML, stylesheet and focus behavior before changing a panel. Keep the world on Canvas and use semantic HTML for text and controls. Preserve English game copy.

## Choose the information for this moment

- In the world, show the badge, department, current objective and one nearby interaction prompt. Keep controls clear of the character, lift and doorways. Hide the movement hint after the first move.
- For the elevator, show G, 1–6 and 7 in order with department names, a current-floor label and next objective. Give blocked or pending work a text label. A visit to 7 can show missing reports. Avoid locking it behind a successful test.
- For a decision, lead with speaker and question, then inspectable evidence and two or three action buttons. After commitment show immediate consequences, the reasoning and an explicit Continue action. Prevent double submission.
- For the notebook, group evidence by task and build. Show mission, checkpoint, expected and observed outcomes, status, owner and follow-up. Keep blocked, pending and failed distinguishable with text and icons. In the debrief show what changed, what remains open and how to replay.

## Specify and test focus

Use E or Enter to interact, W/S or arrows to move through choices, and Esc to cancel before confirmation. Tab opens the notebook in the world. Provide a visible close button and Esc inside it. Only bind Tab to close in a simple read-only notebook with no focusable content beyond close. Preserve standard Tab and Shift+Tab for panels with multiple controls. Freeze world input while reading or deciding.

Move focus into the opened panel, keep inactive content out of its focus order and restore the opener or world controls on close. Announce new feedback once. Ensure the focus indicator remains visible, long text wraps, overflow scrolls and information survives color loss. Test keyboard-only opening, selection, cancel and return, a long colleague message, a narrow window and enlarged text. Describe unverified checks honestly. For mockups include empty, active, blocked and completed states as appropriate.
