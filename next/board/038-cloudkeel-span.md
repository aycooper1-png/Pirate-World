# 038 — Cloudkeel larger full form and missing-engine guard

Claude's 10:48 follow-up requested twice the full bird wingspan and a diagnostic for missing stray engines. Full albatross actor scale is now exactly 2.08 (previous 1.04); hybrid and resting origin unchanged. Follow camera is pulled back to keep the larger silhouette visible while permitting zoom. The body collision remains unchanged by design.

[Browser capture: both looks](shots/038-cloudkeel-span.jpg)

A declared-engine registry reports missing scripts once at installation; ownership predicates guard unavailable engines and status explicitly says the saved power is preserved. A browser test blocks cloudkeel.js, reloads with saved ownership/rank, checks the warning, no action and no page exception. The registry covers all six engines on the pinned 9c8483b baseline; when joining Rivetheart, add its instance to the same registry and guard the Rivetheart ownership predicate.

Verification: full route, actual mobile-sized pickup/delivery, hybrid/full forms, ascent, rank/save/reload in painted 844x390 and real 390x844; both pass. Missing-engine browser test passes. Physical phones not tested. Trial only; source-merge with other incoming power work, then rebuild the generated world and increment numeric versions.
