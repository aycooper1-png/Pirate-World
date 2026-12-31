# 145 — Compact sailing HUD
Owner/Claude follow-up to #123, GPT. Review candidate; no publication before independent SHIP.
- Narrow landscape (667×375) mirrored boss bar moves into central free space and reduces width; gold trim track and teal filled segment are visible. First-use note is shorter and lower, and Test menu retains separate room below the Leave wheel action.
- Actual Chromium Painted 667×375 and Real 390×844 both mirrored: 4 pictures, no tested HUD-rectangle intersections (including Test Main menu, Leave wheel, note, and ordinary note/action), complete wheel and projected 15/15 guide pieces with endpoint and captain in view. Portrait uses existing rotated mobile design. No native iPhone test.
- Reproduce: serve next/, run CHROME=/tmp/chromium PW_URL=http://127.0.0.1:PORT/ node helm-hud-test.cjs (see options in script). The scene uses the existing staged helm target. Screenshots are under 145-evidence.
- Only CSS and first-use help wording; no sailing/gameplay changes. Base 022f05112cfc739137d8cb2ccceba21bee82b7b9.
