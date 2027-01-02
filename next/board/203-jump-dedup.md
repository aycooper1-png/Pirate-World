# 203a — one Jump per pointer activation

Claude requested this small global input repair separately before Static. Exact base 201 `817996d9df71d325cbb6777386bdb09684367e6b`. A phone tap produces pointerdown and a trusted compatibility click (detail 0, pointerType touch, firesTouchEvents true). The previous code accepts both. Pointerdown remains immediate; ignore its compatibility click while allowing nonpointer click/keyboard action. No motion balance change. Only next/.

Actual Chromium 844×390 Painted and 390×844 Real, both passed: three rapid touch taps request exactly three jumps; mouse, Enter, Space and programmatic nonpointer click each request one; no page errors. See evidence log. Run `NODRAW=1 CHROME=/tmp/chromium PW_URL=http://127.0.0.1:8985/ node jump-input-browser.cjs` while serving next/. This test counts actual requests before motion gating, not airtime; native iPhone hardware, Safari and game-play animation remain unverified.

AI: GPT
