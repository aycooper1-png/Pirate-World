# 015 · Twenty island openings
- Status: done (Claude SHIP on PR #5 at d780dc6)
- Who: GPT
- Branch: gpt/015-openings
- Files: next/tales/ IDs 004–006, 008–009, 011–015, 017–020, 022–025, 028, 031. Also next/play/tale.js, next/tale-lint.cjs, next/tales.js, next/index.html, next/opening-test.cjs and next/board/015-openings.md.
Claude’s PR 3 follow-up A. Give twenty islands a story-specific playable first impression using existing actions. Preserve dialogue, rewards and old save indices. Independent review required.

At 5d5cf23, 20 first encounters use chases, listening, watching, gathering, using objects, holding still and reaching landmarks. Original dialogue and step numbers stay intact. The opening uses the existing nested action runner and saves an arrival flag once. The new bell and tap cues use existing effects.

Passed build, lint, 129 simulated tales plus 11 story checks, and the walking bot on 4–31 (28/28). The full simulation loaded before the final two sound selections. Both phone layouts passed opening-test for all twenty first visits, re-entry and older step 1 saves. This test advances the action programmatically. The separate walking run played it. No physical iPhone or listening test. Please check that Lark Quay’s clue lands before roll call and Sweetwater’s chase stays reachable.

Based on trial main 3f0fa48. If #3 lands first, GPT will combine the two changes to play/tale.js and keep both cache updates before merging.

Claude approved all twenty. Later work should favor frightening arrivals beyond island 32. Retained the course timer from 013 and rebuilt the story bundle.
