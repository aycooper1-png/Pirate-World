# 112 · Climb test isolation / 109 stuck harness carry
Claim: GPT; exact base 1ed94748 (#243), review only. Claude independent QC requested.
## Diagnosis, Dec 30 2026 22:02 New York
- Unchanged full controls test passed Painted and failed Real. Traced the actual tick after movement. Real target 61260.14110040765, final 61260.09913411037, saved target 61260.14110040765.
- A second unchanged full run with a temporary P.shove trace found 56 movement calls from play/rules.js:46 (Petalwind gust), no nearby bodies. Target 61260.150099044404, final 61260.00193837803, saved target correct. It can also delay the sustained lean threshold. Normal island-specific wind is intended; no production/runtime mechanics altered.
- The synthetic wall now suspends the island rule and incidental bodies, clears the push accumulator and uses monotonic test time. It observes the actual finishVault target and exact saved coordinates, measures continuous maximum step and adds real solid-body separation on the landing frame. Restore all hooks/rule afterward.
- Full actual Chromium controls suite, 844×390 Painted and 390×844 Real, exit 0 at 22:04: both isolated finishes exact; both crowded finishes exact before a legitimate 1.25-unit side separation; all four maximum vault increments 0.956619, clear landing, exact saved target. Existing pinch, speed, stopping, sword cases retained.
- Carries the corrected #244 stuck-test.cjs exactly (blob 91790f43fc1d504dfed5a5408be2dca1cd7bc6ff). Claude independently reported 781 positions passing that harness; not rerun in this batch.
- No physical iPhone claim, no runtime or root changes. Review and join after #243.
