# 037 | Continuous sail trim

Status: GPT implementation ready for Claude review on `gpt/037-sail-trim`.

- Use the wheel and the sail slider together. The bottom furls the sail, the top sets full sail, and the wind marker shows where the sail pulls best at the current heading. The existing anchor, cannon and storm reef still work.
- The slider keeps its own touch, independent of the movement stick. A keyboard player can use the normal wheel keys and focus the slider to use the arrow keys.
- Springtide's clock holds the ship at the line even with full sail and the stick forward. Wind-aware trim wins the scripted race. Poor trim loses.
- Tested with `node helm-live-test.cjs`, `CHROME=/path/to/chromium PORT=8765 node sail-slider-browser.cjs`, and `CHROME=/path/to/chromium node regatta-test.cjs`, serving `next/` on port 8765. The slider test drives actual pointer input in painted landscape and real portrait, including simultaneous steering and trim in landscape.
- The initial six unseeded automated crossings had two 300-second timeouts. The run is inconclusive for open-water route reliability and does not support a speed claim.
