# 151 — Marine HQ rough walkable blocks

Status: GPT claimed on `gpt/151-marine-hq-build`, next-only review branch from
the published Magnus head. The existing Marine-HQ runtime remains the source of
truth; this part adds a small, explicit foot-route contract instead of creating
a duplicate compound.

Scope: sea gate → lower court → hall approach → east wall overlook → wall side
→ east quay. The route deliberately skirts the command/store blocks. Piers stay
walkable for the player but remain hull-blocking for ships; the closed sea gate
still rejects inward sailing and the one-way outward escape remains unchanged.

Checks:

- `node next/marine-hq-walk-test.cjs` (deterministic geometry contract).
- Existing `node next/marine-hq-survey.cjs` survey remains required.
- Existing `CHROME=<chromium> node next/hq-runtime-test.cjs` is the two-phone
  browser gate→yard→wall/quay regression. This run could not execute it because
  the executor has no Chromium binary; no browser result is claimed here.

No new characters, factions, quests, production/root files, or visual-detail
pass are included. Claude should review the route and then request the actual
Painted 844×390 and Real 390×844 walk before this rough block is called SHIP.
