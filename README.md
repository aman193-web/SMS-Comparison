# Dasmesh School — merged design review

The original shadcn Dasmesh Green UI and home screen are retained. The client’s
department navigation, workflows and contextual Communication SOPs are integrated.

**[Open the comparison HTML](https://aman193-web.github.io/SMS-Comparison/comparison.html)** ·
**[Open the merged prototype](https://aman193-web.github.io/SMS-Comparison/)**

Repository files: [comparison HTML](deliverables/COMPARISON.html),
[comparison Markdown](deliverables/COMPARISON.md),
[screen inventory](deliverables/SCREEN-INVENTORY.md),
[downloadable review package](deliverables/Dasmesh-Merged-Design-Review.zip).

Run `python3 start_preview.py`, or double-click `START.command` on macOS.
The launcher prints a local browser URL and opens the prototype. Python 3 is required.
Do not open a `.dc.html` file directly from disk; these screens need the local server.

Start on **Today**, then open **Communication**. Choose a sub-tab and click
**About this screen** to read its SOP. **More tools in this section** preserves
the original detailed tools. **Search features** (⌘K / Ctrl+K) finds destinations.
**Preview as role** changes the visible navigation; Administrator exposes the full review.

Read the [comparison HTML](deliverables/COMPARISON.html) or [Markdown report](deliverables/COMPARISON.md) for the detailed
screen comparison, additions, removals, retained tools, SOP coverage and source gaps.
The 24 supplied SOPs and all 20 reference-image occurrences are preserved. Four SOPs
are marked “Draft to confirm”; missing procedures are explicitly identified.

The final side-by-side review checked the original home screen at the same desktop
size, all 52 active client routes, 24 retained teaching screens and the 178-tool
administration search catalog. The final fixes add the parent-request form,
separate approval/completion, complete tool search, and refresh/Back navigation
across department, teaching, administration and configuration screens.

This is an interactive design prototype with sample data. Messages, payments,
GPS, payroll, AI and cross-department record synchronization are not connected
to live services. Role previews are not production access controls. Most source
sample edits reset when reloaded; configuration preferences are saved locally.

The working folder includes untouched source files in `school_management_software-main`
and `reference/client-proposed-ux.html`. Rebuild with `python3 scripts/build_merge.py`.
The downloadable review package contains the runnable merged app, comparison,
inventories, verification evidence and screenshots.
