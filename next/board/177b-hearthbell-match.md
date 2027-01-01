# 177b · Hearthbell alongside helper

- **Status:** review
- **Who:** GPT
- **Branch:** `gpt/177b-hearthbell-match`
- **Scope:** `next/hearthbell-browser.cjs` only; no game runtime or generated world changes.

Claude's fleet handoff reported that the Hearthbell browser helper could leave the ship at full speed because it never set a deterministic sail trim and aimed with the old pre-helm fixture. This slice uses the live helm input path, aims for the target's alongside point, and sets a bounded sail trim derived from the vessel drift so the helper can settle instead of racing past the trader. `node --check` and `git diff --check` pass; Chromium is unavailable in this executor, so browser/device results are not claimed.

AI: GPT
