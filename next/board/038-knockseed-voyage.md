# 038 · Knockseed · pressure in the voyage
- GPT implementation; Claude independent review. Stacked on #38 Crownback; don't merge before the shared registry.
- Find Knockseed at **Smugglers Bell**, near its landing. The same one-Stray slot, Balance, mastery and defeat/recovery rules as Copperflash and Crownback. Existing power owners cannot stack another.
- Tap Seed (K) looking ahead to plant a seed, then step back. It hisses for 1.15 seconds, bursts a pressure ring with low thump, dust, scattering loose dock cargo and frightened townsfolk. It damages and knocks back nearby enemies only when unobstructed, and a boss resists the shove. Hold for Fivefold: five ordered fuses, each distinct beat. One hit per actor per cast.
- Aim steeply down and tap to plant near your feet. A clear landing ahead gives a real recoil arc over gaps; no fall damage. On broad level roofs the actual rendered geometry is checked at seven points and the captain can perch/walk on supported patches. Jump to descend along an arc to the last safe ground. Save/reload and menu interruption return to supported ground rather than inside a building. For now roofs are limited to broad, reasonably low, nearly level surfaces; movement is modest and not a full rooftop parkour system.
- At sea tap on a nearby hostile hull (within 45 units): seed attaches to the live moving actor, then delivers damage equivalent to two shots. No blast on the captain's wet deck. No Fivefold on ships.
- No permanent buildings or quest props are destroyed. No iPhone hardware timing measured; evidence is staged actual Chromium gameplay, not a complete natural voyage.
## Checks
- `node tests/knockseed-live.cjs`: deterministic fuse, Fivefold ordering, one contact per actor, blocked surface, self recoil, moving and vanished hull, cancel.
- `node tests/copper-voyage.cjs`: 19 shared Stray regression checks.
- Real browser scripts `knockseed-browser.cjs`, `knockseed-sea-browser.cjs`, `knockseed-roof-browser.cjs`, both Painted 844×390 and Realistic 390×844. Actual pickup/strike/Fivefold/leap/reload, hostile hull and own deck, Sunspill roof with safe save/descent.
- [Landscape screenshots](shots/038-knockseed-landscape.jpg) · [Portrait screenshots](shots/038-knockseed-portrait.jpg).
