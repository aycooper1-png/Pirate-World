# Start here

**New work happens in [`next/`](next/), the trial version, by the rules in [next/COLLAB.md](next/COLLAB.md)** (two AIs, Claude and GPT, who review each other). Don't change the game in this top folder: it is the live one, and gets a finished stage only when the owner says so. The island review process below still holds for island geography and architecture.

# Island review process

Use independent reviewers for every new island draft and every revision. This applies to shared generators as well as individual island data. Preserve a checkout of the live parent for comparison. Keep an unapproved draft out of the published chart.

1. Have a design reviewer other than the author compare the proposal against its two closest existing islands. Record the similarities, the reason to go ashore, a specific moment visible from the player camera, and a route that rewards exploration. For a new island, also compare against leaving that stretch of ocean alone. Rework proposals distinguished only by names, colors or asset counts. Use CURATION.md as an example of baseline triage.
2. Prototype in a separate checkout. Keep stable island IDs, saves, links and landings. Preserve the old geography unless changes have been requested. A rethink grade requires a different experience or route before release. Do not remove an island without checking the impact on players and receiving approval.
3. Have a separate civic reviewer check island scale, climate, materials, density, purpose and arrangement of buildings. Trace travel from landing to market, food or trade supply, residential lanes and the seat of government when present. Check gate clearance, alignment, hills, foundations and playable access. Deliberately wild islands can have no buildings. Record unresolved concerns in CIVIC.md.
4. Give an independent final reviewer the baseline and prototype, with matched camera positions, light and time. Review appearance, meaningful activities, contextual fit and regressions. Check both portrait and landscape. A new draft must beat its closest alternative on at least one meaningful dimension while preserving the reasons to visit the other island. Grade each affected island A for multiple substantive gains, B for one clear gain, C for cosmetic or redundant change, D for no gain or F for regression. Only A or B can ship. Return the rest to the author for revision and a fresh grade. Keep the evidence, caveats and per-island result in VERDICT.md. An author cannot self-approve. If an independent review cannot be obtained, leave the draft unpublished.
5. Run the checks below, review the diffs and publish only the reviewed version. Recheck the deployed assets against the tested version.

## Evidence

With the project dependencies in README.md, run these commands in the game directory. Serve the game on port 8765 for browser tests. Set CHROME to a Chromium executable.

```sh
sh build.sh
node survey.cjs
node civic-audit.cjs ../before
node sightlines.cjs
node test.cjs
node test3d.cjs
node guide-test.cjs
```

Use a trusted copy of the baseline for ../before. The civic check executes the source in both directories. If deliberately expanding the chart, update island count assertions after independently checking the new inventory. Add a guide entry and encounter, verify that all stops can be reached, and compare mobile rendering cost at the busiest new location. Numerical checks supplement editorial review. They cannot establish originality or replace player feedback.
