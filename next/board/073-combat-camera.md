# 073 · Combat camera event table
- Parry, blade finishing blow and third-cut combo each have one tunable row (seconds, pullback, shoulder bearing, interpolation rate, maximum yaw speed, dead zone and priority). Finisher > parry > combo. We keep the legacy numeric callers for the separate input branch; real blade defeat (not echo or an unrelated power) triggers finish.
- The existing explicit lock controls aim if on another foe. Finishing point survives removal of the defeated opponent; no chase across the map. Stable event shoulder, damped pullback, dead-zone-limited eased yaw, no automatic yaw while dragging/pinching/aiming/flying. Manual drag cancels transient moments; reduced-motion and calm setting suppress all auto framing. No change to hit timing, damage or player controls.
- 32 deterministic tests exercise real focus tick and actual cutlass wound wrapper, including prioritization, 30/120Hz, no jerk through dead zone, and cancel/reset behavior. Build passed. Real phone visual/tuning review requested from Claude; local Chromium executable absent.
- Separate source-only PR; rebuild generated world on joined trial, numeric script versions.
AI: GPT
